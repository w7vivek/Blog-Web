import React from 'react'
import { useState } from 'react'
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

import '../style/Register.css';
const RegisterPage = () => {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        firstname: "",
        email: "",
        password: ""
    });

    const handleInputData = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    // submit
    const handleSubmit = async () => {
        try {
            const res = await axios.post('http://localhost:5000/registerData', formData);
            console.log(res.data);
            navigate("/");

        } catch (err) {
            console.log("Error in Register-Page");
        }
    }

    return (
        <div className="auth-wrapper">
            <div className="auth-card">
                <h1 className="auth-title">Register-Page</h1>

                <div className="form-field">
                    <label>Full Name</label>
                    <input
                        type="text"
                        name='firstname'
                        placeholder="Enter your name"
                        value={formData.firstname}
                        onChange={handleInputData}
                    />
                </div>

                <div className="form-field">
                    <label>Email Address</label>
                    <input
                        type="email"
                        name='email'
                        placeholder="name@example.com"
                        value={formData.email}
                        onChange={handleInputData}
                    />
                </div>

                <div className="form-field">
                    <label>Password</label>
                    <input
                        type="password"
                        name='password'
                        placeholder="Create a password"
                        value={formData.password}
                        onChange={handleInputData}
                    />
                </div>

                <button className="submit-btn" type="button" onClick={handleSubmit}>
                    Register
                </button>

                <div className="form-footer">
                    Already have an account? <Link to='/'>Log-IN</Link>
                </div>
            </div>
        </div>
    )
}

export default RegisterPage