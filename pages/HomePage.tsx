
import React from 'react';
import { Icons, SERVICES, TESTIMONIALS } from '../constants';

interface HomePageProps {
  onBookNow: () => void;
}

const HomePage: React.FC<HomePageProps> = ({ onBookNow }) => {
  return (
    <div className="space-y-24 pb-20">
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=2000" 
            alt="Makeup Artist at work" 
            className="w-full h-full object-cover brightness-[0.7]"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
          <div className="max-w-2xl space-y-6 animate-in fade-in slide-in-from-left duration-1000">
            <h1 className="text-6xl md:text-8xl font-serif font-bold leading-tight">
              Unveil Your <br />
              <span className="text-pink-400">Radiant</span> Glow
            </h1>
            <p className="text-lg md:text-xl text-gray-100 font-light tracking-wide max-w-lg">
              Professional makeup services for brides, parties, and editorial shoots. Experience luxury beauty that celebrates your unique features.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button 
                onClick={onBookNow}
                className="bg-pink-600 text-white px-10 py-5 rounded-full text-lg font-semibold hover:bg-pink-700 transition-all shadow-xl hover:shadow-pink-500/30 flex items-center justify-center space-x-2 group"
              >
                <span>Book Appointment</span>
                <Icons.ArrowRight />
              </button>
              <button className="bg-white/10 backdrop-blur-md border border-white/30 text-white px-10 py-5 rounded-full text-lg font-semibold hover:bg-white/20 transition-all">
                View Gallery
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
        {[
          { label: 'Happy Clients', value: '1,000+' },
          { label: 'Years Experience', value: '8+' },
          { label: 'Bridal Looks', value: '500+' },
          { label: 'Rating', value: '4.9/5' },
        ].map((stat, idx) => (
          <div key={idx} className="space-y-1">
            <p className="text-3xl font-serif font-bold text-pink-600">{stat.value}</p>
            <p className="text-gray-500 text-sm font-medium tracking-widest uppercase">{stat.label}</p>
          </div>
        ))}
      </section>

      {/* Featured Services */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-serif font-bold">Signature Services</h2>
          <div className="w-24 h-1 bg-pink-200 mx-auto rounded-full"></div>
          <p className="text-gray-500 max-w-xl mx-auto">From subtle elegance to bold glamour, we provide specialized makeup services tailored for every momentous occasion.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {SERVICES.map((service) => (
            <div key={service.id} className="group cursor-pointer">
              <div className="relative overflow-hidden rounded-2xl aspect-[3/4] mb-4">
                <img src={service.image} alt={service.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex flex-col justify-end p-6 text-white">
                  <p className="text-sm font-semibold tracking-widest uppercase opacity-80 mb-1">{service.duration}</p>
                  <h3 className="text-2xl font-serif font-bold">{service.name}</h3>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <p className="text-pink-600 font-bold text-xl">₹{service.price}</p>
                <button onClick={onBookNow} className="text-gray-900 font-medium flex items-center space-x-1 group-hover:text-pink-600 transition-colors">
                  <span>Learn More</span>
                  <Icons.ArrowRight />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-pink-50 py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <h2 className="text-4xl md:text-5xl font-serif font-bold leading-tight">What Our <br /> Lovely Clients Say</h2>
              <p className="text-gray-600 text-lg">We take pride in making your special moments even more beautiful. Here is some of the feedback from our valued clients.</p>
              <div className="flex items-center space-x-4">
                <div className="flex -space-x-4">
                  {[1,2,3,4].map(i => <img key={i} src={`https://picsum.photos/100/100?random=${i}`} className="w-12 h-12 rounded-full border-2 border-white" />)}
                </div>
                <div className="text-sm text-gray-500 font-medium">Trusted by 1000+ clients</div>
              </div>
            </div>
            <div className="grid gap-6">
              {TESTIMONIALS.map((t) => (
                <div key={t.id} className="bg-white p-8 rounded-3xl shadow-xl shadow-pink-100/50 space-y-4 relative overflow-hidden">
                  <div className="absolute -top-4 -right-4 text-pink-50 opacity-10 scale-[3] pointer-events-none">
                     <Icons.Star />
                  </div>
                  <div className="flex text-yellow-400">
                    {[1,2,3,4,5].map(i => <Icons.Star key={i} />)}
                  </div>
                  <p className="italic text-gray-700 leading-relaxed text-lg">"{t.text}"</p>
                  <div>
                    <p className="font-bold text-gray-900">{t.name}</p>
                    <p className="text-pink-600 text-sm font-medium uppercase tracking-widest">{t.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="bg-gray-900 rounded-[3rem] p-12 md:p-20 text-center text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-pink-600/20 blur-[100px] rounded-full"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-pink-600/10 blur-[100px] rounded-full"></div>
          <div className="relative z-10 max-w-2xl mx-auto space-y-8">
            <h2 className="text-4xl md:text-6xl font-serif font-bold">Ready to look your absolute best?</h2>
            <p className="text-gray-400 text-lg">Book your session today and let's create a look that reflects your personality and style.</p>
            <button 
              onClick={onBookNow}
              className="bg-white text-gray-900 px-12 py-5 rounded-full text-lg font-bold hover:bg-pink-100 transition-all shadow-2xl hover:scale-105"
            >
              Reserve Your Slot Now
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
