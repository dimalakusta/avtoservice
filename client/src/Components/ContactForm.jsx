import React, { useRef, useState } from 'react';
import { InvalidMessage } from './ResponseMessages/InvalidMessage';
import { InputMask } from '@react-input/mask';
import emailjs from '@emailjs/browser';


const ContactForm = () => {
    const form = useRef();

    const [ErrorInvalidMessage, setErrorInvalidMessage] = useState(null);

    const [values, setValues] = useState({
        userName: '',
        email: '',
        phoneNumber: '',
        question: ''
    });

    const handleSubmit = (event) => {
        event.preventDefault();

        if (values.userName === '' || values.email === '' || values.phoneNumber === '' || values.question === '') {
            setErrorInvalidMessage(true);
            return;
        }

        emailjs
            .sendForm('service_9yu4qf9', 'template_13yqge2', form.current, {
                publicKey: 'VNhnlc5D89mY_nXAb',
            })
            .then(
                () => {
                    console.log('SUCCESS!');
                    window.location.reload();
                },
                (error) => {
                    console.log('FAILED...', error.text);
                    window.location.reload();
                },
            );
    };

    return (
        <div className="login_wrap">
            <div className="form-bl">
                <h5 className="blockTitle">Онлайн запис</h5>
                <form ref={form} onSubmit={handleSubmit}>
                    <div className="form-group">
                        <div className="form-label-group">
                            <label className="form-label" htmlFor="userName">
                                Імʼя
                            </label>
                        </div>
                        <div className="form-control-wrap">
                            <input
                                onChange={(e) => setValues({ ...values, userName: e.target.value })}
                                type="text"
                                placeholder="Введіть ваше імʼя"
                                name="userName"
                                className="form-control"
                                required=""
                                id="userName"
                            />
                            {ErrorInvalidMessage && values.userName === '' ? <InvalidMessage /> : <></>}
                        </div>
                    </div>
                    <div className="form-group">
                        <div className="form-label-group">
                            <label className="form-label" htmlFor="email">
                                Електронна адреса
                            </label>
                        </div>
                        <div className="form-control-wrap">
                            <input
                                onChange={(e) => setValues({ ...values, email: e.target.value })}
                                placeholder="Ввдеіть ваш email "
                                name="email"
                                type='email'
                                className="form-control"
                                required=""
                                id="email"
                            />
                            {ErrorInvalidMessage && values.email === '' ? <InvalidMessage /> : <></>}
                        </div>
                    </div>
                    <div className="form-group">
                        <div className="form-label-group">
                            <label className="form-label" htmlFor="phoneNumber">
                                Номер телефону
                            </label>
                        </div>
                        <div className="form-control-wrap">
                            <InputMask
                                mask="+38 (___) ___-__-__"
                                replacement={{ _: /\d/ }}
                                value={values.phoneNumber}
                                onChange={(e) => setValues({ ...values, phoneNumber: e.target.value })}
                                placeholder="Введіть ваш номер телефону"
                                name="phoneNumber"
                                type='tel'
                                className="form-control"
                                required=""
                                id="phoneNumber"
                            />
                            {ErrorInvalidMessage && values.phoneNumber === '' ? <InvalidMessage /> : <></>}
                        </div>
                    </div>
                    <div className="form-group">
                        <div className="form-label-group">
                            <label className="form-label" htmlFor="question">
                                Ваше запитання
                            </label>
                        </div>
                        <div className="form-control-wrap">
                            <textarea
                                style={{ height: "130px" }}
                                onChange={(e) => setValues({ ...values, question: e.target.value })}
                                placeholder="Ваше питання "
                                name="question"
                                type='text'
                                className="form-control"
                                required=""
                                id="question"
                            />
                            {ErrorInvalidMessage && values.question === '' ? <InvalidMessage /> : <></>}
                        </div>
                    </div>

                    <div className="form-group">
                        <button type="submit" className="btn-block" value="Sign in">
                            Відправити
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default ContactForm;
