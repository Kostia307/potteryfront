import { useState } from 'react';
import Login from './components/Login.jsx';
import { getCurrentUser, logout } from "./services/authService.js";
import Register from './components/Register.jsx';
import './App.css';
import HomePage from './components/HomePage.jsx';
import Dashboard from './components/Dashboard.jsx';
import { Route, Routes, useNavigate } from "react-router-dom";
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Posts from './components/Posts.jsx';

function App() {
    const [user, setUser] = useState(() => {
        const savedUser = localStorage.getItem('user');
        return savedUser ? JSON.parse(savedUser) : null;
    });

    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        setUser(null);
        navigate("/");
    };

    const handleLogin = () => setUser(getCurrentUser());

    return (
        <div className={'site-container'}>
            <Header user={user} onLogout={handleLogout} />
            <main className={"content"}>
                <Routes>
                    <Route path={"/"} element={<HomePage />} />
                    <Route path="/login" element={
                        <Login onLoginSuccess={handleLogin} onGoToRegister={() => navigate('/register')} />
                    } />
                    <Route path="/register" element={<Register onGoToLogin={() => navigate('/login')} />} />
                    <Route path="/dashboard" element={<Dashboard user={user} />} />
                    <Route path="/posts" element={<Posts user={user} />} />  {/* Fixed: was user={{user}} */}
                </Routes>
            </main>
            <Footer />
        </div>
    );
}

export default App;
