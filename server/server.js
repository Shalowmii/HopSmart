const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const express = require('express');
const cors = require('cors');
const crypto = require('crypto');
require('dotenv').config();

const pool = require('./db');

const app = express();

// MIDDLEWARE
app.use(cors());
app.use(express.json());
// OPTIONAL AUTHENTICATION
// Allows both logged-in customers and guest customers to place orders.
const optionalAuthenticateToken = (req, res, next) => {
    const authHeader = req.headers.authorization;

    // No token means the customer is checking out as a guest.
    if (!authHeader) {
        req.user = null;
        return next();
    }

    const token = authHeader.split(' ')[1];

    if (!token || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({
            success: false,
            message: 'Invalid authorization format.'
        });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        req.user = decoded;
        next();

    } catch (error) {
        return res.status(401).json({
            success: false,
            message: 'Your session is invalid or has expired. Please log in again.'
        });
    }
};


// HOME ROUTE
app.get('/', (req, res) => {
    res.send('Welcome to HopSmart API!');
});


// DATABASE CONNECTION TEST
app.get('/api/db-test', async (req, res) => {
    try {
        const result = await pool.query('SELECT NOW()');

        res.status(200).json({
            success: true,
            message: 'HopSmart database connected successfully!',
            time: result.rows[0].now
        });

    } catch (error) {
        console.error('Database connection error:', error);

        res.status(500).json({
            success: false,
            message: 'Database connection failed.'
        });
    }
});


// GET A SINGLE PRODUCT BY ID
app.get('/api/products/:id', async (req, res) => {
    try {
        const { id } = req.params;

        const result = await pool.query(
            'SELECT * FROM products WHERE id = $1',
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Product not found.'
            });
        }

        res.status(200).json({
            success: true,
            product: result.rows[0]
        });

    } catch (error) {
        console.error('Error fetching product:', error);

        res.status(500).json({
            success: false,
            message: 'Unable to fetch product.'
        });
    }
});


// GET ALL PRODUCTS
app.get('/api/products', async (req, res) => {
    try {
        const result = await pool.query(
            'SELECT * FROM products ORDER BY id ASC'
        );

        res.status(200).json({
            success: true,
            count: result.rows.length,
            products: result.rows
        });

    } catch (error) {
        console.error('Error fetching products:', error);

        res.status(500).json({
            success: false,
            message: 'Unable to fetch products.'
        });
    }
});


// CREATE A NEW ORDER
app.post('/api/orders', optionalAuthenticateToken, async (req, res) => {
    const client = await pool.connect();

    try {
        const {
            customer,
            paymentMethod,
            items
        } = req.body;

        // Validate customer information
        if (
            !customer ||
            !customer.fullName?.trim() ||
            !customer.email?.trim() ||
            !customer.phone?.trim() ||
            !customer.address?.trim() ||
            !customer.city?.trim() ||
            !customer.state?.trim()
        ) {
            return res.status(400).json({
                success: false,
                message: 'Please provide all required customer and delivery information.'
            });
        }

        // Validate payment method
        if (!['pay-on-delivery', 'bank-transfer'].includes(paymentMethod)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid payment method.'
            });
        }

        // Validate cart items
        if (!Array.isArray(items) || items.length === 0) {
            return res.status(400).json({
                success: false,
                message: 'Your order must contain at least one product.'
            });
        }

        const quantities = new Map();

        for (const item of items) {
            const productId = Number(item.id);
            const quantity = Number(item.quantity);

            if (
                !Number.isInteger(productId) ||
                productId <= 0 ||
                !Number.isInteger(quantity) ||
                quantity <= 0
            ) {
                return res.status(400).json({
                    success: false,
                    message: 'Invalid product or quantity in your cart.'
                });
            }

            quantities.set(
                productId,
                (quantities.get(productId) || 0) + quantity
            );
        }

        await client.query('BEGIN');

        // Fetch and lock products so stock cannot be changed
        // by another order while this transaction is running.
        const productIds = [...quantities.keys()];

        const productsResult = await client.query(
            `SELECT id, name, price, image, stock
             FROM products
             WHERE id = ANY($1::int[])
             FOR UPDATE`,
            [productIds]
        );

        if (productsResult.rows.length !== productIds.length) {
            await client.query('ROLLBACK');

            return res.status(400).json({
                success: false,
                message: 'One or more products in your cart could not be found.'
            });
        }

        const orderItems = [];

        let subtotal = 0;

        for (const product of productsResult.rows) {
            const quantity = quantities.get(product.id);
            const price = Number(product.price);
            const stock = Number(product.stock);

            if (stock < quantity) {
                await client.query('ROLLBACK');

                return res.status(400).json({
                    success: false,
                    message: `Insufficient stock for ${product.name}. Available stock: ${stock}.`
                });
            }

            subtotal += price * quantity;

            orderItems.push({
                id: product.id,
                name: product.name,
                price,
                image: product.image,
                quantity
            });
        }

        subtotal = Number(subtotal.toFixed(2));

        // Generate a unique order reference
        const orderReference =
            `HS-${Date.now()}-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;

        // Save the main order
const userId = req.user ? req.user.id : null;

const orderResult = await client.query(
    `INSERT INTO orders (
        order_reference,
        user_id,
        customer_name,
        email,
        phone,
        address,
        city,
        state,
        payment_method,
        subtotal,
        total
    )
    VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
    RETURNING id, order_reference, created_at`,
    [
        orderReference,
        userId,
        customer.fullName.trim(),
        customer.email.trim(),
        customer.phone.trim(),
        customer.address.trim(),
        customer.city.trim(),
        customer.state.trim(),
        paymentMethod,
        subtotal,
        subtotal
    ]
);

        const savedOrder = orderResult.rows[0];

        // Save each product in order_items and reduce stock
        for (const item of orderItems) {
            await client.query(
                `INSERT INTO order_items (
                    order_id,
                    product_id,
                    product_name,
                    quantity,
                    unit_price
                )
                VALUES ($1, $2, $3, $4, $5)`,
                [
                    savedOrder.id,
                    item.id,
                    item.name,
                    item.quantity,
                    item.price
                ]
            );

            await client.query(
                `UPDATE products
                 SET stock = stock - $1
                 WHERE id = $2`,
                [item.quantity, item.id]
            );
        }

        // Commit everything together
        await client.query('COMMIT');

        res.status(201).json({
            success: true,
            message: 'Your order has been placed successfully!',
            order: {
                id: savedOrder.id,
                reference: savedOrder.order_reference,
                customer: { ...customer },
                items: orderItems,
                subtotal,
                total: subtotal,
                paymentMethod,
                orderDate: new Date(savedOrder.created_at).toLocaleString('en-NG')
            }
        });

    } catch (error) {
        await client.query('ROLLBACK');

        console.error('Error creating order:', error);

        res.status(500).json({
            success: false,
            message: 'Unable to place your order. Please try again.'
        });

    } finally {
        client.release();
    }
});

 
// GET A SINGLE ORDER BY REFERENCE
app.get('/api/orders/:reference', async (req, res) => {
    try {
        const { reference } = req.params;

        const result = await pool.query(
            `SELECT
                o.id AS order_id,
                o.order_reference,
                o.customer_name,
                o.email,
                o.phone,
                o.address,
                o.city,
                o.state,
                o.payment_method,
                o.subtotal,
                o.total,
                o.status,
                o.created_at,
                oi.id AS order_item_id,
                oi.product_id,
                oi.product_name,
                oi.quantity,
                oi.unit_price,
                p.image
            FROM orders o
            LEFT JOIN order_items oi ON oi.order_id = o.id
            LEFT JOIN products p ON p.id = oi.product_id
            WHERE o.order_reference = $1
            ORDER BY oi.id ASC`,
            [reference]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Order not found.'
            });
        }

        const firstRow = result.rows[0];

        const order = {
            id: firstRow.order_id,
            reference: firstRow.order_reference,

            customer: {
                fullName: firstRow.customer_name,
                email: firstRow.email,
                phone: firstRow.phone,
                address: firstRow.address,
                city: firstRow.city,
                state: firstRow.state
            },

            items: result.rows
                .filter(row => row.order_item_id !== null)
                .map(row => ({
                    id: row.product_id ?? row.order_item_id,
                    name: row.product_name,
                    quantity: Number(row.quantity),
                    price: Number(row.unit_price),
                    image: row.image
                })),

            subtotal: Number(firstRow.subtotal),
            total: Number(firstRow.total),
            paymentMethod: firstRow.payment_method,
            status: firstRow.status,
            orderDate: new Date(firstRow.created_at).toLocaleString('en-NG')
        };

        res.status(200).json({
            success: true,
            order
        });

    } catch (error) {
        console.error('Error retrieving order:', error);

        res.status(500).json({
            success: false,
            message: 'Unable to retrieve order.'
        });
    }
});

 
// USER REGISTRATION
app.post('/api/auth/register', async (req, res) => {

    try {

        const { fullName, email, phone, password } = req.body;

        // Validate required fields
        if (!fullName || !email || !phone || !password) {
            return res.status(400).json({
                success: false,
                message: 'Please provide all required fields.'
            });
        }

        // Validate password length
        if (password.length < 8) {
            return res.status(400).json({
                success: false,
                message: 'Password must contain at least 8 characters.'
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        // Check whether email already exists
        const existingUser = await pool.query(
            'SELECT id FROM users WHERE email = $1',
            [normalizedEmail]
        );

        if (existingUser.rows.length > 0) {
            return res.status(409).json({
                success: false,
                message: 'An account with this email already exists.'
            });
        }

        // Hash password
        const passwordHash = await bcrypt.hash(password, 12);

        // Save new user
        const result = await pool.query(
            `INSERT INTO users
            (full_name, email, phone, password_hash)
            VALUES ($1, $2, $3, $4)
            RETURNING id, full_name, email, phone`,
            [
                fullName.trim(),
                normalizedEmail,
                phone.trim(),
                passwordHash
            ]
        );

        const user = result.rows[0];

        // Generate authentication token
        const token = jwt.sign(
            { id: user.id, email: user.email },
            process.env.JWT_SECRET,
            { expiresIn: '7d' }
        );

        res.status(201).json({
            success: true,
            message: 'Account created successfully!',
            token,
            user: {
                id: user.id,
                fullName: user.full_name,
                email: user.email,
                phone: user.phone
            }
        });

    } catch (error) {

        console.error('Registration error:', error);

        res.status(500).json({
            success: false,
            message: 'Unable to create account.'
        });

    }

});


// USER LOGIN
app.post('/api/auth/login', async (req, res) => {

    try {

        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: 'Please enter your email and password.'
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        // Find user
        const result = await pool.query(
            `SELECT id, full_name, email, phone, password_hash
             FROM users
             WHERE email = $1`,
            [normalizedEmail]
        );

        if (result.rows.length === 0) {
            return res.status(401).json({
                success: false,
                message: 'Invalid email or password.'
            });
        }

        const user = result.rows[0];

        // Compare entered password with saved hash
        const passwordMatches = await bcrypt.compare(
            password,
            user.password_hash
        );

        if (!passwordMatches) {
            return res.status(401).json({
                success: false,
                message: 'Invalid email or password.'
            });
        }

        // Generate authentication token
        const token = jwt.sign(
            { id: user.id, email: user.email },
            process.env.JWT_SECRET,
            { expiresIn: '7d' }
        );

        res.status(200).json({
            success: true,
            message: 'Login successful!',
            token,
            user: {
                id: user.id,
                fullName: user.full_name,
                email: user.email,
                phone: user.phone
            }
        });

    } catch (error) {

        console.error('Login error:', error);

        res.status(500).json({
            success: false,
            message: 'Unable to log in.'
        });

    }

});
// AUTHENTICATION MIDDLEWARE
const authenticateToken = (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({
            success: false,
            message: 'Please log in to access your account.'
        });
    }

    const token = authHeader.split(' ')[1];

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        req.user = decoded;
        next();

    } catch (error) {
        return res.status(401).json({
            success: false,
            message: 'Your session is invalid or has expired.'
        });
    }
};


// GET LOGGED-IN CUSTOMER PROFILE
app.get('/api/auth/me', authenticateToken, async (req, res) => {
    try {
        const result = await pool.query(
            `SELECT id, full_name, email, phone, created_at
             FROM users
             WHERE id = $1`,
            [req.user.id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'User account not found.'
            });
        }

        const user = result.rows[0];

        res.status(200).json({
            success: true,
            user: {
                id: user.id,
                fullName: user.full_name,
                email: user.email,
                phone: user.phone,
                createdAt: user.created_at
            }
        });

    } catch (error) {
        console.error('Account profile error:', error);

        res.status(500).json({
            success: false,
            message: 'Unable to retrieve your account.'
        });
    }
});
// UPDATE CUSTOMER PROFILE
app.put('/api/auth/me', authenticateToken, async (req, res) => {
    try {
        const { fullName, email, phone } = req.body;

        // Validate required fields
        if (!fullName || !email) {
            return res.status(400).json({
                success: false,
                message: 'Full name and email are required.'
            });
        }

        // Clean up the submitted details
        const cleanName = fullName.trim();
        const cleanEmail = email.trim().toLowerCase();
        const cleanPhone = phone ? phone.trim() : null;

        if (!cleanName || !cleanEmail) {
            return res.status(400).json({
                success: false,
                message: 'Please provide a valid name and email.'
            });
        }

        // Check whether another customer already uses this email
        const existingUser = await pool.query(
            'SELECT id FROM users WHERE email = $1 AND id != $2',
            [cleanEmail, req.user.id]
        );

        if (existingUser.rows.length > 0) {
            return res.status(409).json({
                success: false,
                message: 'This email address is already in use.'
            });
        }

        // Update the customer's details
        const result = await pool.query(
            `UPDATE users
             SET full_name = $1, email = $2, phone = $3
             WHERE id = $4
             RETURNING id, full_name, email, phone, created_at`,
            [cleanName, cleanEmail, cleanPhone, req.user.id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Customer account not found.'
            });
        }

        const updatedUser = result.rows[0];

        res.json({
            success: true,
            message: 'Profile updated successfully.',
            user: {
                id: updatedUser.id,
                fullName: updatedUser.full_name,
                email: updatedUser.email,
                phone: updatedUser.phone,
                createdAt: updatedUser.created_at
            }
        });

    } catch (error) {
        console.error('Profile update error:', error);

        res.status(500).json({
            success: false,
            message: 'Unable to update your profile.'
        });
    }
});

// GET LOGGED-IN CUSTOMER ORDER HISTORY
app.get('/api/account/orders', authenticateToken, async (req, res) => {
    try {
        const result = await pool.query(
            `SELECT
                o.id,
                o.order_reference,
                o.customer_name,
                o.email,
                o.phone,
                o.address,
                o.city,
                o.state,
                o.payment_method,
                o.subtotal,
                o.total,
                o.status,
                o.created_at,

                COALESCE(
                    json_agg(
                        json_build_object(
                            'id', oi.product_id,
                            'name', oi.product_name,
                            'quantity', oi.quantity,
                            'price', oi.unit_price,
                            'image', p.image
                        )
                        ORDER BY oi.id
                    ) FILTER (WHERE oi.id IS NOT NULL),
                    '[]'::json
                ) AS items

            FROM orders o

            LEFT JOIN order_items oi
                ON oi.order_id = o.id

            LEFT JOIN products p
                ON p.id = oi.product_id

            WHERE o.user_id = $1

            GROUP BY o.id

            ORDER BY o.created_at DESC`,
            [req.user.id]
        );

        const orders = result.rows.map(order => ({
            id: order.id,
            reference: order.order_reference,

            customer: {
                fullName: order.customer_name,
                email: order.email,
                phone: order.phone,
                address: order.address,
                city: order.city,
                state: order.state
            },

            items: order.items.map(item => ({
                ...item,
                quantity: Number(item.quantity),
                price: Number(item.price)
            })),

            subtotal: Number(order.subtotal),
            total: Number(order.total),
            paymentMethod: order.payment_method,
            status: order.status,
            orderDate: order.created_at
        }));

        res.status(200).json({
            success: true,
            count: orders.length,
            orders
        });

    } catch (error) {
        console.error('Order history error:', error);

        res.status(500).json({
            success: false,
            message: 'Unable to retrieve your order history.'
        });
    }
});

// START SERVER
const PORT = process.env.PORT || 5000;

// SUBMIT CONTACT MESSAGE
app.post('/api/contact', async (req, res) => {
    try {
        const { fullName, email, subject, message } = req.body;

        // Check that all fields are provided
        if (!fullName || !email || !subject || !message) {
            return res.status(400).json({
                success: false,
                message: 'Please complete all fields.'
            });
        }

        // Clean up submitted information
        const cleanName = fullName.trim();
        const cleanEmail = email.trim().toLowerCase();
        const cleanSubject = subject.trim();
        const cleanMessage = message.trim();

        if (!cleanName || !cleanEmail || !cleanSubject || !cleanMessage) {
            return res.status(400).json({
                success: false,
                message: 'Please complete all fields.'
            });
        }

        // Save the message in PostgreSQL
        const result = await pool.query(
            `INSERT INTO contact_messages
            (full_name, email, subject, message)
            VALUES ($1, $2, $3, $4)
            RETURNING id, created_at`,
            [cleanName, cleanEmail, cleanSubject, cleanMessage]
        );

        res.status(201).json({
            success: true,
            message: 'Your message has been sent successfully!',
            contactId: result.rows[0].id
        });

    } catch (error) {
        console.error('Contact form error:', error);

        res.status(500).json({
            success: false,
            message: 'Unable to send your message right now. Please try again.'
        });
    }
});

app.listen(PORT, () => {
    console.log(`HopSmart server running on port ${PORT}`);
});
