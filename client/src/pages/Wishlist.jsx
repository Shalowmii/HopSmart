
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { Heart, ShoppingCart, Trash2 } from 'lucide-react';

import {
    removeFromWishlist,
    clearWishlist
} from '../redux/wishlistSlice';

import { addToCart } from '../redux/cartSlice';

const Wishlist = () => {

    const dispatch = useDispatch();

    const wishlistItems = useSelector(
        state => state.wishlist.items
    );

    const handleAddToCart = (product) => {
        dispatch(addToCart(product));
    };

    return (
        <main className="wishlist-page">

            <div className="wishlist-container">

                <div className="wishlist-heading">
                    <div>
                        <p className="section-label">YOUR SAVED ITEMS</p>
                        <h1>My Wishlist</h1>
                        <p>
                            Keep track of the products you love.
                        </p>
                    </div>

                    {wishlistItems.length > 0 && (
                        <button
                            className="clear-wishlist-button"
                            onClick={() => dispatch(clearWishlist())}
                        >
                            <Trash2 size={17} />
                            Clear Wishlist
                        </button>
                    )}
                </div>

                {wishlistItems.length === 0 ? (

                    <div className="empty-wishlist">

                        <Heart size={55} />

                        <h2>Your wishlist is empty</h2>

                        <p>
                            You haven't saved any products yet.
                            Explore our store and find something you love!
                        </p>

                        <Link to="/shop" className="explore-button">
                            Explore Products
                        </Link>

                    </div>

                ) : (

                    <div className="wishlist-grid">

                        {wishlistItems.map(product => (

                            <div className="wishlist-card" key={product.id}>

                                <Link to={`/product/${product.id}`}>
                                    <img
                                        src={product.image}
                                        alt={product.name}
                                    />
                                </Link>

                                <div className="wishlist-card-content">

                                    <h3>
                                        <Link to={`/product/${product.id}`}>
                                            {product.name}
                                        </Link>
                                    </h3>

                                    <p className="wishlist-price">
                                        ₦{product.price.toLocaleString()}
                                    </p>

                                    <div className="wishlist-actions">

                                        <button
                                            className="wishlist-cart-button"
                                            onClick={() => handleAddToCart(product)}
                                        >
                                            <ShoppingCart size={17} />
                                            Add to Cart
                                        </button>

                                        <button
                                            className="wishlist-remove-button"
                                            onClick={() =>
                                                dispatch(removeFromWishlist(product.id))
                                            }
                                            aria-label={`Remove ${product.name} from wishlist`}
                                        >
                                            <Trash2 size={18} />
                                        </button>

                                    </div>

                                </div>

                            </div>

                        ))}

                    </div>

                )}

            </div>

        </main>
    );
};

export default Wishlist;
