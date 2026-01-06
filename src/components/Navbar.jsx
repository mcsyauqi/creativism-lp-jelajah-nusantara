import { useState, useEffect } from 'react';
import { Menu, X, MapPin, Phone } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Destinasi', href: '#destinations' },
    { name: 'Trip Types', href: '#trip-types' },
    { name: 'Upcoming Trips', href: '#upcoming' },
    { name: 'Testimoni', href: '#testimonials' },
    { name: 'FAQ', href: '#faq' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a href="#" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-br from-ocean-700 to-forest-800 rounded-lg flex items-center justify-center">
              <MapPin className="w-6 h-6 text-sunset-500" />
            </div>
            <div>
              <span
                className={`font-heading font-bold text-xl ${
                  isScrolled ? 'text-ocean-700' : 'text-white'
                }`}
              >
                Jelajah Nusantara
              </span>
              <p
                className={`text-xs ${
                  isScrolled ? 'text-gray-500' : 'text-white/80'
                }`}
              >
                Discover Hidden Indonesia
              </p>
            </div>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`font-medium transition-colors duration-200 ${
                  isScrolled
                    ? 'text-gray-700 hover:text-ocean-700'
                    : 'text-white/90 hover:text-white'
                }`}
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="hidden lg:flex items-center space-x-4">
            <a
              href="https://wa.me/62812JELAJAH"
              target="_blank"
              rel="noopener noreferrer"
              className={`flex items-center space-x-2 ${
                isScrolled ? 'text-ocean-700' : 'text-white'
              }`}
            >
              <Phone className="w-4 h-4" />
              <span className="font-medium">0812-JELAJAH</span>
            </a>
            <a
              href="#upcoming"
              className="btn-sunset text-sm px-4 py-2"
            >
              Book Trip
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`lg:hidden p-2 rounded-lg ${
              isScrolled ? 'text-gray-700' : 'text-white'
            }`}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-white border-t animate-slide-down">
          <div className="px-4 py-6 space-y-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block text-gray-700 hover:text-ocean-700 font-medium py-2"
              >
                {link.name}
              </a>
            ))}
            <div className="pt-4 border-t">
              <a
                href="https://wa.me/62812JELAJAH"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 text-ocean-700 mb-4"
              >
                <Phone className="w-4 h-4" />
                <span className="font-medium">0812-JELAJAH</span>
              </a>
              <a href="#upcoming" className="btn-sunset w-full text-center">
                Book Trip
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
