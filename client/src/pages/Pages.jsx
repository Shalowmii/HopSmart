
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
    ChevronDown,
    Truck,
    RefreshCcw,
    ShieldCheck,
    FileText,
    HelpCircle,
    ShoppingBag
} from 'lucide-react';

const faqs = [
    {
        question: 'How do I place an order?',
        answer: 'Browse our shop, select the products you want, add them to your cart and proceed to checkout. Enter your delivery information and select your preferred payment method to complete your order.'
    },
    {
        question: 'Do I need an account to shop?',
        answer: 'You can browse products without an account. Creating an account allows you to access your customer dashboard and view orders associated with your account.'
    },
    {
        question: 'How can I track my order?',
        answer: 'You can view orders placed while logged into your account through the My Account dashboard. For additional assistance, contact our support team.'
    },
    {
        question: 'What payment methods are available?',
        answer: 'HopSmart currently supports Pay on Delivery and Bank Transfer, where available during checkout.'
    },
    {
        question: 'Can I change or cancel an order?',
        answer: 'Please contact our support team as soon as possible if you need to change or cancel an order. Requests may depend on the order processing and delivery stage.'
    },
    {
        question: 'What should I do if I receive a damaged product?',
        answer: 'Contact our support team with your order reference and a description of the problem. Include photographs where possible so the issue can be reviewed.'
    }
];

const Pages = () => {

    const [openFAQ, setOpenFAQ] = useState(0);

    const sections = [
        { id: 'faq', label: 'FAQs', icon: HelpCircle },
        { id: 'shipping', label: 'Shipping', icon: Truck },
        { id: 'returns', label: 'Returns', icon: RefreshCcw },
        { id: 'privacy', label: 'Privacy', icon: ShieldCheck },
        { id: 'terms', label: 'Terms', icon: FileText }
    ];

    return (

        <main className="customer-info-page">

            {/* HERO */}

            <section className="customer-info-hero">

                <p className="customer-info-label">
                    HOPSMART CUSTOMER CARE
                </p>

                <h1>How can we help you?</h1>

                <p>
                    Find answers to common questions and learn more
                    about shopping with HopSmart.
                </p>

                <Link to="/contact" className="customer-info-contact">
                    Contact Our Team
                </Link>

            </section>


            {/* PAGE NAVIGATION */}

            <nav className="customer-info-nav">

                {sections.map((section) => {

                    const Icon = section.icon;

                    return (
                        <a
                            href={`#${section.id}`}
                            key={section.id}
                        >
                            <Icon size={17} />
                            {section.label}
                        </a>
                    );

                })}

            </nav>


            <div className="customer-info-content">

                {/* FREQUENTLY ASKED QUESTIONS */}

                <section id="faq" className="customer-info-section">

                    <div className="customer-info-heading">
                        <HelpCircle size={28} />

                        <div>
                            <span>NEED ANSWERS?</span>
                            <h2>Frequently Asked Questions</h2>
                            <p>
                                Find answers to some of the questions
                                customers commonly ask.
                            </p>
                        </div>
                    </div>


                    <div className="faq-list">

                        {faqs.map((faq, index) => (

                            <div
                                className={
                                    openFAQ === index
                                        ? 'faq-item faq-open'
                                        : 'faq-item'
                                }
                                key={index}
                            >

                                <button
                                    type="button"
                                    onClick={() =>
                                        setOpenFAQ(
                                            openFAQ === index ? null : index
                                        )
                                    }
                                    aria-expanded={openFAQ === index}
                                >

                                    <span>{faq.question}</span>

                                    <ChevronDown
                                        size={20}
                                        className={
                                            openFAQ === index
                                                ? 'faq-chevron rotated'
                                                : 'faq-chevron'
                                        }
                                    />

                                </button>

                                {openFAQ === index && (
                                    <div className="faq-answer">
                                        <p>{faq.answer}</p>
                                    </div>
                                )}

                            </div>

                        ))}

                    </div>

                </section>


                {/* SHIPPING POLICY */}

                <section id="shipping" className="customer-info-section">

                    <div className="customer-info-heading">
                        <Truck size={28} />

                        <div>
                            <span>DELIVERY INFORMATION</span>
                            <h2>Shipping and Delivery</h2>
                            <p>
                                Important information about receiving
                                your purchases.
                            </p>
                        </div>
                    </div>

                    <div className="policy-content">

                        <h3>Order Processing</h3>

                        <p>
                            After placing an order, please ensure that
                            your contact and delivery details are correct.
                            Orders are reviewed and processed before dispatch.
                        </p>

                        <h3>Delivery Details</h3>

                        <p>
                            Delivery availability and timelines may vary
                            depending on your location and the products
                            ordered. Any applicable delivery information
                            should be confirmed during the ordering process.
                        </p>

                        <h3>Receiving Your Order</h3>

                        <p>
                            Please provide an accurate delivery address
                            and an active phone number. Make sure someone
                            is available to receive the package when delivery
                            is arranged.
                        </p>

                        <h3>Need Delivery Assistance?</h3>

                        <p>
                            If you have questions about an order or delivery,
                            please contact our support team with your order
                            reference.
                        </p>

                        <Link to="/contact" className="policy-link">
                            Contact Support
                        </Link>

                    </div>

                </section>


                {/* RETURNS AND REFUNDS */}

                <section id="returns" className="customer-info-section">

                    <div className="customer-info-heading">
                        <RefreshCcw size={28} />

                        <div>
                            <span>SHOP WITH CONFIDENCE</span>
                            <h2>Returns and Refunds</h2>
                            <p>
                                What to do when something isn't right
                                with your purchase.
                            </p>
                        </div>
                    </div>

                    <div className="policy-content">

                        <h3>Reporting a Problem</h3>

                        <p>
                            If an item arrives damaged, defective or
                            different from what you ordered, contact
                            HopSmart support with your order reference
                            and details of the issue.
                        </p>

                        <h3>Condition of Products</h3>

                        <p>
                            Where a return is approved, customers may
                            be asked to provide the product in its
                            original condition, together with any
                            accessories or packaging supplied.
                        </p>

                        <h3>Return Requests</h3>

                        <p>
                            Return requests should be submitted promptly
                            after receiving an order. Each request will
                            be reviewed based on the nature of the issue
                            and the applicable store policy.
                        </p>

                        <h3>Refunds</h3>

                        <p>
                            Where a refund is approved, the customer
                            will be informed about the applicable
                            refund arrangement.
                        </p>

                        <Link to="/contact" className="policy-link">
                            Request Assistance
                        </Link>

                    </div>

                </section>


                {/* PRIVACY POLICY */}

                <section id="privacy" className="customer-info-section">

                    <div className="customer-info-heading">
                        <ShieldCheck size={28} />

                        <div>
                            <span>YOUR INFORMATION MATTERS</span>
                            <h2>Privacy Policy</h2>
                            <p>
                                How HopSmart handles customer information.
                            </p>
                        </div>
                    </div>

                    <div className="policy-content">

                        <h3>Information We Collect</h3>

                        <p>
                            When you create an account or place an order,
                            we may collect information such as your name,
                            email address, phone number and delivery
                            address.
                        </p>

                        <h3>How We Use Your Information</h3>

                        <p>
                            Customer information is used to manage accounts,
                            process orders, communicate about purchases
                            and provide customer support.
                        </p>

                        <h3>Account Security</h3>

                        <p>
                            HopSmart uses account authentication and
                            password hashing to help protect customer
                            accounts. Customers should keep their login
                            credentials private.
                        </p>

                        <h3>Information Sharing</h3>

                        <p>
                            Information may need to be shared with
                            relevant service providers where necessary
                            to process orders or provide services.
                        </p>

                        <h3>Your Choices</h3>

                        <p>
                            You can review and update certain account
                            details through your customer dashboard.
                            For privacy-related enquiries, contact us.
                        </p>

                    </div>

                </section>


                {/* TERMS AND CONDITIONS */}

                <section id="terms" className="customer-info-section">

                    <div className="customer-info-heading">
                        <FileText size={28} />

                        <div>
                            <span>PLEASE READ</span>
                            <h2>Terms and Conditions</h2>
                            <p>
                                Guidelines for using the HopSmart store.
                            </p>
                        </div>
                    </div>

                    <div className="policy-content">

                        <h3>Use of Our Website</h3>

                        <p>
                            By accessing HopSmart, you agree to use
                            the website responsibly and provide
                            accurate information when creating an
                            account or placing an order.
                        </p>

                        <h3>Product Information</h3>

                        <p>
                            We aim to provide accurate product
                            descriptions, images and prices. Product
                            availability and displayed information
                            may change.
                        </p>

                        <h3>Orders and Payments</h3>

                        <p>
                            Orders are subject to product availability
                            and confirmation. Customers are responsible
                            for ensuring that their checkout information
                            is accurate.
                        </p>

                        <h3>Account Responsibilities</h3>

                        <p>
                            Customers are responsible for maintaining
                            the confidentiality of their account
                            credentials and for activity carried out
                            through their accounts.
                        </p>

                        <h3>Changes to These Terms</h3>

                        <p>
                            HopSmart may update its website information
                            and policies when necessary. Updated terms
                            will be published on this page.
                        </p>

                    </div>

                </section>

            </div>


            {/* BOTTOM CTA */}

            <section className="customer-info-bottom">

                <ShoppingBag size={35} />

                <h2>Still have questions?</h2>

                <p>
                    Our team would be happy to help you.
                </p>

                <Link to="/contact">
                    Get in Touch
                </Link>

            </section>

        </main>

    );

};

export default Pages;
