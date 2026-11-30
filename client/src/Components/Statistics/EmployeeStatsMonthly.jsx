import React, { useState, useEffect } from 'react';
import useAxios from '../../hooks/useAxios';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Link } from 'react-router-dom';


const EmployeeStatsMonthly = () => {
    const axios = useAxios();

    const [earnings, setEarnings] = useState([]);
    const [years, setYears] = useState([]);
    const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
    const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth() + 1);

    const months = [
        { value: 1, label: 'Січень' },
        { value: 2, label: 'Лютий' },
        { value: 3, label: 'Березень' },
        { value: 4, label: 'Квітень' },
        { value: 5, label: 'Травень' },
        { value: 6, label: 'Червень' },
        { value: 7, label: 'Липень' },
        { value: 8, label: 'Серпень' },
        { value: 9, label: 'Вересень' },
        { value: 10, label: 'Жовтень' },
        { value: 11, label: 'Листопад' },
        { value: 12, label: 'Грудень' },
    ];
    const fetchYears = async () => {
        try {
            const res = await axios.get('/years');
            setYears(res.data);
        } catch (err) {
            console.log(err);
        }
    };
    useEffect(() => {
        fetchYears();
    }, []);

    useEffect(() => {
        if (selectedYear && selectedMonth) {
            fetchEarnings(selectedYear, selectedMonth);
        }
    }, [selectedYear, selectedMonth]);

    const fetchEarnings = async (year, month) => {
        try {
            const res = await axios.get(`/earnings/${year}/${month}`);
            setEarnings(res.data);
        } catch (err) {
            console.log(err);
        }
    };

    const handleYearChange = (e) => {
        const year = e.target.value;
        setSelectedYear(year);
        setSelectedMonth('');
    };

    const handleMonthChange = (e) => {
        const month = e.target.value;
        setSelectedMonth(month);
        fetchEarnings(selectedYear, month);
    };

    return (
        <div className="inf_wrapp">
            <div className="container mt-4">
                <Link className='btn btn-danger' to='/stats' >Назад</Link>
                <h2>Заробіток та замовлення працівників помісячно</h2>
                <div style={{ display:"flex", justifyContent:"space-between", maxWidth: "800px" }} className="mb-3">
                    <div style={{display:"flex", justifyContent:"space-between", maxWidth:"450px" }}>
                        <select style={{maxWidth:"200px"}} className="form-select mb-2" value={selectedYear} onChange={handleYearChange}>
                            <option value="">Виберіть рік</option>
                            {years.map((year, index) => (
                                <option key={index} value={year.year}>
                                    {year.year}
                                </option>
                            ))}
                        </select>
                        <select style={{maxWidth:"200px", marginLeft:"50px"}} className="form-select mb-2" value={selectedMonth} onChange={handleMonthChange} disabled={!selectedYear}>
                            <option value="">Виберіть місяць</option>
                            {months.map((month) => (
                                <option key={month.value} value={month.value}>
                                    {month.label}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <Link to='/employee_stats_total' className="btn btn-primary" >Показати загальні заробітки</Link>
                    </div>
                </div>
                {earnings.length === 0 ? (
                    <p>У цьому місяці не було виконано жодного замовлення.</p>
                ) : (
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
                            {earnings.map((earning, index) => (
                                <tr key={index}>
                                    <td>{earning.id_employee}</td>
                                    <td>{earning.employee_name}</td>
                                    <td>{earning.total_orders}</td>
                                    <td>₴ {earning.total_earnings}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    );
};

export default EmployeeStatsMonthly;
