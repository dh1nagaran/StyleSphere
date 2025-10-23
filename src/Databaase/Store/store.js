import { configureStore } from "@reduxjs/toolkit";
import  cartSliceReducer from "./CartSlice";
import wishslice from './Wishslice';

export const store=configureStore({
    reducer:{
         cart:cartSliceReducer,
         wish:wishslice,

    },
   
})
