import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import useAxios from '../../hooks/useAxios';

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
		order.cost_goods = order.order_items_goods.reduce(
			(acc, order_item) => acc + order_item.count * Number(order_item.price),
			0,
		);
		return order;
	});

	return newOrders;
};

const Orders = () => {
	const axios = useAxios();
	const [orders, setOrders] = useState(null);
	const [sortTypeAsc, setSortTypeAsc] = useState(-1);
	const [sortField, setSortField] = useState('created_at');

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
			const response = await axios.get('/orders', { withCredentials: true });
			if (response.status == 200) {
				setOrdersWithSortAndMap(response.data);
			}
		} catch (err) {
			console.error(err);
		}
	}, [setOrdersWithSortAndMap]);

	useEffect(() => {
		fetchOrders();
	}, []);

	useEffect(() => {
		setOrdersWithSortAndMap((prev) => {
			return prev ?? [];
		});
	}, [setOrdersWithSortAndMap]);

	return (
		<div className="inf_wrapp">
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
							{orders.map((order) => (
								<div style={{ maxWidth: '650px' }} key={order.id_order} className="card mb-3">
									<div className="card-body">
										<div>
											<div
												style={{ display: 'flex', justifyContent: 'space-between' }}
												className="card-title">
												<h4>Замовлення №{order.id_order}</h4>

												<p
													style={{ fontSize: '15px' }}
													className={
														order.paid === 0
															? 'badge bg-danger font-size-12 ms-2'
															: 'badge bg-success font-size-12 ms-2'
													}>
													{order.paid === 0 ? <b>Не оплачено</b> : <b>Оплачено</b>}
												</p>
											</div>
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
																{order_item.title} - ₴{order_item.price} x {order_item.count}
															</li>
														))}
													</ul>
													<p>
														<b>Сума:</b> ₴{order.cost}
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
																{order_item.title} - ₴{order_item.price} x {order_item.count}
															</li>
														))}
													</ul>
													<p>
														<b>Сума:</b> ₴{order.cost_goods}
													</p>
												</>
											) : (
												<></>
											)}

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
											<p>
												<b>Оплата:</b> <span>{order.paid === 0 ? "Не оплачено" : "Оплачено"}</span>
												
											</p>
											<p>
												<b>Загальна вартість:</b> ₴
												{(order.cost + order.cost_goods - order.discount) % 1 === 0
													? order.cost + order.cost_goods - order.discount
													: (order.cost + order.cost_goods - order.discount).toFixed(2)}
											</p>
											{order.order_items?.length > 0 ? (
												<p>
													<b>Тривалість:</b> {order.time} годин
												</p>
											) : (
												<></>
											)}

											<p>
												{order.id_car === null ? (
													<></>
												) : (
													<>
														<b>Авто:</b> {order.car.brand} {order.car.model}{' '}
														<b>({order.car.VIN})</b>
													</>
												)}
											</p>
											{order.order_items?.length > 0 ? (
												<p style={{ display: 'flex', justifyContent: 'space-between' }}>
													<b>Майстер:</b>{' '}
													{order.id_employee
														? `${order.name} ${order.surname} (${order.position})`
														: 'Не призначено'}
												</p>
											) : (
												<></>
											)}

											<p style={{ display: 'flex', justifyContent: 'space-between' }}>
												<b>Статус:</b>
												{order.status === 0 ? (
													<select
														style={{
															textAlign: 'center',
															color: '#fff',
															appearance: 'none',
															backgroundColor: '#f8be2e',
														}}
														disabled
														defaultValue={order.status}>
														<option value="0">В обробці</option>
														<option style={{ backgroundColor: '#28b7dd' }} value="1">
															В роботі
														</option>
														<option style={{ backgroundColor: '#53bb67' }} value="2">
															Успішно виконаний
														</option>
													</select>
												) : (
													<></>
												)}
												{order.status === 1 ? (
													<select
														style={{
															textAlign: 'center',
															color: '#fff',
															appearance: 'none',
															backgroundColor: '#28b7dd',
														}}
														disabled
														defaultValue={order.status}>
														<option value="0">В обробці</option>
														<option value="1">В роботі</option>
														<option value="2">Успішно виконаний</option>
													</select>
												) : (
													<></>
												)}
												{order.status === 2 ? (
													<select
														style={{
															paddingLeft: '10px',
															paddingRight: '10px',
															textAlign: 'center',
															color: '#fff',
															appearance: 'none',
															backgroundColor: '#53bb67',
														}}
														disabled
														defaultValue={order.status}>
														<option value="0">В обробці</option>
														<option value="1">В роботі</option>
														<option value="2">Успішно виконаний</option>
													</select>
												) : (
													<></>
												)}
											</p>

											{order.status === 2 ? (
												<p style={{ display: 'flex', justifyContent: 'end' }}>
													<Link
														to={`/receipt/${order.id_order}`}
														className="btn btn-sm btn-primary">
														Отримати квитанцію
													</Link>{' '}
												</p>
											) : (
												<></>
											)}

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

										<div></div>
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
	);
};

export default Orders;
