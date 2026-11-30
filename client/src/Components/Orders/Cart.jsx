import { useDispatch, useSelector } from 'react-redux';
import { addItem, clearItems, minusItem, removeItem, setIdCar } from '../../redux/cart/slice';
import { addItem as addItemGoods, clearItems as clearItemsGoods, minusItem as minusItemGoods, removeItem as removeItemGoods } from '../../redux/cart/sliceGoods';

import { Link, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';

import useAxios from '../../hooks/useAxios';

const Cart = () => {
	const axios = useAxios();
	const navigate = useNavigate();
	const dispatch = useDispatch();
	const { items, totalPrice, id_car } = useSelector((state) => state.cart);
	const { items: itemsGoods, totalPrice: totalPriceGoods } = useSelector((state) => state.cartGoods);

	const [successOrder, setSuccessOrder] = useState(false);
	const [error, setError] = useState(false);
	const [userID, setUserID] = useState(null);
	const [cars, setCars] = useState(null);

	useEffect(() => {
		if (!id_car && cars?.length > 0) {
			dispatch(setIdCar(cars[cars?.length - 1].id_car));
		}
	}, [cars, dispatch, id_car]);


	const getCars = async () => {
		try {
			const response = await axios.get('/cars');
			setCars(response.data);
		} catch (err) {
			console.log(err);
		}
	};

	useEffect(() => {
		{ localStorage.getItem('role') ? getCars() : <></> }
	}, []);

	const onClickClear = () => {
		if (window.confirm('Очистити корзину?')) {
			dispatch(clearItems());
			dispatch(clearItemsGoods());
		}
	};

	const onClickAdd = (id) => {
		dispatch(addItem({ id_service: id }));
	};

	const onClickMinus = (id) => {
		dispatch(minusItem(id));
	};

	const onClickRemove = (id) => {
		if (window.confirm('Прибрати послугу?')) {
			dispatch(removeItem(id));
		}
	};

	const handleSelectCar = (id) => {
		const selectedIdCar = parseInt(id);
		if (isNaN(selectedIdCar)) {
			navigate('/create_car');
			return;
		}
		dispatch(setIdCar(parseInt(id)));
	};

	const onClickAddGood = (id) => {
		const itemIndex = itemsGoods.findIndex(item => item.id_good === id);
		if (itemIndex !== -1) {
			const updatedGoods = [...itemsGoods];
			if (updatedGoods[itemIndex].quantity > 0) {
				dispatch(addItemGoods({ id_good: id }));
				// updatedGoods[itemIndex].quantity -= 1;
				// if (updatedGoods[itemIndex].quantity < 0) {
				// 	updatedGoods[itemIndex].quantity = 0;
				// }
				// localStorage.setItem('cart_goods', JSON.stringify({ items: updatedGoods }));
			}
		}
	};

	const onClickMinusGood = (id) => {
		dispatch(minusItemGoods(id));
	};

	const onClickRemoveGood = (id) => {
		if (window.confirm('Прибрати товар?')) {
			dispatch(removeItemGoods(id));
		}
	};

	const handleMakeOrder = async () => {
		if (items?.length > 0) {
			if (id_car === null) {
				alert('Виберіть авто для оформлення замовлення');
				return;
			}
			if (window.confirm('Оформити замовлення?')) {
				try {
					const response = await axios.post(
						'/make_order',
						{ orderServices: items, orderGoods: itemsGoods, id_car: id_car },
						{ withCredentials: true },
					);
					if (response.data.Status === 'Success') {
						dispatch(clearItems());
						dispatch(clearItemsGoods());
						setSuccessOrder(true);
					}
				} catch (error) {
					setError(error);
					console.error(error);
				}
			}
		} else {
			if (window.confirm('Оформити замовлення?')) {

				const db_data = await axios.get('/goods');
				let err = '';
				if (db_data.status === 200) {
					console.log(db_data.data);
					itemsGoods.forEach(item => {
						const dbItem = db_data.data.find(dbItem => dbItem.id_good === item.id_good);
						if (dbItem && item.count > dbItem.quantity) {
							alert(`Помилка: Кількість товару '${item.title}' у замовленні (${item.quantity}) перевищує наявну (${dbItem.quantity}).`);
							err = 1;
							return;
						}
						else {

						}

					})
				}
				if (err !== 1) {
					try {
						const response = await axios.put(
							'/update-quantity',
							{ orderGoods: itemsGoods },
						);
						if (response.status === 200) {

							try {
								const response = await axios.post(
									'/make_order',
									{ orderServices: items, orderGoods: itemsGoods, id_car: null },
									{ withCredentials: true },
								);
								if (response.data.Status === 'Success') {
									dispatch(clearItems());
									dispatch(clearItemsGoods());
									setSuccessOrder(true);
								}
							} catch (error) {
								setError(error);
								console.error(error);
							}
						}
					} catch (error) {
						setError(error);
						console.error(error);
					}
				}
			}
		}
	};

	return (
		<div className="inf_wrapp">
			<div className="w-50 mx-auto p-3">
				<div className="">
					<h2>Корзина</h2>
					{items?.length > 0 || itemsGoods?.length > 0 ?
						<button onClick={onClickClear} className="btn btn-sm btn-primary">
							Очистити
						</button>
						: null
					}
				</div>
				{successOrder && <span className="text-bg-success p-1">Замовлення успішно прийняте!</span>}
				{error && <span className="text-bg-danger p-1">Помилка оформлення замовлення!</span>}
				{items?.length > 0 || itemsGoods?.length > 0 ? (
					<div>
						{items?.length > 0 && (
							<table className="table">
								<thead>
									<tr>
										<th>Назва</th>
										<th>Ціна</th>
										<th>Час виконання</th>
										<th>Кількість</th>
										<th>Вартість</th>
										<th></th>
									</tr>
								</thead>
								<tbody>
									{items.map((item, i) => (
										<tr key={i}>
											<td>{item.title}</td>
											<td>{item.price}</td>
											<td>{item.time}</td>
											<td className="gap-1 d-flex align-items-center">
												<button
													onClick={() => onClickAdd(item.id_service)}
													className="btn btn-sm btn-primary">
													+
												</button>
												<span>{item.count}</span>
												<button
													onClick={() => onClickMinus(item.id_service)}
													className="btn btn-sm btn-primary">
													-
												</button>
											</td>
											<td>{item.count * Number(item.price)} ₴</td>
											<td>
												<button
													onClick={() => onClickRemove(item.id_service)}
													className="btn btn-sm btn-danger">
													Видалити
												</button>
											</td>
										</tr>
									))}
								</tbody>
							</table>
						)}
						{itemsGoods?.length > 0 && (
							<table className="table">
								<thead>
									<tr>
										<th>Назва</th>
										<th>Ціна</th>
										<th>Кількість</th>
										<th>Вартість</th>
										<th></th>
									</tr>
								</thead>
								<tbody>
									{itemsGoods.map((item, i) => (
										<tr key={i}>
											<td>{item.title}</td>
											<td>{item.price}</td>
											<td className="gap-1 d-flex align-items-center">
												<button
													onClick={() => onClickAddGood(item.id_good)}
													className="btn btn-sm btn-primary"
													disabled={item.quantity <= 0}>
													+
												</button>
												<span>{item.count}</span>
												<button
													onClick={() => onClickMinusGood(item.id_good)}
													className="btn btn-sm btn-primary">
													-
												</button>
											</td>
											<td>{item.count * Number(item.price)} ₴</td>
											<td>
												<button
													onClick={() => onClickRemoveGood(item.id_good)}
													className="btn btn-sm btn-danger">
													Видалити
												</button>
											</td>
										</tr>
									))}
								</tbody>
							</table>
						)}
						{localStorage.getItem('role') !== 'user' ? (
							<div>
								<p>
									Для оформлення замовлення потрібно <Link to={'/login'}>авторизуватись</Link> або{' '}
									<Link to={'/register'}>зареєструватись</Link>
								</p>
							</div>
						) : (
							items?.length > 0 ? (
								cars && cars.length > 0 ? (
									<div>
										Виберіть авто для оформлення замовлення:{' '}
										<select
											defaultValue={id_car ?? cars[cars?.length - 1].id_car}
											onChange={(e) => handleSelectCar(e.target.value)}>
											{cars?.map((car) => (
												<option key={car.id_car} value={car.id_car}>
													{car.brand} {car.model} ({car.VIN})
												</option>
											))}
											<option value={null}>Додати автівку</option>
										</select>
									</div>
								) : (
									<div>
										<p>
											Для оформлення замовлення необхідно{' '}
											<b>
												<Link to={'/create_car'}>додати авто</Link>
											</b>
										</p>
									</div>
								)
							) : null
						)}
						<div className="d-flex justify-content-between">
							<div className="d-flex gap-1">
								<span>
									Всього послуг: <b>{items.reduce((acc, item) => acc + item.count, 0)}</b>
								</span>
								<span>
									Всього товарів: <b>{itemsGoods.reduce((acc, item) => acc + item.count, 0)}</b>
								</span>
								<span>
									Ціна замовлення: <b>{totalPrice + totalPriceGoods} ₴</b>
								</span>
							</div>
							{localStorage.getItem('role') === 'user' && (
								<div>
									<button
										onClick={handleMakeOrder}
										disabled={!cars || cars?.length === 0}
										className="btn btn-success">
										<span>Оформити</span>
									</button>
								</div>
							)}
						</div>
					</div>
				) : (
					<div>
						<h5>Корзина пуста...</h5>
					</div>
				)}
			</div>
		</div>
	);
};

export default Cart;
