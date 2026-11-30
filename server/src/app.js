import express from 'express';
import cors from 'cors';

import cookieParser from 'cookie-parser';
import bodyParser from 'body-parser';

import config from './config.js';

import authRoutes from './routes/authRoutes.js';
import employeesRoutes from './routes/employeesRoutes.js';
import ordersRoutes from './routes/ordersRoutes.js';
import servicesRoutes from './routes/servicesRoutes.js';
import goodsRoutes from './routes/goodsRoutes.js';
import carsRoutes from './routes/carsRoutes.js';
import clientsRoutes from './routes/clientsRoutes.js';
import usersRoutes from './routes/usersRoutes.js';
import feedbacksRoutes from './routes/feedbackRoutes.js';
import invoicesRoutes from './routes/invoicesRoutes.js';
import statsRoutes from './routes/statsRoutes.js';

const app = express();

app.use(express.json());
app.use(
	cors({
		origin: ['http://localhost:5173'],
		methods: ['POST', 'GET', 'PUT', 'DELETE'],
		credentials: true,
	}),
);
app.use(cookieParser());
app.use(express.static('public'));

app.use(bodyParser.json());

// routes
app.use(authRoutes);
app.use(employeesRoutes);
app.use(ordersRoutes);
app.use(servicesRoutes);
app.use(goodsRoutes);
app.use(carsRoutes);
app.use(clientsRoutes);
app.use(usersRoutes);
app.use(feedbacksRoutes);
app.use(invoicesRoutes);
app.use(statsRoutes);

app.use((error, req, res, next) => {
	res.status(error.status || 500).json({ message: error.message || 'Server error' });
});

app.listen(config.app.port, (err) => {
	if (err) {
		return console.log(err);
	}
	console.log(`Running server on ${config.app.port} port!`);
});
