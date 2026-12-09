
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
    ArrowRight,
    Search,
    CalendarDays,
    Clock
} from 'lucide-react';

const articles = [
    {
        id: 1,
        slug: 'smart-shopping-guide',
        title: 'The Ultimate Guide to Shopping Smarter Online',
        category: 'Shopping Tips',
        date: 'December 2, 2026',
        readTime: '5 min read',
        image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=900',
        excerpt: 'Discover practical ways to make better purchasing decisions, find value and enjoy a smoother online shopping experience.',
        content: [
            {
                heading: 'Know what you need before shopping',
                body: 'Before browsing an online store, take a moment to identify what you are looking for. Having a clear idea of your needs helps you stay focused and avoid unnecessary purchases.'
            },
            {
                heading: 'Compare your options',
                body: 'Take time to compare products, features and prices. Looking at different options can help you understand which product offers the best value for your needs.'
            },
            {
                heading: 'Pay attention to product information',
                body: 'Read product descriptions carefully. Check the specifications, available sizes, materials and other details before making a purchase.'
            },
            {
                heading: 'Plan your spending',
                body: 'Set a shopping budget and try to stick to it. A little planning can make online shopping more enjoyable and help you make thoughtful decisions.'
            }
        ]
    },
    {
        id: 2,
        slug: 'building-your-personal-style',
        title: 'Building Your Personal Style: A Simple Guide',
        category: 'Fashion',
        date: 'November 28, 2026',
        readTime: '4 min read',
        image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=900',
        excerpt: 'Learn how to develop a personal style that reflects your personality while making the most of your wardrobe.',
        content: [
            {
                heading: 'Understand what you enjoy wearing',
                body: 'Start with the clothes and outfits that make you feel comfortable and confident. Your personal style should reflect your preferences.'
            },
            {
                heading: 'Build around versatile pieces',
                body: 'Choose items that can work together in different combinations. Versatile clothing makes it easier to create several outfits.'
            },
            {
                heading: 'Experiment with accessories',
                body: 'Accessories can change the look of an outfit. Try different combinations until you find what feels right for you.'
            }
        ]
    },
    {
        id: 3,
        slug: 'choosing-the-right-gadgets',
        title: 'What to Consider Before Buying Your Next Gadget',
        category: 'Technology',
        date: 'November 24, 2026',
        readTime: '6 min read',
        image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=900',
        excerpt: 'From essential features to everyday usability, here are things to consider before choosing your next electronic device.',
        content: [
            {
                heading: 'Identify your everyday needs',
                body: 'Think about what you want the gadget to help you accomplish. Your intended use should guide your choice.'
            },
            {
                heading: 'Consider the important features',
                body: 'Look beyond appearance. Consider performance, battery life, compatibility, storage and other features that matter for your intended use.'
            },
            {
                heading: 'Think about long-term value',
                body: 'A good purchase is one that continues to meet your needs over time. Consider durability, maintenance and the overall value of the device.'
            }
        ]
    },
    {
        id: 4,
        slug: 'simple-home-improvement-ideas',
        title: 'Simple Ways to Make Your Living Space Feel Better',
        category: 'Lifestyle',
        date: 'November 20, 2026',
        readTime: '4 min read',
        image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=900',
        excerpt: 'Small changes can make a difference. Explore simple ideas for creating a more comfortable and organised home.',
        content: [
            {
                heading: 'Keep your space organised',
                body: 'Start by organising the items you use regularly. A tidy environment can make everyday activities easier.'
            },
            {
                heading: 'Use lighting thoughtfully',
                body: 'Lighting can influence how a room feels. Consider different light sources for relaxation, reading and everyday activities.'
            },
            {
                heading: 'Add personal touches',
                body: 'Decorative pieces, plants and meaningful objects can help make a space feel more personal and welcoming.'
            }
        ]
    },
    {
        id: 5,
        slug: 'getting-more-from-your-shopping-budget',
        title: 'How to Get More from Your Shopping Budget',
        category: 'Shopping Tips',
        date: 'November 16, 2026',
        readTime: '5 min read',
        image: 'https://images.unsplash.com/photo-1556740738-b6a63e27c4df?w=900',
        excerpt: 'Simple planning habits that can help you manage your shopping budget and prioritise the things you need.',
        content: [
            {
                heading: 'Make a shopping list',
                body: 'Write down the things you need before shopping. This can help you prioritise purchases and reduce impulse buying.'
            },
            {
                heading: 'Set priorities',
                body: 'Separate essential purchases from items you can buy later. This makes it easier to manage your available budget.'
            },
            {
                heading: 'Review your spending',
                body: 'Keep track of what you spend so you can understand your shopping habits and plan future purchases.'
            }
        ]
    },
    {
        id: 6,
        slug: 'making-online-shopping-easier',
        title: 'Making Your Online Shopping Experience Easier',
        category: 'Lifestyle',
        date: 'November 12, 2026',
        readTime: '3 min read',
        image: 'https://images.unsplash.com/photo-1556740758-90de374c12ad?w=900',
        excerpt: 'A few simple habits can make browsing, comparing and ordering products more convenient.',
        content: [
            {
                heading: 'Browse by category',
                body: 'Using product categories can help you find relevant items without having to browse everything in the store.'
            },
            {
                heading: 'Review your cart',
                body: 'Before checkout, review your selected products and quantities to make sure your order is correct.'
            },
            {
                heading: 'Keep your details accurate',
                body: 'Ensure your contact and delivery information is correct when placing an order.'
            }
        ]
    }
];

const categories = [
    'All',
    'Shopping Tips',
    'Fashion',
    'Technology',
    'Lifestyle'
];

const Blog = () => {

    const [activeCategory, setActiveCategory] = useState('All');
    const [searchTerm, setSearchTerm] = useState('');

    const filteredArticles = articles.filter((article) => {

        const matchesCategory =
            activeCategory === 'All' ||
            article.category === activeCategory;

        const matchesSearch =
            article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            article.excerpt.toLowerCase().includes(searchTerm.toLowerCase());

        return matchesCategory && matchesSearch;
    });

    const featuredArticle = articles[0];

    return (
        <main className="blog-page">

            {/* BLOG HERO */}

            <section className="blog-hero">
                <div>
                    <p className="blog-label">THE HOPSMART JOURNAL</p>

                    <h1>
                        Ideas, inspiration
                        <br />
                        <span>and smarter living.</span>
                    </h1>

                    <p>
                        Discover shopping tips, style inspiration,
                        technology guides and everyday ideas.
                    </p>
                </div>
            </section>


            {/* FEATURED ARTICLE */}

            <section className="blog-featured-section">

                <div className="blog-section-heading">
                    <div>
                        <p className="blog-label">EDITOR'S PICK</p>
                        <h2>Featured Article</h2>
                    </div>
                </div>

                <article className="blog-featured-card">

                    <div className="blog-featured-image">
                        <img
                            src={featuredArticle.image}
                            alt={featuredArticle.title}
                        />
                    </div>

                    <div className="blog-featured-content">

                        <span className="blog-category">
                            {featuredArticle.category}
                        </span>

                        <h2>{featuredArticle.title}</h2>

                        <p>{featuredArticle.excerpt}</p>

                        <div className="blog-meta">
                            <span>
                                <CalendarDays size={15} />
                                {featuredArticle.date}
                            </span>

                            <span>
                                <Clock size={15} />
                                {featuredArticle.readTime}
                            </span>
                        </div>

                        <Link
                            to={`/blogs/${featuredArticle.slug}`}
                            className="blog-read-button"
                        >
                            Read Article <ArrowRight size={17} />
                        </Link>

                    </div>

                </article>

            </section>


            {/* ALL ARTICLES */}

            <section className="blog-listing-section">

                <div className="blog-section-heading">
                    <div>
                        <p className="blog-label">EXPLORE OUR ARTICLES</p>
                        <h2>Latest from HopSmart</h2>
                    </div>
                </div>


                {/* SEARCH */}

                <div className="blog-search">
                    <Search size={20} />

                    <input
                        type="text"
                        placeholder="Search articles..."
                        value={searchTerm}
                        onChange={(event) => setSearchTerm(event.target.value)}
                    />
                </div>


                {/* CATEGORY FILTERS */}

                <div className="blog-categories">

                    {categories.map((category) => (

                        <button
                            key={category}
                            type="button"
                            className={
                                activeCategory === category
                                    ? 'blog-category-button active'
                                    : 'blog-category-button'
                            }
                            onClick={() => setActiveCategory(category)}
                        >
                            {category}
                        </button>

                    ))}

                </div>


                {/* ARTICLE GRID */}

                {filteredArticles.length > 0 ? (

                    <div className="blog-grid">

                        {filteredArticles.map((article) => (

                            <article className="blog-card" key={article.id}>

                                <Link
                                    to={`/blogs/${article.slug}`}
                                    className="blog-card-image"
                                >
                                    <img
                                        src={article.image}
                                        alt={article.title}
                                    />
                                </Link>

                                <div className="blog-card-content">

                                    <span className="blog-category">
                                        {article.category}
                                    </span>

                                    <h3>
                                        <Link to={`/blogs/${article.slug}`}>
                                            {article.title}
                                        </Link>
                                    </h3>

                                    <p>{article.excerpt}</p>

                                    <div className="blog-meta">
                                        <span>
                                            <CalendarDays size={14} />
                                            {article.date}
                                        </span>

                                        <span>
                                            <Clock size={14} />
                                            {article.readTime}
                                        </span>
                                    </div>

                                    <Link
                                        to={`/blogs/${article.slug}`}
                                        className="blog-card-link"
                                    >
                                        Read Article <ArrowRight size={16} />
                                    </Link>

                                </div>

                            </article>

                        ))}

                    </div>

                ) : (

                    <div className="blog-empty">
                        <h3>No articles found</h3>
                        <p>Try another search term or category.</p>

                        <button
                            onClick={() => {
                                setSearchTerm('');
                                setActiveCategory('All');
                            }}
                        >
                            Clear Filters
                        </button>
                    </div>

                )}

            </section>

        </main>
    );
};


// INDIVIDUAL BLOG ARTICLE PAGE

export const BlogPost = ({ articles: articleList = articles }) => {

    const { pathname } = window.location;
    const slug = pathname.split('/').filter(Boolean).pop();

    const article = articleList.find((item) => item.slug === slug);

    if (!article) {
        return (
            <main className="blog-not-found">
                <h1>Article not found</h1>
                <p>Sorry, this article could not be found.</p>
                <Link to="/blogs">Back to Blog</Link>
            </main>
        );
    }

    return (

        <main className="blog-post-page">

            <div className="blog-post-container">

                <Link to="/blogs" className="blog-back-link">
                    ← Back to all articles
                </Link>

                <div className="blog-post-heading">

                    <span className="blog-category">
                        {article.category}
                    </span>

                    <h1>{article.title}</h1>

                    <p>{article.excerpt}</p>

                    <div className="blog-meta">
                        <span>
                            <CalendarDays size={16} />
                            {article.date}
                        </span>

                        <span>
                            <Clock size={16} />
                            {article.readTime}
                        </span>
                    </div>

                </div>

                <img
                    className="blog-post-cover"
                    src={article.image}
                    alt={article.title}
                />

                <div className="blog-post-content">

                    {article.content.map((section, index) => (

                        <section key={index}>
                            <h2>{section.heading}</h2>
                            <p>{section.body}</p>
                        </section>

                    ))}

                </div>

                <div className="blog-post-bottom">
                    <h2>Enjoyed this article?</h2>
                    <p>Discover more ideas and inspiration from HopSmart.</p>

                    <Link to="/blogs" className="blog-read-button">
                        Explore More Articles <ArrowRight size={17} />
                    </Link>
                </div>

            </div>

        </main>
    );
};

export default Blog;
