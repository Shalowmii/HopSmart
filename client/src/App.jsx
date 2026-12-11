
import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Wishlist from "./pages/Wishlist";
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Shop from './pages/Shop';
import './App.css';
import ProductDetails from './pages/ProductDetails';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import OrderConfirmation from './pages/OrderConfirmation';
import Login from './pages/Login';
import Register from './pages/Register';
import Account from './pages/Account';
import About from './pages/About';
import Blog, { BlogPost } from './pages/Blog';
import Contact from './pages/Contact';
import Pages from './pages/Pages';


const Placeholder = ({ title, description }) => (
    <section className="placeholder-page">
        <p className="section-label">HOPSMART E-COMMERCE</p>
        <h1>{title}</h1>
        <p>{description}</p>
        <Link to="/" className="explore-button">
            Back to Home
        </Link>
    </section>
);

const App = () => {

    return (
        <BrowserRouter>

            <Navbar />

            <Routes>

                <Route path="/" element={<Home />} />
                <Route path="/wishlist" element={<Wishlist />} />
                <Route path="/product/:id" element={<ProductDetails />} />
                <Route path="/checkout" element={<Checkout />} />
               <Route path="/account" element={<Account />} />
            <Route path="/dashboard" element={<Account />} />
                <Route
    path="/order-confirmation"
    element={<OrderConfirmation />}
/>

                <Route path="/about" element={<About />} />

                <Route path="/shop" element={<Shop />} />

                <Route path="/pages" element={<Pages />} />

               <Route path="/blogs" element={<Blog />} />
<Route path="/blogs/:slug" element={<BlogPost />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/login" element={<Login />} />

<Route path="/register" element={<Register />} />

                <Route path="/cart" element={<Cart />} />

                <Route
                    path="*"
                    element={
                        <Placeholder
                            title="Page Not Found"
                            description="Sorry, the page you requested doesn't exist."
                        />
                    }
                />

            </Routes>

            <Footer />

        </BrowserRouter>
    );
};

export default App;
