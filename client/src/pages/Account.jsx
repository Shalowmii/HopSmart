
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
    UserRound,
    Package,
    MapPin,
    CalendarDays,
    ShoppingBag,
    Pencil,
    Save,
    X
} from 'lucide-react';
import API_BASE_URL from '../config/api';

const Account = () => {

    const [user, setUser] = useState(null);
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    // Profile editing states
    const [isEditing, setIsEditing] = useState(false);
    const [saving, setSaving] = useState(false);
    const [successMessage, setSuccessMessage] = useState('');
    const [profileError, setProfileError] = useState('');

    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        phone: ''
    });

    const formatPrice = (price) => {
        return `₦${Number(price).toLocaleString('en-NG')}`;
    };

    // FETCH ACCOUNT INFORMATION
    useEffect(() => {

        const fetchAccountData = async () => {

            const token = localStorage.getItem('hopsmartToken');

            if (!token) {
                setError('Please log in to view your account.');
                setLoading(false);
                return;
            }

            try {

                const headers = {
                    Authorization: `Bearer ${token}`
                };

                const [profileResponse, ordersResponse] = await Promise.all([
    fetch(`${API_BASE_URL}/api/auth/me`, {
        headers
    }),

    fetch(`${API_BASE_URL}/api/account/orders`, {
        headers
    })
]);

                const profileData = await profileResponse.json();
                const ordersData = await ordersResponse.json();

                if (!profileResponse.ok || !ordersResponse.ok) {
                    throw new Error(
                        profileData.message ||
                        ordersData.message ||
                        'Unable to load your account.'
                    );
                }

                setUser(profileData.user);
                setOrders(ordersData.orders);

                setFormData({
                    fullName: profileData.user.fullName || '',
                    email: profileData.user.email || '',
                    phone: profileData.user.phone || ''
                });

            } catch (error) {

                console.error('Account error:', error);
                setError(error.message);

            } finally {
                setLoading(false);
            }
        };

        fetchAccountData();

    }, []);

    // HANDLE FORM INPUTS
    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((previousData) => ({
            ...previousData,
            [name]: value
        }));
    };

    // OPEN PROFILE EDITOR
    const handleEdit = () => {

        setFormData({
            fullName: user.fullName || '',
            email: user.email || '',
            phone: user.phone || ''
        });

        setProfileError('');
        setSuccessMessage('');
        setIsEditing(true);
    };

    // CANCEL PROFILE EDITING
    const handleCancel = () => {

        setFormData({
            fullName: user.fullName || '',
            email: user.email || '',
            phone: user.phone || ''
        });

        setProfileError('');
        setIsEditing(false);
    };

    // SAVE UPDATED PROFILE
    const handleSave = async (e) => {

        e.preventDefault();

        setProfileError('');
        setSuccessMessage('');

        if (!formData.fullName.trim() || !formData.email.trim()) {
            setProfileError('Full name and email are required.');
            return;
        }

        const token = localStorage.getItem('hopsmartToken');

        if (!token) {
            setProfileError('Your session has expired. Please log in again.');
            return;
        }

        try {

            setSaving(true);

         const response = await fetch(`${API_BASE_URL}/api/auth/me`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify({
                    fullName: formData.fullName.trim(),
                    email: formData.email.trim(),
                    phone: formData.phone.trim()
                })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Unable to update your profile.');
            }

            // Update the profile displayed on the dashboard
            setUser(data.user);

            // Update the form with the saved information
            setFormData({
                fullName: data.user.fullName || '',
                email: data.user.email || '',
                phone: data.user.phone || ''
            });

            // Keep the locally stored customer information updated
            const storedUser = JSON.parse(
                localStorage.getItem('hopsmartUser') || '{}'
            );

            localStorage.setItem(
                'hopsmartUser',
                JSON.stringify({
                    ...storedUser,
                    ...data.user
                })
            );

            // Notify the navbar that customer information has changed
            window.dispatchEvent(new Event('hopsmart-auth-changed'));

            setIsEditing(false);
            setSuccessMessage('Your profile has been updated successfully!');

        } catch (error) {

            console.error('Profile update error:', error);
            setProfileError(error.message);

        } finally {
            setSaving(false);
        }
    };

    // LOADING SCREEN
    if (loading) {
        return (
            <main className="account-page">
                <div className="account-message">
                    <p>Loading your account...</p>
                </div>
            </main>
        );
    }

    // ERROR SCREEN
    if (error) {
        return (
            <main className="account-page">
                <div className="account-message">
                    <h2>Account unavailable</h2>
                    <p>{error}</p>

                    <Link to="/login" className="account-button">
                        Log In
                    </Link>
                </div>
            </main>
        );
    }

    return (

        <main className="account-page">

            <div className="account-container">

                {/* PAGE HEADING */}

                <div className="account-heading">
                    <p className="account-label">HOPSMART CUSTOMER AREA</p>
                    <h1>My Account</h1>
                    <p>Manage your profile and keep track of your orders.</p>
                </div>


                {/* CUSTOMER PROFILE */}

                <section className="account-profile">

                    <div className="account-avatar">
                        <UserRound size={35} />
                    </div>

                    <div className="account-profile-details">

                        <h2>Welcome, {user.fullName}</h2>
                        <p>{user.email}</p>
                        <p>{user.phone || 'No phone number added'}</p>

                    </div>

                    {!isEditing && (
                        <button
                            type="button"
                            className="account-edit-button"
                            onClick={handleEdit}
                        >
                            <Pencil size={17} />
                            Edit Profile
                        </button>
                    )}

                </section>


                {/* PROFILE UPDATE FORM */}

                {isEditing && (

                    <section className="account-edit-section">

                        <div className="account-section-heading">
                            <div>
                                <h2>Edit Your Profile</h2>
                                <p>Update your personal information below.</p>
                            </div>
                        </div>

                        {profileError && (
                            <p className="account-error-message">
                                {profileError}
                            </p>
                        )}

                        <form onSubmit={handleSave}>

                            <div className="account-form-group">
                                <label htmlFor="fullName">Full Name</label>

                                <input
                                    type="text"
                                    id="fullName"
                                    name="fullName"
                                    value={formData.fullName}
                                    onChange={handleChange}
                                    placeholder="Enter your full name"
                                    required
                                />
                            </div>

                            <div className="account-form-group">
                                <label htmlFor="email">Email Address</label>

                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="Enter your email"
                                    required
                                />
                            </div>

                            <div className="account-form-group">
                                <label htmlFor="phone">Phone Number</label>

                                <input
                                    type="tel"
                                    id="phone"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    placeholder="Enter your phone number"
                                />
                            </div>

                            <div className="account-form-actions">

                                <button
                                    type="submit"
                                    className="account-save-button"
                                    disabled={saving}
                                >
                                    <Save size={17} />
                                    {saving ? 'Saving...' : 'Save Changes'}
                                </button>

                                <button
                                    type="button"
                                    className="account-cancel-button"
                                    onClick={handleCancel}
                                    disabled={saving}
                                >
                                    <X size={17} />
                                    Cancel
                                </button>

                            </div>

                        </form>

                    </section>

                )}

                {successMessage && (
                    <p className="account-success-message">
                        {successMessage}
                    </p>
                )}


                {/* ACCOUNT STATISTICS */}

                <section className="account-stats">

                    <div className="account-stat-card">
                        <Package size={25} />

                        <div>
                            <h3>{orders.length}</h3>
                            <p>Total Orders</p>
                        </div>
                    </div>

                    <div className="account-stat-card">
                        <ShoppingBag size={25} />

                        <div>
                            <h3>
                                {formatPrice(
                                    orders.reduce(
                                        (total, order) =>
                                            total + Number(order.total),
                                        0
                                    )
                                )}
                            </h3>

                            <p>Total Order Value</p>
                        </div>
                    </div>

                </section>


                {/* ORDER HISTORY */}

                <section className="account-orders">

                    <div className="account-section-heading">

                        <div>
                            <h2>My Orders</h2>
                            <p>View your previous purchases and order details.</p>
                        </div>

                        <Link to="/shop">
                            Continue Shopping
                        </Link>

                    </div>


                    {orders.length === 0 ? (

                        <div className="account-empty-orders">

                            <Package size={45} />
                            <h3>No orders yet</h3>
                            <p>Your purchases will appear here.</p>

                            <Link to="/shop" className="account-button">
                                Start Shopping
                            </Link>

                        </div>

                    ) : (

                        <div className="account-order-list">

                            {orders.map((order) => (

                                <article
                                    className="account-order-card"
                                    key={order.id}
                                >

                                    <div className="account-order-header">

                                        <div>
                                            <span>ORDER REFERENCE</span>
                                            <h3>{order.reference}</h3>
                                        </div>

                                        <span className="account-order-status">
                                            {order.status || 'Pending'}
                                        </span>

                                    </div>


                                    <div className="account-order-info">

                                        <p>
                                            <CalendarDays size={16} />
                                            {new Date(order.orderDate).toLocaleDateString('en-NG')}
                                        </p>

                                        <p>
                                            <MapPin size={16} />
                                            {order.customer.city}, {order.customer.state}
                                        </p>

                                    </div>


                                    <div className="account-order-products">

                                        {order.items.map((item, index) => (

                                            <div
                                                className="account-order-product"
                                                key={`${order.id}-${item.id}-${index}`}
                                            >

                                                {item.image ? (

                                                    <img
                                                        src={item.image}
                                                        alt={item.name}
                                                    />

                                                ) : (

                                                    <div className="account-product-placeholder">
                                                        <Package size={22} />
                                                    </div>

                                                )}

                                                <div>
                                                    <h4>{item.name}</h4>
                                                    <p>Quantity: {item.quantity}</p>
                                                </div>

                                                <strong>
                                                    {formatPrice(item.price * item.quantity)}
                                                </strong>

                                            </div>

                                        ))}

                                    </div>


                                    <div className="account-order-footer">

                                        <div>
                                            <span>Payment Method</span>

                                            <p>
                                                {order.paymentMethod === 'pay-on-delivery'
                                                    ? 'Pay on Delivery'
                                                    : 'Bank Transfer'}
                                            </p>
                                        </div>

                                        <div className="account-order-total">
                                            <span>Order Total</span>

                                            <strong>
                                                {formatPrice(order.total)}
                                            </strong>
                                        </div>

                                    </div>

                                </article>

                            ))}

                        </div>

                    )}

                </section>

            </div>

        </main>

    );
};

export default Account;
