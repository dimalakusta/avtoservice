import { createSlice } from '@reduxjs/toolkit';

import { getCartGoodsFromLS, } from '../../utils/getCartFromLS';
import { calcTotalPrice } from '../../utils/calcTotalPrice';

const initialState = getCartGoodsFromLS();

const cartSliceGoods = createSlice({
	name: 'cartGoods',
	initialState,
	reducers: {
		addItem: (state, action) => {
			const findItem = state.items.find((item) => item.id_good === action.payload.id_good);

			if (findItem) {
				findItem.count += 1;
				findItem.quantity -= 1;
			} else {
				state.items.push({ ...action.payload, count: 1 });
			}

			state.totalPrice = calcTotalPrice(state.items);
		},
		
		minusItem: (state, action) => {
			const findItem = state.items.find((item) => item.id_good === action.payload);

			if (findItem && findItem.count > 1) {
				findItem.count -= 1;
				findItem.quantity += 1;
			}
			state.totalPrice = calcTotalPrice(state.items);
		},
		removeItem: (state, action) => {
			state.items = state.items.filter((obj) => obj.id_good !== action.payload);

			state.totalPrice = calcTotalPrice(state.items);
		},
		clearItems: (state) => {
			state.items = [];
			state.totalPrice = 0;
		},
		
	},
});

export const { addItem, minusItem, removeItem, clearItems,  } = cartSliceGoods.actions;

export default cartSliceGoods.reducer;

