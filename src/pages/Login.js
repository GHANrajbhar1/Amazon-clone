import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleLogin = () => {
        if (email && password) {
            localStorage.setItem('user', email);
            navigate('/');
        } else {
            alert('Please fill all fields!');
        }
    };

    return (
        <div className="max-w-md mx-auto mt-10 bg-white p-8 rounded shadow">

            {/* Logo */}
            <h1 className="text-3xl font-bold text-center mb-6">amazon</h1>

            <h2 className="text-xl font-bold mb-4">Sign In</h2>

            {/* Email */}
            <div className="mb-4">
                <label className="block text-sm font-medium mb-1">Email</label>
                <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full border rounded p-2 outline-none focus:border-orange-400"
                    placeholder="Enter email"
                />
            </div>

            {/* Password */}
            <div className="mb-6">
                <label className="block text-sm font-medium mb-1">Password</label>
                <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full border rounded p-2 outline-none focus:border-orange-400"
                    placeholder="Enter password"
                />
            </div>

            {/* Login Button */}
            <button
                onClick={handleLogin}
                className="w-full bg-[#FF9900] hover:bg-[#e88b00] py-2 rounded font-bold">
                Sign In
            </button>

            {/* Register Link */}
            <p className="text-center mt-4 text-sm">
                New to Amazon?{' '}
                <span
                    onClick={() => navigate('/register')}
                    className="text-blue-600 cursor-pointer hover:underline">
                    Create account
                </span>
            </p>

        </div>
    );
}

export default Login;