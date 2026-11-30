import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { InvalidMessage } from '../ResponseMessages/InvalidMessage';
import useAxios from '../../hooks/useAxios';

const CreateService = () => {
    const axios = useAxios();
    const [title, setTitle] = useState('');
    const [price, setPrice] = useState('');
    const [time, setTime] = useState('');

    const [ErrorInvalidMessage, setErrorInvalidMessage] = useState(null)


    const navigate = useNavigate();

    const handleSubmit = (event) => {
        event.preventDefault();

        if (title === '' || price === '' || time === '') {
            setErrorInvalidMessage(true)
            return
        }

        axios.post('/add_service', { title, price, time })
            .then(res => {
                navigate(-1)
            }).catch(err => console.log(err))

    }


    return (
        <div className='d-flex justify-content-center align-items-center inf_wrapp' >
            <div className='w-50 rounded p-3'>
                <form onSubmit={handleSubmit}>
                    <h2>Добавити послугу</h2>
                    <div className="mb-2">
                        <div className='form-group'>
                            <div className='form-label-group'>
                                <label htmlFor="title">Назва</label>

                            </div>
                            <div className='form-control-wrap'>
                                <input type="text" placeholder='Введіть назву' id='title' className='form-control'
                                    onChange={e => setTitle(e.target.value)} />
                                {ErrorInvalidMessage && title === '' ? <InvalidMessage /> : <></>}

                            </div>
                        </div>


                    </div>
                    <div className="mb-2">
                        <div className='form-group'>
                            <div className='form-label-group'>
                                <label htmlFor="time">Час виконання</label>

                            </div>
                            <div className='form-control-wrap'>
                                <input type="text" placeholder='Введіть час виконання' id='time' className='form-control'
                                    onChange={e => setTime(e.target.value)} />
                                {ErrorInvalidMessage && time === '' ? <InvalidMessage /> : <></>}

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
                                    onChange={e => setPrice(e.target.value)} />
                                {ErrorInvalidMessage && price === '' ? <InvalidMessage /> : <></>}

                            </div>
                        </div>


                    </div>
                    
                    <button className='btn btn-success'>Створити</button>
                    <Link className='btn btn-danger' onClick={() => navigate(-1)}>Назад</Link>
                </form>

            </div>

        </div>
    );
}

export default CreateService;
