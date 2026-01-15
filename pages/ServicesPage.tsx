
import React from 'react';
import { SERVICES } from '../constants';
import { Service } from '../types';
import { Icons } from '../constants';

interface ServicesPageProps {
  onBook: (service: Service) => void;
}

const ServicesPage: React.FC<ServicesPageProps> = ({ onBook }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-16 space-y-16">
      <div className="text-center space-y-4">
        <h1 className="text-5xl font-serif font-bold">Our Beauty Services</h1>
        <p className="text-gray-500 max-w-2xl mx-auto">Luxury makeup experiences tailored specifically for your special day. We use premium international brands for a flawless, long-lasting finish.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-12">
        {SERVICES.map((service) => (
          <div key={service.id} className="bg-white rounded-[2rem] overflow-hidden flex flex-col md:flex-row shadow-xl shadow-pink-100/30 hover:shadow-2xl hover:shadow-pink-100/50 transition-all group border border-pink-50">
            <div className="md:w-2/5 relative overflow-hidden h-64 md:h-auto">
              <img src={service.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
            </div>
            <div className="md:w-3/5 p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <h3 className="text-2xl font-serif font-bold">{service.name}</h3>
                  <p className="text-pink-600 font-bold text-2xl">₹{service.price}</p>
                </div>
                <div className="flex items-center space-x-2 text-xs font-bold text-gray-400 uppercase tracking-widest">
                  <Icons.Calendar />
                  <span>Duration: {service.duration}</span>
                </div>
                <p className="text-gray-600 leading-relaxed">{service.description}</p>
              </div>
              
              <div className="space-y-4 pt-4 border-t border-gray-50">
                <ul className="text-sm text-gray-500 space-y-2">
                  <li className="flex items-center space-x-2">
                    <span className="text-pink-400"><Icons.Check /></span>
                    <span>Skin prep & moisturizing</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <span className="text-pink-400"><Icons.Check /></span>
                    <span>High-end product range</span>
                  </li>
                </ul>
                <button 
                  onClick={() => onBook(service)}
                  className="w-full bg-gray-900 text-white py-4 rounded-xl font-bold hover:bg-pink-600 transition-all flex items-center justify-center space-x-2"
                >
                  <span>Book This Service</span>
                  <Icons.ArrowRight />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* FAQs or Info */}
      <section className="bg-white p-12 rounded-[3rem] border border-pink-50 space-y-12">
        <div className="grid md:grid-cols-3 gap-8">
           <div className="space-y-4">
              <h4 className="font-serif font-bold text-xl">High Quality Products</h4>
              <p className="text-gray-500 text-sm">We exclusively use MAC, Huda Beauty, Bobbi Brown, and Dior to ensure your skin looks healthy and glowing.</p>
           </div>
           <div className="space-y-4">
              <h4 className="font-serif font-bold text-xl">On-Location Services</h4>
              <p className="text-gray-500 text-sm">We travel to your venue for Bridal and HD makeup bookings to ensure you remain stress-free.</p>
           </div>
           <div className="space-y-4">
              <h4 className="font-serif font-bold text-xl">Sanitary Guaranteed</h4>
              <p className="text-gray-500 text-sm">Professional hygiene standards maintained. All brushes and tools are sanitized after every single use.</p>
           </div>
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;
