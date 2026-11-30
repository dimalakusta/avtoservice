import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { addItem } from '../../redux/cart/slice';
import useAxios from '../../hooks/useAxios';

const Services = () => {
	const axios = useAxios();
	const [data, setData] = useState([]);
	const dispatch = useDispatch();

	const navigate = useNavigate();

	const getServices = async () => {
		await axios
			.get('/services')
			.then((res) => setData(res.data))
			.catch((err) => console.log(err));
	}

	useEffect(() => {
		getServices()
	}, []);

	const handleDelete = async (id) => {
		try {
			await axios.delete('/delete_service/' + id);
			setData(data.filter(service => service.id_service !== id));
		} catch (err) {
			console.log(err);
		}
	}; 

	const handleAddToCart = async (id) => {
		const { data: responseItem } = await axios.get('/get_service/' + id);

		dispatch(addItem(responseItem[0]));
	};

	return (
		<div className="d-flex justify-content-center align-items-center inf_wrapp">
			<div className="bg-white rounded p-3" style={{width:"70%"}}>
				<h2>Послуги</h2>
				{localStorage.getItem('role') === 'admin' ? (
					<Link to="/services/create_service" className="btn btn-success">
						Добавити нову послугу
					</Link>
				) : (
					<></>
				)}

				<table className="table">
					<thead>
						<tr>
							<th>Назва</th>
							<th>Ціна</th>
							<th>Час виконання</th>
							{localStorage.getItem('role') === 'admin' ? <th>Дії</th> : <th></th>}
						</tr>
					</thead>
					<tbody>
						{data.map((d, i) => (
							<tr key={i}>
								<td>{d.title}</td>
								<td>{d.price} ₴</td>
								<td>{d.time} год.</td>
								{localStorage.getItem('role') === 'admin' ? (
									<td>
										<Link
											to={`/services/update_service/${d.id_service}`}
											className="btn btn-sm btn-primary"
											style={{marginRight:"20px"}}>
											Редагувати
										</Link>
										<button
											onClick={(e) => handleDelete(d.id_service)}
											className="btn btn-sm btn-danger">
											Видалити
										</button>
									</td>
								) : (
									<td>
										<button
											onClick={(e) => handleAddToCart(d.id_service)}
											className="btn btn-sm btn-danger">
											Добавити в корзину
										</button>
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

export default Services;
