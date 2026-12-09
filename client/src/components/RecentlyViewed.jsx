
import React from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { ArrowRight, Star } from 'lucide-react';

const RecentlyViewed = () => {

    const recentlyViewed = useSelector(
        state => state.recentlyViewed.items
    );

    if (recentlyViewed.length === 0) {
        return null;
    }

    return (

        <section className="recently-viewed-section">

            <div className="recently-viewed-heading">

                <div>
                    <p className="section-label">
                        YOUR BROWSING HISTORY
                    </p>

                    <h2>Recently Viewed</h2>

                    <p>Pick up where you left off.</p>
                </div>

                <Link to="/shop" className="recently-viewed-link">
                    Explore Shop <ArrowRight size={17} />
                </Link>

            </div>

            <div className="recently-viewed-grid">

                {recentlyViewed.slice(0, 4).map(product => (

                    <Link
                        to={`/product/${product.id}`}
                        className="recently-viewed-card"
                        key={product.id}
                    >

                        <img
                            src={product.image}
                            alt={product.name}
                        />

                        <div className="recently-viewed-info">

                            <h3>{product.name}</h3>

                            <div className="recently-viewed-rating">
                                <Star
                                    size={15}
                                    fill="#f5b301"
                                    color="#f5b301"
                                />

                                <span>{product.rating}</span>
                            </div>

                            <strong>
                                ₦{product.price.toLocaleString('en-NG')}
                            </strong>

                        </div>

                    </Link>

                ))}

            </div>

        </section>

    );
};

export default RecentlyViewed;
