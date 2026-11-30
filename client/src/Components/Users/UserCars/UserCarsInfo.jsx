import React, { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import useAxios from '../../../hooks/useAxios';
import UserNavigation from '../UserNavigation';

const UserCarsInfo = () => {
    const axios = useAxios();

    const [cars, setCars] = useState(null);

    const { id } = useParams();

    const getCars = async () => {
        try {
            const response = await axios.get('/client_cars/' + id);
            setCars(response.data);
        } catch (err) {
            console.log(err);
        }
    };

    useEffect(() => {
        getCars()
    }, [])

    const handleDelete = async (id) => {
        try {
            await axios.delete('/delete_car/' + id);
            setCars(cars.filter(car => car.id_car !== id));
        } catch (err) {
            console.log(err);
        }

    }

    return (
        <div className='d-flex justify-content-center align-items-center inf_wrapp'>
            <div className='w-50 rounded p-3'>
                <UserNavigation />
                <div className="card-body pb-2">
                    <Link to={`/client/${id}/cars/add_client_car`} className="btn btn-success">
                        Добавити автомобіль
                    </Link>
                    {cars && cars.length > 0 ?
                        <div style={{ marginTop: "30px", display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(186px, 1fr))", gap: "40px" }}>
                            {cars?.map((car) => (
                                <div className='car_card' key={car.id_car}>
                                    <img style={{ width: "150px" }} src={'https://cdn2.iconfinder.com/data/icons/iconslandtransport/PNG/256x256/CarGrey.png'} alt="" />
                                    <p style={{ fontWeight: "700", paddingTop: "10px" }}>{car.brand} {car.model} {car.year}</p>
                                    <p style={{ fontWeight: "600" }}>VIN:<br />{car.VIN}</p>


                                    <div style={{ paddingBottom: "30px", display: "flex", justifyContent: "space-evenly", width: "100%" }}>
                                        <Link
                                            to={`/client/${id}/cars/update_client_car/${car.id_car}`}
                                            className="btn btn-sm btn-primary">
                                            Редагувати
                                        </Link>
                                        <button
                                            onClick={(e) => handleDelete(car.id_car)}
                                            className="btn btn-sm btn-danger">
                                            Видалити
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div> :
                        <div>
                            <p>
                                Жодного автомобіля не додано
                                <b>
                                    <Link to={`/client/${id}/cars/add_client_car`}>додати авто</Link>
                                </b>
                            </p>
                        </div>
                    }
                </div>
            </div>
        </div>
    );
}

export default UserCarsInfo;
