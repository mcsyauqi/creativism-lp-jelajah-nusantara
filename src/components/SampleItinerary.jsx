import { useState } from 'react';
import { Clock, Utensils, Home, Star, ChevronRight, ChevronDown } from 'lucide-react';
import { itinerary } from '../data/destinations';

const SampleItinerary = () => {
  const [activeDay, setActiveDay] = useState(0);

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Contoh Itinerary: <span className="text-ocean-700">Raja Ampat 5D4N</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Gambaran apa yang akan Anda alami
          </p>
        </div>

        {/* Day Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {itinerary.map((day, index) => (
            <button
              key={index}
              onClick={() => setActiveDay(index)}
              className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                activeDay === index
                  ? 'bg-ocean-700 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              Day {day.day}
            </button>
          ))}
        </div>

        {/* Active Day Content */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
            {/* Day Header with Image */}
            <div className="relative h-64 md:h-80">
              <img
                src={itinerary[activeDay].image}
                alt={itinerary[activeDay].title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <div className="flex items-center space-x-2 mb-2">
                  <span className="bg-sunset-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                    Day {itinerary[activeDay].day}
                  </span>
                  {itinerary[activeDay].highlight && (
                    <span className="bg-white/20 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm flex items-center space-x-1">
                      <Star className="w-3 h-3" />
                      <span>Highlight</span>
                    </span>
                  )}
                </div>
                <h3 className="font-heading text-3xl font-bold text-white">
                  {itinerary[activeDay].title}
                </h3>
              </div>
            </div>

            {/* Day Content */}
            <div className="p-6 md:p-8">
              {/* Highlight */}
              {itinerary[activeDay].highlight && (
                <div className="bg-sunset-50 border border-sunset-200 rounded-xl p-4 mb-6 flex items-start space-x-3">
                  <Star className="w-5 h-5 text-sunset-500 flex-shrink-0 mt-0.5" />
                  <p className="text-sunset-800 font-medium">
                    {itinerary[activeDay].highlight}
                  </p>
                </div>
              )}

              {/* Timeline */}
              <div className="space-y-4 mb-6">
                {itinerary[activeDay].timeline.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-start space-x-4 group"
                  >
                    <div className="flex-shrink-0 w-20">
                      <span className="text-ocean-700 font-mono font-bold">
                        {item.time}
                      </span>
                    </div>
                    <div className="relative flex-1 pb-4">
                      <div className="absolute left-0 top-0 bottom-0 w-px bg-gray-200 group-last:hidden" />
                      <div className="absolute left-0 top-2 w-2 h-2 bg-ocean-500 rounded-full -translate-x-[3px]" />
                      <p className="text-gray-700 pl-6">{item.activity}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Meta Info */}
              <div className="flex flex-wrap gap-4 pt-6 border-t border-gray-100">
                <div className="flex items-center space-x-2 text-gray-600">
                  <Utensils className="w-4 h-4 text-ocean-600" />
                  <span className="text-sm">
                    <span className="font-medium">Meals:</span> {itinerary[activeDay].meals}
                  </span>
                </div>
                {itinerary[activeDay].accommodation && (
                  <div className="flex items-center space-x-2 text-gray-600">
                    <Home className="w-4 h-4 text-ocean-600" />
                    <span className="text-sm">
                      <span className="font-medium">Stay:</span> {itinerary[activeDay].accommodation}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Accordion View */}
        <div className="lg:hidden mt-8">
          <div className="space-y-4">
            {itinerary.map((day, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100"
              >
                <button
                  onClick={() => setActiveDay(activeDay === index ? -1 : index)}
                  className="w-full flex items-center justify-between p-4 text-left"
                >
                  <div className="flex items-center space-x-3">
                    <span className="bg-ocean-100 text-ocean-700 px-3 py-1 rounded-full text-sm font-bold">
                      Day {day.day}
                    </span>
                    <span className="font-heading font-bold text-gray-900">
                      {day.title}
                    </span>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-gray-400 transition-transform ${
                      activeDay === index ? 'rotate-180' : ''
                    }`}
                  />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <a
            href="#upcoming"
            className="btn-primary"
          >
            Book Raja Ampat Trip
            <ChevronRight className="w-5 h-5 ml-2" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default SampleItinerary;
