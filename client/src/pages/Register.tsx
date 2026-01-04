import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import toast from 'react-hot-toast';

const Register = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState<'investor' | 'trader'>('investor');
    const [alias, setAlias] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:5000/api/auth/register', { email, password, role, alias });
            toast.success('Registration successful! Please login.');
            navigate('/login');
        } catch (error) {
            toast.error('Registration failed');
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-darker text-white">
            <form onSubmit={handleSubmit} className="p-8 bg-card rounded-lg shadow-lg w-96 border border-gray-800">
                <h2 className="text-2xl font-bold mb-6 text-primary">Register</h2>
                <input className="w-full p-2 mb-4 bg-dark border border-gray-700 rounded focus:outline-none focus:border-primary" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
                <input className="w-full p-2 mb-4 bg-dark border border-gray-700 rounded focus:outline-none focus:border-primary" type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} />
                <div className="mb-4">
                    <label className="block text-sm text-gray-400 mb-1">Role</label>
                    <select className="w-full p-2 bg-dark border border-gray-700 rounded focus:outline-none focus:border-primary" value={role} onChange={e => setRole(e.target.value as any)}>
                        <option value="investor">Investor (Follower)</option>
                        <option value="trader">Pro Trader</option>
                    </select>
                </div>
                {role === 'trader' && (
                    <input className="w-full p-2 mb-6 bg-dark border border-gray-700 rounded focus:outline-none focus:border-primary" placeholder="Alias (e.g. TrendGuru)" value={alias} onChange={e => setAlias(e.target.value)} />
                )}
                <button className="w-full p-2 bg-primary rounded hover:bg-emerald-600 transition font-bold">Register</button>
                <p className="mt-4 text-sm text-gray-400">Already have an account? <Link to="/login" className="text-primary hover:underline">Login</Link></p>
            </form>
        </div>
    );
};

export default Register;
