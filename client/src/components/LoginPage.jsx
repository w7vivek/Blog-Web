import React from 'react'
import { useState } from 'react'
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import '../style/LoginPage.css';

import RegisterPage from './RegisterPage';
const LoginPage = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();
    // submit
    const handleSubmit = async () => {
        try {
            const res = await axios.get('http://localhost:5000/userData');
            const foundUser = res.data.find((user) => user.email === email && user.password === password);

            if (foundUser) {
                localStorage.setItem("userEmail", foundUser.email);
                navigate('/blog-page');
            }
            else {
                alert("Email not found / Not authorized");
            }
        } catch (err) {
            console.log("Error in Login-Page");
        }
    }

    return (
        <div className="auth-wrapper">
            <div className="auth-card">
                <h1 className="auth-title">Login-Page</h1>
                <div className="form-field">
                    <label>Email</label>
                    <input type="text" value={email} onChange={(e) => setEmail(e.target.value)} />
                </div>
                <div className="form-field">
                    <label>Password</label>
                    <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
                </div>
                <button className="submit-btn" onClick={handleSubmit}>Log-IN</button>
                <div className="form-footer">
                    <Link to='/register-page'>Sign-in</Link>
                </div>
            </div>
        </div>
    )
}

export default LoginPage 