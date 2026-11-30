import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useRef } from 'react';
import generatePDF from 'react-to-pdf';
import useAxios from '../../hooks/useAxios';

export const Receipt = () => {
	const axios = useAxios();

	const logoPath = import.meta.env.VITE_LOGO_BLACK_PATH;

	const [dataInf, setDataInf] = useState([]);
	const [dataInfGoods, setDataInfGoods] = useState([]);
	const [dataOrder, setDataOrder] = useState([]);

	const { id } = useParams();

	const getOrderItems = async () => {
		await axios
			.get('/make_receipt', {
				withCredentials: true,
				params: { id_order: id },
			})
			.then((res) => (setDataInf(res.data[0].order_items), setDataInfGoods(res.data[0].order_items_goods), setDataOrder(res.data[0])))
			.catch((err) => console.log(err));
	};

	useEffect(() => {
		getOrderItems();
	}, []);

	const calcSum = () => {
		const s = dataInf.reduce((acc, item) => {
			return acc + item.count * item.price;
		}, 0) + dataInfGoods.reduce((acc, item) => {
			return acc + item.count * item.price;
		}, 0);
		return s;
	};

	const targetRef = useRef();

	return (
		<div style={{ paddingBottom: '50px' }} className="inf_wrapp">
			<div className="container">
				<div style={{ paddingTop: '50px', paddingBottom: '20px' }} className="">
					<button
						onClick={() => generatePDF(targetRef, { method: 'open' })}
						className="btn btn-success me-1">
						Роздрукувати
					</button>
				</div>
				<div style={{ paddingTop: '10px' }} ref={targetRef} id="content-id" className="row">
					<div className="col-lg-12">
						<div className="card">
							<div className="card-body">
								<div className="invoice-title">
									<h4 className="float-end font-size-15">
										Замовлення #{id}
										<span
											className={
												dataOrder.paid === 0
													? 'badge bg-danger font-size-12 ms-2'
													: 'badge bg-success font-size-12 ms-2'
											}>
											{dataOrder.paid === 0 ? 'Не оплачено' : 'Сплачено'}
										</span>
									</h4>
									<div className="mb-4">
										<img style={{ width: '200px' }} src={logoPath} alt="" />
									</div>
									<div className="text-muted">
										<p className="mb-1">м.Чернівці, Головна 265В, 58032</p>
										<p className="mb-1">
											<a
												style={{ textDecoration: 'none', color: 'rgba(33, 37, 41, 0.75)' }}
												href="mailto:lakusta021275@gmail.com">
												lakusta021275@gmail.com
											</a>
										</p>
										<p className="mb-1">
											<a
												style={{ textDecoration: 'none', color: 'rgba(33, 37, 41, 0.75)' }}
												href="tel:+380951096932">
												+38 (095) 109 69 32
											</a>
										</p>
									</div>
								</div>
								<hr className="my-4" />
								<div className="row">
									<div className="col-sm-4">
										<div className="text-muted">
											<h5 className="font-size-16 mb-3">Замовник:</h5>
											<h5 className="font-size-15 mb-2">
												{dataOrder.user_name} {dataOrder.user_surname}
											</h5>
											<p className="mb-1"></p>
											<p className="mb-1">
												<a
													style={{ textDecoration: 'none', color: 'rgba(33, 37, 41, 0.75)' }}
													href={`mailto:${dataOrder.user_email}`}>
													{dataOrder.user_email}
												</a>
											</p>
											<p className="mb-1">
												<a
													style={{ textDecoration: 'none', color: 'rgba(33, 37, 41, 0.75)' }}
													href={`tel:${dataOrder.user_phone}`}>
													{dataOrder.user_phone}
												</a>
											</p>
											<h5 style={{ paddingTop: "20px" }} className="font-size-16 mb-3">Автомобіль:</h5>
											{dataOrder.id_car !== null ?
												<p className="mb-1">

													{dataOrder.car_brand} {dataOrder.car_model} {dataOrder.car_year}
												</p>
												:
												<p className="mb-1">
													Авто не вибрано
												</p>
											}
										</div>
									</div>
									<div className="col-sm-4">
										{dataOrder.id_employee !== null ?
											<div className="text-muted" style={{ display: 'table', margin: 'auto' }}>
												<h5 className="font-size-16 mb-3">Виконавець:</h5>
												<h5 className="font-size-15 mb-2">
													{dataOrder.employee_name} {dataOrder.employee_surname}
												</h5>
												<p className="mb-1"></p>
												<p className="mb-1">{dataOrder.employee_position}</p>
											</div>
											: <></>
										}
									</div>
									<div className="col-sm-4">
										<div className="text-muted text-sm-end">
											<div>
												<h5 className="font-size-15 mb-1">Статус замовлення:</h5>
												{dataOrder.status === 0 ? <p>В обробці</p> : <></>}
												{dataOrder.status === 1 ? <p>В роботі</p> : <></>}
												{dataOrder.status === 2 ? <p>Успішно виконаний</p> : <></>}
											</div>
											<div className="mt-4">
												<h5 className="font-size-15 mb-1">Дата створення:</h5>
												<p>
													{new Date(Date.parse(dataOrder.created_at)).toLocaleString('uk-ua', {
														dateStyle: 'full',
														timeStyle: 'short',
													})}
												</p>
											</div>
											<div className="mt-4">
												<h5 className="font-size-15 mb-1">Дата завершення:</h5>
												<p>
													{dataOrder.finished_at
														? new Date(Date.parse(dataOrder.finished_at)).toLocaleString('uk-ua', {
															dateStyle: 'full',
															timeStyle: 'short',
														})
														: 'Не виконано'}
												</p>
											</div>
										</div>
									</div>
								</div>
								<div className="py-4">
									<h5 className="font-size-15">Деталі замовлення</h5>
									<div className="table-responsive">
										<table className="table align-middle table-nowrap table-centered mb-0">
											<thead>
												<tr>
													<th style={{ width: 70 }}>No.</th>
													<th>Послуги/товар</th>
													<th>Ціна</th>
													<th>Кількість</th>
													<th className="text-end" style={{ width: 120 }}>
														Загалом
													</th>
												</tr>
											</thead>
											<tbody>
												{dataInf?.length > 0 ?
													<>
														{dataInf.map((item, k) => (
															<tr key={k}>
																<th scope="row">{k + 1}</th>
																<td>
																	<div>
																		<h5 className="text-truncate font-size-14 mb-1">{item.title}</h5>
																	</div>
																</td>
																<td>$ {item.price}</td>
																<td>{item.count}</td>
																<td className="text-end">$ {item.price * item.count}</td>
															</tr>
														))}
													</>
													: <></>
												}
												{dataInfGoods?.length > 0 ?
													<>
														{dataInfGoods.map((item, k) => (
															<tr key={k}>
																<th scope="row">{k + 1}</th>
																<td>
																	<div>
																		<h5 className="text-truncate font-size-14 mb-1">{item.title}</h5>
																	</div>
																</td>
																<td>$ {item.price}</td>
																<td>{item.count}</td>
																<td className="text-end">₴ {item.price * item.count}</td>
															</tr>
														))}
													</>
													: <></>
												}
												<tr>
													<th scope="row" colSpan={4} className="text-end">
														Сума
													</th>
													<td className="text-end">₴ {calcSum()}</td>
												</tr>
												<tr>
													<th scope="row" colSpan={4} className="border-0 text-end">
														Знижка
													</th>
													<td className="border-0 text-end">₴
														{(dataOrder.discount) % 1 === 0 ?
															dataOrder.discount
															: Number(dataOrder.discount).toFixed(2)
														}
													</td>
												</tr>
												<tr>
													<th scope="row" colSpan={4} className="border-0 text-end">
														Загальна вартість
													</th>
													<td className="border-0 text-end">
														<h5 className="m-0 fw-semibold">
															₴{' '}
															{(calcSum() - dataOrder.discount) % 1 === 0
																? calcSum() - dataOrder.discount
																: (calcSum() - dataOrder.discount).toFixed(2)}
														</h5>
													</td>
												</tr>
											</tbody>
										</table>
									</div>
									<div className="d-print-none mt-4"></div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};
