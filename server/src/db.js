import config from './config.js';
import mysql from 'mysql2';

const db = mysql.createConnection(config.db).promise();
try {
	await db.connect();
	console.log('Connected to database!');
} catch (error) {
	console.error('Error connecting to database: ', error);
	process.exit(1);
}

export default db;
