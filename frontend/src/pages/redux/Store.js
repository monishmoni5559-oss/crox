import { configureStore } from "@reduxjs/toolkit";
import slice from './cartslice'



export const store = configureStore(
    {
        reducer: {
            cart: slice,
        }
    }
)