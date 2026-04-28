import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import LoginPage from './components/LoginPage';
import RegisterPage from './components/RegisterPage';
import BlogPage from './components/BlogPage';
import Admin_DashBoard from './components/Admin_DashBoard';

const App = () => {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<LoginPage />} />
                <Route path="/login-page" element={<LoginPage />} />
                <Route path="/register-page" element={<RegisterPage />} />
                <Route path="/blog-page" element={<BlogPage />} />
                <Route path="/admin/blog-display" element={<Admin_DashBoard />} />
            </Routes>
        </BrowserRouter>
    );
};

export default App;