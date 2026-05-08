import { useState } from 'react';
import { login } from '../services/authService';
import {useNavigate} from "react-router-dom";

const Login = ({ onLoginSuccess, onGoToRegister }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            await login(email, password);
            onLoginSuccess();
            alert("Logged in successfully");
            navigate("/");
        } catch (error) {
            const message = error.response?.data?.message;
            alert("Login failed: " + message);
        }
    };

    return (
        <div className={"log-form"}>
            <div className={"auth-container"}>
                <h2>Log in</h2>
                <form onSubmit={handleLogin} className={"flex-form"}>
                    <input type={"text"} placeholder={"E-Mail"} onChange={e => setEmail(e.target.value)} />
                    <input type={"password"} placeholder={"Password"} onChange={e => setPassword(e.target.value)} />
                    <button className={"link-btn"} type={"submit"}>Sign In</button>
                </form>
                <button className="link-btn" onClick={onGoToRegister}>
                    New here? Create an account.
                </button>
            </div>
        </div>
    );
};

export default Login;