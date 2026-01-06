import { Users, UserCheck, Palette, ChevronRight } from 'lucide-react';

const TripTypes = () => {
  const tripTypes = [
    {
      id: 'open',
      icon: Users,
      title: 'Open Trip',
      bestFor: 'Solo traveler atau yang mau ketemu teman baru',
      howItWorks: 'Gabung dengan group dari berbagai kota. Tanggal sudah fixed, minimal kuota 6 orang. Seru dan lebih affordable.',
      groupSize: '8-15 orang per trip',
      priceAdvantage: 'Most affordable option',
      sample: 'Open Trip Raja Ampat 5D4N - Rp 8.500.000/orang',
      cta: 'Lihat Jadwal Open Trip',
      ctaLink: '#upcoming',
      color: 'ocean',
      image: 'https://images.unsplash.com/photo-1539635278303-d4002c07eae3?w=600&q=80'
    },
    {
      id: 'private',
      icon: UserCheck,
      title: 'Private Trip',
      bestFor: 'Keluarga, group kantor, atau circle of friends',
      howItWorks: 'Trip khusus untuk group Anda. Tanggal flexible, itinerary bisa disesuaikan. Privacy dan kebebasan penuh.',
      groupSize: 'Minimal 4 orang',
      priceAdvantage: 'Custom quote based on group size',
      sample: 'Bisa request specific activities dan accommodation',
      cta: 'Request Private Trip',
      ctaLink: '#contact',
      color: 'forest',
      image: 'https://images.unsplash.com/photo-1527631746610-bca00a040d60?w=600&q=80'
    },
    {
      id: 'custom',
      icon: Palette,
      title: 'Custom Trip',
      bestFor: 'Yang punya vision specific atau kombinasi destinasi',
      howItWorks: 'Konsultasi dengan trip planner kami. Buat itinerary dari nol sesuai keinginan Anda.',
      groupSize: 'Any size',
      priceAdvantage: 'Fully customized pricing',
      sample: 'Honeymoon trip, photography expedition, corporate retreat',
      cta: 'Konsultasi Gratis',
      ctaLink: '#contact',
      color: 'sunset',
      image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=600&q=80'
    }
  ];

  const colorClasses = {
    ocean: {
      bg: 'bg-ocean-700',
      light: 'bg-ocean-50',
      border: 'border-ocean-200',
      text: 'text-ocean-700',
      button: 'bg-ocean-700 hover:bg-ocean-800'
    },
    forest: {
      bg: 'bg-forest-800',
      light: 'bg-forest-50',
      border: 'border-forest-200',
      text: 'text-forest-800',
      button: 'bg-forest-800 hover:bg-forest-900'
    },
    sunset: {
      bg: 'bg-sunset-500',
      light: 'bg-sunset-50',
      border: 'border-sunset-200',
      text: 'text-sunset-600',
      button: 'bg-sunset-500 hover:bg-sunset-600'
    }
  };

  return (
    <section id="trip-types" className="section-padding bg-gray-50">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Pilih Gaya <span className="text-ocean-700">Travel</span> Anda
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Kami punya opsi untuk setiap preferensi dan kebutuhan travel Anda
          </p>
        </div>

        {/* Trip Types Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {tripTypes.map((type) => {
            const colors = colorClasses[type.color];
            const Icon = type.icon;

            return (
              <div
                key={type.id}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 group"
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={type.image}
                    alt={type.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className={`absolute inset-0 ${colors.bg} opacity-80`} />

                  {/* Icon & Title */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
                    <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mb-4">
                      <Icon className="w-8 h-8" />
                    </div>
                    <h3 className="font-heading text-2xl font-bold">{type.title}</h3>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  {/* Best For */}
                  <div className="mb-4">
                    <p className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-1">
                      Best For
                    </p>
                    <p className={`font-medium ${colors.text}`}>{type.bestFor}</p>
                  </div>

                  {/* How It Works */}
                  <div className="mb-4">
                    <p className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-1">
                      How It Works
                    </p>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {type.howItWorks}
                    </p>
                  </div>

                  {/* Details */}
                  <div className="space-y-2 mb-6 pb-6 border-b border-gray-100">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500">Group Size</span>
                      <span className="font-medium text-gray-700">{type.groupSize}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500">Price</span>
                      <span className="font-medium text-gray-700">{type.priceAdvantage}</span>
                    </div>
                  </div>

                  {/* Sample/Perk */}
                  <div className={`${colors.light} ${colors.border} border rounded-lg p-3 mb-6`}>
                    <p className="text-sm text-gray-700">{type.sample}</p>
                  </div>

                  {/* CTA */}
                  <a
                    href={type.ctaLink}
                    className={`w-full flex items-center justify-center space-x-2 ${colors.button} text-white py-3 rounded-lg font-medium transition-colors duration-300`}
                  >
                    <span>{type.cta}</span>
                    <ChevronRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TripTypes;
