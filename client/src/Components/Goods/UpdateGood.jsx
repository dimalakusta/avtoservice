import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { InvalidMessage } from '../ResponseMessages/InvalidMessage';
import useAxios from '../../hooks/useAxios';

const UpdateGood = () => {
    const axios = useAxios();

    const [code, setCode] = useState('');
    const [title, setTitle] = useState('');
    const [price, setPrice] = useState('');
    const [quantity, setQuantity] = useState('');

    const [ErrorInvalidMessage, setErrorInvalidMessage] = useState(null)

    const navigate = useNavigate();

    const { id } = useParams();

    const getSER = async () => {
        await axios.get('/get_good/' + id)
            .then(res => {
                setCode(res.data[0].code)
                setTitle(res.data[0].title)
                setPrice(res.data[0].price)
                setQuantity(res.data[0].quantity)
            }).catch(err => console.log(err))
    }

    useEffect(() => {
        getSER()
    }, [])

    const handleSubmit = async (event) => {
        event.preventDefault();

        if (code === '' || title === '' || price === '' || quantity === '') {
            setErrorInvalidMessage(true)
            return
        }

        await axios.put('/update_good/' + id, { code, title, price, quantity })
            .then(res => {
                navigate(-1)
            }).catch(err => console.log(err))

    }
    return (
        <div className='d-flex justify-content-center align-items-center inf_wrapp' >
            <div className='w-50 rounded p-3'>
                <form onSubmit={handleSubmit}>
                    <h2>Редагувати товар</h2>
                    <div className="mb-2">

                        <div className='form-group'>
                            <div className='form-label-group'>
                                <label htmlFor="code">Код товару</label>

                            </div>
                            <div className='form-control-wrap'>
                                <input type="text" placeholder='Введіть код товару' id='code' className='form-control'
                                    onChange={e => setCode(e.target.value)} value={code} />
                                {ErrorInvalidMessage && code === '' ? <InvalidMessage /> : <></>}

                            </div>
                        </div>

                        <div className='form-group'>
                            <div className='form-label-group'>
                                <label htmlFor="title">Назва</label>

                            </div>
                            <div className='form-control-wrap'>
                                <input type="text" placeholder='Введіть назву' id='title' className='form-control'
                                    onChange={e => setTitle(e.target.value)} value={title} />
                                {ErrorInvalidMessage && title === '' ? <InvalidMessage /> : <></>}

                            </div>
                        </div>


                    </div>
                    <div className="mb-2">
                        <div className='form-group'>
                            <div className='form-label-group'>
                                <label htmlFor="price">Ціна</label>

                            </div>
                            <div className='form-control-wrap'>
                                <input type="text" placeholder='Введіть ціну' id='price' className='form-control'
                                    onChange={e => setPrice(e.target.value)} value={price} />
                                {ErrorInvalidMessage && price === '' ? <InvalidMessage /> : <></>}

                            </div>
                        </div>


                    </div>
                    <div className="mb-2">
                        <div className='form-group'>
                            <div className='form-label-group'>
                                <label htmlFor="quantity">Кількість</label>

                            </div>
                            <div className='form-control-wrap'>
                                <input type="text" placeholder='Введіть кількість' id='quantity' className='form-control'
                                    onChange={e => setQuantity(e.target.value)} value={quantity} />
                                {ErrorInvalidMessage && quantity === '' ? <InvalidMessage /> : <></>}

                            </div>
                        </div>


                    </div>

                    <button type="submit" className='btn btn-success'>Обновити</button>
                    <button className='btn btn-danger' onClick={() => navigate('/goods')}>Назад</button>

                </form>
            </div>

        </div>
    );
}

export default UpdateGood;
