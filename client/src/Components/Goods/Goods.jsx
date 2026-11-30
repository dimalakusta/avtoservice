import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { addItem } from '../../redux/cart/sliceGoods';
import useAxios from '../../hooks/useAxios';


const Goods = () => {
    const axios = useAxios();

    const [data, setData] = useState([]);
    const [cartGoods, setCartGoods] = useState([]);
    const dispatch = useDispatch();

    const getGoods = async () => {
        await axios
            .get('/goods')
            .then((res) => setData(res.data))
            .catch((err) => console.log(err));
    }

    useEffect(() => {
        const initializeData = async () => {
            await getGoods();
            const storedCartGoods = localStorage.getItem('cart_goods');
            if (storedCartGoods) {
                const parsedCartGoods = JSON.parse(storedCartGoods).items;
                setCartGoods(parsedCartGoods);

                setData(prevData => prevData.map(d => {
                    const cartItem = parsedCartGoods.find(item => item.id_good === d.id_good);
                    return cartItem ? { ...d, quantity: cartItem.quantity } : d;
                }));
            }
        };
        initializeData();
    }, []);

    const handleDelete = async (id) => {
        try {
            await axios.delete('/delete_good/' + id);
            setData(data.filter(good => good.id_good !== id));
        } catch (err) {
            console.log(err);
        }
    };

    const handleAddToCart = async (id) => {
        const { data: responseItem } = await axios.get('/get_good/' + id);
        dispatch(addItem({ ...responseItem[0], quantity: responseItem[0].quantity - 1 }));

        const updatedCartGoods = [...cartGoods];
        const itemIndex = updatedCartGoods.findIndex(item => item.id_good === id);

        if (itemIndex !== -1) {
            updatedCartGoods[itemIndex].quantity -= 1;
            if (updatedCartGoods[itemIndex].quantity < 0) {
                updatedCartGoods[itemIndex].quantity = 0;
            }
        } else {
            updatedCartGoods.push({ ...responseItem[0], quantity: responseItem[0].quantity - 1 });
        }

        setCartGoods(updatedCartGoods);
        localStorage.setItem('cart_goods', JSON.stringify({ items: updatedCartGoods }));

        setData(data.map(d => {
            const cartItem = updatedCartGoods.find(item => item.id_good === d.id_good);
            return cartItem ? { ...d, quantity: cartItem.quantity } : d;
        }));
    };

    return (
        <div className="d-flex justify-content-center align-items-center inf_wrapp">
            <div className="bg-white rounded w-70 p-3">
                <h2>Товари</h2>
                {localStorage.getItem('role') === 'admin' ? (
                    <Link to="/goods/create_good" className="btn btn-success">
                        Добавити новий товар
                    </Link>
                ) : null}

                <table className="table">
                    <thead>
                        <tr>
                            <th>Код товару</th>
                            <th>Назва</th>
                            <th>Ціна</th>
                            <th>Кількість</th>
                            {localStorage.getItem('role') === 'admin' ? <th>Дії</th> : <th></th>}
                        </tr>
                    </thead>
                    <tbody>
                        {data.map((d, i) => (
                            <tr key={i}>
                                <td>{d.code}</td>
                                <td>{d.title}</td>
                                <td>{d.price} ₴</td>
                                <td>{d.quantity}</td>
                                {localStorage.getItem('role') === 'admin' ? (
                                    <td>
                                        <Link
                                            to={`/goods/update_good/${d.id_good}`}
                                            className="btn btn-sm btn-primary">
                                            Редагувати
                                        </Link>
                                        <button
                                            onClick={() => handleDelete(d.id_good)}
                                            className="btn btn-sm btn-danger">
                                            Видалити
                                        </button>
                                    </td>
                                ) : (
                                    <td>
                                        <button
                                            onClick={() => handleAddToCart(d.id_good)}
                                            className="btn btn-sm btn-danger"
                                            disabled={d.quantity <= 0}>
                                            Добавити в корзину
                                        </button>
                                        {cartGoods.map(obj => (
                                            obj.id_good === d.id_good && (
                                                <span key={obj.id_good} className="ml-2">Кількість: {obj.quantity}</span>
                                            )
                                        ))}
                                    </td>
                                )}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Goods;
