import createHttpError from 'http-errors';
import db from '../db.js';


export const getYears = async () => {
    const sql = `SELECT DISTINCT YEAR(finished_at) AS year FROM orders ORDER BY year DESC`;
    const [years] = await db.query(sql);

    if (years.length === 0) {
		throw new createHttpError.NotFound('Ears not found');
	}

    return years;
};

export async function getEmployeeEarningsByMonth(year, month) {
    const sql = `
        SELECT 
            o.id_employee, 
            e.name AS employee_name, 
            COUNT(o.id_order) AS total_orders,
            SUM(oi.count * s.price) AS total_earnings
        FROM 
            order_items oi
        JOIN 
            orders o ON oi.id_order = o.id_order
        JOIN 
            services s ON oi.id_service = s.id_service
        JOIN 
            employees e ON o.id_employee = e.id_employee
        WHERE 
            YEAR(o.finished_at) = ? AND MONTH(o.finished_at) = ?
        GROUP BY 
            o.id_employee, e.name;
    `;
   

    const [earnings] = await db.query(sql, [year, month]);
    if (earnings.length === 0) {
		throw new createHttpError.NotFound('Earnings not found');
	}
    return earnings;
}

export async function getTotalEarnings() {
    const sql = `
        SELECT e.id_employee, e.name AS employee_name, 
               COUNT(oi.id_order_item) AS total_orders, 
               SUM(oi.count * s.price) AS total_earnings
        FROM employees e
        LEFT JOIN orders o ON e.id_employee = o.id_employee
        LEFT JOIN order_items oi ON o.id_order = oi.id_order
        LEFT JOIN services s ON oi.id_service = s.id_service
        GROUP BY e.id_employee
    `;

    const [totalEarnings] = await db.query(sql);

    if (totalEarnings.length === 0) {
		throw new createHttpError.NotFound('Total earnings not found');
	}
    
    return totalEarnings;
}
