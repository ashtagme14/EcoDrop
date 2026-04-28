import React from 'react';
import { NavLink } from 'react-router';
import { Home, BookOpen, Trophy, Truck, User, Droplets, Brain, Activity } from 'lucide-react';

export default function Navbar() {
  const navItems = [
    { to: '/', icon: Home, label: 'Home' },
    { to: '/learn', icon: BookOpen, label: 'Learn' },
    { to: '/quiz', icon: Brain, label: 'Quiz' },
    { to: '/collect', icon: Truck, label: 'Recycle' },
    { to: '/rewards', icon: Trophy, label: 'Rewards' },
    { to: '/labs', icon: Activity, label: 'Labs' },
    { to: '/profile', icon: User, label: 'Me' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-blue-100 px-4 py-2 flex justify-around items-center z-50 md:top-0 md:bottom-auto md:flex-col md:left-0 md:right-auto md:w-20 md:h-screen md:border-r md:border-t-0">
      <div className="hidden md:flex items-center justify-center mb-8 mt-4">
        <Droplets className="text-blue-500 w-10 h-10" />
      </div>
      {navItems.map((item) => (
        <NavLink
          key={item.label}
          to={item.to}
          className={({ isActive }) =>
            `flex flex-col items-center p-2 rounded-xl transition-all ${
              isActive ? 'text-blue-600 bg-blue-50' : 'text-gray-400 hover:text-blue-400'
            }`
          }
        >
          <item.icon className="w-6 h-6" />
          <span className="text-[10px] mt-1 font-medium">{item.label}</span>
        </NavLink>
      ))}
    </nav>
  );
}
