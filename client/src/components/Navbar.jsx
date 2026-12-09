
import React, { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

import {
    Search,
    UserRound,
    ShoppingCart,
    Heart,
    Menu,
    X,
    LogOut
} from 'lucide-react';

const Navbar = () => {

    const [showSearch, setShowSearch] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [user, setUser] = useState(null);

    const navigate = useNavigate();

    // CHECK LOGGED-IN CUSTOMER
    useEffect(() => {

        const loadUser = () => {

            const savedUser = localStorage.getItem('hopsmartUser');

            if (savedUser) {
                try {
                    setUser(JSON.parse(savedUser));
                } catch (error) {
                    setUser(null);
                }
            } else {
                setUser(null);
            }

        };

        loadUser();

        window.addEventListener(
            'hopsmart-auth-changed',
            loadUser
        );

        window.addEventListener('storage', loadUser);

        return () => {
            window.removeEventListener(
                'hopsmart-auth-changed',
                loadUser
            );

            window.removeEventListener('storage', loadUser);
        };

    }, []);

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'About', path: '/about' },
        { name: 'Shop', path: '/shop' },
        { name: 'Pages', path: '/pages' },
        { name: 'Blogs', path: '/blogs' },
        { name: 'Contacts', path: '/contact' }
    ];

    // SEARCH
    const handleSearch = (e) => {

        e.preventDefault();

        if (searchTerm.trim()) {

            navigate(`/shop?search=${encodeURIComponent(searchTerm)}`);

            setShowSearch(false);
            setMenuOpen(false);

        }

    };

    // LOGOUT
    const handleLogout = () => {

        localStorage.removeItem('hopsmartToken');
        localStorage.removeItem('hopsmartUser');

        setUser(null);

        window.dispatchEvent(
            new Event('hopsmart-auth-changed')
        );

        setMenuOpen(false);

        navigate('/login');

    };

    // CART COUNT
    const cartItems = useSelector(
        state => state.cart.items
    );

    const cartCount = cartItems.reduce(
        (total, item) => total + item.quantity,
        0
    );

    // WISHLIST COUNT
    const wishlistItems = useSelector(
        state => state.wishlist.items
    );

    const wishlistCount = wishlistItems.length;

    return (

        <header className="navbar">

            {/* LOGO */}
            <Link to="/" className="logo">

                <div className="logo-icon">
                    <ShoppingCart size={38} strokeWidth={2.5} />
                </div>

                <h2>
                    HOP<span>SMART</span>
                </h2>

                <small>E COMMERCE</small>

            </Link>

            {/* NAVIGATION LINKS */}
            <nav className={`nav-links ${menuOpen ? 'active' : ''}`}>

                {navLinks.map((link) => (

                    <NavLink
                        key={link.name}
                        to={link.path}
                        onClick={() => setMenuOpen(false)}
                        className={({ isActive }) =>
                            isActive ? 'nav-link active-link' : 'nav-link'
                        }
                    >
                        {link.name}
                    </NavLink>

                ))}

            </nav>

            {/* RIGHT SIDE ICONS */}
            <div className="nav-icons">

                {/* SEARCH */}
                <button
                    className="icon-button"
                    onClick={() => setShowSearch(!showSearch)}
                    aria-label="Toggle search"
                >
                    <Search size={22} />
                </button>

                {/* CUSTOMER ACCOUNT */}
              {/* CUSTOMER ACCOUNT */}
{user ? (

    <div className="nav-user">

        <Link
            to="/account"
            className="nav-account-link"
            onClick={() => setMenuOpen(false)}
        >
            <UserRound size={20} />

            <span>
                Hi, {user.fullName?.split(' ')[0] || 'Customer'}
            </span>
        </Link>

        <button
            className="nav-logout-button"
            onClick={handleLogout}
            aria-label="Logout"
            title="Logout"
        >
            <LogOut size={19} />
        </button>

    </div>

) : (

    <Link
        to="/login"
        className="icon-button"
        aria-label="My account"
        onClick={() => setMenuOpen(false)}
    >
        <UserRound size={22} />
    </Link>

)}

                {/* WISHLIST */}
                <Link
                    to="/wishlist"
                    className="icon-button wishlist-nav-icon"
                    aria-label="My wishlist"
                    onClick={() => setMenuOpen(false)}
                >
                    <Heart size={22} />

                    <span className="wishlist-count">
                        {wishlistCount}
                    </span>

                </Link>

                {/* SHOPPING CART */}
                <Link
                    to="/cart"
                    className="icon-button cart-icon"
                    aria-label="Shopping cart"
                    onClick={() => setMenuOpen(false)}
                >
                    <ShoppingCart size={22} />

                    <span className="cart-count">
                        {cartCount}
                    </span>

                </Link>

                {/* MOBILE MENU */}
                <button
                    className="mobile-menu"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Toggle menu"
                >
                    {menuOpen ? <X size={25} /> : <Menu size={25} />}
                </button>

            </div>

            {/* SEARCH BAR */}
            {showSearch && (

                <form className="search-form" onSubmit={handleSearch}>

                    <input
                        type="text"
                        placeholder="Search for products..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />

                    <button type="submit">
                        Search
                    </button>

                </form>

            )}

        </header>

    );

};

export default Navbar;
