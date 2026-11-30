
import React from 'react';

import { Link } from 'react-router-dom';


export const Account = () => {

	return (

		<div className="inf_wrapp">
			{
				localStorage.getItem('role') ?
					<></>
					:
					<div className="w-50 mx-auto p-3">

						<div style={{ marginTop: "60px", backgroundColor: '#fff', padding: '20px', borderRadius: '5px', boxShadow: '0 0 10px rgba(0,0,0,0.5)', zIndex: 999 }}>
							<h2>Неавторизований доступ</h2>
							<p>Для доступу до персонального кабінету вам потрібно авторизуватись або зареєструватись.</p>
							<div style={{ textAlign: 'right' }}>
								<Link to={'/login'} className='btn btn-primary' style={{ marginRight: '10px' }}>Авторизуватись</Link>
								<Link to={'/register'} className='btn btn-primary' >Зареєструватись</Link>
							</div>
						</div>
					</div>
			}
		</div>
	);
};


