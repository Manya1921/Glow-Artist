
import React from 'react';
import { Service } from './types';

export const COLORS = {
  primary: '#E91E63', // Pink
  secondary: '#FCE4EC', // Soft Pink
  accent: '#D4AF37', // Gold
  background: '#FFF9F9', // Nude/White
  text: '#2D3436'
};

export const SERVICES: Service[] = [
  {
    id: '1',
    name: 'Bridal Makeup',
    price: 5000,
    duration: '180 mins',
    description: 'Transform your look for your special day with long-lasting, camera-ready bridal makeup tailored to your style.',
    image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?q=80&w=800'
  },
  {
    id: '2',
    name: 'Party Makeup',
    price: 2500,
    duration: '90 mins',
    description: 'Perfect for birthdays, events, or a night out. Includes skin prep and high-quality product application.',
    image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=800'
  },
  {
    id: '3',
    name: 'HD Makeup',
    price: 3500,
    duration: '120 mins',
    description: 'High-definition finish that looks flawless both in person and in photos. Ideal for professional shoots.',
    image: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?q=80&w=800'
  },
  {
    id: '4',
    name: 'Airbrush Makeup',
    price: 4500,
    duration: '120 mins',
    description: 'Lightweight, sweat-proof, and flawless finish using professional airbrush techniques for ultimate durability.',
    image: 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?q=80&w=800'
  }
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: "Priya Sharma",
    text: "GlowArtistry made me feel like a queen on my wedding day. The attention to detail was incredible!",
    role: "Bride"
  },
  {
    id: 2,
    name: "Anjali Mehta",
    text: "The party makeup lasted all night despite the dancing. Highly recommended!",
    role: "Regular Client"
  }
];

export const Icons = {
  Calendar: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
  ),
  User: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
  ),
  Check: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
  ),
  Menu: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
  ),
  X: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
  ),
  Star: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-yellow-400"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
  ),
  ArrowRight: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
  ),
  Gemini: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-pink-500"><path d="M12 2v20M2 12h20M5.88 5.88l12.24 12.24M5.88 18.12L18.12 5.88"/></svg>
  )
};
