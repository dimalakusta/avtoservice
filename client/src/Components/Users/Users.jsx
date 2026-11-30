import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import useAxios from '../../hooks/useAxios';

const Users = () => {
	const axios = useAxios();
	const [data, setData] = useState([]);

	const navigate = useNavigate();

	const GetUsers = async () => {
		await axios
		.get('/clients')
		.then((res) => setData(res.data))
		.catch((err) => console.log(err));
	}

	useEffect(() => {
		GetUsers()
	}, []);

	const handleDelete = async (id) => {
		try {
			await axios.delete('/delete_client/' + id);
			setData(data.filter(client => client.id !== id));
		} catch (err) {
			console.log(err);
		}
		
	};


	return (
		<div className="d-flex justify-content-center align-items-center inf_wrapp">
			<div className="bg-white rounded p-3" style={{ width: "70%" }}>
				<h2>Клієнти</h2>
				<Link to="/clients/create_client" className="btn btn-success">
					Добавити нового клієнта
				</Link>
				<div style={{ marginTop: "30px", display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(186px, 1fr))", gap: "50px" }}>
					{data.map((d, i) => (
						<div className='client_card' key={i}>
							<img style={{ width: "150px" }} src={'https://cdn1.iconfinder.com/data/icons/user-pictures/101/malecostume-1024.png'} alt="" />
							<p style={{ fontWeight: "700", paddingTop: "10px" }}>{d.name} {d.surname}</p>
							<a href={`mailto:${d.email}`} style={{ fontWeight: "600", textDecoration: "none", color: "black" }}>{d.email}</a>
							<a href={`tel:${d.phone}`} style={{ fontWeight: "600", textDecoration: "none", color: "black" }}>{d.phone}</a>
							<div style={{ display: "flex", justifyContent: "space-evenly", width: "100%" }}>
								<button
									onClick={(e) => handleDelete(d.id)}
									className="btn btn-sm btn-danger">
									Видалити
								</button>
							</div>
						<p style={{paddingTop:"10px"}}><Link to={`/client/${d.id}/info`}>Більше інформації</Link></p>
						</div>
					))}
				</div>
			</div>
		</div>
	);
}

export default Users;
