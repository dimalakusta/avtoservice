import React, { useEffect, useState } from 'react';
import UserNavigationPage from './UserNavigationPage';
import { InputMask } from '@react-input/mask';
import { InvalidMessage } from '../ResponseMessages/InvalidMessage';
import SuccessMessage from '../ResponseMessages/SuccessMessage';
import useAxios from '../../hooks/useAxios';

const UserInfo = () => {
    const axios = useAxios();

    const [name, setName] = useState("");
    const [surname, setSurname] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");

    const [ErrorInvalidMessage, setErrorInvalidMessage] = useState(null);
    const [success, setSuccess] = useState(null);
    const [err, setErr] = useState(null);

    const getUserInf = async () => {

        await axios.get('/')
            .then((res) => {
                setName(res.data.name);
                setSurname(res.data.surname);
                setEmail(res.data.email);
                setPhone(res.data.phone)
            })
            .catch((err) => console.log(err))
    }
    useEffect(() => {
        getUserInf()
    }, [])

    const handleSubmit = async () => {
        event.preventDefault();

        if (name === '' || surname === '' || email === '' || phone === '') {
            setErrorInvalidMessage(true);
            return;
        }

        try {
            const response = await axios.put('/update_user', { name, surname, email, phone });
            if (response.status == 200) {
                setSuccess("Інформація успішно змінена")
            }
        } catch (err) {
            setErr(err.response?.data?.message);
        }
    };

    return (
        <div className="inf_wrapp">
            <div className="w-70 mx-auto p-3">
                <div className="container light-style flex-grow-1 container-p-y">
                    <h4 className="font-weight-bold py-3 mb-4">Налаштування акаунту</h4>
                    <div className="card overflow-hidden">
                        <div className="row no-gutters row-bordered row-border-light">
                            <UserNavigationPage num="0" />
                            <div className="col-md-9">
                                <div className={`tab-pane fade active show`}
                                    id="account-general">
                                    <hr className="border-light m-0" />
                                    <div className="card-body">
                                        <form onSubmit={handleSubmit}>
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
                                                            style={{ maxWidth: "600px" }}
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
                                                            style={{ maxWidth: "600px" }}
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
                                                            style={{ maxWidth: "600px" }}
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
                                                        <InputMask
                                                            mask="+38 (___) ___-__-__"
                                                            replacement={{ _: /\d/ }}
                                                            value={phone}
                                                            onChange={e => setPhone(e.target.value)}
                                                            placeholder="Введіть  номер телефону"
                                                            name="phoneNumber"
                                                            type='tel'
                                                            className="form-control"
                                                            required=""
                                                            id="phone"
                                                            style={{ maxWidth: "600px" }}
                                                        />
                                                        {ErrorInvalidMessage && phone === '' ? <InvalidMessage /> : <></>}
                                                    </div>
                                                </div>
                                            </div>
                                            <div style={{ maxWidth: "600px" }} className="form-group">
                                                {
                                                    success ? <SuccessMessage message={success} /> : <></>
                                                }
                                                {
                                                    err ? <ErrorMessage message={err} /> : <></>
                                                }
                                            </div>
                                            <div style={{ maxWidth: "500px" }} className="form-group">
                                                <button className="btn btn-success">Обновити</button>
                                                <div style={{marginLeft:"50px"}} className="btn btn-danger" onClick={(e) => getUserInf()}>Назад</div>
                                            </div>
                                        </form>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default UserInfo;
