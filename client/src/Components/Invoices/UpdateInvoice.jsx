import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { FaCaretDown } from 'react-icons/fa';
import useAxios from '../../hooks/useAxios';

const UpdateInvoice = () => {
    const axios = useAxios();

    const [invoice, setInvoice] = useState([]);
    const [providers, setProviders] = useState([]);

    const { id } = useParams();

    const navigate = useNavigate();

    const GetInvoice = async () => {
        await axios.get('/invoice/' + id)
            .then(res => {
                setInvoice(res.data[0]);
            })
            .catch(err => {
                console.log(err);
            });
    }

    const GetProviders = async () => {
        await axios.get('/invoices_providers')
            .then(res => {
                setProviders(res.data);
            })
            .catch(err => {
                console.log(err);
            });
    }

    useEffect(() => {
        GetInvoice();
        GetProviders();
    }, []);

    const setInvoiceNumber = async (e) => {
        setInvoice({ ...invoice, number: e });

        await axios.put('/update_invoice_number/' + id, { number: e })
            .then(res => {

            }).catch(err => console.log(err));
    }

    const setInvoiceDate = async (date) => {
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

        const formattedDate = formatToSQLDateTime(date);

        setInvoice(prevInvoice => ({ ...prevInvoice, created_at: formattedDate }));

        try {
            await axios.put(`/update_invoice_created_date/${id}`, { created_at: formattedDate });
        } catch (err) {
            console.error('Помилка при оновленні дати накладної:', err);
        }
    }
    const handleStatusChange = async (e) => {
        const status = e.target.value;
        try {
            const response = await axios.put(`/update_invoice_status/${id}`, { status });
            setInvoice(prevInvoice => ({
                ...prevInvoice,
                status: parseInt(status, 10)  
            }));
        } catch (error) {
            console.error('Помилка при оновленні статусу накладної:', error);
        }
    };

    const handleProviderChange = async (e) => {
        const provider = e.target.value;
        if (provider === 'add') {
            navigate('/create_provider')
            return;

        } else if (provider === 'select') {
            try {
                const response = await axios.put(`/update_invoice_provider/${id}`, { providerId: null })
                setInvoice(prevInvoice => ({
                    ...prevInvoice,
                    provider: (null, 10)
                }));
            } catch (error) {
                console.log(error);
            }
        } else {
            try {
                const response = await axios.put(`/update_invoice_provider/${id}`, { providerId: provider })
                setInvoice(prevInvoice => ({
                    ...prevInvoice,
                    provider: parseInt(provider, 10)
                }));
            } catch (error) {
                console.log(error);
            }
        }
    }

    const handleRowClick = async (id_invoice_item) => {
        navigate(`/invoices/invoice/${id}/good/${id_invoice_item}`);
    }

    const handleDelete = async (id_invoice_item) => {
        try {
            await axios.delete(`/delete_invoice_good/${id_invoice_item}`);
            setInvoice(prevInvoice => ({
                ...prevInvoice,
                invoice_items: prevInvoice.invoice_items.filter(invoice_item => invoice_item.id_invoice_item !== id_invoice_item)
            }));
        } catch (err) {
            console.log(err);
        }
    };

    const calcTotalPrice = () => {
        return invoice.invoice_items?.reduce(
            (acc, invoice_item) => acc + invoice_item.count * Number(invoice_item.price),
            0,
        )
    }
    const calcTotalItems = () => {
        return invoice.invoice_items?.reduce(
            (acc, invoice_item) => acc + invoice_item.count,
            0,
        )
    }
    return (
        <div className="inf_wrapp">
            <div className="mx-auto p-3">
                <div>
                    <h5>Прихідна накладна №
                        <input
                            style={{ width: "150px", marginLeft: "10px" }}
                            onChange={e => setInvoiceNumber(e.target.value)}
                            defaultValue={invoice.number}
                            disabled={invoice.status === 1}

                        />
                        <span style={{ marginLeft: "20px", marginRight: "20px" }}>від</span>
                        <div className="date-picker-container">
                            <DatePicker
                                selected={invoice.created_at ? new Date(invoice.created_at) : null}
                                onChange={(date) => setInvoiceDate(date)}
                                className="date-picker-input"
                                disabled={invoice.status === 1}
                            />
                            <FaCaretDown className="date-picker-icon" />
                        </div>
                    </h5>
                </div>
                <div style={{ marginTop: "30px" }}>
                    <h5>Постачальник
                        <select
                            value={invoice.provider !== null ? invoice.provider : 'select'}
                            style={{ marginLeft: "20px", marginRight: "30px" }}
                            onChange={handleProviderChange}
                            disabled={invoice.status === 1}
                        >
                            <option value="select">Виберіть постачальника</option>
                            {providers.map((provider) => (
                                <option key={provider.id_invoice_provider} value={provider.id_invoice_provider}>{provider.name}</option>
                            ))}

                            <option value="add">Добавити постачальника</option>

                        </select>
                        <select value={invoice.status} onChange={handleStatusChange} style={{ marginLeft: "20px" }}>
                            <option value={0}>Не проведено</option>
                            <option value={1}>Проведено</option>
                        </select>
                    </h5>

                </div>
                <div style={{ marginTop: "30px" }}>
                    {invoice.status === 1 ?
                        <button disabled className='btn btn-success'>Добавити товари</button>
                        :
                        <Link to={`/invoices/invoice/${id}/add_goods`} className='btn btn-success'>Добавити товари</Link>
                    }
                    <Link to={'/invoices'} style={{ marginLeft: "15px" }} className='btn btn-danger' >Назад</Link>
                </div>
                <div>
                    {invoice.invoice_items?.length > 0 ?
                        <>
                            <table className="table table table-bordered table-hover mt-3">
                                <thead>
                                    <tr>
                                        <th>№</th>
                                        <th>Номер товару</th>
                                        <th>Назва</th>
                                        <th>Ціна</th>
                                        <th>Кількість</th>
                                        <th>Сума</th>
                                        <th>Дії</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {invoice.invoice_items.map((invoice_item, i) => (
                                        <tr key={i}>
                                            <td onClick={() => handleRowClick(invoice_item.id_invoice_item)} style={{ cursor: 'pointer' }}>{i + 1}</td>
                                            <td onClick={() => handleRowClick(invoice_item.id_invoice_item)} style={{ cursor: 'pointer' }}>{invoice_item.code}</td>
                                            <td onClick={() => handleRowClick(invoice_item.id_invoice_item)} style={{ cursor: 'pointer' }}>{invoice_item.title}</td>
                                            <td onClick={() => handleRowClick(invoice_item.id_invoice_item)} style={{ cursor: 'pointer' }}>{invoice_item.price}</td>
                                            <td onClick={() => handleRowClick(invoice_item.id_invoice_item)} style={{ cursor: 'pointer' }}>{invoice_item.count}</td>
                                            <td onClick={() => handleRowClick(invoice_item.id_invoice_item)} style={{ cursor: 'pointer' }}>{invoice_item.price * invoice_item.count}</td>
                                            <td>
                                                <button
                                                    onClick={() => handleDelete(invoice_item.id_invoice_item)}
                                                    className="btn btn-sm btn-danger"
                                                    disabled={invoice.status === 1}
                                                >
                                                    Видалити
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                    <tr className='white-background'>
                                        <th colSpan={6} scope='row' className='text-end'>Всього товарів:</th>
                                        <td>
                                            {calcTotalItems()}
                                        </td>
                                    </tr>
                                    <tr className='white-background'>
                                        <th colSpan={6} scope='row' className='text-end'>Вартість:</th>
                                        <td>
                                            {calcTotalPrice()} ₴
                                        </td>
                                    </tr>

                                </tbody>
                            </table>
                            
                        </>


                        :
                        <div>
                            <h5>Товарів в накладній немає...</h5>
                        </div>
                    }
                </div>
            </div>
        </div>
    );
}

export default UpdateInvoice;
