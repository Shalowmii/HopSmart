
import { createSlice } from '@reduxjs/toolkit';

// Load previously viewed products
const loadRecentlyViewed = () => {
    try {
        const savedProducts = localStorage.getItem('hopsmartRecentlyViewed');

        return savedProducts ? JSON.parse(savedProducts) : [];
    } catch (error) {
        console.error('Unable to load recently viewed products:', error);
        return [];
    }
};

const initialState = {
    items: loadRecentlyViewed()
};

const recentlyViewedSlice = createSlice({
    name: 'recentlyViewed',
    initialState,

    reducers: {
        addRecentlyViewed: (state, action) => {
            const product = action.payload;

            // Remove the product if it already exists
            state.items = state.items.filter(
                item => item.id !== product.id
            );

            // Add the product to the beginning
            state.items.unshift(product);

            // Keep only the latest 8 products
            state.items = state.items.slice(0, 8);
        },

        clearRecentlyViewed: (state) => {
            state.items = [];
        }
    }
});

export const {
    addRecentlyViewed,
    clearRecentlyViewed
} = recentlyViewedSlice.actions;

export default recentlyViewedSlice.reducer;
