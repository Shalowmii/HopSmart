
import React, { useState } from 'react';
import {
    Mail,
    MessageCircle,
    Send,
    Clock,
    MapPin
} from 'lucide-react';
import API_BASE_URL from '../config/api';

const Contact = () => {

    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        subject: '',
        message: ''
    });

    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState('');
    const [error, setError] = useState('');

    // HANDLE INPUT CHANGES
    const handleChange = (event) => {

        const { name, value } = event.target;

        setFormData((previousData) => ({
            ...previousData,
            [name]: value
        }));

    };

    // SUBMIT CONTACT FORM
    const handleSubmit = async (event) => {

        event.preventDefault();

        setLoading(true);
        setSuccess('');
        setError('');

        try {

            const response = await fetch(
    `${API_BASE_URL}/api/contact`,
                {
                    method: 'POST',

                    headers: {
                        'Content-Type': 'application/json'
                    },

                    body: JSON.stringify(formData)
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || 'Unable to send your message.'
                );
            }

            setSuccess(data.message);

            // Clear the form after successful submission
            setFormData({
                fullName: '',
                email: '',
                subject: '',
                message: ''
            });

        } catch (error) {

            console.error('Contact submission error:', error);
            setError(error.message);

        } finally {
            setLoading(false);
        }

    };

    return (

        <main className="contact-page">

            {/* HERO */}

            <section className="contact-hero">

                <p className="contact-label">WE'RE HERE TO HELP</p>

                <h1>Let's start a conversation.</h1>

                <p>
                    Have a question, suggestion or need assistance?
                    We'd love to hear from you.
                </p>

            </section>


            {/* CONTACT CONTENT */}

            <section className="contact-container">

                {/* CONTACT INFORMATION */}

                <div className="contact-information">

                    <p className="contact-label">GET IN TOUCH</p>

                    <h2>We'd love to hear from you.</h2>

                    <p className="contact-description">
                        Whether you need help with an order, have a
                        question about a product or simply want to
                        share feedback, send us a message.
                    </p>

                    <div className="contact-info-item">
                        <div className="contact-info-icon">
                            <Mail size={22} />
                        </div>

                        <div>
                            <h3>Email Support</h3>
                            <p>Send us a message using the contact form.</p>
                        </div>
                    </div>

                    <div className="contact-info-item">
                        <div className="contact-info-icon">
                            <MessageCircle size={22} />
                        </div>

                        <div>
                            <h3>Customer Enquiries</h3>
                            <p>
                                We're happy to hear your questions,
                                suggestions and feedback.
                            </p>
                        </div>
                    </div>

                    <div className="contact-info-item">
                        <div className="contact-info-icon">
                            <Clock size={22} />
                        </div>

                        <div>
                            <h3>Response Time</h3>
                            <p>
                                We'll aim to respond to your enquiry
                                as soon as possible.
                            </p>
                        </div>
                    </div>

                </div>


                {/* CONTACT FORM */}

                <div className="contact-form-card">

                    <h2>Send us a message</h2>

                    <p>Fill in the form below and we'll receive your enquiry.</p>

                    {success && (
                        <div className="contact-success">
                            {success}
                        </div>
                    )}

                    {error && (
                        <div className="contact-error">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit}>

                        <div className="contact-form-group">
                            <label htmlFor="fullName">Full Name</label>

                            <input
                                type="text"
                                id="fullName"
                                name="fullName"
                                value={formData.fullName}
                                onChange={handleChange}
                                placeholder="Enter your full name"
                                required
                                maxLength={150}
                            />
                        </div>


                        <div className="contact-form-group">
                            <label htmlFor="email">Email Address</label>

                            <input
                                type="email"
                                id="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="Enter your email address"
                                required
                                maxLength={150}
                            />
                        </div>


                        <div className="contact-form-group">
                            <label htmlFor="subject">Subject</label>

                            <input
                                type="text"
                                id="subject"
                                name="subject"
                                value={formData.subject}
                                onChange={handleChange}
                                placeholder="What is your message about?"
                                required
                                maxLength={200}
                            />
                        </div>


                        <div className="contact-form-group">
                            <label htmlFor="message">Your Message</label>

                            <textarea
                                id="message"
                                name="message"
                                value={formData.message}
                                onChange={handleChange}
                                placeholder="Write your message here..."
                                rows="6"
                                required
                            />
                        </div>


                        <button
                            type="submit"
                            className="contact-submit-button"
                            disabled={loading}
                        >
                            <Send size={17} />

                            {loading ? 'Sending...' : 'Send Message'}
                        </button>

                    </form>

                </div>

            </section>

        </main>

    );

};

export default Contact;
