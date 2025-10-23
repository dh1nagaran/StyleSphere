import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: [],
  reducers: {
    addItem(state, action) {
      const exist = state.find(item => item.id === action.payload.id);
      if (exist) {
        window.alert("Item Already in Cart");
      } else {
        window.alert("Item Added ")
        state.push({ ...action.payload, quantity: 1 });
      }
    },

    removeItem(state, action) {
      return state.filter(item => item.id !== action.payload);
    },

    updateItem(state, action) {
      const { id, quantity } = action.payload;
      const item = state.find(i => i.id === id);
      if (item) {
        item.quantity = quantity;
      }
    }
  }
});

export const { addItem, removeItem, updateItem } = cartSlice.actions;
export default cartSlice.reducer;
