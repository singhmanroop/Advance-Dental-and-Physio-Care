import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import { MessageCircle, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';

const Layout = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer />

      {/* Floating Action Buttons */}
      <div className="fixed bottom-6 right-6 flex flex-col space-y-4 z-40">
        <a
          href="https://wa.me/918050117276"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-green-500 text-white p-3.5 rounded-full shadow-lg hover:bg-green-600 transition-all hover:scale-110 active:scale-95 flex items-center justify-center"
          title="WhatsApp Us"
        >
          <MessageCircle size={24} />
        </a>
        <Link
          to="/appointment"
          className="bg-primary text-white p-3.5 rounded-full shadow-lg hover:bg-primary-dark transition-all hover:scale-110 active:scale-95 flex items-center justify-center md:hidden"
          title="Book Appointment"
        >
          <Calendar size={24} />
        </Link>
      </div>
    </div>
  );
};

export default Layout;
