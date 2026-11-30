import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import useAxios from '../../../hooks/useAxios';

const InvoiceAddGoods = () => {
    const axios = useAxios();

    const [goods, setGoods] = useState([]);
    const [selectedGoods, setSelectedGoods] = useState([]);
    const { id } = useParams();
    const navigate = useNavigate();

    useEffect(() => {
        const fetchGoods = async () => {
            try {
                const response = await axios.get('/goods');
                setGoods(response.data);
            } catch (err) {
                console.log(err);
            }
        };

        fetchGoods();
    }, []);

    const handleSelectGood = (good) => {
        setSelectedGoods(prevSelectedGoods => {
            const existingGood = prevSelectedGoods.find(item => item.id_good === good.id_good);
            if (existingGood) {
                return prevSelectedGoods;
            }
            return [...prevSelectedGoods, { ...good, count: 1 }];
        });
    };

    const handleDeselectGood = (id_good) => {
        setSelectedGoods(prevSelectedGoods => prevSelectedGoods.filter(good => good.id_good !== id_good));
    };

    const handleChangeCount = (id_good, count) => {
        setSelectedGoods(prevSelectedGoods =>
            prevSelectedGoods.map(good =>
                good.id_good === id_good ? { ...good, count: Number(count) } : good
            )
        );
    };

    const handleSubmit = async () => {
        try {
            await axios.post(`/add_goods_to_invoice/${id}`, { goods: selectedGoods });
            navigate(`/invoices/invoice/${id}`);
        } catch (err) {
            console.log(err);
        }
    };

    return (
        <div className="inf_wrapp">
            <div className="mx-auto p-3">
                <h2>Виберіть товари для додавання до накладної</h2>
                <Link className='btn btn-danger' onClick={() => navigate(-1)}>Назад</Link>

                <div style={{ marginTop: "45px" }} className="row">
                    <div className="col-md-6">
                        <h3>Список товарів</h3>
                        <Link to={'/goods/create_good'} className="btn btn-success" style={{ marginTop: "15px", marginBottom: "15px" }}>
                            Добавити новий товар
                        </Link>
                        <ul className="list-group">
                            {goods.map(good => (
                                <li key={good.id_good} className="list-group-item d-flex justify-content-between align-items-center">
                                    {good.title} ({good.quantity} на складі)
                                    <button
                                        className="btn btn-primary btn-sm"
                                        onClick={() => handleSelectGood(good)}
                                    >
                                        Вибрати
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="col-md-6">
                        <h3>Вибрані товари</h3>
                        {selectedGoods?.length > 0 ?
                            <>
                                <ul className="list-group">
                                    {selectedGoods.map(good => (
                                        <li key={good.id_good} className="list-group-item d-flex justify-content-between align-items-center">
                                            {good.title} - {good.price} ₴
                                            <div>
                                                <input
                                                    type="number"
                                                    min="1"
                                                    value={good.count}
                                                    onChange={e => handleChangeCount(good.id_good, e.target.value)}
                                                    style={{ width: '60px', marginRight: '10px' }}
                                                />
                                                <button
                                                    className="btn btn-danger btn-sm"
                                                    onClick={() => handleDeselectGood(good.id_good)}
                                                >
                                                    Видалити
                                                </button>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                                <button
                                    className="btn btn-success mt-3"
                                    onClick={handleSubmit}
                                >
                                    Додати вибрані товари до накладної
                                </button>
                            </>
                            : <p>Виберіть товари!!!</p>
                        }
                    </div>
                </div>

            </div>
        </div>
    );
};
export default InvoiceAddGoods;
