import { useState, useEffect } from 'react';
import { Search, Calendar, Clock, ChevronRight, Award, Users, MapPin } from 'lucide-react';
import { heroSlides } from '../data/destinations';

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [searchData, setSearchData] = useState({
    destination: '',
    month: '',
    duration: ''
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const destinations = [
    'Raja Ampat', 'Labuan Bajo', 'Toraja', 'Derawan', 'Wakatobi', 'Bromo & Ijen'
  ];

  const months = [
    'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
    'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
  ];

  const durations = ['2-3 Hari', '4-5 Hari', '6-7 Hari', '8+ Hari'];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Slideshow */}
      {heroSlides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentSlide ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/70" />
        </div>
      ))}

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center space-x-3 z-20">
        {heroSlides.map((slide, index) => (
          <button
            key={slide.id}
            onClick={() => setCurrentSlide(index)}
            className={`transition-all duration-300 ${
              index === currentSlide
                ? 'w-8 h-2 bg-sunset-500 rounded-full'
                : 'w-2 h-2 bg-white/50 rounded-full hover:bg-white/80'
            }`}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24">
        {/* Badge */}
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full text-white">
            <Award className="w-4 h-4 text-sunset-400" />
            <span className="text-sm font-medium">8 Years Experience</span>
          </div>
          <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full text-white">
            <Users className="w-4 h-4 text-sunset-400" />
            <span className="text-sm font-medium">15,000+ Happy Travelers</span>
          </div>
          <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full text-white">
            <MapPin className="w-4 h-4 text-sunset-400" />
            <span className="text-sm font-medium">50+ Hidden Destinations</span>
          </div>
        </div>

        {/* Headline */}
        <div className="text-center mb-8">
          <h1 className="font-heading text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
            Indonesia Lebih dari
            <br />
            <span className="text-sunset-400">Sekadar Bali</span>
          </h1>
          <p className="text-lg md:text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
            Temukan surga tersembunyi Nusantara bersama kami. Dari kedalaman Raja Ampat
            hingga puncak Rinjani, dari ritual Toraja hingga sunset di Labuan Bajo.
            Petualangan autentik yang akan mengubah cara Anda melihat Indonesia.
          </p>
        </div>

        {/* Search Bar */}
        <div className="bg-white rounded-2xl shadow-2xl p-4 md:p-6 max-w-4xl mx-auto mb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="relative">
              <label className="block text-xs font-medium text-gray-500 mb-1">
                Mau kemana?
              </label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <select
                  value={searchData.destination}
                  onChange={(e) => setSearchData({ ...searchData, destination: e.target.value })}
                  className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-ocean-500 focus:border-transparent appearance-none bg-gray-50"
                >
                  <option value="">Pilih Destinasi</option>
                  {destinations.map((dest) => (
                    <option key={dest} value={dest}>{dest}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="relative">
              <label className="block text-xs font-medium text-gray-500 mb-1">
                Kapan?
              </label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <select
                  value={searchData.month}
                  onChange={(e) => setSearchData({ ...searchData, month: e.target.value })}
                  className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-ocean-500 focus:border-transparent appearance-none bg-gray-50"
                >
                  <option value="">Pilih Bulan</option>
                  {months.map((month) => (
                    <option key={month} value={month}>{month}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="relative">
              <label className="block text-xs font-medium text-gray-500 mb-1">
                Berapa lama?
              </label>
              <div className="relative">
                <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <select
                  value={searchData.duration}
                  onChange={(e) => setSearchData({ ...searchData, duration: e.target.value })}
                  className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-ocean-500 focus:border-transparent appearance-none bg-gray-50"
                >
                  <option value="">Pilih Durasi</option>
                  {durations.map((duration) => (
                    <option key={duration} value={duration}>{duration}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex items-end">
              <button className="w-full btn-sunset py-3 flex items-center justify-center space-x-2">
                <Search className="w-5 h-5" />
                <span>Cari Trip</span>
              </button>
            </div>
          </div>
        </div>

        {/* Alternative CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <a
            href="#destinations"
            className="flex items-center space-x-2 text-white font-medium hover:text-sunset-400 transition-colors"
          >
            <span>Lihat Trip Populer</span>
            <ChevronRight className="w-5 h-5" />
          </a>
          <span className="hidden sm:block text-white/50">|</span>
          <a
            href="#upcoming"
            className="flex items-center space-x-2 text-white font-medium hover:text-sunset-400 transition-colors"
          >
            <span>Trip Berangkat Bulan Ini</span>
            <ChevronRight className="w-5 h-5" />
          </a>
        </div>

        {/* Floating Indicators */}
        <div className="flex flex-wrap justify-center gap-4">
          <div className="bg-forest-800/90 backdrop-blur-sm text-white px-4 py-2 rounded-lg text-sm">
            Open Trip setiap minggu
          </div>
          <div className="bg-ocean-700/90 backdrop-blur-sm text-white px-4 py-2 rounded-lg text-sm">
            Private Trip available
          </div>
          <div className="bg-sunset-500/90 backdrop-blur-sm text-white px-4 py-2 rounded-lg text-sm">
            Garansi kepuasan
          </div>
        </div>
      </div>

      {/* Current Slide Location */}
      <div className="absolute bottom-24 right-8 text-right text-white z-20 hidden md:block">
        <p className="text-sm text-white/70">Current View</p>
        <p className="text-2xl font-heading font-bold">{heroSlides[currentSlide].title}</p>
        <p className="text-white/80">{heroSlides[currentSlide].subtitle}</p>
      </div>
    </section>
  );
};

export default Hero;
