
import { createSlice } from '@reduxjs/toolkit';

// Load previously saved wishlist products
const loadWishlist = () => {
    try {
        const savedWishlist = localStorage.getItem('hopsmartWishlist');

        return savedWishlist ? JSON.parse(savedWishlist) : [];
    } catch (error) {
        console.error('Unable to load wishlist:', error);
        return [];
    }
};

const initialState = {
    items: loadWishlist()
};

const wishlistSlice = createSlice({
    name: 'wishlist',
    initialState,

    reducers: {
        addToWishlist: (state, action) => {
            const product = action.payload;

            const alreadyExists = state.items.find(
                item => item.id === product.id
            );

            if (!alreadyExists) {
                state.items.push(product);
            }
        },

        removeFromWishlist: (state, action) => {
            state.items = state.items.filter(
                item => item.id !== action.payload
            );
        },

        clearWishlist: (state) => {
            state.items = [];
        }
    }
});

export const {
    addToWishlist,
    removeFromWishlist,
    clearWishlist
} = wishlistSlice.actions;

export default wishlistSlice.reducer;
