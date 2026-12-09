import React from 'react';

import FeaturedProducts from '../components/FeaturedProducts';
import CategorySection from '../components/CategorySection';
import RecentlyViewed from '../components/RecentlyViewed';
import { ArrowRight, Truck, ShieldCheck, Headphones } from 'lucide-react';

import { Link } from 'react-router-dom';

const Home = () => {

    return (

        <main>
<RecentlyViewed />
            {/* HERO SECTION */}

            <section className="hero-section">

                <div className="hero-content">

                    <p className="hero-subtitle">
                        Welcome to HopSmart
                    </p>

                    <h1>
                        Shop Smart.
                        <br />
                        Live Better.
                    </h1>

                    <p className="hero-description">
                        Discover amazing products, enjoy incredible
                        deals and experience a smarter way to shop.
                        Everything you need, all in one place.
                    </p>

                    <Link to="/shop" className="explore-button">
                        Explore Now
                        <ArrowRight size={18} />
                    </Link>

                </div>

                <div className="hero-image">

                    <div className="hero-circle"></div>

                    <div className="hero-shopping-card">

                        <span>HOPSMART</span>

                        <ShoppingBagIcon />

                        <small>Your smart shopping destination</small>

                    </div>

                    <div className="floating-tag">
                        <strong>Smart Shopping!</strong>
                        <small>Great deals await you</small>
                    </div>

                </div>

            </section>


            {/* FEATURES SECTION */}

            <section className="features-section">

                <div className="feature-card">
                    <Truck size={35} />

                    <div>
                        <h3>Fast Delivery</h3>
                        <p>Get your orders delivered safely.</p>
                    </div>
                </div>

                <div className="feature-card">
                    <ShieldCheck size={35} />

                    <div>
                        <h3>Secure Shopping</h3>
                        <p>Shop confidently with us.</p>
                    </div>
                </div>

                <div className="feature-card">
                    <Headphones size={35} />

                    <div>
                        <h3>Customer Support</h3>
                        <p>We're always here to help.</p>
                    </div>
                </div>

            </section>


            {/* FEATURED PRODUCTS */}

            <FeaturedProducts />


            {/* PRODUCT CATEGORIES */}

            <CategorySection />


            {/* SHOP INTRODUCTION */}

            <section className="shop-intro">

                <p className="section-label">
                    YOUR SHOPPING JOURNEY STARTS HERE
                </p>

                <h2>Everything You Need, In One Place</h2>

                <p>
                    From everyday essentials to your favourite
                    gadgets and accessories, HopSmart makes
                    shopping simple, convenient and enjoyable.
                </p>

                <Link to="/shop" className="explore-button">
                    Start Shopping
                    <ArrowRight size={18} />
                </Link>

            </section>

        </main>

    );

};


// Simple shopping bag illustration

const ShoppingBagIcon = () => {

    return (
        <svg
            width="100"
            height="100"
            viewBox="0 0 100 100"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <path d="M20 35 H80 L85 85 H15 Z" />
            <path d="M35 35 V25 A15 15 0 0 1 65 25 V35" />
            <path d="M35 55 V60 M65 55 V60" />
        </svg>
    );

};

export default Home;