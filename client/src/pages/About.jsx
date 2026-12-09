
import React from 'react';
import { Link } from 'react-router-dom';
import {
    ShoppingBag,
    Heart,
    ShieldCheck,
    Truck,
    ArrowRight,
    Target,
    Eye
} from 'lucide-react';

const About = () => {
    return (
        <main className="about-page">

            {/* HERO SECTION */}
            <section className="about-hero">
                <div className="about-hero-content">
                    <p className="about-label">GET TO KNOW US</p>

                    <h1>
                        Shopping made
                        <span> smarter.</span>
                    </h1>

                    <p>
                        Welcome to HopSmart — your destination for discovering
                        quality products, great value and a better online
                        shopping experience.
                    </p>

                    <Link to="/shop" className="about-cta">
                        Explore Our Store <ArrowRight size={18} />
                    </Link>
                </div>
            </section>


            {/* OUR STORY */}
            <section className="about-story">
                <div className="about-story-image">
                    <img
                        src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1000"
                        alt="Modern retail shopping environment"
                    />
                </div>

                <div className="about-story-content">
                    <p className="about-label">OUR STORY</p>

                    <h2>A better way to shop online.</h2>

                    <p>
                        HopSmart was created around a simple idea:
                        shopping should be convenient, enjoyable and
                        accessible.
                    </p>

                    <p>
                        We bring together a collection of products across
                        different categories, making it easier for customers
                        to discover items that fit their everyday needs
                        and personal style.
                    </p>

                    <p>
                        Our goal is to make every visit to HopSmart a
                        straightforward and satisfying shopping experience.
                    </p>
                </div>
            </section>


            {/* MISSION AND VISION */}
            <section className="about-purpose">

                <div className="about-purpose-card">
                    <Target size={35} />

                    <h3>Our Mission</h3>

                    <p>
                        To make online shopping simpler by connecting
                        customers with useful products through a convenient,
                        reliable and enjoyable shopping experience.
                    </p>
                </div>

                <div className="about-purpose-card">
                    <Eye size={35} />

                    <h3>Our Vision</h3>

                    <p>
                        To become a trusted shopping destination known
                        for convenience, customer satisfaction and
                        a thoughtfully curated product experience.
                    </p>
                </div>

            </section>


            {/* OUR VALUES */}
            <section className="about-values">

                <div className="about-section-heading">
                    <p className="about-label">WHY HOPSMART?</p>
                    <h2>What matters to us</h2>
                    <p>
                        The principles behind the experience we want
                        every customer to enjoy.
                    </p>
                </div>

                <div className="about-values-grid">

                    <div className="about-value-card">
                        <ShoppingBag size={30} />
                        <h3>Quality Selection</h3>
                        <p>
                            Products selected with everyday customer needs
                            in mind.
                        </p>
                    </div>

                    <div className="about-value-card">
                        <Heart size={30} />
                        <h3>Customer First</h3>
                        <p>
                            We believe every customer deserves a smooth
                            and welcoming experience.
                        </p>
                    </div>

                    <div className="about-value-card">
                        <ShieldCheck size={30} />
                        <h3>Trust and Confidence</h3>
                        <p>
                            We aim to make every shopping interaction
                            clear and dependable.
                        </p>
                    </div>

                    <div className="about-value-card">
                        <Truck size={30} />
                        <h3>Convenience</h3>
                        <p>
                            A simple shopping journey from discovering
                            products to placing an order.
                        </p>
                    </div>

                </div>
            </section>


            {/* FINAL CTA */}
            <section className="about-bottom-cta">
                <h2>Ready to discover something you love?</h2>

                <p>
                    Explore our collection and enjoy shopping with HopSmart.
                </p>

                <Link to="/shop" className="about-cta">
                    Start Shopping <ArrowRight size={18} />
                </Link>
            </section>

        </main>
    );
};

export default About;
