
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingBag } from 'lucide-react';


import {
    removeFromCart,
    updateQuantity,
    clearCart
} from '../redux/cartSlice';

const Cart = () => {

    const dispatch = useDispatch();

    const cartItems = useSelector((state) => state.cart.items);

    const formatPrice = (price) => {
        return `₦${price.toLocaleString('en-NG')}`;
    };

    const subtotal = cartItems.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    const totalItems = cartItems.reduce(
        (total, item) => total + item.quantity,
        0
    );

    // EMPTY CART

    if (cartItems.length === 0) {
        return (
            <main className="cart-page">

                <div className="empty-cart">

                    <ShoppingBag size={65} />

                    <h2>Your Cart is Empty</h2>

                    <p>
                        Looks like you haven't added anything to your cart yet.
                    </p>

                    <Link to="/shop" className="continue-shopping-button">
                        Start Shopping
                    </Link>

                </div>

            </main>
        );
    }

    return (

        <main className="cart-page">

            <div className="cart-container">

                <div className="cart-heading">

                    <div>
                        <h1>Shopping Cart</h1>

                        <p>
                            You have {totalItems} item(s) in your cart.
                        </p>
                    </div>

                    <button
                        className="clear-cart-button"
                        onClick={() => dispatch(clearCart())}
                    >
                        <Trash2 size={17} />
                        Clear Cart
                    </button>

                </div>


                <div className="cart-content">

                    {/* CART PRODUCTS */}

                    <div className="cart-items">

                        {cartItems.map((item) => (

                            <div className="cart-item" key={item.id}>

                                <img
                                    src={item.image}
                                    alt={item.name}
                                />

                                <div className="cart-item-details">

                                    <p className="cart-item-category">
                                        {item.category}
                                    </p>

                                    <h3>{item.name}</h3>

                                    <strong>
                                        {formatPrice(item.price)}
                                    </strong>

                                    <div className="cart-quantity">

                                        <button
                                            onClick={() =>
                                                dispatch(updateQuantity({
                                                    id: item.id,
                                                    quantity: item.quantity - 1
                                                }))
                                            }
                                            disabled={item.quantity <= 1}
                                        >
                                            <Minus size={15} />
                                        </button>

                                        <span>{item.quantity}</span>

                                        <button
                                            onClick={() =>
                                                dispatch(updateQuantity({
                                                    id: item.id,
                                                    quantity: item.quantity + 1
                                                }))
                                            }
                                            disabled={
                                                item.quantity >= item.stock
                                            }
                                        >
                                            <Plus size={15} />
                                        </button>

                                    </div>

                                </div>

                                <div className="cart-item-actions">

                                    <strong>
                                        {formatPrice(item.price * item.quantity)}
                                    </strong>

                                    <button
                                        className="remove-cart-item"
                                        onClick={() =>
                                            dispatch(removeFromCart(item.id))
                                        }
                                    >
                                        <Trash2 size={18} />
                                        Remove
                                    </button>

                                </div>

                            </div>

                        ))}

                    </div>


                    {/* CART SUMMARY */}

                    <aside className="cart-summary">

                        <h2>Order Summary</h2>

                        <div className="summary-row">
                            <span>Items</span>
                            <span>{totalItems}</span>
                        </div>

                        <div className="summary-row">
                            <span>Subtotal</span>
                            <span>{formatPrice(subtotal)}</span>
                        </div>

                        <div className="summary-row">
                            <span>Delivery</span>
                            <span>Calculated at checkout</span>
                        </div>

                        <div className="summary-divider"></div>

                        <div className="summary-total">
                            <strong>Total</strong>
                            <strong>{formatPrice(subtotal)}</strong>
                        </div>

                        <Link to="/checkout" className="checkout-button">
    Proceed to Checkout
</Link>

                        <Link to="/shop" className="back-to-shopping">
                            Continue Shopping
                        </Link>

                    </aside>

                </div>

            </div>

        </main>

    );
};

export default Cart;
