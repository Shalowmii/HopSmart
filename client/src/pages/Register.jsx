
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UserPlus, Eye, EyeOff } from 'lucide-react';
import API_BASE_URL from '../config/api';

const Register = () => {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        phone: '',
        password: '',
        confirmPassword: ''
    });

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (event) => {
        setFormData({
            ...formData,
            [event.target.name]: event.target.value
        });

        setMessage('');
    };

    const handleSubmit = async (event) => {

        event.preventDefault();

        if (formData.password !== formData.confirmPassword) {
            setMessage('Your passwords do not match.');
            return;
        }

        if (formData.password.length < 8) {
            setMessage('Your password must contain at least 8 characters.');
            return;
        }

        setLoading(true);
        setMessage('');

        try {

           const response = await fetch(
`${API_BASE_URL}/api/auth/register`,
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        fullName: formData.fullName,
                        email: formData.email,
                        phone: formData.phone,
                        password: formData.password
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Registration failed.');
            }

            // Save authentication details
            localStorage.setItem('hopsmartToken', data.token);
            localStorage.setItem('hopsmartUser', JSON.stringify(data.user));
            window.dispatchEvent(
    new Event('hopsmart-auth-changed')
);

            // Redirect to homepage
            navigate('/');

        } catch (error) {

            console.error('Registration error:', error);
            setMessage(error.message);

        } finally {
            setLoading(false);
        }
    };

    return (

        <main className="auth-page">

            <div className="auth-card">

                <div className="auth-icon">
                    <UserPlus size={30} />
                </div>

                <h1>Create Your Account</h1>

                <p className="auth-subtitle">
                    Join HopSmart and enjoy a smarter shopping experience.
                </p>

                <form onSubmit={handleSubmit}>

                    <div className="auth-field">
                        <label>Full Name</label>

                        <input
                            type="text"
                            name="fullName"
                            value={formData.fullName}
                            onChange={handleChange}
                            placeholder="Enter your full name"
                            required
                        />
                    </div>

                    <div className="auth-field">
                        <label>Email Address</label>

                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="Enter your email"
                            required
                        />
                    </div>

                    <div className="auth-field">
                        <label>Phone Number</label>

                        <input
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            placeholder="Enter your phone number"
                            required
                        />
                    </div>

                    <div className="auth-field">
                        <label>Password</label>

                        <div className="password-input-wrapper">

                            <input
                                type={showPassword ? 'text' : 'password'}
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                placeholder="Create a password"
                                minLength={8}
                                required
                            />

                            <button
                                type="button"
                                className="password-toggle"
                                onClick={() => setShowPassword(!showPassword)}
                                aria-label="Toggle password visibility"
                            >
                                {showPassword
                                    ? <EyeOff size={18} />
                                    : <Eye size={18} />
                                }
                            </button>

                        </div>
                    </div>

                    <div className="auth-field">
                        <label>Confirm Password</label>

                        <div className="password-input-wrapper">

                            <input
                                type={showConfirmPassword ? 'text' : 'password'}
                                name="confirmPassword"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                placeholder="Confirm your password"
                                required
                            />

                            <button
                                type="button"
                                className="password-toggle"
                                onClick={() =>
                                    setShowConfirmPassword(!showConfirmPassword)
                                }
                                aria-label="Toggle confirm password visibility"
                            >
                                {showConfirmPassword
                                    ? <EyeOff size={18} />
                                    : <Eye size={18} />
                                }
                            </button>

                        </div>
                    </div>

                    {message && (
                        <p className="auth-message" role="alert">
                            {message}
                        </p>
                    )}

                    <button
                        type="submit"
                        className="auth-submit-button"
                        disabled={loading}
                    >
                        {loading ? 'Creating Account...' : 'Create Account'}
                    </button>

                </form>

                <p className="auth-switch">
                    Already have an account?{' '}
                    <Link to="/login">Sign In</Link>
                </p>

            </div>

        </main>

    );
};

export default Register;
