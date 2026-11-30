import createHttpError from 'http-errors';
import db from '../db.js';

export async function getGoods() {
    const sql = 'SELECT * FROM goods';

    const [goods] = await db.query(sql);
    

    return goods;
}

export async function getGood({ id }) {
    const sql = 'SELECT * FROM goods WHERE id_good = ?';

    const [good] = await db.query(sql, id);
    if (good.length === 0) {
        throw new createHttpError.NotFound('Good not found');
    }

    return good;
}

export async function createGood({ code, title, price, quantity }) {
    const sql = 'INSERT INTO goods (`code`,`title`, `price`,`quantity`) VALUES(?,?,?,?)';

    const values = [code, title, price, quantity];

    const [result] = await db.query(sql, values);

    if (result.affectedRows === 0) {
        throw new createHttpError.InternalServerError('Failed to create good');
    }

    return result;

}

export async function updateGood({ id, code, title, price, quantity }) {
    const sql = 'UPDATE goods set `code` = ?, `title` = ?, `price` = ?, `quantity` = ?  WHERE id_good = ?';


    const values = [code, title, price, quantity, id];

    const [result] = await db.query(sql, values);

    if (result.affectedRows === 0) {
        throw new createHttpError.InternalServerError('Failed to update good');
    }

    return result;
}


export async function updateGoodQuantity({ order_items_goods }) {

    await Promise.all(order_items_goods.map(async (item) => {
        const { id_good, quantity } = item;
        await db.query(
            'UPDATE goods SET quantity = ? WHERE id_good = ?',
            [quantity, id_good]
        );

    }))
}

export async function deleteGood({ id }) {
    const sql = 'DELETE FROM goods WHERE id_good = ?';

    const [result] = await db.query(sql, [id]);

    return result;
}
