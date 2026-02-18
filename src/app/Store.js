import { configureStore } from "@reduxjs/toolkit";

import {CounterReducer} from '../redux/CounterSlice.jsx';
export const Store=configureStore({
    reducer:{
        count:CounterReducer
    }
})