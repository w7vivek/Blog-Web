import React from 'react'
import { useState, useEffect } from 'react'
import axios from 'axios';

import '../style/BlogPage.css';

const BlogPage = () => {

    const [userDetail, setUserDetail] = useState([])

    useEffect(() => {
        const FetchData = async () => {
            try {
                const email = localStorage.getItem("userEmail");
                const res = await axios.get(`http://localhost:5000/userByEmail/${email}`);
                setUserDetail(res.data);
            } catch (err) {
                console.log("There is an error in getting the username in BlogPage.jsx");
            }
        }

        FetchData();

    }, []);

    const [blogData, setBlogData] = useState({
        title: "",
        blog_details: ""
    });

    const handleData = (e) => {
        setBlogData({
            ...blogData,
            [e.target.name]: e.target.value,
        })
    };

    const handleSubmit = async () => {
        try {
            const blogPayload = {
                ...blogData,
                author: userDetail.firstname
            };

            const res = await axios.post("http://localhost:5000/blogAdd", blogPayload);
            console.log(res.data);
            alert("Blog Submitted");
            setBlogData({
                title: "",
                blog_details: ""
            });
        } catch (err) {
            console.log("This is error in Adding Blog in frontend");
        }
    }

    return (
        <div className="auth-wrapper"> {/* Reusing the full-screen blue background */}
            <div className="blog-card">
                <div className="blog-header">
                    <h1>Hello, {blogData.author}!</h1>
                    <p>What's on your mind today?</p>
                </div>

                <div className="form-field">
                    <label>Title of the Blog</label>
                    <input
                        type="text"
                        name="title"
                        value={blogData.title}
                        placeholder='Enter a catchy title...'
                        required
                        onChange={handleData}
                    />
                </div>

                <div className="form-field">
                    <label>Blog Content</label>
                    <textarea
                        name="blog_details"
                        value={blogData.blog_details}
                        onChange={handleData}
                        placeholder="Write your story here..."
                        required
                        rows={8}
                    ></textarea>
                </div>

                <button className="submit-btn" type='button' onClick={handleSubmit}>
                    Publish Blog
                </button>
            </div>
        </div>
    )
}

export default BlogPage