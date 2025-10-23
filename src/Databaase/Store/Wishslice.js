import { createSlice } from "@reduxjs/toolkit";

const wishslice = createSlice({
  name: "wish",
  initialState: [],
  reducers: {
    wishitem(state, action) {
      const exist = state.find(item => item.id === action.payload.id);
      if (exist) {
        window.alert("Item Already in Wishlist");
      } else {
        state.push(action.payload);
      }
    },

    wishremove(state, action) {
      return state.filter(item => item.id !== action.payload);
    }
  }
});

export const { wishitem, wishremove } = wishslice.actions;
export default wishslice.reducer;
