import { useState, useEffect} from "react";
import { getPosts } from "../services/PostService.js";

const Posts = () => {
    const [posts, setPosts] = useState([]);
    const [error, setError] = useState(null);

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
        <div className={"posts-container"}>
            <div className={"posts-grid"}>
                {posts.map((post) => (
                    <div key={post.id} className={"post-card"}>
                        <div className={"post-info"}>
                            <h3>{post.title}</h3>
                            <p>{post.content}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Posts;