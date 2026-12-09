
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

const categories = [
    {
        id: 1,
        name: 'Fashion',
        description: 'Style that speaks for you',
        image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600'
    },
    {
        id: 2,
        name: 'Electronics',
        description: 'Technology made simple',
        image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=600'
    },
    {
        id: 3,
        name: 'Accessories',
        description: 'Complete your everyday look',
        image: 'https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=600'
    },
    {
        id: 4,
        name: 'Home & Living',
        description: 'Make yourself at home',
        image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=600'
    }
];

const CategorySection = () => {

    return (
        <section className="category-section">

            <div className="category-heading">
                <p className="section-label">EXPLORE HOPSMART</p>
                <h2>Shop By Category</h2>
                <p>
                    Find exactly what you need from our
                    carefully selected collections.
                </p>
            </div>

            <div className="category-grid">

                {categories.map((category) => (

                    <Link
                        to={`/shop?category=${encodeURIComponent(category.name)}`}
                        className="category-card"
                        key={category.id}
                    >

                        <img
                            src={category.image}
                            alt={category.name}
                        />

                        <div className="category-overlay">

                            <div>
                                <h3>{category.name}</h3>
                                <p>{category.description}</p>
                            </div>

                            <span className="category-arrow">
                                <ArrowUpRight size={20} />
                            </span>

                        </div>

                    </Link>

                ))}

            </div>

        </section>
    );
};

export default CategorySection;
