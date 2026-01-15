
import React, { useState, useEffect } from 'react';
import { User, UserRole, Booking, Service } from './types';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import ServicesPage from './pages/ServicesPage';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import BeautyAssistant from './components/BeautyAssistant';
import BookingFlow from './components/BookingFlow';
import { SERVICES } from './constants';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [user, setUser] = useState<User | null>(null);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  // Persistence simulation
  useEffect(() => {
    const savedUser = localStorage.getItem('glowUser');
    const savedBookings = localStorage.getItem('glowBookings');
    if (savedUser) setUser(JSON.parse(savedUser));
    if (savedBookings) setBookings(JSON.parse(savedBookings));
  }, []);

  useEffect(() => {
    if (user) localStorage.setItem('glowUser', JSON.stringify(user));
    else localStorage.removeItem('glowUser');
  }, [user]);

  useEffect(() => {
    localStorage.setItem('glowBookings', JSON.stringify(bookings));
  }, [bookings]);

  const handleLogin = (userData: User) => {
    setUser(userData);
    setCurrentPage('dashboard');
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentPage('home');
  };

  const handleBookService = (service: Service) => {
    if (!user) {
      setCurrentPage('login');
      return;
    }
    setSelectedService(service);
  };

  const handleBookingComplete = (newBooking: any) => {
    const booking: Booking = {
      ...newBooking,
      userId: user!.id,
    };
    setBookings([booking, ...bookings]);
    setSelectedService(null);
    setCurrentPage('dashboard');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home': return <HomePage onBookNow={() => setCurrentPage('services')} />;
      case 'services': return <ServicesPage onBook={handleBookService} />;
      case 'dashboard': return user ? <Dashboard user={user} bookings={bookings} /> : <Login onLogin={handleLogin} />;
      case 'login': return <Login onLogin={handleLogin} />;
      default: return <HomePage onBookNow={() => setCurrentPage('services')} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#FFF9F9] flex flex-col">
      <Navbar 
        user={user} 
        onLogout={handleLogout} 
        onNavigate={setCurrentPage} 
        currentPage={currentPage}
      />
      
      <main className="flex-1">
        {renderPage()}
      </main>

      <BeautyAssistant />

      {selectedService && (
        <BookingFlow 
          service={selectedService} 
          onComplete={handleBookingComplete} 
          onCancel={() => setSelectedService(null)} 
        />
      )}

      <footer className="bg-white border-t border-pink-100 py-12">
        <div className="max-w-7xl mx-auto px-4 text-center space-y-4">
          <p className="text-2xl font-serif font-bold text-pink-600 tracking-wider">GLOW<span className="text-gray-900">ARTISTRY</span></p>
          <p className="text-gray-500 text-sm">© 2024 GlowArtistry. All rights reserved. Elegant beauty for your special moments.</p>
          <div className="flex justify-center space-x-6 pt-4">
            {['Instagram', 'Facebook', 'Pinterest', 'Contact'].map(link => (
              <a key={link} href="#" className="text-xs font-bold uppercase tracking-widest text-gray-400 hover:text-pink-600 transition-colors">{link}</a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
