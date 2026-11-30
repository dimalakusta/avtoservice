import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import useAxios from '../../hooks/useAxios';

const Feedbacks = () => {
    const axios = useAxios();

    const [feedbacks, setFeedbacks] = useState([]);

    const getFeedbacks = async () => {
        try {
            const response = await axios.get('/feedbacks');
            setFeedbacks(response.data.reverse());

        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        getFeedbacks();
    }, []);


    const renderStars = (rate) => {
        return [1, 2, 3, 4, 5].map((value) => (
            <span
                key={value}
                style={{
                    cursor: 'pointer',
                    fontSize: '24px',
                    color: value <= rate ? '#ffc107' : '#e4e5e9',
                }}
            >
                &#9733;
            </span>
        ));
    };

    return (
        <div className="d-flex justify-content-center align-items-center inf_wrapp">
            <div className="w-50 rounded p-3">
                {
                    localStorage.getItem('role') !== "admin" ?
                        <div style={{ paddingBottom: "40px", paddingTop: "20px" }}>
                            {localStorage.getItem('role') === 'user' ?
                                <Link to={'/add_feedback'} className="btn btn-sm btn-primary">
                                    Добавити відгук
                                </Link>
                                :
                                <div>
                                    <p>
                                        Для того, щоб залишити відгук необхідно{' '} <Link to={'/login'}>авторизуватись</Link> або{' '}
                                        <Link to={'/register'}>зареєструватись</Link>
                                    </p>
                                </div>
                            }
                        </div>
                        : <></>
                }

                {feedbacks?.length > 0 ? (
                    <div>
                        {feedbacks.map((feedback, index) => (
                            <div key={index} className="mb-3" style={{ paddingTop: "30px" }}>
                                <div style={{ display: "flex" }}>
                                    <h5>{feedback.user_name} {feedback.user_surname}</h5>
                                    <span style={{ marginLeft: "30px" }}>

                                        {new Date(Date.parse(feedback.date ?? '')).toLocaleString('uk-ua', {
                                            dateStyle: 'full',
                                            timeStyle: 'short',
                                        })}
                                    </span>
                                </div>
                                <p style={{ fontSize: "20px", paddingTop: "20px" }}>{feedback.message}</p>
                                <p>
                                    Оцінка: {renderStars(feedback.rate)}
                                </p>
                                <div style={{ width: "100%", height: "1px", border: "1px solid #a6a6a6" }}>

                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div>
                        <h5>Відгуків немає...</h5>
                        <Link to={'/add_feedback'} className="btn btn-sm btn-primary">
                            Добавити відгук
                        </Link>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Feedbacks;
