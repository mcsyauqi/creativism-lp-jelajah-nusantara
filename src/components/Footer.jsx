import { MapPin, Phone, Mail, Instagram, Youtube, Facebook } from 'lucide-react';

const Footer = () => {
  const destinations = [
    { name: 'Raja Ampat', href: '#' },
    { name: 'Labuan Bajo', href: '#' },
    { name: 'Toraja', href: '#' },
    { name: 'Derawan', href: '#' },
    { name: 'Bromo & Ijen', href: '#' },
    { name: 'All Destinations', href: '#destinations' }
  ];

  const tripTypes = [
    { name: 'Open Trip', href: '#trip-types' },
    { name: 'Private Trip', href: '#trip-types' },
    { name: 'Custom Trip', href: '#trip-types' },
    { name: 'Corporate Outing', href: '#' },
    { name: 'Upcoming Trips', href: '#upcoming' }
  ];

  const support = [
    { name: 'FAQ', href: '#faq' },
    { name: 'Booking Guide', href: '#' },
    { name: 'Refund Policy', href: '#' },
    { name: 'Travel Insurance', href: '#' },
    { name: 'Contact Us', href: '#contact' }
  ];

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900">
      {/* Main Footer */}
      <div className="container-custom section-padding pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-ocean-700 to-forest-800 rounded-lg flex items-center justify-center">
                <MapPin className="w-6 h-6 text-sunset-500" />
              </div>
              <div>
                <span className="font-heading font-bold text-xl text-white">
                  Jelajah Nusantara
                </span>
              </div>
            </div>
            <p className="text-gray-400 mb-6 max-w-sm">
              Discover Hidden Indonesia. Travel agency untuk destinasi tersembunyi Indonesia yang autentik dan sustainable.
            </p>

            {/* Certifications */}
            <div className="flex flex-wrap gap-3 mb-6">
              <span className="bg-gray-800 text-gray-300 px-3 py-1 rounded text-xs font-medium">
                ASITA Member
              </span>
              <span className="bg-gray-800 text-gray-300 px-3 py-1 rounded text-xs font-medium">
                Licensed Travel Agent
              </span>
            </div>

            {/* Social Links */}
            <div className="flex space-x-4">
              <a
                href="#"
                className="w-10 h-10 bg-gray-800 hover:bg-ocean-700 rounded-lg flex items-center justify-center transition-colors"
              >
                <Instagram className="w-5 h-5 text-white" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-gray-800 hover:bg-ocean-700 rounded-lg flex items-center justify-center transition-colors"
              >
                <Youtube className="w-5 h-5 text-white" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-gray-800 hover:bg-ocean-700 rounded-lg flex items-center justify-center transition-colors"
              >
                <Facebook className="w-5 h-5 text-white" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-gray-800 hover:bg-ocean-700 rounded-lg flex items-center justify-center transition-colors"
              >
                <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-1-.05A6.33 6.33 0 005 20.1a6.34 6.34 0 0010.86-4.43v-7a8.16 8.16 0 004.77 1.52v-3.4a4.85 4.85 0 01-1-.1z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Destinations Column */}
          <div>
            <h4 className="font-heading font-bold text-white mb-4">
              Destinations
            </h4>
            <ul className="space-y-3">
              {destinations.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Trip Types Column */}
          <div>
            <h4 className="font-heading font-bold text-white mb-4">
              Trip Types
            </h4>
            <ul className="space-y-3">
              {tripTypes.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support & Connect Column */}
          <div>
            <h4 className="font-heading font-bold text-white mb-4">
              Support
            </h4>
            <ul className="space-y-3 mb-8">
              {support.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>

            <h4 className="font-heading font-bold text-white mb-4">
              Connect
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="https://wa.me/62812JELAJAH"
                  className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  <span>0812-JELAJAH</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:hello@jelajahnusantara.id"
                  className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  <span>hello@jelajahnusantara.id</span>
                </a>
              </li>
              <li className="flex items-start space-x-2 text-gray-400">
                <MapPin className="w-4 h-4 mt-1 flex-shrink-0" />
                <span>Jakarta, Indonesia</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-gray-800">
        <div className="container-custom py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-500 text-sm">
              © {currentYear} Jelajah Nusantara. All rights reserved.
            </p>
            <p className="text-gray-500 text-sm">
              Created by{' '}
              <a href="#" className="text-ocean-400 hover:text-ocean-300">
                Creativism
              </a>
            </p>
            <div className="flex items-center space-x-6 text-sm">
              <a href="#" className="text-gray-500 hover:text-white transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-500 hover:text-white transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
