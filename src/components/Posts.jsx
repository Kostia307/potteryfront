import { useState, useEffect } from "react";
import { getPosts, deletePost } from "../services/PostService.js";
import PostForm from "./PostForm.jsx";

const Posts = ({ user }) => {
    const [posts, setPosts] = useState([]);
    const [error, setError] = useState(null);
    const [showForm, setShowForm] = useState(false);
    const [editingPost, setEditingPost] = useState(null);

    const handlePostCreated = (newPost) => {
        setPosts([newPost, ...posts]);
        setShowForm(false);
    };

    const handlePostUpdated = (updatedPost) => {
        setPosts(posts.map(p => p.id === updatedPost.id ? updatedPost : p));
        setEditingPost(null);
    };

    const handleDelete = async (postId) => {
        if (!confirm("Delete this post?")) return;
        try {
            await deletePost(postId);
            setPosts(posts.filter(p => p.id !== postId));
        } catch (err) {
            alert("Failed to delete post." + err);
        }
    };

    const canModify = (post) => {
        if (!user) return false;
        return user.admin || user.id === post.userId;
    };

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                const data = await getPosts();
                setPosts(data);
            } catch (err) {
                setError(err);
            }
        };
        fetchPosts();
    }, []);

    return (
        <div>
            {user && (
                <div>
                    <button className="link-btn" onClick={() => setShowForm(!showForm)}>
                        {showForm ? "Cancel" : "+ New Post"}
                    </button>
                    {showForm && (
                        <PostForm currentUser={user} onPostCreated={handlePostCreated} />
                    )}
                </div>
            )}

            {error && <p>Error loading posts.</p>}

            <div className="posts-grid">
                {posts.map((post) => (
                    <div key={post.id} className="post-card">
                        {editingPost?.id === post.id ? (
                            <PostForm
                                currentUser={user}
                                existingPost={post}
                                onPostUpdated={handlePostUpdated}
                                onCancel={() => setEditingPost(null)}
                            />
                        ) : (
                            <>
                                <div className="post-info">
                                    <h3>{post.title}</h3>
                                    <p>{post.content}</p>
                                </div>
                                {canModify(post) && (
                                    <div className="post-actions">
                                        <button className="link-btn" onClick={() => setEditingPost(post)}>
                                            Edit
                                        </button>
                                        <button className="link-btn" onClick={() => handleDelete(post.id)}>
                                            Delete
                                        </button>
                                    </div>
                                )}
                            </>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Posts;