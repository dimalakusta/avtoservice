import React from 'react';
import { Link, useParams } from 'react-router-dom';


const UserNavigation = () => {

    const { id } = useParams();

    return (
        <div className='navbar' style={{ marginBottom: "50px" }}>
            <Link to={`/client/${id}/info`}>Інформація про клієнта</Link>
            <Link to={`/client/${id}/orders`}>Замовлення</Link>
            <Link to={`/client/${id}/cars`}>Автомобілі</Link>
        </div>
    );
}

export default UserNavigation;
