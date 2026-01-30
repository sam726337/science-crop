import React, { useState } from 'react';
import { Sprout, Menu, X } from 'lucide-react';

const navLinks = [
  { href: '#home', text: 'Home' },
  { href: '#products', text: 'Products' },
  { href: '#about', text: 'About Us' },
];

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleMobileMenuLinkClick = () => {
    setIsMenuOpen(false);
  };

  return (
    <nav className="bg-white shadow-sm fixed w-full z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Sprout className="h-8 w-8 text-primary-600" />
            <span className="ml-2 text-xl font-bold text-gray-900">CropScience</span>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="text-gray-600 hover:text-primary-600 transition-colors">
                {link.text}
              </a>
            ))}
            <a href="#contact" className="bg-primary-600 text-white px-4 py-2 rounded-md hover:bg-primary-700 transition-colors">Contact Us</a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-gray-600 hover:text-gray-900">
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} onClick={handleMobileMenuLinkClick} className="block px-3 py-2 text-gray-600 hover:text-primary-600 hover:bg-gray-50 rounded-md">
                {link.text}
              </a>
            ))}
            <a href="#contact" onClick={handleMobileMenuLinkClick} className="block px-3 py-2 text-primary-600 font-medium hover:bg-gray-50 rounded-md">Contact Us</a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Header;