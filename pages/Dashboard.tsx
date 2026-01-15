
import React from 'react';
import { User, UserRole, Booking } from '../types';
import { Icons, SERVICES } from '../constants';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface DashboardProps {
  user: User;
  bookings: Booking[];
}

const Dashboard: React.FC<DashboardProps> = ({ user, bookings }) => {
  const userBookings = bookings.filter(b => b.userId === user.id);
  const artistBookings = user.role === UserRole.ARTIST ? bookings : [];

  const statsData = [
    { name: 'Jan', bookings: 12 },
    { name: 'Feb', bookings: 19 },
    { name: 'Mar', bookings: 25 },
    { name: 'Apr', bookings: 21 },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 space-y-12">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl font-serif font-bold">Dashboard</h1>
          <p className="text-gray-500">Welcome back, {user.name}. Manage your appointments here.</p>
        </div>
        <div className="flex items-center space-x-2 bg-white p-2 rounded-full shadow-sm border border-gray-100">
           <div className="w-10 h-10 bg-pink-100 rounded-full flex items-center justify-center text-pink-600">
             <Icons.User />
           </div>
           <div className="px-2 pr-4">
             <p className="text-xs text-gray-400 uppercase font-bold tracking-widest">Role</p>
             <p className="text-sm font-bold text-gray-800">{user.role}</p>
           </div>
        </div>
      </header>

      {user.role === UserRole.ARTIST ? (
        <div className="grid md:grid-cols-3 gap-8">
          {/* Artist Stats */}
          <div className="md:col-span-2 bg-white p-8 rounded-3xl border border-pink-50 shadow-xl shadow-pink-100/20">
            <h3 className="text-xl font-serif font-bold mb-8">Booking Trends</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={statsData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94A3B8', fontSize: 12}} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#94A3B8', fontSize: 12}} />
                  <Tooltip 
                    cursor={{fill: '#FDF2F8'}} 
                    contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}} 
                  />
                  <Bar dataKey="bookings" radius={[6, 6, 0, 0]}>
                    {statsData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={index === statsData.length - 1 ? '#E91E63' : '#FCE4EC'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="space-y-8">
             <div className="bg-pink-600 p-8 rounded-3xl text-white shadow-xl shadow-pink-200">
               <p className="text-pink-100 text-sm font-medium uppercase tracking-widest mb-1">Total Revenue</p>
               <h4 className="text-4xl font-serif font-bold">₹42,500</h4>
               <p className="mt-4 text-pink-100/80 text-sm">↑ 12% from last month</p>
             </div>
             <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-lg">
               <h3 className="text-lg font-bold mb-4">Availability</h3>
               <div className="space-y-4">
                 {['Monday', 'Tuesday', 'Wednesday'].map(day => (
                   <div key={day} className="flex items-center justify-between">
                     <span className="text-gray-600 text-sm">{day}</span>
                     <span className="px-3 py-1 bg-green-50 text-green-600 rounded-full text-xs font-bold">ACTIVE</span>
                   </div>
                 ))}
                 <button className="w-full mt-4 py-2 text-pink-600 font-bold border border-pink-100 rounded-xl hover:bg-pink-50">Edit Slots</button>
               </div>
             </div>
          </div>
        </div>
      ) : (
        <div className="grid md:grid-cols-4 gap-8">
           <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center space-x-4">
              <div className="w-12 h-12 bg-pink-50 text-pink-500 rounded-xl flex items-center justify-center"><Icons.Calendar /></div>
              <div>
                <p className="text-xs text-gray-500 font-bold uppercase">Total Bookings</p>
                <p className="text-2xl font-bold">{userBookings.length}</p>
              </div>
           </div>
           <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center space-x-4">
              <div className="w-12 h-12 bg-green-50 text-green-500 rounded-xl flex items-center justify-center"><Icons.Check /></div>
              <div>
                <p className="text-xs text-gray-500 font-bold uppercase">Completed</p>
                <p className="text-2xl font-bold">{userBookings.filter(b => b.status === 'confirmed').length}</p>
              </div>
           </div>
        </div>
      )}

      <section className="bg-white rounded-3xl border border-gray-100 shadow-xl shadow-gray-200/50 overflow-hidden">
        <div className="p-8 border-b border-gray-100 flex justify-between items-center">
          <h3 className="text-2xl font-serif font-bold">Appointment History</h3>
          <button className="text-pink-600 font-bold text-sm">Download Invoices</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50">
                <th className="px-8 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Service</th>
                <th className="px-8 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Date & Time</th>
                <th className="px-8 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Amount</th>
                <th className="px-8 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Payment</th>
                <th className="px-8 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Status</th>
                <th className="px-8 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {(user.role === UserRole.ARTIST ? bookings : userBookings).map((booking) => {
                const service = SERVICES.find(s => s.id === booking.serviceId);
                return (
                  <tr key={booking.id} className="hover:bg-pink-50/30 transition-colors">
                    <td className="px-8 py-6">
                      <div className="flex items-center space-x-3">
                        <img src={service?.image} className="w-10 h-10 rounded-lg object-cover" />
                        <span className="font-bold text-gray-900">{service?.name}</span>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <p className="text-gray-900 font-medium">{booking.date}</p>
                      <p className="text-gray-500 text-sm">{booking.time}</p>
                    </td>
                    <td className="px-8 py-6 font-bold text-pink-600 uppercase">₹{booking.totalAmount}</td>
                    <td className="px-8 py-6">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border ${
                        booking.paymentStatus === 'paid' 
                        ? 'bg-blue-50 text-blue-600 border-blue-100' 
                        : 'bg-gray-50 text-gray-500 border-gray-100'
                      }`}>
                        {booking.paymentStatus || 'Paid'}
                      </span>
                    </td>
                    <td className="px-8 py-6">
                      <span className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest ${
                        booking.status === 'confirmed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                      }`}>
                        {booking.status}
                      </span>
                    </td>
                    <td className="px-8 py-6">
                      <button className="text-gray-400 hover:text-pink-600 transition-colors">
                        <Icons.Menu />
                      </button>
                    </td>
                  </tr>
                );
              })}
              {(user.role === UserRole.ARTIST ? bookings : userBookings).length === 0 && (
                <tr>
                  <td colSpan={6} className="px-8 py-20 text-center text-gray-400 italic">No appointments recorded yet.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
