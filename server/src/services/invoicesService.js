import createHttpError from 'http-errors';

import db from '../db.js';

export async function createInvoice({ invoiceNumber, date, provider, status }) {
    const sql = 'INSERT INTO invoices (`number`,`created_at`, `provider`,`status`) VALUES(?,?,?,?)';

    const values = [invoiceNumber, date, provider, status];

    const [result] = await db.query(sql, values);

    if (result.affectedRows === 0) {
        throw new createHttpError.InternalServerError('Failed to create invoice');
    }

    return { id_invoice: result.insertId, result }; 

}

export async function getInvoices() {
    const sql = `
        SELECT 
            invoices.id_invoice, 
            invoices.created_at, 
            invoices.number, 
            invoices.provider,
            invoices.status,
            invoices_providers.name AS provider_name
        FROM invoices 
        LEFT JOIN invoices_providers 
        ON invoices.provider = invoices_providers.id_invoice_provider
    `;

    const [invoices] = await db.query(sql);
    if (invoices.length === 0) {
        throw new createHttpError.NotFound('Invoice not found');
    }

    const fetchInvoiceItems = async (invoice, index) => {
        const [results] = await db.query(
            `SELECT * FROM invoice_items 
            JOIN goods ON goods.id_good = invoice_items.id_good
            WHERE invoice_items.id_invoice = ?`,
            [invoice.id_invoice],
        );

        invoices[index].invoice_items = results;
        return;
    };

    const promises = invoices.map(async (invoice, index) => {
        await fetchInvoiceItems(invoice, index);
    });

    await Promise.all(promises);
    return invoices;

}

export async function getInvoice({ id }) {
    const sql = `
        SELECT 
            invoices.id_invoice, 
            invoices.created_at, 
            invoices.number, 
            invoices.provider,
            invoices.status,
            invoices_providers.name AS provider_name
        FROM invoices 
        LEFT JOIN invoices_providers 
        ON invoices.provider = invoices_providers.id_invoice_provider
        WHERE invoices.id_invoice = ?;
    `;

    const [invoices] = await db.query(sql, id);

    if (invoices.length === 0) {
        throw new createHttpError.NotFound('Invoice not found');
    }

    const fetchInvoiceItems = async (invoice, index) => {
        const [results] = await db.query(
            `SELECT * FROM invoice_items 
            JOIN goods ON goods.id_good = invoice_items.id_good
            WHERE invoice_items.id_invoice = ?`,
            [invoice.id_invoice],
        );

        invoices[index].invoice_items = results;
        return;
    };

    const promises = invoices.map(async (invoice, index) => {
        await fetchInvoiceItems(invoice, index);
    });

    await Promise.all(promises);
    return invoices;

}

export async function getInvoiceGood({ id_invoice_item }) {
    const sql = `
        SELECT 
            invoice_items.id_invoice_item,
            invoice_items.id_invoice,
            invoice_items.id_good,
            invoice_items.count,
            goods.title,
            goods.price,
            goods.code,
            goods.quantity
        FROM invoice_items
        JOIN goods 
            ON invoice_items.id_good = goods.id_good
        WHERE invoice_items.id_invoice_item = ?;
    `;

    const [items] = await db.query(sql, id_invoice_item);

    if (items.length === 0) {
        throw new createHttpError.NotFound('Item not found');
    }

    return items;
}


export async function updateInvoiceGood({ id_invoice_item, code, title, price, quantity }) {
    const updateGoodsSql = `
        UPDATE goods 
        SET code = ?, title = ?, price = ?
        WHERE id_good = (
            SELECT id_good
            FROM invoice_items
            WHERE id_invoice_item = ?
        );
    `;

    const updateInvoiceItemsSql = `
        UPDATE invoice_items 
        SET count = ?
        WHERE id_invoice_item = ?;
    `;

    try {
        const [goodsResult] = await db.query(updateGoodsSql, [code, title, price, id_invoice_item]);
        if (goodsResult.affectedRows === 0) {
            throw new createHttpError.InternalServerError('Failed to update good');
        }

        const [invoiceItemsResult] = await db.query(updateInvoiceItemsSql, [quantity, id_invoice_item]);
        if (invoiceItemsResult.affectedRows === 0) {
            throw new createHttpError.InternalServerError('Failed to update invoice item');
        }

        return { goodsResult, invoiceItemsResult };
    } catch (err) {
        throw err;
    }
}

export const addGoodsToInvoice = async ({ id_invoice, goods }) => {
    try {
        for (const good of goods) {
            const [existingItem] = await db.query('SELECT * FROM invoice_items WHERE id_invoice = ? AND id_good = ?', [id_invoice, good.id_good]);

            if (existingItem.length > 0) {
                const newCount = existingItem[0].count + good.count;
                await db.query('UPDATE invoice_items SET count = ? WHERE id_invoice_item = ?', [newCount, existingItem[0].id_invoice_item]);
            } else {
                await db.query('INSERT INTO invoice_items (id_invoice, id_good, count) VALUES (?, ?, ?)', [id_invoice, good.id_good, good.count]);
            }
        }
    } catch (err) {
        throw new Error('Failed to add goods to invoice: ' + err.message);
    }
};

export async function deleteInvoiceGood({ id }) {
    const sql = 'DELETE FROM invoice_items WHERE id_invoice_item = ?';

    const [result] = await db.query(sql, [id]);

    return result;
}



export async function deleteInvoice({ id_invoice }) {
    const deleteInvoiceItemsSql = `DELETE FROM invoice_items WHERE id_invoice = ?`;
    await db.query(deleteInvoiceItemsSql, [id_invoice]);

    const deleteInvoiceSql = `DELETE FROM invoices WHERE id_invoice = ?`;
    const [results] = await db.query(deleteInvoiceSql, [id_invoice]);

    if (results.affectedRows === 0) {
        throw new createHttpError.NotFound('Invoice not found');
    }

    return { id_invoice };
}

export async function updateInvoiceNumber({ id, number }) {
    const sql = 'UPDATE invoices set `number` = ? WHERE id_invoice = ?';


    const values = [number, id];

    const [result] = await db.query(sql, values);

    if (result.affectedRows === 0) {
        throw new createHttpError.InternalServerError('Failed to update invoice number');
    }

    return result;
}



export async function updateInvoiceStatus({ id, status }) {
    const sqlUpdateStatus = 'UPDATE invoices SET `status` = ? WHERE id_invoice = ?';
    const valuesUpdateStatus = [status, id];

    const [result] = await db.query(sqlUpdateStatus, valuesUpdateStatus);

    if (result.affectedRows === 0) {
        throw new createHttpError.InternalServerError('Failed to update invoice status');
    }
    if (Number(status) === 1) {
        const sqlGetInvoiceItems = 'SELECT id_good, count FROM invoice_items WHERE id_invoice = ?';
        const [invoiceItems] = await db.query(sqlGetInvoiceItems, [id]);

        for (const item of invoiceItems) {
            const sqlUpdateGoods = 'UPDATE goods SET quantity = quantity + ? WHERE id_good = ?';
            const valuesUpdateGoods = [item.count, item.id_good];
            await db.query(sqlUpdateGoods, valuesUpdateGoods);
        }
    } else if (Number(status) === 0) {
        const sqlGetInvoiceItems = 'SELECT id_good, count FROM invoice_items WHERE id_invoice = ?';
        const [invoiceItems] = await db.query(sqlGetInvoiceItems, [id]);

        for (const item of invoiceItems) {
            const sqlUpdateGoods = 'UPDATE goods SET quantity = quantity - ? WHERE id_good = ?';
            const valuesUpdateGoods = [item.count, item.id_good];
            await db.query(sqlUpdateGoods, valuesUpdateGoods);
        }
    }

    return result;
}

export async function getInvoicesProviders() {
    const sql = `SELECT * FROM invoices_providers `;

    const [providers] = await db.query(sql);

    return providers;
}

export async function createInvoiceProvider({ title }) {
    const sql = 'INSERT INTO invoices_providers (`name`) VALUES(?)';

    const values = [title];

    const [result] = await db.query(sql, values);

    if (result.affectedRows === 0) {
        throw new createHttpError.InternalServerError('Failed to create provider');
    }

    return result;

}

export async function updateInvoiceProvider({ id, providerId }) {
    const sql = 'UPDATE invoices SET provider = ? WHERE id_invoice = ?';
    const values = [providerId, id];

    const [result] = await db.query(sql, values);

    if (result.affectedRows === 0) {
        throw new createHttpError.InternalServerError('Failed to update invoice provider');
    }

    return result;
}


export async function updateInvoiceDate({ id, created_at }) {
    const sql = 'UPDATE invoices set `created_at` = ? WHERE id_invoice = ?';


    const values = [created_at, id];

    const [result] = await db.query(sql, values);

    if (result.affectedRows === 0) {
        throw new createHttpError.InternalServerError('Failed to update invoice created date');
    }

    return result;
}
