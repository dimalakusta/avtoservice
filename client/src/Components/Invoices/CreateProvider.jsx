import React, {useEffect, useState} from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { InvalidMessage } from '../ResponseMessages/InvalidMessage';
import useAxios from '../../hooks/useAxios';

const CreateProvider = () => {
    const axios = useAxios()

    const [title, setTitle] = useState('');

    const [ErrorInvalidMessage, setErrorInvalidMessage] = useState(null)


    const navigate = useNavigate();

    const handleSubmit = async (event) => {
        event.preventDefault();

        if ( title === '') {
            setErrorInvalidMessage(true)
            return
        }

        await axios.post('/create_provider', { title})
            .then(res => {
                navigate(-1)
            }).catch(err => console.log(err))

    }


    return (
        <div className='d-flex justify-content-center align-items-center inf_wrapp' >
            <div className='w-50 rounded p-3'>
                <form onSubmit={handleSubmit}>
                    <h2>Добавити постачальника</h2>
                    <div className="mb-2">
                        <div className='form-group'>
                            <div className='form-label-group'>
                                <label htmlFor="title">Назва</label>

                            </div>
                            <div className='form-control-wrap'>
                                <input type="text" placeholder='Введіть назву постачальника' id='title' className='form-control'
                                    onChange={e => setTitle(e.target.value)} />
                                {ErrorInvalidMessage && title === '' ? <InvalidMessage /> : <></>}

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

export default CreateProvider;
