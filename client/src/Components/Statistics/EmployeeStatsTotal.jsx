import React, { useState, useEffect } from 'react';
import useAxios from '../../hooks/useAxios';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Link } from 'react-router-dom';

const EmployeeStatsTotal = () => {
    const axios = useAxios();

    const [totalEarnings, setTotalEarnings] = useState([]);

    const fetchTotalEarnings = async () => {
        await axios.get('/total_earnings')
            .then(res => {
                setTotalEarnings(res.data);
            })
            .catch(err => {
                console.log(err);
            });
    };

    useEffect(() => {
        fetchTotalEarnings()
    }, [])

    return (
        <div className="inf_wrapp">
            <div className="container mt-4">
                <Link className='btn btn-danger' to='/stats' >Назад</Link>
                <h2>Заробіток та замовлення працівників за весь час</h2> 
                {totalEarnings.length > 0 && (
                    <div className="total-earnings mt-4">
                        <table className="table">
                            <thead>
                                <tr>
                                    <th>ID працівника</th>
                                    <th>Ім'я працівника</th>
                                    <th>Кількість замовлень</th>
                                    <th>Заробіток</th>
                                </tr>
                            </thead>
                            <tbody>
                                {totalEarnings.map((earning, index) => (
                                    <tr key={index}>
                                        <td>{earning.id_employee}</td>
                                        <td>{earning.employee_name}</td>
                                        <td>{earning.total_orders}</td>
                                        <td>₴ {earning.total_earnings} </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
};

export default EmployeeStatsTotal;
