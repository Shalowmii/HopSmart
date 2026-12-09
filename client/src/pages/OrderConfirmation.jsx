
import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
    CheckCircle,
    Package,
    MapPin,
    ShoppingBag
} from 'lucide-react';
import API_BASE_URL from '../config/api';

const OrderConfirmation = () => {

    const [searchParams] = useSearchParams();

    const reference = searchParams.get('reference');

    const [order, setOrder] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const formatPrice = (price) => {
        return `₦${Number(price).toLocaleString('en-NG')}`;
    };

    // FETCH SAVED ORDER FROM THE DATABASE
    useEffect(() => {

        const fetchOrder = async () => {

            if (!reference) {
                setError('No order reference was provided.');
                setLoading(false);
                return;
            }

            try {

                const response = await fetch(`${API_BASE_URL}/api/orders/${reference}`);

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(data.message || 'Unable to retrieve your order.');
                }

                setOrder(data.order);

            } catch (error) {

                console.error('Order retrieval error:', error);
                setError(error.message);

            } finally {
                setLoading(false);
            }
        };

        fetchOrder();

    }, [reference]);


    // LOADING STATE
    if (loading) {
        return (
            <main className="confirmation-page">
                <div className="confirmation-card">
                    <h2>Loading your order...</h2>
                    <p>Please wait while we retrieve your order details.</p>
                </div>
            </main>
        );
    }


    // ERROR STATE
    if (error || !order) {
        return (
            <main className="confirmation-page">
                <div className="confirmation-card">
                    <h2>Order Not Found</h2>

                    <p>
                        {error || 'We could not find this order.'}
                    </p>

                    <Link to="/shop" className="confirmation-button">
                        Return to Shop
                    </Link>
                </div>
            </main>
        );
    }


    return (

        <main className="confirmation-page">

            <div className="confirmation-card">

                <div className="confirmation-success-icon">
                    <CheckCircle size={65} />
                </div>

                <h1>Thank You for Your Order!</h1>

                <p className="confirmation-message">
                    Your order has been placed successfully.
                    We appreciate you shopping with HopSmart.
                </p>


                {/* ORDER REFERENCE */}

                <div className="order-reference">
                    <span>Order Reference</span>
                    <strong>{order.reference}</strong>
                </div>


                <div className="confirmation-divider"></div>


                {/* CUSTOMER DETAILS */}

                <section className="confirmation-section">

                    <h2>
                        <MapPin size={20} />
                        Delivery Information
                    </h2>

                    <p>
                        <strong>Name:</strong> {order.customer.fullName}
                    </p>

                    <p>
                        <strong>Email:</strong> {order.customer.email}
                    </p>

                    <p>
                        <strong>Phone:</strong> {order.customer.phone}
                    </p>

                    <p>
                        <strong>Address:</strong> {order.customer.address}
                    </p>

                    <p>
                        <strong>City:</strong> {order.customer.city}
                    </p>

                    <p>
                        <strong>State:</strong> {order.customer.state}
                    </p>

                </section>


                <div className="confirmation-divider"></div>


                {/* ORDER ITEMS */}

                <section className="confirmation-section">

                    <h2>
                        <Package size={20} />
                        Order Summary
                    </h2>

                    {order.items.map((item, index) => (

                        <div
                            className="confirmation-product"
                            key={`${item.id}-${index}`}
                        >

                            <img
                                src={item.image || '/placeholder.png'}
                                alt={item.name}
                            />

                            <div>
                                <h4>{item.name}</h4>
                                <p>Quantity: {item.quantity}</p>
                            </div>

                            <strong>
                                {formatPrice(item.price * item.quantity)}
                            </strong>

                        </div>

                    ))}


                    <div className="confirmation-total">
                        <span>Total Amount</span>
                        <strong>{formatPrice(order.total)}</strong>
                    </div>

                </section>


                <div className="confirmation-divider"></div>


                {/* PAYMENT DETAILS */}

                <section className="confirmation-section">

                    <h2>Payment Information</h2>

                    <p>
                        <strong>Payment Method:</strong>{' '}
                        {order.paymentMethod === 'pay-on-delivery'
                            ? 'Pay on Delivery'
                            : 'Bank Transfer'
                        }
                    </p>

                    <p>
                        <strong>Order Status:</strong> {order.status}
                    </p>

                    <p>
                        <strong>Order Date:</strong> {order.orderDate}
                    </p>

                </section>


                <Link to="/shop" className="confirmation-button">
                    <ShoppingBag size={18} />
                    Continue Shopping
                </Link>

            </div>

        </main>

    );
};

export default OrderConfirmation;
