import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import useAxios from '../../hooks/useAxios';

const AddFeedBack = () => {
    const axios = useAxios();
    
    const [feedback, setFeedback] = useState('');
    const [rating, setRating] = useState(0);

    const handleSubmit = async (e) => {
        e.preventDefault();
        console.log('Feedback:', feedback);
        console.log('Rating:', rating);
        await axios.post('/add_feedback', { feedback, rating })
            .then((res) => console.log(res))
            .catch((err) => console.log(err))
        setFeedback('');
        setRating(0);
    };

    return (
        <div className="d-flex justify-content-center align-items-center inf_wrapp ">
            <div className="w-50 rounded p-3">

                <h2>Залиште відгук!</h2>
                {localStorage.getItem('role') === 'user' ?
                    <form onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label htmlFor="feedback">Відгук</label>
                            <textarea
                                className="form-control"
                                id="feedback"
                                rows="4"
                                value={feedback}
                                onChange={(e) => setFeedback(e.target.value)}
                                required
                            ></textarea>
                        </div>
                        <div className="form-group">
                            <label>Оцінка</label>
                            <div>
                                {[1, 2, 3, 4, 5].map((value) => (
                                    <span
                                        key={value}
                                        style={{
                                            cursor: 'pointer',
                                            fontSize: '24px',
                                            color: value <= rating ? '#ffc107' : '#e4e5e9',
                                        }}
                                        onClick={() => setRating(value)}
                                    >
                                        &#9733;
                                    </span>
                                ))}
                            </div>
                        </div>
                        <button type="submit" className="btn btn-primary">
                            Відправити
                        </button>
                    </form>
                    :
                    <div style={{paddingTop:"30px"}}>
                        <p>
                            Для того, щоб залишити відгук потрібно <Link to={'/login'}>авторизуватись</Link> або{' '}
                            <Link to={'/register'}>зареєструватись</Link>
                        </p>
                    </div>
                }
            </div>
        </div>
    );
};

export default AddFeedBack;
