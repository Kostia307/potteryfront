import axios from 'axios';

const API_URL = 'http://localhost:8080/posts';

export const getPosts = async () => {
    const user = JSON.parse(localStorage.getItem('user'));

    const config = {
        headers: {
            Authorization: user && user.token ? `Bearer ${user.token}` : '',
        },
    };
    try {
        const response = await axios.get(API_URL, config);
        return response.data;
    } catch (error) {
        console.error("Error fetching posts:", error);
        throw error;
    }
};

export const deletePost = async (id) => {
    const user = JSON.parse(localStorage.getItem('user'));
    return axios.delete(`${API_URL}/${id}`, {
        headers: { Authorization: user?.token ? `Bearer ${user.token}` : '' }
    });
};