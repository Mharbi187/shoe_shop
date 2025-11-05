import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    items: [],
    totalQuantity: 0,
};

const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        addToCart: (state, action) => {
            const { product, size } = action.payload;
            const existingItem = state.items.find(
                item => item.product.id === product.id && item.size === size
            );

            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                state.items.push({
                    product,
                    size,
                    quantity: 1,
                });
            }
            state.totalQuantity += 1;
        },
        removeFromCart: (state, action) => {
            const { productId, size } = action.payload;
            const itemIndex = state.items.findIndex(
                item => item.product.id === productId && item.size === size
            );

            if (itemIndex !== -1) {
                state.totalQuantity -= state.items[itemIndex].quantity;
                state.items.splice(itemIndex, 1);
            }
        },
        increaseQuantity: (state, action) => {
            const { productId, size } = action.payload;
            const item = state.items.find(
                item => item.product.id === productId && item.size === size
            );

            if (item) {
                item.quantity += 1;
                state.totalQuantity += 1;
            }
        },
        decreaseQuantity: (state, action) => {
            const { productId, size } = action.payload;
            const item = state.items.find(
                item => item.product.id === productId && item.size === size
            );

            if (item && item.quantity > 1) {
                item.quantity -= 1;
                state.totalQuantity -= 1;
            }
        },
        clearCart: (state) => {
            state.items = [];
            state.totalQuantity = 0;
        },
    },
});

export const { addToCart, removeFromCart, increaseQuantity, decreaseQuantity, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
