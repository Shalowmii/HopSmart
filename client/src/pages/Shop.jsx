
import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useSearchParams, Link } from 'react-router-dom';

import {
    Search,
    SlidersHorizontal,
    ShoppingCart,
    Star,
    Heart
} from 'lucide-react';

import { addToCart } from '../redux/cartSlice';

import {
    addToWishlist,
    removeFromWishlist
} from '../redux/wishlistSlice';
import API_BASE_URL from '../config/api';

const Shop = () => {

    const dispatch = useDispatch();

    const wishlistItems = useSelector(
        state => state.wishlist.items
    );

    // PRODUCTS FROM BACKEND
    const [products, setProducts] = useState([]);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    // FETCH PRODUCTS FROM POSTGRESQL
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
                    throw new Error('Something went wrong while loading products.');
                }

                // Convert PostgreSQL fields into frontend fields
                const formattedProducts = data.products.map(product => ({
                    ...product,
                    price: Number(product.price),
                    oldPrice: Number(product.old_price),
                    rating: Number(product.rating),
                    reviews: Number(product.review_count),
                    stock: Number(product.stock)
                }));

                setProducts(formattedProducts);

            } catch (err) {

                console.error('Products fetch error:', err);

                setError(
                    'Unable to load products. Please check your backend server.'
                );

            } finally {

                setLoading(false);

            }

        };

        fetchProducts();

    }, []);

    // WISHLIST FUNCTION
    const handleWishlist = (product) => {

        const alreadySaved = wishlistItems.some(
            item => item.id === product.id
        );

        if (alreadySaved) {

            dispatch(removeFromWishlist(product.id));

        } else {

            dispatch(addToWishlist(product));

        }

    };

    // SEARCH AND FILTER
    const [searchParams] = useSearchParams();

    const initialCategory = searchParams.get('category') || 'All';

    const [selectedCategory, setSelectedCategory] = useState(initialCategory);
    const [searchTerm, setSearchTerm] = useState('');
    const [sortBy, setSortBy] = useState('default');

    const categories = [
        'All',
        'Fashion',
        'Electronics',
        'Accessories',
        'Home & Living'
    ];

    let filteredProducts = products.filter((product) => {

        const matchesCategory =
            selectedCategory === 'All' ||
            product.category === selectedCategory;

        const matchesSearch =
            product.name.toLowerCase().includes(searchTerm.toLowerCase());

        return matchesCategory && matchesSearch;

    });

    // SORT PRODUCTS
    if (sortBy === 'low-high') {

        filteredProducts.sort((a, b) => a.price - b.price);

    }

    if (sortBy === 'high-low') {

        filteredProducts.sort((a, b) => b.price - a.price);

    }

    // FORMAT PRICE
    const formatPrice = (price) =>
        `₦${Number(price).toLocaleString('en-NG')}`;

    return (

        <main className="shop-page">

            <section className="shop-banner">

                <p className="section-label">
                    THE HOPSMART COLLECTION
                </p>

                <h1>Find Something You'll Love.</h1>

                <p>
                    Explore our collection of quality products
                    selected to make everyday shopping better.
                </p>

            </section>

            <section className="shop-container">

                <div className="shop-heading">

                    <div>

                        <p className="section-label">
                            OUR PRODUCTS
                        </p>

                        <h2>Explore Our Shop</h2>

                        <p>
                            {loading
                                ? 'Loading products...'
                                : `${filteredProducts.length} products found`}
                        </p>

                    </div>

                    <div className="shop-sort">

                        <SlidersHorizontal size={18} />

                        <select
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                        >
                            <option value="default">Default sorting</option>
                            <option value="low-high">Price: Low to High</option>
                            <option value="high-low">Price: High to Low</option>
                        </select>

                    </div>

                </div>

                <div className="shop-toolbar">

                    <div className="shop-categories">

                        {categories.map((category) => (

                            <button
                                key={category}
                                className={
                                    selectedCategory === category
                                        ? 'category-filter active'
                                        : 'category-filter'
                                }
                                onClick={() => setSelectedCategory(category)}
                            >
                                {category}
                            </button>

                        ))}

                    </div>

                    <div className="shop-search">

                        <Search size={19} />

                        <input
                            type="text"
                            placeholder="Search products..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />

                    </div>

                </div>

                {/* LOADING STATE */}

                {loading && (

                    <div className="shop-loading">
                        <p>Loading HopSmart products...</p>
                    </div>

                )}

                {/* ERROR STATE */}

                {!loading && error && (

                    <div className="shop-error">

                        <h3>Oops! Something went wrong.</h3>

                        <p>{error}</p>

                        <button onClick={() => window.location.reload()}>
                            Try Again
                        </button>

                    </div>

                )}

                {/* PRODUCTS */}

                {!loading && !error && (

                    <div className="shop-product-grid">

                        {filteredProducts.length > 0 ? (

                            filteredProducts.map((product) => (

                                <div className="product-card" key={product.id}>

                                    <div className="product-image-container">

                                        <Link
                                            to={`/product/${product.id}`}
                                            className="product-details-link"
                                        >

                                            <div className="product-image">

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

                                        </Link>

                                        <button
                                            className={`wishlist-button ${
                                                wishlistItems.some(
                                                    item => item.id === product.id
                                                )
                                                    ? 'active'
                                                    : ''
                                            }`}
                                            onClick={() => handleWishlist(product)}
                                            aria-label="Add or remove from wishlist"
                                        >

                                            <Heart
                                                size={20}
                                                fill={
                                                    wishlistItems.some(
                                                        item => item.id === product.id
                                                    )
                                                        ? 'currentColor'
                                                        : 'none'
                                                }
                                            />

                                        </button>

                                    </div>

                                    <div className="product-info">

                                        <p className="product-category">
                                            {product.category}
                                        </p>

                                        <Link
                                            to={`/product/${product.id}`}
                                            className="product-title-link"
                                        >
                                            <h3>{product.name}</h3>
                                        </Link>

                                        <p className="product-description">
                                            {product.description}
                                        </p>

                                        <div className="product-rating">

                                            <Star
                                                size={15}
                                                fill="#F5B301"
                                                color="#F5B301"
                                            />

                                            <span>{product.rating}</span>

                                            <small>
                                                ({product.reviews} reviews)
                                            </small>

                                        </div>

                                        <div className="product-price">

                                            <strong>
                                                {formatPrice(product.price)}
                                            </strong>

                                            <del>
                                                {formatPrice(product.oldPrice)}
                                            </del>

                                        </div>

                                        <button
                                            className="add-to-cart-button"
                                            onClick={() => dispatch(addToCart(product))}
                                            disabled={product.stock === 0}
                                        >

                                            <ShoppingCart size={17} />

                                            {product.stock > 0
                                                ? 'Add to Cart'
                                                : 'Out of Stock'}

                                        </button>

                                    </div>

                                </div>

                            ))

                        ) : (

                            <div className="no-products">

                                <h3>No products found</h3>

                                <p>
                                    Try another search or choose a different category.
                                </p>

                                <button
                                    onClick={() => {
                                        setSearchTerm('');
                                        setSelectedCategory('All');
                                    }}
                                >
                                    Clear Filters
                                </button>

                            </div>

                        )}

                    </div>

                )}

            </section>

        </main>

    );

};

export default Shop;
