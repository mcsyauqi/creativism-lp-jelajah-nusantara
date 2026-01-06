import { Search, FileText, CreditCard, FileCheck, Plane, ArrowRight } from 'lucide-react';

const BookingProcess = () => {
  const steps = [
    {
      icon: Search,
      step: 1,
      title: 'Pilih Trip',
      description: 'Browse destinasi dan pilih trip yang Anda mau. Cek tanggal, harga, dan availability.'
    },
    {
      icon: FileText,
      step: 2,
      title: 'Isi Data',
      description: 'Isi form booking dengan data lengkap. Untuk group, isi data semua peserta.'
    },
    {
      icon: CreditCard,
      step: 3,
      title: 'Bayar DP',
      description: 'Bayar DP 30% untuk secure seat. Sisa pelunasan H-14 sebelum trip.'
    },
    {
      icon: FileCheck,
      step: 4,
      title: 'Terima Itinerary',
      description: 'H-7 Anda akan terima itinerary lengkap, packing list, dan briefing details.'
    },
    {
      icon: Plane,
      step: 5,
      title: 'Berangkat!',
      description: 'Show up di meeting point. Sisanya kami yang urus!'
    }
  ];

  const paymentMethods = [
    { name: 'Bank Transfer', icon: '🏦' },
    { name: 'Credit Card', icon: '💳' },
    { name: 'E-Wallet', icon: '📱' }
  ];

  return (
    <section className="section-padding bg-gray-50">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Cara <span className="text-ocean-700">Booking</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Simple, fast, secure
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connection Line - Desktop */}
          <div className="hidden lg:block absolute top-24 left-0 right-0 h-0.5 bg-gray-200" />

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={index} className="relative">
                  {/* Step Card */}
                  <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 h-full">
                    {/* Icon */}
                    <div className="relative z-10 w-16 h-16 bg-gradient-to-br from-ocean-700 to-forest-800 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                      <Icon className="w-8 h-8 text-white" />
                      {/* Step Number */}
                      <div className="absolute -top-2 -right-2 w-6 h-6 bg-sunset-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                        {step.step}
                      </div>
                    </div>

                    {/* Content */}
                    <h3 className="font-heading text-lg font-bold text-gray-900 text-center mb-2">
                      {step.title}
                    </h3>
                    <p className="text-gray-600 text-sm text-center leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  {/* Arrow - Mobile/Tablet */}
                  {index < steps.length - 1 && (
                    <div className="flex justify-center my-4 lg:hidden">
                      <ArrowRight className="w-6 h-6 text-gray-300 rotate-90 md:rotate-0" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Payment Methods & Refund Policy */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Payment Methods */}
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <h3 className="font-heading text-lg font-bold text-gray-900 mb-4">
              Payment Methods
            </h3>
            <div className="flex flex-wrap gap-3">
              {paymentMethods.map((method, index) => (
                <div
                  key={index}
                  className="flex items-center space-x-2 bg-gray-50 px-4 py-2 rounded-lg"
                >
                  <span className="text-xl">{method.icon}</span>
                  <span className="text-sm font-medium text-gray-700">{method.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Refund Policy */}
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <h3 className="font-heading text-lg font-bold text-gray-900 mb-4">
              Refund Policy
            </h3>
            <p className="text-gray-600 text-sm mb-3">
              Full refund jika kuota tidak terpenuhi. Flexible reschedule untuk trip lain.
            </p>
            <a
              href="#"
              className="text-ocean-700 hover:text-ocean-800 text-sm font-medium inline-flex items-center"
            >
              Lihat detail policy
              <ArrowRight className="w-4 h-4 ml-1" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BookingProcess;
