import { createSlice } from '@reduxjs/toolkit';

import { getCartFromLS, } from '../../utils/getCartFromLS';
import { calcTotalPrice } from '../../utils/calcTotalPrice';

const initialState = getCartFromLS();

const cartSlice = createSlice({
	name: 'cart',
	initialState,
	reducers: {
		addItem: (state, action) => {
			const findItem = state.items.find((item) => item.id_service === action.payload.id_service);

			if (findItem) {
				findItem.count += 1;
			} else {
				state.items.push({ ...action.payload, count: 1 });
			}

			state.totalPrice = calcTotalPrice(state.items);
		},
		
		minusItem: (state, action) => {
			const findItem = state.items.find((item) => item.id_service === action.payload);

			if (findItem && findItem.count > 1) {
				findItem.count -= 1;
			}
			state.totalPrice = calcTotalPrice(state.items);
		},
		removeItem: (state, action) => {
			state.items = state.items.filter((obj) => obj.id_service !== action.payload);

			state.totalPrice = calcTotalPrice(state.items);
		},
		clearItems: (state) => {
			state.items = [];
			state.totalPrice = 0;
		},
		setIdCar: (state, action) => {
			state.id_car = action.payload;
		},
	},
});

export const { addItem, minusItem, removeItem, clearItems, setIdCar } = cartSlice.actions;

export default cartSlice.reducer;

