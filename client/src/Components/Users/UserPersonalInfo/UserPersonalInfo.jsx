import React, { useState, useEffect } from 'react';
import { Link, useParams, useNavigate} from 'react-router-dom';
import SuccessMessage from '../../ResponseMessages/SuccessMessage';
import { ErrorMessage } from '../../ResponseMessages/ErrorMessage';
import useAxios from '../../../hooks/useAxios';
import UserNavigation from '../UserNavigation';


const UserPersonalInfo = () => {
    const axios = useAxios();

    const [name, setName] = useState('');
    const [surname, setSurname] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');

    const [ErrorInvalidMessage, setErrorInvalidMessage] = useState(null);
    const [success, setSuccess] = useState(null);
    const [err, setErr] = useState(null);

    const { id } = useParams();

    const navigate = useNavigate();


    const getUser = async () => {
        await axios.get('/client/' + id)
            .then(res => {

                setName(res.data[0].name)
                setSurname(res.data[0].surname)
                setEmail(res.data[0].email)
                setPhone(res.data[0].phone)
            }).catch(err => {
                setErr(err.response?.data?.message);
            })
    };
    useEffect(() => {
        getUser()
    }, []);

    const handleSubmit = async (event) => {
        event.preventDefault();

        if (name === '' || surname === '' || email === '' || phone === '') {
            setErrorInvalidMessage(true);
            return;
        }

        try {
			const response = await axios.put('/update_user_info/' + id, { name, surname, email, phone });
			if (response.status == 200) {
               setSuccess("Інформація успішно змінена")
			}
		} catch (err) {
			setErr(err.response?.data?.message);
		}
    };

    return (
        <div className='d-flex justify-content-center align-items-center inf_wrapp'>
            <div className='w-50 rounded p-3'>
                <UserNavigation/>
                <form onSubmit={handleSubmit}>
                    <h2>Інформація про користувача
                    </h2>
                    <div className="mb-2">
                        <div className="form-group">
                            <div className="form-label-group">
                                <label htmlFor="name">Імʼя</label>
                            </div>
                            <div className="form-control-wrap">
                                <input
                                    type="text"
                                    placeholder="Введіть імʼя"
                                    id="name"
                                    className="form-control"
                                    onChange={(e) => setName(e.target.value)}
                                    value={name}
                                />
                                {ErrorInvalidMessage && name === '' ? <InvalidMessage /> : <></>}
                            </div>
                        </div>
                    </div>
                    <div className="mb-2">
                        <div className="form-group">
                            <div className="form-label-group">
                                <label htmlFor="surname">Прізвище</label>
                            </div>
                            <div className="form-control-wrap">
                                <input
                                    type="text"
                                    placeholder="Введіть прізвище"
                                    id="surname"
                                    className="form-control"
                                    onChange={(e) => setSurname(e.target.value)}
                                    value={surname}
                                />
                                {ErrorInvalidMessage && surname === '' ? <InvalidMessage /> : <></>}
                            </div>
                        </div>
                    </div>
                    <div className="mb-2">
                        <div className="form-group">
                            <div className="form-label-group">
                                <label htmlFor="email">Email</label>
                            </div>
                            <div className="form-control-wrap">
                                <input
                                    type="text"
                                    placeholder="Введіть email"
                                    id="email"
                                    className="form-control"
                                    onChange={(e) => setEmail(e.target.value)}
                                    value={email}

                                />
                                {ErrorInvalidMessage && email === '' ? <InvalidMessage /> : <></>}
                            </div>
                        </div>
                    </div>
                    <div className="mb-2">
                        <div className="form-group">
                            <div className="form-label-group">
                                <label htmlFor="phone">Номер телефону</label>
                            </div>
                            <div className="form-control-wrap">
                                <input
                                    type="text"
                                    placeholder="Введіть номер телефону"
                                    id="phone"
                                    className="form-control"
                                    onChange={(e) => setPhone(e.target.value)}
                                    value={phone}

                                />
                                {ErrorInvalidMessage && phone === '' ? <InvalidMessage /> : <></>}
                            </div>
                        </div>
                    </div>
                    <div className="form-group">
                        {
                            success ? <SuccessMessage message={success}/> : <></>
                        }
                        {
                            err ? <ErrorMessage message={err}/> : <></>
                        }
                    </div>
                    <button className="btn btn-success">Обновити</button>
                    <Link className="btn btn-danger" to={'/clients'}>
                        Назад
                    </Link>
                </form>
            </div>
        </div>
    );
}

export default UserPersonalInfo;
