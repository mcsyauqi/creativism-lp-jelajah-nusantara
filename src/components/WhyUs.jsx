import { Compass, Users, Award, CheckCircle } from 'lucide-react';

const WhyUs = () => {
  const features = [
    {
      icon: Compass,
      title: 'Hidden Gems, Bukan Tourist Traps',
      description: 'Tim kami sudah explore 50+ destinasi dan hanya pilih yang terbaik. Tempat-tempat yang belum crowded, masih autentik, dan benar-benar worth the journey. Goodbye Kuta, hello surga tersembunyi.',
      color: 'ocean'
    },
    {
      icon: Users,
      title: 'Bukan Turis, Tapi Tamu',
      description: 'Kami bekerja sama dengan komunitas lokal. Menginap di homestay keluarga, makan masakan nenek-nenek setempat, ikut aktivitas warga. Travel yang memberi benefit ke lokal, bukan mengeksploitasi.',
      color: 'forest'
    },
    {
      icon: Award,
      title: 'Dipandu oleh yang Terbaik',
      description: 'Guide kami adalah locals yang benar-benar kenal destinasi. Bukan guide yang baca script, tapi storyteller yang berbagi passion mereka tentang tanah kelahiran. Plus, trained untuk safety dan emergency.',
      color: 'sunset'
    },
    {
      icon: CheckCircle,
      title: 'Anda Tinggal Nikmati',
      description: 'Tiket pesawat, akomodasi, transportasi lokal, makan, aktivitas - semua sudah included dan arranged. Tinggal datang, kami urus sisanya. Itinerary detail dikirim H-7.',
      color: 'ocean'
    }
  ];

  const colorClasses = {
    ocean: {
      bg: 'bg-ocean-50',
      icon: 'bg-ocean-700 text-white',
      border: 'border-ocean-200'
    },
    forest: {
      bg: 'bg-forest-50',
      icon: 'bg-forest-800 text-white',
      border: 'border-forest-200'
    },
    sunset: {
      bg: 'bg-sunset-50',
      icon: 'bg-sunset-500 text-white',
      border: 'border-sunset-200'
    }
  };

  return (
    <section className="section-padding bg-ocean-50">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Kenapa Travel dengan <span className="text-ocean-700">Kami?</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Bukan sekadar liburan, tapi pengalaman yang mengubah perspektif
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((feature, index) => {
            const colors = colorClasses[feature.color];
            const Icon = feature.icon;

            return (
              <div
                key={index}
                className={`${colors.bg} rounded-2xl p-8 border ${colors.border} hover:shadow-lg transition-all duration-300 group`}
              >
                <div className="flex items-start space-x-4">
                  <div className={`${colors.icon} w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="font-heading text-xl font-bold text-gray-900 mb-3">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="text-center">
            <p className="font-heading text-4xl font-bold text-ocean-700">8+</p>
            <p className="text-gray-600 mt-1">Tahun Pengalaman</p>
          </div>
          <div className="text-center">
            <p className="font-heading text-4xl font-bold text-forest-800">50+</p>
            <p className="text-gray-600 mt-1">Destinasi</p>
          </div>
          <div className="text-center">
            <p className="font-heading text-4xl font-bold text-sunset-500">15K+</p>
            <p className="text-gray-600 mt-1">Happy Travelers</p>
          </div>
          <div className="text-center">
            <p className="font-heading text-4xl font-bold text-ocean-700">4.9</p>
            <p className="text-gray-600 mt-1">Rating</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyUs;
