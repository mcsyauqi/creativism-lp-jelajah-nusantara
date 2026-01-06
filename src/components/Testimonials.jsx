import { useState } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote, ExternalLink } from 'lucide-react';
import { testimonials } from '../data/destinations';

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section id="testimonials" className="section-padding bg-gradient-to-br from-ocean-700 to-forest-800">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            Cerita dari Para <span className="text-sunset-400">Penjelajah</span>
          </h2>
          <p className="text-lg text-white/80 max-w-2xl mx-auto">
            Pengalaman nyata dari travelers yang sudah menjelajah bersama kami
          </p>
        </div>

        {/* Testimonials Carousel */}
        <div className="max-w-4xl mx-auto mb-16">
          <div className="relative">
            {/* Main Card */}
            <div className="bg-white rounded-3xl p-8 md:p-12 shadow-2xl">
              {/* Quote Icon */}
              <div className="absolute -top-6 left-8">
                <div className="w-12 h-12 bg-sunset-500 rounded-full flex items-center justify-center shadow-lg">
                  <Quote className="w-6 h-6 text-white" />
                </div>
              </div>

              {/* Content */}
              <div className="pt-4">
                {/* Stars */}
                <div className="flex space-x-1 mb-6">
                  {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-sunset-400 text-sunset-400" />
                  ))}
                </div>

                {/* Quote */}
                <blockquote className="text-xl md:text-2xl text-gray-700 leading-relaxed mb-8">
                  "{testimonials[currentIndex].quote}"
                </blockquote>

                {/* Author */}
                <div className="flex items-center justify-between flex-wrap gap-4">
                  <div className="flex items-center space-x-4">
                    <img
                      src={testimonials[currentIndex].image}
                      alt={testimonials[currentIndex].name}
                      className="w-14 h-14 rounded-full object-cover border-2 border-ocean-200"
                    />
                    <div>
                      <p className="font-heading font-bold text-gray-900">
                        {testimonials[currentIndex].name}
                        {testimonials[currentIndex].age && (
                          <span className="text-gray-500 font-normal">, {testimonials[currentIndex].age}</span>
                        )}
                      </p>
                      <p className="text-ocean-600 text-sm">
                        {testimonials[currentIndex].trip} • {testimonials[currentIndex].date}
                      </p>
                    </div>
                  </div>

                  {/* Navigation */}
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={prevTestimonial}
                      className="w-10 h-10 bg-gray-100 hover:bg-gray-200 rounded-full flex items-center justify-center transition-colors"
                    >
                      <ChevronLeft className="w-5 h-5 text-gray-600" />
                    </button>
                    <button
                      onClick={nextTestimonial}
                      className="w-10 h-10 bg-ocean-700 hover:bg-ocean-800 rounded-full flex items-center justify-center transition-colors"
                    >
                      <ChevronRight className="w-5 h-5 text-white" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Dots */}
            <div className="flex justify-center space-x-2 mt-6">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    currentIndex === index ? 'w-6 bg-sunset-500' : 'bg-white/30'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
          <div className="text-center">
            <p className="font-heading text-4xl font-bold text-white">15,000+</p>
            <p className="text-white/70 mt-1">travelers sejak 2016</p>
          </div>
          <div className="text-center">
            <p className="font-heading text-4xl font-bold text-sunset-400">4.9/5</p>
            <p className="text-white/70 mt-1">average rating</p>
          </div>
          <div className="text-center">
            <p className="font-heading text-4xl font-bold text-white">98%</p>
            <p className="text-white/70 mt-1">would recommend</p>
          </div>
        </div>

        {/* Review Platforms */}
        <div className="flex flex-wrap justify-center gap-4 mt-12">
          <a
            href="#"
            className="flex items-center space-x-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm px-4 py-2 rounded-lg transition-colors"
          >
            <Star className="w-4 h-4 text-sunset-400 fill-sunset-400" />
            <span className="text-white text-sm font-medium">Google Reviews</span>
            <ExternalLink className="w-3 h-3 text-white/60" />
          </a>
          <a
            href="#"
            className="flex items-center space-x-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm px-4 py-2 rounded-lg transition-colors"
          >
            <Star className="w-4 h-4 text-sunset-400 fill-sunset-400" />
            <span className="text-white text-sm font-medium">TripAdvisor</span>
            <ExternalLink className="w-3 h-3 text-white/60" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
