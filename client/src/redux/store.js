
import { configureStore } from '@reduxjs/toolkit';
import recentlyViewedReducer from './recentlyViewedSlice';
import cartReducer from './cartSlice';
import wishlistReducer from './wishlistSlice';

const store = configureStore({
    reducer: {
        cart: cartReducer,
        wishlist: wishlistReducer,
        recentlyViewed: recentlyViewedReducer
    }
});

// Save wishlist changes automatically
store.subscribe(() => {
    try {
        const state = store.getState();

        // Save wishlist
        localStorage.setItem(
            'hopsmartWishlist',
            JSON.stringify(state.wishlist.items)
        );

        // Save recently viewed products
        localStorage.setItem(
            'hopsmartRecentlyViewed',
            JSON.stringify(state.recentlyViewed.items)
        );

    } catch (error) {
        console.error('Unable to save shopping data:', error);
    }
});

export default store;
