import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { InvalidMessage } from '../ResponseMessages/InvalidMessage';
import useAxios from '../../hooks/useAxios';

const UpdateService = () => {
    const axios = useAxios();
    const [title, setTitle] = useState('');
    const [price, setPrice] = useState('');
    const [time, setTime] = useState('');

    const [ErrorInvalidMessage, setErrorInvalidMessage] = useState(null)



    const navigate = useNavigate();

    const { id } = useParams();

    const getSER = () => {
        axios.get('/get_service/' + id)
            .then(res => {
                setTitle(res.data[0].title)
                setPrice(res.data[0].price)
                setTime(res.data[0].time)

            }).catch(err => console.log(err))
    }

    useEffect(() => {
        getSER()
    }, [])

    const handleSubmit = (event) => {
        event.preventDefault();

        if (title === '' || price === '' || time === '') {
            setErrorInvalidMessage(true)
            return
        }

        axios.put('/update_service/' + id, { title, price, time })
            .then(res => {
                navigate(-1)
            }).catch(err => console.log(err))

    }
    return (
        <div className='d-flex justify-content-center align-items-center inf_wrapp' >
            <div className='w-50 rounded p-3'>
                <form onSubmit={handleSubmit}>
                    <h2>Редагувати послугу</h2>
                    <div className="mb-2">

                        <div className='form-group'>
                            <div className='form-label-group'>
                                <label htmlFor="title">Назва</label>

                            </div>
                            <div className='form-control-wrap'>
                                <input type="text" placeholder='Enter title' id='title' className='form-control'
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
                                <input type="text" placeholder='Enter price' id='price' className='form-control'
                                    onChange={e => setPrice(e.target.value)} value={price} />
                                {ErrorInvalidMessage && price === '' ? <InvalidMessage /> : <></>}

                            </div>
                        </div>


                    </div>
                    <div className="mb-2">
                        <div className='form-group'>
                            <div className='form-label-group'>
                                <label htmlFor="time">Час виконання</label>

                            </div>
                            <div className='form-control-wrap'>
                                <input type="text" placeholder='Enter time' id='time' className='form-control'
                                    onChange={e => setTime(e.target.value)} value={time} />
                                {ErrorInvalidMessage && time === '' ? <InvalidMessage /> : <></>}

                            </div>
                        </div>


                    </div>
                    <button className='btn btn-success'>Обновити</button>
                    <button className='btn btn-danger' onClick={() => navigate('/services')}>Назад</button>

                </form>
            </div>

        </div>
    );
}

export default UpdateService;
