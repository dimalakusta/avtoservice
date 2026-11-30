import { useCallback, useEffect, useState } from 'react';
import {
	XAxis,
	YAxis,
	CartesianGrid,
	Tooltip,
	Legend,
	AreaChart,
	Area,
	ResponsiveContainer,
} from 'recharts';
import useLoading from '../../hooks/useLoading';
import useAxios from '../../hooks/useAxios';
import { Link } from 'react-router-dom';

const addCalcCostTime = (orders) => {
	const newOrders = orders?.map((order) => {
		order.cost = order.order_items.reduce(
			(acc, order_item) => acc + order_item.count * Number(order_item.price),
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

const Stats = () => {
	const axios = useAxios();

	const [orders, setOrders] = useState(null);
	const [ordersByEmployee, setOrdersByEmployee] = useState(null);
	const [employees, setEmployees] = useState(null);
	const [chartData, setChartData] = useState();
	const [chartDataForAll, setChartDataForAll] = useState();

	const [ordersIdEmployee, setOrdersIdEmployee] = useState(undefined);

	const fetchManageOrders = useCallback(async () => {
		axios
			.get('/manage_orders')
			.then((res) => setOrders(addCalcCostTime(res.data)))
			.catch((err) => console.log(err));
	}, []);

	const fetchManageOrderByEmployee = useCallback(async () => {
		axios
			.get('/manage_orders', { params: { id_employee: ordersIdEmployee } })
			.then((res) => setOrdersByEmployee(addCalcCostTime(res.data)))
			.catch((err) => console.log(err));
	}, [ordersIdEmployee]);

	const fetchEmployees = useCallback(async () => {
		axios
			.get('/employees')
			.then((res) => setEmployees(res.data))
			.catch((err) => console.log(err));
	}, []);

	const [getManageOrders, isLoadingManageOrders] = useLoading(fetchManageOrders);
	const [getManageOrdersByEmployee, isLoadingManageOrdersByEmployee] = useLoading(
		fetchManageOrderByEmployee,
	);
	const [getEmployees, isLoadingEmployees] = useLoading(fetchEmployees);

	useEffect(() => {
		getManageOrders();
	}, []);

	useEffect(() => {
		ordersIdEmployee && getManageOrdersByEmployee();
	}, [ordersIdEmployee]);

	useEffect(() => {
		getEmployees();
	}, []);

	const organizeDataByMonth = useCallback((orders, setChartData) => {
		const newOrders = [...orders];
		newOrders?.sort((a, b) => {
			return (
				(a['created_at'] ? Date.parse(a['created_at']) : 0) -
				(b['created_at'] ? Date.parse(b['created_at']) : 0)
			);
		});
		const monthlyData = {};

		newOrders.forEach((order) => {
			const monthYear = order.created_at?.slice(0, 7); 
			const status =
				order.status === 0 || order.status === 1
					? 'inprocess'
					: order.status === 2
					? 'finished'
					: null;
			if (status) {
				if (!monthlyData[monthYear]) {
					monthlyData[monthYear] = { monthYear, inprocess: 0, finished: 0, all: 0, income: 0 };
				}
				monthlyData[monthYear][status]++;
				monthlyData[monthYear].all++;
				if (status === 'finished') {
					monthlyData[monthYear].income += order.cost ?? 0;
				}
			}
		});
		const startDate = new Date(newOrders[0]?.created_at);
		const endDate = new Date();

		let currentDate = new Date(startDate);
		while (currentDate <= endDate) {
			const monthYear = currentDate.toISOString().slice(0, 7); 

			if (!monthlyData[monthYear]) {
				monthlyData[monthYear] = { monthYear, inprocess: 0, finished: 0, all: 0, income: 0 };
			}

			currentDate.setMonth(currentDate.getMonth() + 1);
		}

		const chData = Object.values(monthlyData).sort((a, b) =>
			a.monthYear.localeCompare(b.monthYear),
		);
		setChartData(chData);
	}, []);

	useEffect(() => {
		if (orders) {
			ordersIdEmployee && ordersByEmployee
				? organizeDataByMonth(ordersByEmployee, setChartData)
				: organizeDataByMonth(orders, (data) => {
						setChartData(data);
						setChartDataForAll(data);
				  });
		}
	}, [orders, ordersByEmployee, ordersIdEmployee, organizeDataByMonth]);

	return (
		<div className="inf_wrapp">
			<div className="mx-auto p-3">
				<div style={{marginBottom:"50px"}}>
				<Link className='btn btn-primary' to='/employee_stats_total'>Заробітня плата працівників за весь час</Link>
				<Link style={{marginLeft:"30px"}} className='btn btn-primary' to='/employee_stats_monthly'>Заробітня плата працівників помісячно</Link>
				</div>

				<h2 className="d-inline ">Статистика для </h2>
				<select
					defaultValue={'null'}
					onChange={(e) => {
						setOrdersIdEmployee(e.target.value == 'null' ? undefined : e.target.value);
						e.target.value == 'null' && setOrdersByEmployee(null);
					}}>
					<option value="null">усіх</option>
					{employees?.map((employee) => (
						<option
							key={employee.id_employee}
							value={
								employee.id_employee
							}>{`${employee.name} ${employee.surname}(${employee.position})`}</option>
					))}
				</select>
				{isLoadingManageOrders ||
				isLoadingEmployees ||
				(ordersIdEmployee && isLoadingManageOrdersByEmployee) ? (
					<span className="text-bg-info p-1">Завантаження даних...</span>
				) : (
					chartData && (
						<div className=" ">
							<div>
								<h5>Замовлення помісячно</h5>
								<ResponsiveContainer width="100%" height={600}>
									<AreaChart data={chartData}>
										<Area
											type="monotone"
											name="В процесі"
											dataKey="inprocess"
											stroke="#8884d8"
											fillOpacity={0.6}
											fill="#8884d8"
											stackId={1}
										/>
										<Area
											type="monotone"
											name="Успішно завершені"
											dataKey="finished"
											stroke="#82ca9d"
											fillOpacity={0.6}
											fill="#82ca9d"
											stackId={1}
										/>
										<XAxis
											dataKey="monthYear"
											color=""
											label={{ value: 'Місяць', position: 'insideBottomRight', offset: -5 }}
										/>
										<YAxis
											domain={[0, Math.max(...chartDataForAll.map((order) => order.all + 1))]}
											label={{
												value: 'К-сть замовлень',
												angle: -90,
												position: 'insideLeft',
											}}
										/>
										<CartesianGrid strokeDasharray="8 8" />
										<Tooltip />
										<Legend />
									</AreaChart>
								</ResponsiveContainer>
								<div className="d-flex justify-content-center gap-1 w-100">
									<p className="d-inline ">
										Всього замовлень в процесі:{' '}
										<span>
											{chartData.reduce(
												(accumulator, currentValue) => accumulator + currentValue.inprocess,
												0,
											)}
										</span>
									</p>
									|
									<p className="d-inline ">
										Всього замовлень виконано:{' '}
										<span>
											{chartData.reduce(
												(accumulator, currentValue) => accumulator + currentValue.finished,
												0,
											)}
										</span>
									</p>
								</div>
							</div>
							<div>
								<h5>Прибуток помісячно</h5>
								<ResponsiveContainer width="100%" height={600}>
									<AreaChart data={chartData}>
										<Area
											type="monotone"
											name="Дохід"
											dataKey="income"
											stroke="#82ca9d"
											fillOpacity={0.6}
											fill="#82ca9d"
										/>
										<XAxis
											dataKey="monthYear"
											label={{ value: 'Місяць', position: 'insideBottomRight', offset: -5 }}
										/>
										<YAxis
											domain={[0, Math.max(...chartDataForAll.map((order) => order.income + 1))]}
											label={{
												value: 'Прибуток',
												angle: -90,
												position: 'insideLeft',
											}}
										/>
										<CartesianGrid strokeDasharray="8 8" />
										<Tooltip />
										<Legend />
									</AreaChart>
								</ResponsiveContainer>
								<div className="d-flex justify-content-center gap-1 w-100">
									<p className="d-inline ">
										Всього прибутку:{' '}
										<span>
											{chartData.reduce(
												(accumulator, currentValue) => accumulator + currentValue.income,
												0,
											)}
										</span>
									</p>
								</div>
							</div>
						</div>
					)
				)}
			</div>
		</div>
	);
};

export default Stats;
