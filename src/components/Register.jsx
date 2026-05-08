import { useState } from 'react';
import { register } from '../services/authService';

const Register = ({ onGoToLogin }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState('');

    const handleRegister = async (e) => {
        e.preventDefault();
        try {
            await register(email, password);
            setMessage("Registration successful! You can now login.");
            setTimeout(() => onGoToLogin(), 2500);
        } catch (error) {
            setMessage("Registration failed: " + (error.response?.data?.message || "Server error"));
        }
    };
    return (
        <div className={"log-form"}>
        <div className="auth-container">
            <h2>Join the Pottery Club</h2>
            <form onSubmit={handleRegister} className={"flex-form"}>
                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    required
                />
                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    required
                />
                <button type="submit">Register</button>
            </form>
            {message && <p>{message}</p>}
            <button className="link-btn" onClick={onGoToLogin}>
                Already have an account? Login here.
            </button>
        </div>
        </div>
    );
};

export default Register;