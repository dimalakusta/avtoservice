import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import useAxios from '../../hooks/useAxios';

const Employees = () => {
	const axios = useAxios();

	const [data, setData] = useState([]);

	const navigate = useNavigate();

	const getEmployees = async () => {
		await axios
		.get('/employees')
		.then((res) => setData(res.data))
		.catch((err) => console.log(err));
	}

	useEffect(() => {
		getEmployees()
	}, []);

	const handleDelete = async (id) => {
	
		try {
			await axios.delete('/delete_employee/' + id);
			setData(data.filter(employee => employee.id_employee !== id));
		} catch (err) {
			console.log(err);
		}
	};
	
	return (
		<div className="d-flex justify-content-center align-items-center inf_wrapp">
			<div className="bg-white rounded p-3" style={{width:"70%"}}>
				<h2>Працівники</h2>
				{localStorage.getItem('role') === 'admin' ? (
					<Link to="/employees/create_employee" className="btn btn-success">
						Добавити нового робітника
					</Link>
				) : (
					<></>
				)}
				<div style={{marginTop:"30px", display: "grid", gridTemplateColumns:"repeat(auto-fill, minmax(215px, 1fr))", gap:"40px"}}>
					{data.map((d, i) => (
						<div className='employee_card' key={i}>
							<img style={{ width: "200px", height:"200px", borderRadius:"50%", objectFit:"cover"}} src={`http://localhost:8081/images/employees/`+d.image} alt="" />
							<p style={{fontWeight: "700", paddingTop:"40px"}}>{d.name} {d.surname}</p>
							<p style={{fontWeight: "600", paddingBottom:"20px"}}>{d.position}</p>
							
								{localStorage.getItem('role') === 'admin' ? (
									<div style={{display:"flex", justifyContent:"space-evenly", width:"100%"}}>
										<Link
											to={`/employees/update_employee/${d.id_employee}`}
											className="btn btn-sm btn-primary">
											Редагувати
										</Link>
										<button
											onClick={(e) => handleDelete(d.id_employee)}
											className="btn btn-sm btn-danger">
											Видалити
										</button>
									</div>
								) : (
									<></>
								)}
						</div>
					))}
				</div>
			</div>
		</div>
	);
};

export default Employees;
