import React from 'react';
import { Link } from 'react-router-dom';

const UserNavigationPage = (props) => {

    return (
        <div className="col-md-3 pt-0">
            <div className="list-group list-group-flush account-settings-links">
                <Link
                    className={`list-group-item list-group-item-action ${props.num === '0' ? 'active' : ''}`}
                    to='/account/account-general'
                    data-toggle="list"
                >
                    Інформація про користувача
                </Link>
                {
                    localStorage.getItem('role') === 'user' ?
                        <Link
                            className={`list-group-item list-group-item-action ${props.num === '1' ? 'active' : ''
                                }`}
                            to="/account/account-cars"
                            data-toggle="list"
                        >
                            Автомобілі
                        </Link>
                        : <></>
                }
                <Link
                    className={
                        `list-group-item list-group-item-action ${props.num === '2' ? 'active' : ''
                        }`}
                    to="/account/account-change-password"
                    data-toggle="list"
                >
                    Змінити пароль
                </Link>
            </div>
        </div>
    );
}

export default UserNavigationPage;
