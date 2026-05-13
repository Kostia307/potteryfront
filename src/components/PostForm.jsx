import { useState } from 'react';
import api from '../services/api';

const PostForm = ({ currentUser, onPostCreated, existingPost, onPostUpdated, onCancel }) => {
    const [title, setTitle] = useState(existingPost?.title || '');
    const [content, setContent] = useState(existingPost?.content || '');
    const isEditing = !!existingPost;

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (isEditing) {
                const response = await api.put(`/posts/${existingPost.id}`, { title, content, userId: currentUser.id });
                onPostUpdated(response.data);
            } else {
                const response = await api.post('/posts', { title, content, userId: currentUser.id });
                onPostCreated(response.data);
            }
        } catch (error) {
            console.error("Error saving post", error.response?.data);
            alert("Failed to save post.");
        }
    };

    return (
        <form onSubmit={handleSubmit} className="create-post-form">
            <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Title"
                required
            />
            <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Content"
                required
            />
            <button className="link-btn" type="submit">{isEditing ? "Save" : "Create Post"}</button>
            {isEditing && <button className="link-btn" type="button" onClick={onCancel}>Cancel</button>}
        </form>
    );
};

export default PostForm;