
import React, { useState } from 'react';
import { Icons } from '../constants';

interface NavbarProps {
  user: any;
  onLogout: () => void;
  onNavigate: (page: string) => void;
  currentPage: string;
}

const Navbar: React.FC<NavbarProps> = ({ user, onLogout, onNavigate, currentPage }) => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { name: 'Home', id: 'home' },
    { name: 'Services', id: 'services' },
    { name: 'Dashboard', id: 'dashboard' },
  ];

  return (
    <nav className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-pink-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center cursor-pointer" onClick={() => onNavigate('home')}>
            <span className="text-2xl font-serif font-bold text-pink-600 tracking-wider">GLOW<span className="text-gray-900">ARTISTRY</span></span>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`text-sm font-medium transition-colors hover:text-pink-600 ${
                  currentPage === item.id ? 'text-pink-600' : 'text-gray-600'
                }`}
              >
                {item.name}
              </button>
            ))}
            {user ? (
              <div className="flex items-center space-x-4">
                <span className="text-sm font-medium text-gray-700">Hi, {user.name}</span>
                <button
                  onClick={onLogout}
                  className="bg-pink-600 text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-pink-700 transition-all shadow-md hover:shadow-pink-200"
                >
                  Logout
                </button>
              </div>
            ) : (
              <button
                onClick={() => onNavigate('login')}
                className="bg-pink-600 text-white px-8 py-2.5 rounded-full text-sm font-medium hover:bg-pink-700 transition-all shadow-md hover:shadow-pink-200"
              >
                Login
              </button>
            )}
          </div>

          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-600">
              {isOpen ? <Icons.X /> : <Icons.Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-pink-50 animate-in slide-in-from-top duration-300">
          <div className="px-4 pt-4 pb-6 space-y-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => { onNavigate(item.id); setIsOpen(false); }}
                className="block w-full text-left px-3 py-3 text-base font-medium text-gray-700 hover:bg-pink-50 hover:text-pink-600 rounded-lg"
              >
                {item.name}
              </button>
            ))}
            {!user && (
               <button
                onClick={() => { onNavigate('login'); setIsOpen(false); }}
                className="block w-full text-center mt-4 bg-pink-600 text-white px-3 py-3 rounded-lg text-base font-medium"
              >
                Login
              </button>
            )}
            {user && (
               <button
                onClick={() => { onLogout(); setIsOpen(false); }}
                className="block w-full text-center mt-4 border border-pink-600 text-pink-600 px-3 py-3 rounded-lg text-base font-medium"
              >
                Logout
              </button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
