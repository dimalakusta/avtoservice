import React from 'react';

import AppRoutes from './routers/Routes';
import { Provider } from 'react-redux';
import { store } from './redux/store';
import 'bootstrap/dist/css/bootstrap.min.css'

const App = () => {
	return (
		<Provider store={store}>
			<AppRoutes />
		</Provider>
	);
};

export default App;
