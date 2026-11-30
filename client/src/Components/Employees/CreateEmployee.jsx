import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { InvalidMessage } from '../ResponseMessages/InvalidMessage';
import useAxios from '../../hooks/useAxios';

const CreateEmployee = () => {
    const axios = useAxios();
    const [name, setName] = useState('');
    const [surname, setSurname] = useState('');
    const [position, setPosition] = useState('');
    const [photo, setPhoto] = useState(null);

    const [defaultImageUrl, setDefaultImageUrl] = useState(
        'https://cdn0.iconfinder.com/data/icons/streamline-emoji-1/48/146-man-mechanic-2-512.png'
    );
    const [file, setFile] = useState(null);

    const [ErrorInvalidMessage, setErrorInvalidMessage] = useState(null);

    const navigate = useNavigate();

    const createFileFromURL = async () => {
        try {
            const response = await fetch(defaultImageUrl);
            if (!response.ok) {
                throw new Error(`Failed to fetch default image: ${defaultImageUrl}`);
            }
            const blob = await response.blob();
            const filename = 'default_avatar.png';
            const mimeType = blob.type;
            const newFile = new File([blob], filename, { type: mimeType });
            console.log(newFile);
            setFile(newFile);
        } catch (error) {
            console.error('Error creating default file:', error);
        }
    };

    useEffect(() => {
        createFileFromURL();
    }, []);
    const handleSubmit = async (event) => {
        event.preventDefault();

        if (name === '' || surname === '' || position === '') {
            setErrorInvalidMessage(true)
            return
        }

        console.log(photo);
        try {
            const formData = new FormData();
            formData.append('name', name);
            formData.append('surname', surname);
            formData.append('position', position);
            {photo === null ? formData.append('photo', file) : formData.append('photo', photo)}
           

            await axios.post('/add_employee', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data'
                }
            }).then(res => {
                navigate('/employees')
            }).catch(err => console.log(err));

        } catch (error) {
            console.error('Error adding employee:', error);
        }
    }

    return (
        <div className='d-flex justify-content-center align-items-center inf_wrapp' >
            <div className='w-50 rounded p-3'>
                <form onSubmit={handleSubmit}>
                    <h2>Добавити нового працівника</h2>
                    <div className="mb-2">
                        <div className='form-group'>
                            <div className='form-label-group'>
                                <label htmlFor="name">Імʼя</label>

                            </div>
                            <div className='form-control-wrap'>
                                <input type="text" placeholder='Enter name' id='name' className='form-control'
                                    onChange={e => setName(e.target.value)} />
                                {ErrorInvalidMessage && name === '' ? <InvalidMessage /> : <></>}

                            </div>
                        </div>


                    </div>
                    <div className="mb-2">
                        <div className='form-group'>
                            <div className='form-label-group'>
                                <label htmlFor="surname">Призвіще</label>

                            </div>
                            <div className='form-control-wrap'>
                                <input type="text" placeholder='Enter surname' id='surname' className='form-control'
                                    onChange={e => setSurname(e.target.value)} />
                                {ErrorInvalidMessage && surname === '' ? <InvalidMessage /> : <></>}

                            </div>
                        </div>


                    </div>
                    <div className="mb-2">
                        <div className='form-group'>
                            <div className='form-label-group'>
                                <label htmlFor="position">Посада</label>

                            </div>
                            <div className='form-control-wrap'>
                                <input type="text" placeholder='Enter position' id='position' className='form-control'
                                    onChange={e => setPosition(e.target.value)} />
                                {ErrorInvalidMessage && position === '' ? <InvalidMessage /> : <></>}

                            </div>
                        </div>


                    </div>
                    <div className="mb-2">
                        <label htmlFor="photo">Аватарка:</label>
                        <br />
                        <input type="file" id="photo" onChange={(e) => { setPhoto(e.target.files[0]); console.log(photo) }} />

                    </div>
                    <div className="mb-2" style={{ display: "flex", justifyContent: "center", marginTop: "40px" }}>

                        <button style={{ marginRight: "30px" }} className='btn btn-success'>Створити</button>
                        <Link style={{ marginLeft: "30px" }} className='btn btn-danger' onClick={() => navigate(-1)}>Назад</Link>
                    </div>
                </form>

            </div>

        </div>
    );
}

export default CreateEmployee;
