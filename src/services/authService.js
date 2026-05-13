import axios from 'axios';

const API_URL = 'http://localhost:8080/auth/';

export const register = (email, password) => {
    return axios.post(API_URL + 'register', { email, password });
};

export const login = async (email, password) => {
    const response = await axios.post(API_URL + 'login', { email, password });
    if (response.data.token) {
        const userData = {
            token: response.data.token,
            email: email,
            id: response.data.id,
            admin: response.data.admin
        }
        localStorage.setItem('user', JSON.stringify(userData));

    }
    return response.data;
};

export const logout = () => {
    localStorage.removeItem('user');
};

export const getCurrentUser = () => {
    return JSON.parse(localStorage.getItem('user'));
};