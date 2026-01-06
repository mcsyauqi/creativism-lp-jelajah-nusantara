import { Check, X, Info } from 'lucide-react';

const WhatsIncluded = () => {
  const included = [
    'Tiket pesawat PP dari Jakarta/kota asal (untuk destinasi flight)',
    'Akomodasi sesuai itinerary (hotel/homestay yang sudah dikurasi)',
    'Transportasi lokal selama trip (boat, car, dll)',
    'Makan sesuai itinerary (biasanya semua makan kecuali 1-2 yang bebas explore sendiri)',
    'Tiket masuk wisata dan aktivitas yang ada di itinerary',
    'Local guide berpengalaman selama trip',
    'Trip leader dari Jelajah Nusantara',
    'Dokumentasi foto (soft file)',
    'Asuransi perjalanan basic'
  ];

  const notIncluded = [
    'Tiket pesawat dari kota asal ke Jakarta (jika meeting point di Jakarta)',
    'Pengeluaran pribadi (oleh-oleh, laundry, dll)',
    'Upgrade kamar (jika ingin single room)',
    'Aktivitas optional yang tidak ada di itinerary',
    'Tips untuk guide dan crew (not mandatory but appreciated)'
  ];

  return (
    <section className="section-padding bg-ocean-50">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Apa yang Sudah <span className="text-ocean-700">Termasuk</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            No hidden fees, no surprise costs
          </p>
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Included */}
          <div className="bg-white rounded-2xl p-8 shadow-lg border border-green-100">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                <Check className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="font-heading text-xl font-bold text-gray-900">
                Included
              </h3>
            </div>
            <ul className="space-y-4">
              {included.map((item, index) => (
                <li key={index} className="flex items-start space-x-3">
                  <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-3 h-3 text-white" />
                  </div>
                  <span className="text-gray-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Not Included */}
          <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
                <X className="w-6 h-6 text-gray-500" />
              </div>
              <h3 className="font-heading text-xl font-bold text-gray-900">
                Not Included
              </h3>
            </div>
            <ul className="space-y-4">
              {notIncluded.map((item, index) => (
                <li key={index} className="flex items-start space-x-3">
                  <div className="w-5 h-5 bg-gray-300 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <X className="w-3 h-3 text-white" />
                  </div>
                  <span className="text-gray-600">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Note */}
        <div className="max-w-3xl mx-auto mt-8">
          <div className="bg-ocean-100 border border-ocean-200 rounded-xl p-4 flex items-start space-x-3">
            <Info className="w-5 h-5 text-ocean-700 flex-shrink-0 mt-0.5" />
            <p className="text-ocean-800 text-sm">
              Setiap trip punya detail included/excluded yang spesifik. Cek halaman trip untuk detail lengkap.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhatsIncluded;
