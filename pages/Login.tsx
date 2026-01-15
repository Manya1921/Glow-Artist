
import React, { useState } from 'react';
import { UserRole, User } from '../types';
import { Icons } from '../constants';

interface LoginProps {
  onLogin: (user: User) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<UserRole>(UserRole.CUSTOMER);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulation: Creating a dummy user
    onLogin({
      id: role === UserRole.ARTIST ? 'artist-1' : 'user-1',
      name: role === UserRole.ARTIST ? 'MUA Neha' : 'Jane Doe',
      email: email || 'guest@example.com',
      role: role
    });
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12 bg-pink-50/30">
      <div className="bg-white w-full max-w-md p-10 rounded-[2.5rem] shadow-2xl shadow-pink-200/50 border border-pink-100 animate-in fade-in zoom-in duration-500">
        <div className="text-center mb-10 space-y-2">
          <div className="w-16 h-16 bg-pink-600 rounded-full mx-auto flex items-center justify-center text-white mb-4">
            <Icons.User />
          </div>
          <h2 className="text-3xl font-serif font-bold text-gray-900">Welcome Back</h2>
          <p className="text-gray-500">Login to access your bookings and account.</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="flex bg-gray-50 p-1 rounded-2xl border border-gray-100">
             <button 
               type="button" 
               onClick={() => setRole(UserRole.CUSTOMER)}
               className={`flex-1 py-3 rounded-xl text-sm font-bold transition-all ${role === UserRole.CUSTOMER ? 'bg-white shadow-md text-pink-600' : 'text-gray-400'}`}
             >
               Customer
             </button>
             <button 
               type="button" 
               onClick={() => setRole(UserRole.ARTIST)}
               className={`flex-1 py-3 rounded-xl text-sm font-bold transition-all ${role === UserRole.ARTIST ? 'bg-white shadow-md text-pink-600' : 'text-gray-400'}`}
             >
               Makeup Artist
             </button>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-700 ml-1">Email Address</label>
            <input 
              required
              type="email" 
              placeholder="name@example.com"
              className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-pink-500 outline-none transition-all"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-700 ml-1">Password</label>
            <input 
              required
              type="password" 
              placeholder="••••••••"
              className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-pink-500 outline-none transition-all"
            />
          </div>

          <div className="flex justify-between items-center text-sm">
            <label className="flex items-center space-x-2 cursor-pointer">
              <input type="checkbox" className="accent-pink-600 rounded" />
              <span className="text-gray-500">Remember me</span>
            </label>
            <a href="#" className="text-pink-600 font-bold">Forgot?</a>
          </div>

          <button 
            type="submit"
            className="w-full bg-pink-600 text-white py-5 rounded-2xl font-bold text-lg hover:bg-pink-700 transition-all shadow-xl shadow-pink-200 flex items-center justify-center space-x-2"
          >
            <span>Continue as {role === UserRole.ARTIST ? 'Artist' : 'Client'}</span>
            <Icons.ArrowRight />
          </button>
        </form>

        <div className="mt-10 text-center text-gray-500 text-sm">
          Don't have an account? <button className="text-pink-600 font-bold hover:underline">Join the Glow Family</button>
        </div>
      </div>
    </div>
  );
};

export default Login;
