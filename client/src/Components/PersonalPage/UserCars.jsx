import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import UserNavigationPage from './UserNavigationPage';
import useAxios from '../../hooks/useAxios';

const UserCars = () => {
    const axios = useAxios();

    const [cars, setCars] = useState(null);

    const getCars = async () => {
        try {
            const response = await axios.get('/cars');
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
        <div className="inf_wrapp">
            <div className="w-70 mx-auto p-3">

                <div className="container light-style flex-grow-1 container-p-y">
                    <h4 className="font-weight-bold py-3 mb-4">Налаштування акаунту</h4>
                    <div className="card overflow-hidden">
                        <div className="row no-gutters row-bordered row-border-light">
                            <UserNavigationPage num="1" />
                            <div className="col-md-9">
                                <div className={`tab-pane fade active show`}
                                    id="account-cars">

                                    <hr className="border-light m-0" />
                                    <div className="card-body pb-2">
                                        <Link to="/create_car" className="btn btn-success">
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
                                                                to={`/update_car/${car.id_car}`}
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
                                                    Ви ще не добавили свої автомобілі
                                                    <b>
                                                        <Link to={'/create_car'}>додати авто</Link>
                                                    </b>
                                                </p>
                                            </div>
                                        }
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

export default UserCars;
