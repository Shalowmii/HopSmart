
import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { ShoppingBag, CreditCard } from 'lucide-react';

import { clearCart } from '../redux/cartSlice';
import API_BASE_URL from '../config/api';

const Checkout = () => {

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const cartItems = useSelector((state) => state.cart.items);

    const [customer, setCustomer] = useState({
        fullName: '',
        email: '',
        phone: '',
        address: '',
        city: '',
        state: ''
    });

    const [paymentMethod, setPaymentMethod] = useState('pay-on-delivery');

    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState('');

    const formatPrice = (price) => {
        return `₦${Number(price).toLocaleString('en-NG')}`;
    };

    const subtotal = cartItems.reduce(
        (total, item) => total + Number(item.price) * item.quantity,
        0
    );

    const handleChange = (event) => {
        setCustomer({
            ...customer,
            [event.target.name]: event.target.value
        });
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        if (cartItems.length === 0) {
            setError('Your cart is empty.');
            return;
        }

        setSubmitting(true);
        setError('');

        try {

            // Get the logged-in customer's authentication token.
            const token = localStorage.getItem('hopsmartToken');

            // Prepare request headers.
            const headers = {
                'Content-Type': 'application/json'
            };

            // Attach token only when the customer is logged in.
            if (token) {
                headers.Authorization = `Bearer ${token}`;
            }

const response = await fetch(`${API_BASE_URL}/api/orders`, {
    method: 'POST',
    headers,
    body: JSON.stringify({
        customer,
        paymentMethod,
        items: cartItems.map((item) => ({
            id: item.id,
            quantity: item.quantity
        }))
    })
});

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Unable to place your order.');
            }

            // Clear cart only after successful order creation.
            dispatch(clearCart());

            // Navigate to order confirmation.
            navigate(
                `/order-confirmation?reference=${encodeURIComponent(data.order.reference)}`
            );

        } catch (error) {
            console.error('Checkout error:', error);
            setError(error.message || 'Something went wrong. Please try again.');

        } finally {
            setSubmitting(false);
        }
    };

    if (cartItems.length === 0) {
        return (
            <main className="checkout-empty">
                <ShoppingBag size={60} />
                <h2>Your cart is empty</h2>
                <p>Add products before proceeding to checkout.</p>

                <Link to="/shop">
                    Continue Shopping
                </Link>
            </main>
        );
    }

    return (

        <main className="checkout-page">

            <div className="checkout-container">

                <div className="checkout-heading">
                    <h1>Checkout</h1>
                    <p>Complete your details to place your order.</p>
                </div>

                <form onSubmit={handleSubmit}>

                    <div className="checkout-content">

                        {/* CUSTOMER INFORMATION */}

                        <section className="checkout-form-section">

                            <h2>1. Customer Information</h2>

                            <div className="checkout-field">
                                <label>Full Name</label>
                                <input
                                    type="text"
                                    name="fullName"
                                    value={customer.fullName}
                                    onChange={handleChange}
                                    placeholder="Enter your full name"
                                    required
                                />
                            </div>

                            <div className="checkout-field">
                                <label>Email Address</label>
                                <input
                                    type="email"
                                    name="email"
                                    value={customer.email}
                                    onChange={handleChange}
                                    placeholder="Enter your email"
                                    required
                                />
                            </div>

                            <div className="checkout-field">
                                <label>Phone Number</label>
                                <input
                                    type="tel"
                                    name="phone"
                                    value={customer.phone}
                                    onChange={handleChange}
                                    placeholder="Enter your phone number"
                                    required
                                />
                            </div>

                        </section>

                        {/* DELIVERY INFORMATION */}

                        <section className="checkout-form-section">

                            <h2>2. Delivery Information</h2>

                            <div className="checkout-field">
                                <label>Delivery Address</label>
                                <textarea
                                    name="address"
                                    value={customer.address}
                                    onChange={handleChange}
                                    placeholder="Enter your full delivery address"
                                    required
                                />
                            </div>

                            <div className="checkout-field">
                                <label>City</label>
                                <input
                                    type="text"
                                    name="city"
                                    value={customer.city}
                                    onChange={handleChange}
                                    placeholder="Enter your city"
                                    required
                                />
                            </div>

                            <div className="checkout-field">
                                <label>State</label>
                                <input
                                    type="text"
                                    name="state"
                                    value={customer.state}
                                    onChange={handleChange}
                                    placeholder="Enter your state"
                                    required
                                />
                            </div>

                        </section>

                        {/* PAYMENT METHOD */}

                        <section className="checkout-form-section">

                            <h2>3. Payment Method</h2>

                            <label className="payment-option">

                                <input
                                    type="radio"
                                    name="paymentMethod"
                                    value="pay-on-delivery"
                                    checked={paymentMethod === 'pay-on-delivery'}
                                    onChange={(event) =>
                                        setPaymentMethod(event.target.value)
                                    }
                                />

                                <div>
                                    <strong>Pay on Delivery</strong>
                                    <p>Pay when your order arrives.</p>
                                </div>

                            </label>

                            <label className="payment-option">

                                <input
                                    type="radio"
                                    name="paymentMethod"
                                    value="bank-transfer"
                                    checked={paymentMethod === 'bank-transfer'}
                                    onChange={(event) =>
                                        setPaymentMethod(event.target.value)
                                    }
                                />

                                <div>
                                    <strong>Bank Transfer</strong>
                                    <p>Payment instructions will be provided later.</p>
                                </div>

                            </label>

                        </section>

                    </div>

                    {/* ORDER SUMMARY */}

                    <aside className="checkout-summary">

                        <h2>Your Order</h2>

                        {cartItems.map((item) => (

                            <div className="checkout-product" key={item.id}>

                                <img src={item.image} alt={item.name} />

                                <div>
                                    <h4>{item.name}</h4>
                                    <p>Quantity: {item.quantity}</p>
                                    <strong>
                                        {formatPrice(item.price * item.quantity)}
                                    </strong>
                                </div>

                            </div>

                        ))}

                        <div className="checkout-total">
                            <span>Total</span>
                            <strong>{formatPrice(subtotal)}</strong>
                        </div>

                        {error && (
                            <p className="checkout-error">
                                {error}
                            </p>
                        )}

                        <button
                            type="submit"
                            className="place-order-button"
                            disabled={submitting}
                        >
                            <CreditCard size={18} />
                            {submitting ? 'Placing Order...' : 'Place Order'}
                        </button>

                        <Link to="/cart" className="return-cart">
                            Return to Cart
                        </Link>

                    </aside>

                </form>

            </div>

        </main>

    );
};

export default Checkout;
