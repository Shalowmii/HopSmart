
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LogIn, Eye, EyeOff } from 'lucide-react';
import API_BASE_URL from '../config/api';

const Login = () => {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });

    const [showPassword, setShowPassword] = useState(false);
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

        setLoading(true);
        setMessage('');

        try {

            const response = await fetch(
                `${API_BASE_URL}/api/auth/login`,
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
                throw new Error(data.message || 'Login failed.');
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

            console.error('Login error:', error);
            setMessage(error.message);

        } finally {
            setLoading(false);
        }
    };

    return (

        <main className="auth-page">

            <div className="auth-card">

                <div className="auth-icon">
                    <LogIn size={30} />
                </div>

                <h1>Welcome Back!</h1>

                <p className="auth-subtitle">
                    Sign in to continue shopping with HopSmart.
                </p>

                <form onSubmit={handleSubmit}>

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
                        <label>Password</label>

                        <div className="password-input-wrapper">

                            <input
                                type={showPassword ? 'text' : 'password'}
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                placeholder="Enter your password"
                                required
                            />

                            <button
                                type="button"
                                className="password-toggle"
                                onClick={() =>
                                    setShowPassword(!showPassword)
                                }
                                aria-label="Toggle password visibility"
                            >
                                {showPassword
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
                        {loading ? 'Signing In...' : 'Sign In'}
                    </button>

                </form>

                <p className="auth-switch">
                    Don't have an account?{' '}
                    <Link to="/register">Create Account</Link>
                </p>

            </div>

        </main>

    );

};

export default Login;
