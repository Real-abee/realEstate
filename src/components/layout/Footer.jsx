import React from 'react';
import { FaFacebook, FaInstagram, FaTwitter, FaEnvelope } from 'react-icons/fa';
import { useTheme } from "../../context/ThemeContext";

export const Footer = () => {
  const { theme } = useTheme();
  return (
    <footer className="bg-[rgb(var(--color-primary))] text-white mt-20">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <h3 className="text-2xl font-bold font-heading">{theme.content.companyName}</h3>
          <p className="mt-2 text-sm opacity-80">Your trusted partner for land investments in Nigeria.</p>
        </div>
        <div>
          <h4 className="font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm opacity-80">
            <li><a href="/listings">Land for Sale</a></li>
            <li><a href="/about">About Us</a></li>
            <li><a href="/contact">Contact</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-4">Contact</h4>
          <p className="text-sm opacity-80">Lagos, Nigeria<br />+234 7014604466<br />abeetechno@gmail.com</p>
        </div>
        <div>
          <h4 className="font-semibold mb-4">Follow Us</h4>
          <div className="flex space-x-4">
            <FaFacebook className="w-5 h-5 cursor-pointer hover:opacity-70" />
            <FaInstagram className="w-5 h-5 cursor-pointer hover:opacity-70" />
            <FaTwitter className="w-5 h-5 cursor-pointer hover:opacity-70" />
            <FaEnvelope className="w-5 h-5 cursor-pointer hover:opacity-70" />
          </div>
        </div>
      </div>
      <div className="border-t border-white/20 text-center py-4 text-sm opacity-70">
        © {new Date().getFullYear()} {theme.content.companyName}. All rights reserved.
      </div>
    </footer>
  );
};