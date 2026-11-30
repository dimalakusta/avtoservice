import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { InvalidMessage } from '../ResponseMessages/InvalidMessage';
import { setIdCar } from '../../redux/cart/slice';
import { useDispatch } from 'react-redux';
import useAxios from '../../hooks/useAxios';

const CreateCar = () => {
	const axios = useAxios();

	const dispatch = useDispatch();
	const [brand, setBrand] = useState('');
	const [model, setModel] = useState('');
	const [year, setYear] = useState('');
	const [vin, setVin] = useState('');


	const [ErrorInvalidMessage, setErrorInvalidMessage] = useState(null);

	const navigate = useNavigate();

	const handleSubmit = async (event) => {
		event.preventDefault();

		if (brand === '' || model === '' || year === '' || vin === '') {
			setErrorInvalidMessage(true);
			return;
		}

		await axios
			.post('/add_car', {  brand, model, year, vin })
			.then((res) => {
				dispatch(setIdCar(null)); // reset cart car id
				navigate(-1);
			})
			.catch((err) => console.log(err));
	};

	return (
		<div className="d-flex justify-content-center align-items-center inf_wrapp">
			<div className="w-50 rounded p-3">
				<form onSubmit={handleSubmit}>
					<h2>Добавити автомобіль</h2>
					<div className="mb-2">
						<div className="form-group">
							<div className="form-label-group">
								<label htmlFor="brand">Марка</label>
							</div>
							<div className="form-control-wrap">
								<input
									type="text"
									placeholder="Введіть марку"
									id="brand"
									className="form-control"
									onChange={(e) => setBrand(e.target.value)}
								/>
								{ErrorInvalidMessage && brand === '' ? <InvalidMessage /> : <></>}
							</div>
						</div>
					</div>
					<div className="mb-2">
						<div className="form-group">
							<div className="form-label-group">
								<label htmlFor="model">Модель</label>
							</div>
							<div className="form-control-wrap">
								<input
									type="text"
									placeholder="Введіть модель"
									id="model"
									className="form-control"
									onChange={(e) => setModel(e.target.value)}
								/>
								{ErrorInvalidMessage && model === '' ? <InvalidMessage /> : <></>}
							</div>
						</div>
					</div>
					<div className="mb-2">
						<div className="form-group">
							<div className="form-label-group">
								<label htmlFor="year">Рік випуску</label>
							</div>
							<div className="form-control-wrap">
								<input
									type="text"
									placeholder="Введіть рік випуску"
									id="year"
									className="form-control"
									onChange={(e) => setYear(e.target.value)}
								/>
								{ErrorInvalidMessage && year === '' ? <InvalidMessage /> : <></>}
							</div>
						</div>
					</div>
					<div className="mb-2">
						<div className="form-group">
							<div className="form-label-group">
								<label htmlFor="vin">VIN код</label>
							</div>
							<div className="form-control-wrap">
								<input
									type="text"
									placeholder="Введіть VIN код"
									id="vin"
									className="form-control"
									onChange={(e) => setVin(e.target.value)}
								/>
								{ErrorInvalidMessage && vin === '' ? <InvalidMessage /> : <></>}
							</div>
						</div>
					</div>
					<button className="btn btn-success">Створити</button>
					<Link className="btn btn-danger" onClick={() => navigate(-1)}>
						Назад
					</Link>
				</form>
			</div>
		</div>
	);
};

export default CreateCar;
