
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    items: []
};

const cartSlice = createSlice({
    name: 'cart',
    initialState,

    reducers: {

        // ADD PRODUCT TO CART
        addToCart: (state, action) => {

            const { quantity = 1, ...product } = action.payload;

            const existingProduct = state.items.find(
                item => item.id === product.id
            );

            if (existingProduct) {

                existingProduct.quantity += quantity;

            } else {

                state.items.push({
                    ...product,
                    quantity
                });

            }
        },

        // REMOVE PRODUCT FROM CART
        removeFromCart: (state, action) => {

            state.items = state.items.filter(
                item => item.id !== action.payload
            );

        },

        // UPDATE PRODUCT QUANTITY
        updateQuantity: (state, action) => {

            const { id, quantity } = action.payload;

            const product = state.items.find(
                item => item.id === id
            );

            if (product && quantity > 0) {
                product.quantity = quantity;
            }

        },

        // EMPTY THE CART
        clearCart: (state) => {

            state.items = [];

        }

    }
});

export const {
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart
} = cartSlice.actions;

export default cartSlice.reducer;
