import { useState } from 'react';
import { MapPin, Clock, Calendar, ChevronRight, Star } from 'lucide-react';
import { destinations } from '../data/destinations';

const Destinations = () => {
  const [hoveredId, setHoveredId] = useState(null);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('id-ID').format(price);
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty.toLowerCase()) {
      case 'easy':
        return 'bg-green-100 text-green-700';
      case 'easy-medium':
        return 'bg-yellow-100 text-yellow-700';
      case 'medium':
        return 'bg-orange-100 text-orange-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <section id="destinations" className="section-padding bg-white">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Destinasi <span className="text-ocean-700">Unggulan</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Surga-surga Indonesia yang harus masuk bucket list
          </p>
        </div>

        {/* Destinations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {destinations.map((dest) => (
            <div
              key={dest.id}
              className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100"
              onMouseEnter={() => setHoveredId(dest.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              {/* Image */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={dest.image}
                  alt={dest.name}
                  className={`w-full h-full object-cover transition-transform duration-700 ${
                    hoveredId === dest.id ? 'scale-110' : 'scale-100'
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

                {/* Location Badge */}
                <div className="absolute top-4 left-4 flex items-center space-x-1 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full">
                  <MapPin className="w-4 h-4 text-ocean-700" />
                  <span className="text-sm font-medium text-gray-700">{dest.location}</span>
                </div>

                {/* Difficulty Badge */}
                <div className={`absolute top-4 right-4 px-3 py-1.5 rounded-full text-xs font-medium ${getDifficultyColor(dest.difficulty)}`}>
                  {dest.difficulty}
                </div>

                {/* Title Overlay */}
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="font-heading text-2xl font-bold text-white mb-1">
                    {dest.name}
                  </h3>
                  <p className="text-sunset-400 font-medium text-sm">{dest.tagline}</p>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Highlight */}
                <div className="flex items-start space-x-2 mb-4">
                  <Star className="w-5 h-5 text-sunset-500 flex-shrink-0 mt-0.5" />
                  <p className="text-gray-600 text-sm">{dest.highlight}</p>
                </div>

                {/* Details */}
                <div className="flex items-center justify-between mb-4 pb-4 border-b border-gray-100">
                  <div className="flex items-center space-x-1 text-gray-500">
                    <Clock className="w-4 h-4" />
                    <span className="text-sm">{dest.duration}</span>
                  </div>
                  <div className="flex items-center space-x-1 text-gray-500">
                    <Calendar className="w-4 h-4" />
                    <span className="text-sm">{dest.bestTime}</span>
                  </div>
                </div>

                {/* Price & CTA */}
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-gray-500">Mulai dari</p>
                    <p className="font-heading text-xl font-bold text-ocean-700">
                      Rp {formatPrice(dest.price)}
                    </p>
                  </div>
                  <button className="flex items-center space-x-1 bg-ocean-700 hover:bg-ocean-800 text-white px-4 py-2 rounded-lg font-medium transition-colors duration-300">
                    <span>Lihat Trip</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All CTA */}
        <div className="text-center mt-12">
          <button className="btn-secondary">
            Lihat Semua 50+ Destinasi
            <ChevronRight className="w-5 h-5 ml-2" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Destinations;
