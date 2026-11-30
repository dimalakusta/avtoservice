import React, { useState } from 'react';
import UserNavigationPage from './UserNavigationPage';
import { InvalidMessage } from '../ResponseMessages/InvalidMessage';
import { ErrorMessage } from '../ResponseMessages/ErrorMessage';
import SuccessMessage from '../ResponseMessages/SuccessMessage';
import useAxios from '../../hooks/useAxios';

const UserChangePassword = () => {
    const axios = useAxios();

    const [oldPassword, setOldPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState(null);
    const [successMessage, setSuccessMessage] = useState('');

    const [ErrorInvalidMessage, setErrorInvalidMessage] = useState(null)

    const handleChange = (e) => {
        const { name, value } = e.target;
        if (name === 'oldPassword') {
            setOldPassword(value);
        } else if (name === 'newPassword') {
            setNewPassword(value);
        } else if (name === 'confirmPassword') {
            setConfirmPassword(value);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);
        setSuccessMessage('');

        if (!oldPassword || !newPassword || !confirmPassword) {
            setError('Будь ласка, заповніть усі поля');
            setErrorInvalidMessage(true);
            return;
        }

        if (newPassword !== confirmPassword) {
            setError('Новий пароль і пароль підтвердження не збігаються');
            return;
        }

        try {
            const response = await axios.post('/change_password', { oldPassword, newPassword });
            setSuccessMessage(response.data.Message);
            setOldPassword('');
            setNewPassword('');
            setConfirmPassword('');
        } catch (err) {
            setError(err.response?.data?.message);
        }
    };

    const handleСancel = () => {

        setOldPassword('');
        setNewPassword('');
        setConfirmPassword('');
    }

    return (
        <div>
            <div className="inf_wrapp">
                <div className="w-70 mx-auto p-3">

                    <div className="container light-style flex-grow-1 container-p-y">
                        <h4 className="font-weight-bold py-3 mb-4">Налаштування акаунту</h4>
                        <div className="card overflow-hidden">
                            <div className="row no-gutters row-bordered row-border-light">
                                <UserNavigationPage num="2" />
                                <div className="col-md-9">
                                    <div className={`tab-pane fade active show`}
                                        id="account-general">
                                        <hr className="border-light m-0" />
                                        <div className="card-body">
                                            <form onSubmit={handleSubmit} style={{ maxWidth: "600px" }}>
                                                <div className="form-group">
                                                    <div className="form-label-group">
                                                        <label className="form-label">Старий пароль</label>
                                                    </div>
                                                    <div className="form-control-wrap">
                                                        <input
                                                            type="password"
                                                            name="oldPassword"
                                                            className="form-control mb-1"
                                                            placeholder="Введіть старий пароль"
                                                            value={oldPassword}
                                                            onChange={handleChange}
                                                        />
                                                        {ErrorInvalidMessage && oldPassword === '' ? <InvalidMessage /> : <></>}
                                                    </div>
                                                </div>
                                                <div className="form-group">
                                                    <div className="form-label-group">
                                                        <label className="form-label">Новий пароль</label>
                                                    </div>
                                                    <div className="form-control-wrap">
                                                        <input
                                                            type="password"
                                                            name="newPassword"
                                                            className="form-control mb-1"
                                                            placeholder="Введіть новий пароль"
                                                            value={newPassword}
                                                            onChange={handleChange}
                                                        />
                                                        {ErrorInvalidMessage && newPassword === '' ? <InvalidMessage /> : <></>}
                                                    </div>
                                                </div>
                                                <div className="form-group">
                                                    <div className="form-label-group">
                                                        <label className="form-label">Повторіть новий пароль</label>
                                                    </div>
                                                    <div className="form-control-wrap">
                                                        <input
                                                            type="password"
                                                            name="confirmPassword"
                                                            className="form-control mb-1"
                                                            placeholder='Повторіть новий пароль'
                                                            value={confirmPassword}
                                                            onChange={handleChange}
                                                        />
                                                        {ErrorInvalidMessage && confirmPassword === '' ? <InvalidMessage /> : <></>}
                                                    </div>
                                                </div>
                                                <div className="form-group">
                                                    <button type="submit" className='btn btn-sm btn-primary'>Змінити пароль</button>
                                                    <button style={{marginLeft:"30px"}} type='button' onClick={handleСancel} className='btn btn-sm btn-danger'>Скасувати</button>
                                                </div>
                                                <div className="form-group">
                                                    {error !== null ? <ErrorMessage style={{ maxWidth: "600px" }} message={error} /> : <></>}
                                                    {successMessage && <SuccessMessage style={{ maxWidth: "600px" }} message={successMessage} />}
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
        </div>
    );
};

export default UserChangePassword;
