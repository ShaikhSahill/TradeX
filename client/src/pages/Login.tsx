import React, { useState } from 'react';
import axios from 'axios';
import { useAuthStore } from '../store/authStore';
import { useNavigate, Link } from 'react-router-dom';
import toast from 'react-hot-toast';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const login = useAuthStore(state => state.login);
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const res = await axios.post('http://localhost:5000/api/auth/login', { email, password });
            login(res.data.user, res.data.token);
            toast.success('Login successful');
            if (res.data.user.role === 'investor') navigate('/dashboard/follower');
            else navigate('/dashboard/trader');
        } catch (error) {
            toast.error('Login failed: Invalid credentials');
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-darker text-white">
            <form onSubmit={handleSubmit} className="p-8 bg-card rounded-lg shadow-lg w-96 border border-gray-800">
                <h2 className="text-2xl font-bold mb-6 text-primary">Login</h2>
                <input className="w-full p-2 mb-4 bg-dark border border-gray-700 rounded focus:outline-none focus:border-primary" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
                <input className="w-full p-2 mb-6 bg-dark border border-gray-700 rounded focus:outline-none focus:border-primary" type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} />
                <button className="w-full p-2 bg-primary rounded hover:bg-emerald-600 transition font-bold">Login</button>
                <p className="mt-4 text-sm text-gray-400">Don't have an account? <Link to="/register" className="text-primary hover:underline">Register</Link></p>
            </form>
        </div>
    );
};

export default Login;
