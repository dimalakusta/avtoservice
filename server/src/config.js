import { configDotenv } from 'dotenv';
configDotenv();

export default {
	app: { port: process.env.NODE_PORT },
	db: {
		host: process.env.DB_HOST,
		port: process.env.DB_PORT,
		user: process.env.DB_USER,
		password: process.env.DB_PASSWORD,
		database: process.env.DB_DATABASE,
	},
	jwt: {
		secret: process.env.JWT_SECRET,
		expireIn: process.env.JWT_EXPIRES_IN,
		
	},
};