import { ChevronRight, MessageCircle } from 'lucide-react';

const CTASection = () => {
  return (
    <section className="relative py-24 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?w=1920&q=80"
          alt="Indonesia landscape"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ocean-900/90 to-forest-900/80" />
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-sunset-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-ocean-500/10 rounded-full blur-3xl" />

      {/* Content */}
      <div className="relative z-10 container-custom text-center">
        <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
          Indonesia <span className="text-sunset-400">Menunggu</span> Anda
        </h2>
        <p className="text-xl text-white/90 max-w-2xl mx-auto mb-10 leading-relaxed">
          15,000 pulau, infinite adventures. Mulai petualangan Anda sekarang.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <a
            href="#destinations"
            className="btn-sunset text-lg px-8 py-4"
          >
            Lihat Semua Trip
            <ChevronRight className="w-5 h-5 ml-2" />
          </a>
          <a
            href="https://wa.me/62812JELAJAH"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white px-8 py-4 rounded-lg font-heading font-semibold transition-all duration-300"
          >
            <MessageCircle className="w-5 h-5" />
            <span>Konsultasi Gratis</span>
          </a>
        </div>

        {/* Trust Badges */}
        <div className="flex flex-wrap justify-center gap-6 text-white/80">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            <span className="text-sm">Trip berangkat setiap minggu</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            <span className="text-sm">Flexible reschedule</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            <span className="text-sm">Best price guarantee</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
