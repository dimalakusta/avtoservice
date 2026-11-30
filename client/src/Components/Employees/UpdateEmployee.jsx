import React, { useEffect, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { InvalidMessage } from '../ResponseMessages/InvalidMessage';
import useAxios from '../../hooks/useAxios';

const UpdateEmployee = () => {
  const axios = useAxios()
  const [name, setName] = useState('');
  const [surname, setSurname] = useState('');
  const [position, setPosition] = useState('');
  const [photo, setPhoto] = useState(null);
  const [defaultImageUrl, setDefaultImageUrl] = useState(null); 

  const [ErrorInvalidMessage, setErrorInvalidMessage] = useState(null);

  const navigate = useNavigate();
  const { id } = useParams();

  const getEmployee = async () => {
    try {
      const response = await axios.get(`/get_employee/${id}`);
      const employeeData = response.data[0];
      setName(employeeData.name);
      setSurname(employeeData.surname);
      setPosition(employeeData.position);
      setDefaultImageUrl(`http://localhost:8081/images/${employeeData.image}`); 
    } catch (err) {
      console.error('Error fetching employee data:', err);
    }
  };

  useEffect(() => {
    getEmployee();
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (name === '' || surname === '' || position === '') {
      setErrorInvalidMessage(true);
      return;
    }

    const formData = new FormData();
    formData.append('name', name);
    formData.append('surname', surname);
    formData.append('position', position);

    if (photo) {
      formData.append('photo', photo); 
    } else {
      if (defaultImageUrl) {
        formData.append('photo', defaultImageUrl); 
      } else {
        console.warn('No new file selected and no retrieved image URL available.');
      }
    }

    try {
      await axios.put(`/update_employee/${id}`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      }).then((res) => {
        navigate(-1);
      }).catch((err) => console.log(err));
    } catch (error) {
      console.error('Error updating employee:', error);
    }
  };

  return (
    <div className='d-flex justify-content-center align-items-center inf_wrapp' >
      <div className='w-50 rounded p-3'>
        <form onSubmit={handleSubmit}>
          <h2>Редагувати інформацію про працівника:</h2>
          <div className="mb-2">

            <div className='form-group'>
              <div className='form-label-group'>
                <label htmlFor="name">Імʼя</label>

              </div>
              <div className='form-control-wrap'>
                <input type="text" placeholder='Enter name' id='name' className='form-control'
                  onChange={e => setName(e.target.value)} value={name} />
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
                  onChange={e => setSurname(e.target.value)} value={surname} />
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
                  onChange={e => setPosition(e.target.value)} value={position} />
                {ErrorInvalidMessage && position === '' ? <InvalidMessage /> : <></>}

              </div>
            </div>


          </div>
          <div className="mb-2">
            <label htmlFor="photo">Аватарка:</label>
            <br />
            <input type="file" id="photo" onChange={(e) => setPhoto(e.target.files[0])} />
          </div>
          <div className="mb-2" style={{ display: "flex", justifyContent: "center", marginTop: "40px" }}>
            <button style={{ marginRight: "30px" }} className='btn btn-success'>Обновити</button>
            <Link style={{ marginLeft: "30px" }} className='btn btn-danger' onClick={() => navigate('/employees')}>Назад</Link>
          </div>

        </form>
      </div>

    </div>
  );
}

export default UpdateEmployee;
