
import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {

    return (

        <footer className="footer">

            <div className="footer-container">

                {/* COLUMN ONE */}
                <div className="footer-column">
                    <h3>Getting Started</h3>

                    <Link to="/about">About HopSmart</Link>
                    <Link to="/register">Create Account</Link>
                    <Link to="/shop">Start Shopping</Link>
                    <Link to="/contact">Help Centre</Link>
                </div>


                {/* COLUMN TWO */}
                <div className="footer-column">
                    <h3>Explore</h3>

                    <Link to="/shop">Our Products</Link>
                    <Link to="/blogs">Latest Blogs</Link>
                    <Link to="/pages">FAQs</Link>
                    <Link to="/pages">Special Offers</Link>
                </div>


                {/* COLUMN THREE */}
                <div className="footer-column">
                    <h3>Resources</h3>

                    <Link to="/pages">Shipping Information</Link>
                    <Link to="/pages">Returns & Refunds</Link>
                    <Link to="/pages">Privacy Policy</Link>
                    <Link to="/pages">Terms & Conditions</Link>
                </div>


                {/* COLUMN FOUR */}
                <div className="footer-column">
                    <h3>Community</h3>

                    <Link to="/contact">Contact Us</Link>
                    <Link to="/blogs">Our Community</Link>
                    <Link to="/contact">Customer Support</Link>
                    <Link to="/about">Our Story</Link>
                </div>

            </div>


            {/* COPYRIGHT */}
            <div className="footer-bottom">

                <p>
                    © 2026 All Rights Reserved by Ajibola Shalom
                </p>

            </div>

        </footer>

    );
};

export default Footer;
