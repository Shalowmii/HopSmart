
import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import {
    ShoppingCart,
    Star,
    Check
} from 'lucide-react';

import { addToCart } from '../redux/cartSlice';
import API_BASE_URL from '../config/api';

const FeaturedProducts = () => {

    const dispatch = useDispatch();

    const cartItems = useSelector(
        state => state.cart.items
    );

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    // FETCH FEATURED PRODUCTS FROM BACKEND
    useEffect(() => {

        const fetchProducts = async () => {

            try {

                setLoading(true);
                setError('');

                const response = await fetch(
    `${API_BASE_URL}/api/products`
);

                if (!response.ok) {
                    throw new Error('Unable to fetch products.');
                }

                const data = await response.json();

                if (!data.success) {
                    throw new Error('Unable to load featured products.');
                }

                const formattedProducts = data.products.map(product => ({
                    ...product,
                    id: Number(product.id),
                    price: Number(product.price),
                    oldPrice: Number(product.old_price),
                    rating: Number(product.rating),
                    reviews: Number(product.review_count),
                    stock: Number(product.stock)
                }));

                setProducts(formattedProducts);

            } catch (err) {

                console.error('Featured products error:', err);

                setError('Unable to load featured products.');

            } finally {

                setLoading(false);

            }

        };

        fetchProducts();

    }, []);

    const formatPrice = (price) => {

        return new Intl.NumberFormat('en-NG', {
            style: 'currency',
            currency: 'NGN',
            maximumFractionDigits: 0
        }).format(price);

    };

    return (

        <section className="featured-section">

            {/* SECTION HEADING */}

            <div className="featured-heading">

                <div>

                    <p className="section-label">
                        HANDPICKED FOR YOU
                    </p>

                    <h2>Our Featured Products</h2>

                    <p className="featured-description">
                        Discover our collection of carefully
                        selected products at amazing prices.
                    </p>

                </div>

            </div>

            {/* LOADING STATE */}

            {loading && (

                <div className="featured-loading">
                    Loading featured products...
                </div>

            )}

            {/* ERROR STATE */}

            {!loading && error && (

                <div className="featured-error">

                    <p>{error}</p>

                    <button onClick={() => window.location.reload()}>
                        Try Again
                    </button>

                </div>

            )}

            {/* PRODUCT GRID */}

            {!loading && !error && (

                <div className="products-grid">

                    {products.slice(0, 4).map((product) => {

                        const cartProduct = cartItems.find(
                            item => item.id === product.id
                        );

                        return (

                            <div className="product-card" key={product.id}>

                                {/* PRODUCT IMAGE */}

                                <div className="product-image">

                                    <img
                                        src={product.image}
                                        alt={product.name}
                                    />

                                    {product.oldPrice > product.price && (
                                        <span className="discount-badge">
                                            SALE
                                        </span>
                                    )}

                                </div>

                                {/* PRODUCT DETAILS */}

                                <div className="product-details">

                                    <span className="product-category">
                                        {product.category}
                                    </span>

                                    <h3>{product.name}</h3>

                                    <p className="product-description">
                                        {product.description}
                                    </p>

                                    {/* RATINGS */}

                                    <div className="product-rating">

                                        <Star
                                            size={16}
                                            fill="#F5B50A"
                                            color="#F5B50A"
                                        />

                                        <strong>{product.rating}</strong>

                                        <span>
                                            ({product.reviews} reviews)
                                        </span>

                                    </div>

                                    {/* PRICES */}

                                    <div className="product-prices">

                                        <strong>
                                            {formatPrice(product.price)}
                                        </strong>

                                        {product.oldPrice > product.price && (
                                            <del>
                                                {formatPrice(product.oldPrice)}
                                            </del>
                                        )}

                                    </div>

                                    {/* ADD TO CART */}

                                    <button
                                        className={`add-cart-button ${
                                            cartProduct ? 'added' : ''
                                        }`}
                                        onClick={() => dispatch(addToCart(product))}
                                        disabled={product.stock === 0}
                                    >

                                        {product.stock === 0 ? (
                                            'Out of Stock'
                                        ) : cartProduct ? (
                                            <>
                                                <Check size={18} />
                                                Added ({cartProduct.quantity})
                                            </>
                                        ) : (
                                            <>
                                                <ShoppingCart size={18} />
                                                Add to Cart
                                            </>
                                        )}

                                    </button>

                                </div>

                            </div>

                        );

                    })}

                    {products.length === 0 && (
                        <p>No featured products available.</p>
                    )}

                </div>

            )}

        </section>

    );

};

export default FeaturedProducts;
