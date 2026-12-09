
import React, { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { useParams, Link } from 'react-router-dom';

import {
    ShoppingCart,
    Star,
    ArrowLeft,
    Plus,
    Minus
} from 'lucide-react';

import { addToCart } from '../redux/cartSlice';
import { addRecentlyViewed } from '../redux/recentlyViewedSlice';
import API_BASE_URL from '../config/api';

const ProductDetails = () => {

    const { id } = useParams();
    const dispatch = useDispatch();

    const [product, setProduct] = useState(null);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const [quantity, setQuantity] = useState(1);

    // REVIEW FORM STATES
    const [reviewName, setReviewName] = useState('');
    const [reviewComment, setReviewComment] = useState('');
    const [reviewRating, setReviewRating] = useState(5);
    const [reviews, setReviews] = useState([]);
    const [reviewMessage, setReviewMessage] = useState('');

    // FETCH SELECTED PRODUCT FROM POSTGRESQL
    useEffect(() => {

        const fetchProduct = async () => {

            try {

                setLoading(true);
                setError('');
                setProduct(null);

                const response = await fetch(`${API_BASE_URL}/api/products/${id}`);

                const data = await response.json();

                if (!response.ok || !data.success) {
                    throw new Error(
                        data.message || 'Unable to load this product.'
                    );
                }

                const databaseProduct = data.product;

                // Convert database fields to frontend fields
                const formattedProduct = {
                    ...databaseProduct,
                    id: Number(databaseProduct.id),
                    price: Number(databaseProduct.price),
                    oldPrice: Number(databaseProduct.old_price),
                    rating: Number(databaseProduct.rating),
                    reviews: Number(databaseProduct.review_count),
                    stock: Number(databaseProduct.stock)
                };

                setProduct(formattedProduct);
                setQuantity(1);

            } catch (err) {

                console.error('Product fetch error:', err);
                setError(err.message || 'Unable to load this product.');

            } finally {

                setLoading(false);

            }

        };

        fetchProduct();

    }, [id]);

    // ADD PRODUCT TO RECENTLY VIEWED
    useEffect(() => {

        if (product) {
            dispatch(addRecentlyViewed(product));
        }

    }, [product, dispatch]);

    const formatPrice = (price) => {
        return `₦${Number(price).toLocaleString('en-NG')}`;
    };

    // LOADING STATE
    if (loading) {
        return (
            <main className="product-not-found">
                <p>Loading product details...</p>
            </main>
        );
    }

    // ERROR STATE
    if (error) {
        return (
            <main className="product-not-found">
                <h2>Unable to Load Product</h2>
                <p>{error}</p>

                <Link to="/shop">
                    Back to Shop
                </Link>
            </main>
        );
    }

    // PRODUCT NOT FOUND
    if (!product) {
        return (
            <main className="product-not-found">
                <h2>Product Not Found</h2>
                <p>Sorry, we couldn't find this product.</p>

                <Link to="/shop">
                    Back to Shop
                </Link>
            </main>
        );
    }

    // ADD TO CART
    const handleAddToCart = () => {

        dispatch(addToCart({
            ...product,
            quantity: quantity
        }));

    };

    // CALCULATE UPDATED RATING
    const totalReviews = product.reviews + reviews.length;

    const newRatingTotal = reviews.reduce(
        (total, review) => total + review.rating,
        0
    );

    const averageRating = reviews.length > 0
        ? (
            (product.rating * product.reviews + newRatingTotal) /
            totalReviews
        ).toFixed(1)
        : product.rating;

    // SUBMIT REVIEW
    const handleReviewSubmit = (event) => {

        event.preventDefault();

        if (!reviewName.trim() || !reviewComment.trim()) {
            setReviewMessage('Please fill in your name and review.');
            return;
        }

        const newReview = {
            id: Date.now(),
            name: reviewName.trim(),
            comment: reviewComment.trim(),
            rating: reviewRating,
            date: new Date().toLocaleDateString()
        };

        setReviews(previousReviews => [
            newReview,
            ...previousReviews
        ]);

        setReviewName('');
        setReviewComment('');
        setReviewRating(5);
        setReviewMessage('Thank you! Your review has been submitted.');

    };

    return (

        <main className="product-details-page">

            <div className="product-details-container">

                <Link to="/shop" className="back-to-shop">
                    <ArrowLeft size={18} />
                    Back to Shop
                </Link>

                <div className="product-details-content">

                    {/* PRODUCT IMAGE */}

                    <div className="product-details-image">

                        <img
                            src={product.image}
                            alt={product.name}
                        />

                        {product.oldPrice > product.price && (
                            <span className="discount-tag">
                                SALE
                            </span>
                        )}

                    </div>

                    {/* PRODUCT INFORMATION */}

                    <div className="product-details-info">

                        <p className="product-details-category">
                            {product.category}
                        </p>

                        <h1>{product.name}</h1>

                        <div className="product-details-rating">

                            <Star
                                size={18}
                                fill="#f5b301"
                                color="#f5b301"
                            />

                            <span>{averageRating}</span>

                            <span>
                                ({totalReviews} reviews)
                            </span>

                        </div>

                        <div className="product-details-price">

                            <strong>
                                {formatPrice(product.price)}
                            </strong>

                            {product.oldPrice > product.price && (
                                <del>
                                    {formatPrice(product.oldPrice)}
                                </del>
                            )}

                        </div>

                        <p className="product-details-description">
                            {product.description}
                        </p>

                        <p className="product-stock">
                            {product.stock > 0
                                ? `${product.stock} items available`
                                : 'Out of stock'
                            }
                        </p>

                        {/* QUANTITY SELECTOR */}

                        <div className="quantity-section">

                            <span>Quantity:</span>

                            <div className="quantity-selector">

                                <button
                                    onClick={() =>
                                        setQuantity(previous =>
                                            Math.max(1, previous - 1)
                                        )
                                    }
                                    disabled={quantity <= 1}
                                >
                                    <Minus size={16} />
                                </button>

                                <span>{quantity}</span>

                                <button
                                    onClick={() =>
                                        setQuantity(previous =>
                                            Math.min(
                                                product.stock,
                                                previous + 1
                                            )
                                        )
                                    }
                                    disabled={quantity >= product.stock}
                                >
                                    <Plus size={16} />
                                </button>

                            </div>

                        </div>

                        {/* ADD TO CART */}

                        <button
                            className="add-to-cart-button details-add-to-cart"
                            onClick={handleAddToCart}
                            disabled={product.stock < 1}
                        >
                            <ShoppingCart size={18} />

                            {product.stock > 0
                                ? 'Add to Cart'
                                : 'Out of Stock'
                            }
                        </button>

                    </div>

                </div>

                {/* CUSTOMER REVIEWS */}

                <section className="reviews-section">

                    <div className="reviews-heading">

                        <p className="section-label">
                            CUSTOMER FEEDBACK
                        </p>

                        <h2>Customer Reviews</h2>

                        <div className="reviews-average">

                            <Star
                                size={22}
                                fill="#f5b301"
                                color="#f5b301"
                            />

                            <strong>{averageRating} / 5</strong>

                            <span>
                                Based on {totalReviews} ratings
                            </span>

                        </div>

                    </div>

                    {/* REVIEW FORM */}

                    <div className="review-form-container">

                        <h3>Write a Review</h3>

                        <form onSubmit={handleReviewSubmit}>

                            <div className="review-input-group">

                                <label>Your Name</label>

                                <input
                                    type="text"
                                    placeholder="Enter your name"
                                    value={reviewName}
                                    onChange={event =>
                                        setReviewName(event.target.value)
                                    }
                                />

                            </div>

                            <div className="review-input-group">

                                <label>Your Rating</label>

                                <div className="review-star-selector">

                                    {[1, 2, 3, 4, 5].map(star => (

                                        <button
                                            key={star}
                                            type="button"
                                            onClick={() =>
                                                setReviewRating(star)
                                            }
                                            aria-label={`Rate ${star} stars`}
                                        >
                                            <Star
                                                size={27}
                                                fill={
                                                    star <= reviewRating
                                                        ? '#f5b301'
                                                        : 'none'
                                                }
                                                color={
                                                    star <= reviewRating
                                                        ? '#f5b301'
                                                        : '#bbb'
                                                }
                                            />
                                        </button>

                                    ))}

                                </div>

                            </div>

                            <div className="review-input-group">

                                <label>Your Review</label>

                                <textarea
                                    rows="5"
                                    placeholder="Tell us what you think about this product..."
                                    value={reviewComment}
                                    onChange={event =>
                                        setReviewComment(event.target.value)
                                    }
                                />

                            </div>

                            {reviewMessage && (
                                <p className="review-message" role="status">
                                    {reviewMessage}
                                </p>
                            )}

                            <button
                                type="submit"
                                className="submit-review-button"
                            >
                                Submit Review
                            </button>

                        </form>

                    </div>

                    {/* CUSTOMER REVIEW LIST */}

                    <div className="customer-review-list">

                        <h3>Recent Reviews</h3>

                        {reviews.length === 0 ? (

                            <p className="no-reviews">
                                No written reviews yet. Be the first to
                                share your experience!
                            </p>

                        ) : (

                            reviews.map(review => (

                                <div
                                    className="customer-review"
                                    key={review.id}
                                >

                                    <div className="customer-review-top">

                                        <div>
                                            <h4>{review.name}</h4>
                                            <span>{review.date}</span>
                                        </div>

                                        <div className="customer-review-stars">

                                            {[1, 2, 3, 4, 5].map(star => (

                                                <Star
                                                    key={star}
                                                    size={16}
                                                    fill={
                                                        star <= review.rating
                                                            ? '#f5b301'
                                                            : 'none'
                                                    }
                                                    color={
                                                        star <= review.rating
                                                            ? '#f5b301'
                                                            : '#bbb'
                                                    }
                                                />

                                            ))}

                                        </div>

                                    </div>

                                    <p>{review.comment}</p>

                                </div>

                            ))

                        )}

                    </div>

                </section>

            </div>

        </main>

    );

};

export default ProductDetails;
