import { useCallback, useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import useAxios from '../../../hooks/useAxios';
import UserNavigation from '../UserNavigation';

const sortOrders = (orders, sortField, sortTypeAsc) => {
    const sorted = [...orders].sort((a, b) => {
        switch (sortField) {
            case 'cost':
                return (a.cost - b.cost) * sortTypeAsc;
            case 'created_at':
            case 'finished_at':
                return (
                    ((a[sortField] ? Date.parse(a[sortField]) : 0) -
                        (b[sortField] ? Date.parse(b[sortField]) : 0)) *
                    sortTypeAsc
                );
            default:
                return (a[sortField] - b[sortField]) * sortTypeAsc;
        }
    });
    return sorted;
};

const filterOrders = (orders, searchQuery) => {
    const filtered = orders.filter(
        (order) =>
            order.surname.toLowerCase().includes(searchQuery.toLowerCase()) ||
            order.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            (order.name.toLowerCase() + " " + order.surname.toLowerCase()).includes(searchQuery.toLowerCase()) ||
            order.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
            order.id_order.toString().includes(searchQuery),
    );
    return filtered;
};

const addCalcCostTime = (orders) => {
    const newOrders = orders?.map((order) => {
        order.cost =
            order.order_items.reduce(
                (acc, order_item) => acc + order_item.count * Number(order_item.price),
                0,
            ) +
            order.order_items_goods.reduce(
                (acc, order_items_goods) => acc + order_items_goods.count * Number(order_items_goods.price),
                0,
            );
        order.time = order.order_items.reduce(
            (acc, order_item) => acc + order_item.count * Number(order_item.time),
            0,
        );
        return order;
    });

    return newOrders;
};

const UserOrdersInfo = () => {
    const axios = useAxios();

    const [error, setError] = useState(false);

    const [searchQuery, setSearchQuery] = useState('');
    const [filteredList, setFilteredList] = useState([]);

    const [orders, setOrders] = useState(null);
    const [employees, setEmployees] = useState(null);
    const [discount, setDiscount] = useState(0);
    const [sortTypeAsc, setSortTypeAsc] = useState(-1);
    const [sortField, setSortField] = useState('created_at');

    const { id } = useParams();

    const setOrdersWithSortAndMap = useCallback(
        (ordersCallback) => {
            setOrders((prev) =>
                addCalcCostTime(
                    sortOrders(
                        typeof ordersCallback === 'function' ? ordersCallback(prev) : ordersCallback,
                        sortField,
                        sortTypeAsc,
                    ),
                ),
            );
        },
        [sortField, sortTypeAsc],
    );

    const fetchOrders = useCallback(async () => {
        try {
            const response = await axios.get('/client_orders/' + id);
            if (response.status == 200) {
                setOrdersWithSortAndMap(response.data);
            }
        } catch (err) {
            console.error(err);
            setError(err);
        }
    }, [setOrdersWithSortAndMap]);

    const fetchEmployees = useCallback(async () => {
        try {
            const response = await axios.get('/employees');
            if (response.status == 200) {
                setEmployees(response.data);
            }
        } catch (err) {
            console.error(err);
            setError(err);
        }
    }, []);

    useEffect(() => {
        fetchOrders();
        fetchEmployees();
    }, []);

    useEffect(() => {
        setOrdersWithSortAndMap((prev) => {
            return prev ?? [];
        });
    }, [setOrdersWithSortAndMap]);

    useEffect(() => {
        if (orders) {
            const filtered = filterOrders(orders, searchQuery);
            setFilteredList(filtered);
        }
    }, [searchQuery, orders]);

    const changeOrderEmployee = async (id_order, id_employee) => {
        try {
            const response = await axios.put(`/manage_orders/update_order/${id_order}`, {
                id_employee: id_employee !== 'null' ? parseInt(id_employee) : null,
            });
            if (response.status == 200) {
                setOrdersWithSortAndMap((prev) => {
                    const newOrders = [...prev];
                    const order = newOrders.find((order) => order.id_order == parseInt(id_order));
                    order.id_employee = id_employee !== 'null' ? parseInt(id_employee) : null;
                    return newOrders;
                });
            }
        } catch (err) {
            console.error(err);
            setError(err);
        }
    };

    const changePaidStatus = async (id_order, newPaidStatus) => {
        try {
            const response = await axios.put(`/manage_orders/update_order_paid/${id_order}`, {
                paid: parseInt(newPaidStatus),
            });
            if (response.status == 200) {
                setOrdersWithSortAndMap((prev) => {
                    const newOrders = [...prev];
                    const order = newOrders.find((order) => order.id_order == parseInt(id_order));
                    order.paid = parseInt(newPaidStatus);
                    return newOrders;
                });
            }
        } catch (err) {
            console.error(err);
            setError(err);
        }
    };

    const changeOrderStatus = async (id_order, status) => {
        try {
            const response = await axios.put(`/manage_orders/update_order/${id_order}`, {
                status: parseInt(status),
            });
            if (response.status == 200) {
                setOrdersWithSortAndMap((prev) => {
                    const newOrders = [...prev];
                    const order = newOrders.find((order) => order.id_order == parseInt(id_order));
                    order.finished_at = parseInt(status) == 2 ? new Date().toUTCString() : null;
                    order.status = parseInt(status);
                    return newOrders;
                });
            }
        } catch (err) {
            console.error(err);
            setError(err);
        }
    };

    const onClickRemoveOrder = async (id_order) => {
        if (window.confirm(`Справді видалити замовлення № ${id_order}?`)) {
            const response = await axios.delete(`/manage_orders/delete_order/${id_order}`);
            if (response.status == 200) {
                setOrdersWithSortAndMap((prev) => {
                    return prev.filter((order) => order.id_order != id_order);
                });
            }
        }
    };

    const onClickRemoveOrderItem = async (id_order_item) => {
        if (window.confirm(`Справді видалити замовлену послугу № ${id_order_item}?`)) {
            const response = await axios.delete(`/manage_orders/delete_order_item/${id_order_item}`);
            if (response.status == 200) {
                setOrdersWithSortAndMap((prev) =>
                    prev.map((order) => {
                        const newOrder = { ...order };
                        newOrder.order_items = newOrder.order_items.filter(
                            (order_item) => order_item.id_order_item != id_order_item,
                        );
                        return newOrder;
                    }),
                );
            }
        }
    };

    const onClickRemoveOrderItemGood = async (id_order_items_good) => {
        if (window.confirm(`Справді видалити замовлений товар № ${id_order_items_good}?`)) {
            const response = await axios.delete(
                `/manage_orders/delete_order_item_good/${id_order_items_good}`,
            );
            if (response.status == 200) {
                setOrdersWithSortAndMap((prev) =>
                    prev.map((order) => {
                        const newOrder = { ...order };
                        newOrder.order_items_goods = newOrder.order_items_goods.filter(
                            (order_items_good) => order_items_good.id_order_items_good != id_order_items_good,
                        );
                        return newOrder;
                    }),
                );
            }
        }
    };

    const handleAddDiscount = async (id_order) => {
        await axios
            .put(`/set_discount/`, { id_order, discount })
            .then((res) => console.log(res))
            .catch((err) => console.log(err));
        console.log(setDiscount(0));
        window.location.reload();
    };

    return (
        <div className="inf_wrapp">
            <div className='d-flex justify-content-center align-items-center'>
                <div className='w-50 rounded p-3'>
                    <UserNavigation />

                </div>
            </div>
            <div className="mx-auto p-3">


                <div className="mx-auto p-3">
                    <div className="">
                        <h2>Замовлення</h2>
                    </div>

                    {orders?.length > 0 ? (
                        <>
                            <div style={{ marginTop: '20px' }} className=" d-flex justify-content-between ">
                                <div className="d-flex gap-1">
                                    <span>
                                        Всього замовлень: <b>{orders.length}</b>
                                    </span>
                                    <span style={{ marginLeft: '20px' }}>
                                        Всього послуг:{' '}
                                        <b>
                                            {orders.reduce(
                                                (acc, order) =>
                                                    acc +
                                                    order?.order_items?.reduce((acc, order_item) => acc + order_item.count, 0),
                                                0,
                                            )}
                                        </b>
                                    </span>
                                    <span style={{ marginLeft: '20px' }}>
                                        Всього товарів:{' '}
                                        <b>
                                            {orders.reduce(
                                                (acc, order) =>
                                                    acc +
                                                    order?.order_items_goods?.reduce(
                                                        (acc, order_item) => acc + order_item.count,
                                                        0,
                                                    ),
                                                0,
                                            )}
                                        </b>
                                    </span>
                                    <input
                                        type="text"
                                        name="search"
                                        placeholder="Search"
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                    />
                                </div>
                            </div>
                            <div style={{ marginTop: '30px' }}>
                                <span>Сортувати по </span>
                                <select defaultValue={'created_at'} onChange={(e) => setSortField(e.target.value)}>
                                    <option value="id_order">Замовленню</option>
                                    <option value="created_at">Дата створення</option>
                                    <option value="finished_at">Дата виконання</option>
                                    <option value="status">Статус</option>
                                    {/* <option value="price">Ціна</option> */}
                                    <option value="cost">Вартість</option>
                                </select>
                                <span> за </span>
                                <select defaultValue={-1} onChange={(e) => setSortTypeAsc(parseInt(e.target.value))}>
                                    <option value="1">зростанням</option>
                                    <option value="-1">спаданням</option>
                                </select>
                            </div>

                            <div
                                className=""
                                style={{
                                    marginTop: '30px',
                                    display: 'grid',
                                    gridTemplateColumns: 'repeat(auto-fill, minmax(400px, 1fr))',
                                    gap: '50px',
                                }}>
                                {filteredList.map((order) => (
                                    <div style={{ maxWidth: '650px' }} key={order.id_order} className="card mb-3">
                                        <div className="card-body">
                                            <div>
                                                <h5 className="card-title">Замовлення №{order.id_order}</h5>
                                                <p className="card-text">
                                                    <b>Замовник:</b> {`${order.name} ${order.surname}`} <br />{' '}
                                                    <a
                                                        style={{ textDecoration: 'none', color: 'black' }}
                                                        href={`mailto:${order.email}`}>
                                                        {order.email}
                                                    </a>
                                                    <br />
                                                    <a
                                                        style={{ textDecoration: 'none', color: 'black' }}
                                                        href={`tel:${order.phone}`}>
                                                        {order.phone}
                                                    </a>
                                                </p>
                                                {order.order_items?.length > 0 ? (
                                                    <>
                                                        <h5 style={{ marginTop: '25px' }}>
                                                            <b>Послуги:</b>
                                                        </h5>
                                                        <ul className="list-group mb-3">
                                                            {order.order_items.map((order_item, index) => (
                                                                <li
                                                                    style={{ display: 'flex', justifyContent: 'space-between' }}
                                                                    key={index}
                                                                    className="list-group-item">
                                                                    {order_item.title} - ₴{order_item.price} x {order_item.count}{' '}
                                                                    <button
                                                                        onClick={() => onClickRemoveOrderItem(order_item.id_order_item)}
                                                                        className="btn btn-sm btn-secondary">
                                                                        -
                                                                    </button>
                                                                </li>
                                                            ))}
                                                        </ul>
                                                        <p>
                                                            <b>Сума:</b> ₴
                                                            {order.order_items.reduce(
                                                                (acc, item) => acc + item.count * item.price,
                                                                0,
                                                            )}
                                                        </p>
                                                    </>
                                                ) : (
                                                    <></>
                                                )}
                                                {order.order_items_goods?.length > 0 ? (
                                                    <>
                                                        <h5 style={{ marginTop: '25px' }}>
                                                            <b>Товари:</b>
                                                        </h5>
                                                        <ul className="list-group mb-3">
                                                            {order.order_items_goods.map((order_item, index) => (
                                                                <li
                                                                    style={{ display: 'flex', justifyContent: 'space-between' }}
                                                                    key={index}
                                                                    className="list-group-item">
                                                                    {order_item.title} - ₴{order_item.price} x {order_item.count}{' '}
                                                                    <button
                                                                        onClick={() =>
                                                                            onClickRemoveOrderItemGood(order_item.id_order_items_good)
                                                                        }
                                                                        className="btn btn-sm btn-secondary">
                                                                        -
                                                                    </button>
                                                                </li>
                                                            ))}
                                                        </ul>
                                                        <p>
                                                            <b>Сума:</b> ₴
                                                            {order.order_items_goods.reduce(
                                                                (acc, item) => acc + item.count * item.price,
                                                                0,
                                                            )}
                                                        </p>
                                                    </>
                                                ) : (
                                                    <></>
                                                )}

                                                {/* Elements rendered only once per order */}
                                                <p>
                                                    <b>Вартість:</b> ₴{order.cost}
                                                </p>
                                                {order.order_items?.length > 0 ? (
                                                    <p>
                                                        <b>Тривалість:</b> {order.time} годин
                                                    </p>
                                                ) : (
                                                    <></>
                                                )}

                                                <p>
                                                    <b>Авто:</b>{' '}
                                                    {order.car ? (
                                                        <>
                                                            {order.car.brand} {order.car.model} <b>({order.car.VIN})</b>
                                                        </>
                                                    ) : (
                                                        'Не вказано'
                                                    )}
                                                </p>
                                                {order.order_items?.length > 0 ? (
                                                    <p style={{ display: 'flex', justifyContent: 'space-between' }}>
                                                        <b>Майстер:</b>{' '}
                                                        {employees && (
                                                            <select
                                                                style={{ width: '160px', height: '30px' }}
                                                                defaultValue={order.id_employee}
                                                                onChange={(e) => changeOrderEmployee(order.id_order, e.target.value)}>
                                                                <option value="null">Не призначено</option>
                                                                {employees?.map((employee) => (
                                                                    <option key={employee.id_employee} value={employee.id_employee}>
                                                                        {`${employee.name} ${employee.surname} (${employee.position})`}
                                                                    </option>
                                                                ))}
                                                            </select>
                                                        )}
                                                    </p>
                                                ) : (
                                                    <></>
                                                )}

                                                <p style={{ display: 'flex', justifyContent: 'space-between' }}>
                                                    <b>Статус:</b>
                                                    <select
                                                        style={{ height: '30px' }}
                                                        defaultValue={order.status}
                                                        onChange={(e) => changeOrderStatus(order.id_order, e.target.value)}>
                                                        <option value="0">В обробці</option>
                                                        <option value="1">В роботі</option>
                                                        <option value="2">Виконано</option>
                                                    </select>
                                                </p>
                                                <p>
                                                    <b>Знижка:</b>
                                                    <span style={{ marginRight: '5px' }}>
                                                        {order.discount ? (
                                                            <>
                                                                {order.discount % 1 === 0
                                                                    ? order.discount
                                                                    : Number(order.discount).toFixed(2)}
                                                            </>
                                                        ) : (
                                                            0
                                                        )}
                                                        ₴
                                                    </span>{' '}
                                                    <br />
                                                </p>
                                                <p
                                                    style={{
                                                        display: 'flex',
                                                        justifyContent: 'space-between',
                                                        alignItems: 'baseline',
                                                    }}>
                                                    <input
                                                        className="discount"
                                                        placeholder="Введіть знижку"
                                                        style={{ width: '160px', marginTop: '15px' }} // Adjust width as needed
                                                        onChange={(e) => setDiscount(e.target.value)}
                                                        type="text"
                                                    />
                                                    <button
                                                        onClick={(e) => handleAddDiscount(order.id_order)}
                                                        className="btn btn-primary">
                                                        Змінити знижку
                                                    </button>
                                                </p>
                                                <div>
                                                    <b>Оплата:</b>
                                                    <select
                                                        style={{ height: '30px', marginLeft: '10px' }}
                                                        defaultValue={order.paid}
                                                        onChange={(e) => changePaidStatus(order.id_order, e.target.value)}>
                                                        <option value="0">Не оплачено</option>
                                                        <option value="1">Оплачено</option>
                                                    </select>
                                                </div>
                                                <div style={{ paddingTop: '20px' }}>
                                                    <p>
                                                        <b>Дата створення:</b>
                                                        <br />
                                                        {new Date(Date.parse(order.created_at ?? '')).toLocaleString('uk-ua', {
                                                            dateStyle: 'full',
                                                            timeStyle: 'short',
                                                        })}
                                                    </p>
                                                    <p>
                                                        <b>Дата виконання:</b>
                                                        <br />
                                                        {order.finished_at
                                                            ? new Date(Date.parse(order.finished_at)).toLocaleString('uk-ua', {
                                                                dateStyle: 'full',
                                                                timeStyle: 'short',
                                                            })
                                                            : 'Не виконано'}
                                                    </p>
                                                </div>
                                            </div>

                                            <div>
                                                <div
                                                    style={{ paddingTop: '30px' }}
                                                    className="d-flex justify-content-between mt-2">
                                                    <button
                                                        onClick={() => onClickRemoveOrder(order.id_order)}
                                                        className="btn btn-sm btn-danger">
                                                        Видалити замовлення
                                                    </button>
                                                    <Link to={`/receipt/${order.id_order}`} className="btn btn-sm btn-primary">
                                                        Отримати квитанцію
                                                    </Link>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </>
                    ) : (
                        <div>
                            <h5>Замовлень немає...</h5>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default UserOrdersInfo;
