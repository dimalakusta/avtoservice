import { configureStore } from '@reduxjs/toolkit';
import cart from './cart/slice';
import cartGoods from './cart/sliceGoods';


export const store = configureStore({ reducer: { cart, cartGoods } });
