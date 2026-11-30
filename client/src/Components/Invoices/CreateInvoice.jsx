import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { FaCaretDown } from 'react-icons/fa';
import useAxios from '../../hooks/useAxios';

const formatToSQLDateTime = (date) => {
    const padTo2Digits = (num) => num.toString().padStart(2, '0');

    const year = date.getFullYear();
    const month = padTo2Digits(date.getMonth() + 1);
    const day = padTo2Digits(date.getDate());
    const hours = padTo2Digits(date.getHours());
    const minutes = padTo2Digits(date.getMinutes());
    const seconds = padTo2Digits(date.getSeconds());

    return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
};

const CreateInvoice = () => {
    const axios = useAxios();
    const navigate = useNavigate();

    const [invoiceNumber, setInvoiceNumber] = useState('');
    const [date, setDate] = useState(formatToSQLDateTime(new Date()));
    const [invoiceProvider, setInvoiceProvider] = useState(null);
    const [status, setStatus] = useState(0);
    const [providers, setProviders] = useState([]);

    useEffect(() => {
        const getProviders = async () => {
            try {
                const res = await axios.get('/invoices_providers');
                setProviders(res.data);
            } catch (err) {
                console.log(err);
            }
        };

        getProviders();
    }, [axios]);

    const handleChangeInvoiceDate = (date) => {
        const formattedDate = formatToSQLDateTime(date);
        setDate(formattedDate);
    };

    const handleProviderChange = (e) => {
        const provider = e.target.value;
        if (provider === 'add') {
            navigate('/create_provider');
        } else {
            setInvoiceProvider(provider === 'select' ? null : parseInt(provider, 10));
        }
    };

    const handleCreateInvoice = async () => {
        try {
            const response = await axios.post('/create_invoice', {
                invoiceNumber,
                date,
                provider: invoiceProvider,
                status
            });
            navigate(`/invoices/invoice/${response.data.id_invoice}`);
        } catch (error) {
            console.error('Помилка при створенні накладної:', error);
        }
    };

    return (
        <div className="inf_wrapp">
            <div className="mx-auto p-3">
                <div>
                    <h5>Прихідна накладна №
                        <input
                            style={{ width: "150px", marginLeft: "10px" }}
                            onChange={e => setInvoiceNumber(e.target.value)}
                        />
                        <span style={{ marginLeft: "20px", marginRight: "20px" }}>від</span>
                        <div className="date-picker-container">
                            <DatePicker
                                selected={new Date(date)}
                                onChange={(date) => handleChangeInvoiceDate(date)}
                                className="date-picker-input"
                            />
                            <FaCaretDown className="date-picker-icon" />
                        </div>
                    </h5>
                </div>
                <div style={{ marginTop: "30px" }}>
                    <h5>Постачальник
                        <select
                            value={invoiceProvider !== null ? invoiceProvider : 'select'}
                            style={{ marginLeft: "20px", marginRight: "30px" }}
                            onChange={handleProviderChange}
                        >
                            <option value="select">Виберіть постачальника</option>
                            {providers.map((provider) => (
                                <option key={provider.id_invoice_provider} value={provider.id_invoice_provider}>{provider.name}</option>
                            ))}
                            <option value="add">Добавити постачальника</option>
                        </select>
                     
                    </h5>
                </div>
                <div style={{ marginTop: "30px" }}>
                    <button className='btn btn-primary' onClick={handleCreateInvoice}>Створити</button>
                    <Link style={{ marginLeft: "15px" }} className='btn btn-danger' onClick={() => navigate(-1)}>Назад</Link>
                </div>
            </div>
        </div>
    );
}

export default CreateInvoice;
