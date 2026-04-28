import { useState, useEffect } from 'react'
import axios from 'axios';

import '../style/AdminDashboard.css';
const Admin_DashBoard = () => {
    const [UserBlogData, setUserBlogData] = useState([]);
    const fetchBlogData = async () => {
        try {
            const res = await axios.get('http://localhost:5000/blogDisplay');
            setUserBlogData(res.data);
        } catch (err) {
            console.log("There is an error fetching Blog-data")
        }
    }

    useEffect(() => {
        fetchBlogData();
    }, []);

    // Delete the blog
    const handleDelete = async (id) => {
        try {
            await axios.delete(`http://localhost:5000/blogDisplay/${id}`);
            fetchBlogData();
        } catch (err) {
            console.log("Data is not able to delete");
        }
    }
    return (
        <div className="feed-container">
            <h1 className="feed-title">Latest Stories</h1>
            <div className="blog-grid">
                {UserBlogData.map((blog_data) => (
                    <div className="blog-post-card" key={blog_data._id}>
                        <div className="card-top-row">
                            <div className="blog-meta">
                                <span className="author-badge">@{blog_data.author}</span>
                            </div>
                            <button
                                className="delete-btn"
                                type="button"
                                onClick={() => handleDelete(blog_data._id)}
                                title="Delete post"
                            >
                                &times;
                            </button>
                        </div>
                        <h2 className="post-title">{blog_data.title}</h2>
                        <p className="post-content">{blog_data.blog_details}</p>
                        {/* <div className="post-footer">
                            <button className="read-more">Read More</button>
                        </div> */}
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Admin_DashBoard