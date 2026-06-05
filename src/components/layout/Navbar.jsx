import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { useTheme } from "../../context/ThemeContext";
import { Button } from "../ui/Button";

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { theme } = useTheme();
  return (
    <nav className="glass-nav fixed w-full z-50 top-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link to="/" className="text-2xl font-bold font-heading tracking-tight">{theme.content.companyName}</Link>
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="hover:text-[rgb(var(--color-primary))] transition">Home</Link>
            <Link to="/listings" className="hover:text-[rgb(var(--color-primary))] transition">Land Listings</Link>
            <Link to="/about" className="hover:text-[rgb(var(--color-primary))] transition">About</Link>
            <Link to="/contact" className="hover:text-[rgb(var(--color-primary))] transition">Contact</Link>
            <Button variant="primary">Get in Touch</Button>
          </div>
          <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>{isOpen ? <X /> : <Menu />}</button>
        </div>
      </div>
      {isOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-md border-t">
          <div className="px-4 pt-2 pb-4 space-y-3">
            <Link to="/" className="block py-2">Home</Link>
            <Link to="/listings" className="block py-2">Land Listings</Link>
            <Link to="/about" className="block py-2">About</Link>
            <Link to="/contact" className="block py-2">Contact</Link>
            <Button variant="primary" className="w-full justify-center">Get in Touch</Button>
          </div>
        </div>
      )}
    </nav>
  );
};