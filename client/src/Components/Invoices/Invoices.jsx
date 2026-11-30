import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import InvoiceConductedCheck from './InvoiceConductedCheck';
import useAxios from '../../hooks/useAxios';


const Invoices = () => {
    const axios = useAxios();

    const [invoices, setInvoices] = useState([]);
    const [error, setError] = useState(null);

    const navigate = useNavigate();

    const GetInvoices = async () => {
        await axios.get('/invoices')
            .then(response => {
                setInvoices(response.data);
            })
            .catch(err => {
                console.log(err);
                setError('Помилка при завантаженні даних');
            });
    }

    useEffect(() => {
        GetInvoices()
    }, []);

    const calcPrice = (invoice) => {
        return invoice.invoice_items?.reduce(
            (acc, invoice_item) => acc + invoice_item.count * Number(invoice_item.price),
            0,
        )
    }

    const handleDelete = async (id_invoice) => {
        try {
            await axios.delete(`/delete_invoice/${id_invoice}`);
            setInvoices(prevInvoices => prevInvoices.filter(invoice => invoice.id_invoice !== id_invoice));
        } catch (err) {
            console.log(err);
        }
    }
    
    const handleRowClick = (id_invoice) => {
        navigate(`/invoices/invoice/${id_invoice}`)
    }

    return (
        <div className="inf_wrapp">
            <div className="mx-auto p-3">
                <div className="">
                    <h2 className="">Накладні</h2>
                    <Link to="/invoices/create_invoice" className="btn btn-success">
                        Створити накладну
                    </Link>

                    {invoices?.length > 0 ?
                        <div>
                            <table className="table table-striped table-bordered table-hover mt-3">
                                <thead>
                                    <tr>
                                        <th>ID</th>
                                        <th>Статус</th>
                                        <th>Номер накладної</th>
                                        <th>Дата</th>
                                        <th>Постачальник</th>
                                        <th>Сума</th>
                                        <th>Дії</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {invoices.map((invoice, i) => (
                                        <tr key={i}>
                                            <td onClick={() => handleRowClick(invoice.id_invoice)} style={{ cursor: 'pointer' }}>{invoice.id_invoice}</td>
                                            <td onClick={() => handleRowClick(invoice.id_invoice)} style={{ cursor: 'pointer' }}>
                                                <InvoiceConductedCheck status={invoice.status === 1 ? true : false}/>
                                            </td>
                                            <td onClick={() => handleRowClick(invoice.id_invoice)} style={{ cursor: 'pointer' }}>{invoice.number}</td>
                                            <td onClick={() => handleRowClick(invoice.id_invoice)} style={{ cursor: 'pointer' }}>{new Date(Date.parse(invoice.created_at ?? '')).toLocaleString('uk-ua', {
                                                // dateStyle: 'full',
                                                // timeStyle: 'short',
                                            })}</td>
                                            <td onClick={() => handleRowClick(invoice.id_invoice)} style={{ cursor: 'pointer' }}>{invoice.provider_name}</td>
                                            <td onClick={() => handleRowClick(invoice.id_invoice)} style={{ cursor: 'pointer' }}>{calcPrice(invoice)} ₴</td>
                                            <td>

                                                <button
                                                    onClick={() => handleDelete(invoice.id_invoice)}
                                                    className="btn btn-sm btn-danger">
                                                    Видалити
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        :
                        <div>
                            <h5>Накладних немає...</h5>
                        </div>
                    }

                </div>
            </div>
        </div>

    );
}

export default Invoices;
