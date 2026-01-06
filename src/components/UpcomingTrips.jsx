import { Calendar, Users, Clock, ChevronRight, AlertCircle } from 'lucide-react';
import { upcomingTrips } from '../data/destinations';

const UpcomingTrips = () => {
  const formatPrice = (price) => {
    return new Intl.NumberFormat('id-ID').format(price);
  };

  const getStatusStyle = (status) => {
    if (status.includes('Last') || status === 'Almost Full') {
      return 'bg-red-100 text-red-700 border-red-200';
    }
    if (status === 'New Trip') {
      return 'bg-green-100 text-green-700 border-green-200';
    }
    return 'bg-ocean-100 text-ocean-700 border-ocean-200';
  };

  const getSeatsColor = (seatsLeft, totalSeats) => {
    const percentage = (seatsLeft / totalSeats) * 100;
    if (percentage <= 20) return 'text-red-600';
    if (percentage <= 50) return 'text-orange-500';
    return 'text-green-600';
  };

  return (
    <section id="upcoming" className="section-padding bg-white">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Trip Berangkat <span className="text-sunset-500">Segera</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Kuota terbatas, book sekarang!
          </p>
        </div>

        {/* Alert Banner */}
        <div className="bg-sunset-50 border border-sunset-200 rounded-xl p-4 mb-8 flex items-center justify-center space-x-3">
          <AlertCircle className="w-5 h-5 text-sunset-600 flex-shrink-0" />
          <p className="text-sunset-700 font-medium">
            Trip dengan badge "Last Seats" atau "Almost Full" biasanya penuh dalam 24-48 jam
          </p>
        </div>

        {/* Trips Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {upcomingTrips.map((trip) => (
            <div
              key={trip.id}
              className="bg-white border border-gray-200 rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 group"
            >
              <div className="flex flex-col sm:flex-row">
                {/* Image */}
                <div className="relative sm:w-48 h-48 sm:h-auto flex-shrink-0">
                  <img
                    src={trip.image}
                    alt={trip.destination}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* Status Badge */}
                  <div className={`absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-bold border ${getStatusStyle(trip.status)}`}>
                    {trip.status}
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 p-5">
                  <h3 className="font-heading text-xl font-bold text-gray-900 mb-3">
                    {trip.destination}
                  </h3>

                  {/* Details */}
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center space-x-2 text-gray-600">
                      <Calendar className="w-4 h-4 text-ocean-600" />
                      <span className="text-sm">{trip.dates}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-gray-600">
                      <Clock className="w-4 h-4 text-ocean-600" />
                      <span className="text-sm">{trip.duration}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Users className="w-4 h-4 text-ocean-600" />
                      <span className={`text-sm font-medium ${getSeatsColor(trip.seatsLeft, trip.totalSeats)}`}>
                        {trip.seatsLeft} dari {trip.totalSeats} tersisa
                      </span>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
                    <div
                      className={`h-2 rounded-full transition-all duration-500 ${
                        trip.seatsLeft / trip.totalSeats <= 0.2
                          ? 'bg-red-500'
                          : trip.seatsLeft / trip.totalSeats <= 0.5
                          ? 'bg-orange-500'
                          : 'bg-green-500'
                      }`}
                      style={{ width: `${((trip.totalSeats - trip.seatsLeft) / trip.totalSeats) * 100}%` }}
                    />
                  </div>

                  {/* Price & CTA */}
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs text-gray-500">Per orang</p>
                      <p className="font-heading text-lg font-bold text-ocean-700">
                        Rp {formatPrice(trip.price)}
                      </p>
                    </div>
                    <button className="flex items-center space-x-1 bg-sunset-500 hover:bg-sunset-600 text-white px-4 py-2 rounded-lg font-medium transition-colors duration-300">
                      <span>Book Now</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Calendar CTA */}
        <div className="text-center mt-12">
          <button className="btn-secondary">
            <Calendar className="w-5 h-5 mr-2" />
            Lihat Kalender Lengkap 2024
          </button>
        </div>
      </div>
    </section>
  );
};

export default UpcomingTrips;
