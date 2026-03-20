import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleRegister = () => {
    if (name && email && password) {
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

      <h2 className="text-xl font-bold mb-4">Create Account</h2>

      {/* Name */}
      <div className="mb-4">
        <label className="block text-sm font-medium mb-1">Full Name</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full border rounded p-2 outline-none focus:border-orange-400"
          placeholder="Enter your name"
        />
      </div>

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

      {/* Register Button */}
      <button
        onClick={handleRegister}
        className="w-full bg-[#FF9900] hover:bg-[#e88b00] py-2 rounded font-bold">
        Create Account
      </button>

      {/* Login Link */}
      <p className="text-center mt-4 text-sm">
        Already have an account?{' '}
        <span
          onClick={() => navigate('/login')}
          className="text-blue-600 cursor-pointer hover:underline">
          Sign In
        </span>
      </p>

    </div>
  );
}

export default Register;