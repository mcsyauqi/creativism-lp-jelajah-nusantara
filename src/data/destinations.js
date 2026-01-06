export const destinations = [
  {
    id: 1,
    name: 'Raja Ampat',
    location: 'Papua Barat',
    tagline: 'The Last Paradise on Earth',
    highlight: 'Home to 75% of world\'s coral species',
    duration: '5D4N',
    price: 8500000,
    bestTime: 'Oktober - April',
    difficulty: 'Easy',
    image: 'https://images.unsplash.com/photo-1516690561799-46d8f74f9abf?w=800&q=80',
    description: 'Surga bawah laut dengan keanekaragaman hayati tertinggi di dunia.'
  },
  {
    id: 2,
    name: 'Labuan Bajo & Komodo',
    location: 'Nusa Tenggara Timur',
    tagline: 'Where Dragons Roam',
    highlight: 'UNESCO World Heritage, live aboard experience',
    duration: '4D3N',
    price: 4800000,
    bestTime: 'April - Desember',
    difficulty: 'Easy-Medium',
    image: 'https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?w=800&q=80',
    description: 'Rumah komodo dan pemandangan Padar yang ikonik.'
  },
  {
    id: 3,
    name: 'Toraja',
    location: 'Sulawesi Selatan',
    tagline: 'Land of Heavenly Kings',
    highlight: 'Unique funeral ceremonies, ancient culture',
    duration: '4D3N',
    price: 5200000,
    bestTime: 'Juli - September (funeral season)',
    difficulty: 'Easy',
    image: 'https://images.unsplash.com/photo-1596402184320-417e7178b2cd?w=800&q=80',
    description: 'Budaya unik dengan rumah tradisional tongkonan dan ritual adat.'
  },
  {
    id: 4,
    name: 'Derawan Islands',
    location: 'Kalimantan Timur',
    tagline: 'The Forgotten Paradise',
    highlight: 'Stingless jellyfish lake, sea turtle sanctuary',
    duration: '4D3N',
    price: 5500000,
    bestTime: 'Maret - Oktober',
    difficulty: 'Easy',
    image: 'https://images.unsplash.com/photo-1559128010-7c1ad6e1b6a5?w=800&q=80',
    description: 'Danau ubur-ubur tanpa sengat dan konservasi penyu hijau.'
  },
  {
    id: 5,
    name: 'Wakatobi',
    location: 'Sulawesi Tenggara',
    tagline: "Diver's Ultimate Dream",
    highlight: "World's best diving, pristine coral",
    duration: '5D4N',
    price: 7200000,
    bestTime: 'April - Desember',
    difficulty: 'Easy',
    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&q=80',
    description: 'Surga diving dengan terumbu karang yang masih pristine.'
  },
  {
    id: 6,
    name: 'Bromo & Ijen',
    location: 'Jawa Timur',
    tagline: 'Fire and Brimstone',
    highlight: 'Blue fire phenomenon, sunrise at sea of sand',
    duration: '3D2N',
    price: 2800000,
    bestTime: 'April - Oktober',
    difficulty: 'Medium',
    image: 'https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?w=800&q=80',
    description: 'Api biru Ijen dan sunrise epik di lautan pasir Bromo.'
  }
];

export const upcomingTrips = [
  {
    id: 1,
    destination: 'Labuan Bajo & Komodo',
    dates: '15-18 Februari 2024',
    duration: '4D3N',
    price: 4800000,
    seatsLeft: 4,
    totalSeats: 12,
    status: 'Almost Full',
    image: 'https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?w=400&q=80'
  },
  {
    id: 2,
    destination: 'Bromo & Ijen Blue Fire',
    dates: '22-24 Februari 2024',
    duration: '3D2N',
    price: 2800000,
    seatsLeft: 8,
    totalSeats: 15,
    status: 'Available',
    image: 'https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?w=400&q=80'
  },
  {
    id: 3,
    destination: 'Toraja Experience',
    dates: '1-4 Maret 2024',
    duration: '4D3N',
    price: 5200000,
    seatsLeft: 10,
    totalSeats: 12,
    status: 'New Trip',
    image: 'https://images.unsplash.com/photo-1596402184320-417e7178b2cd?w=400&q=80'
  },
  {
    id: 4,
    destination: 'Raja Ampat Ultimate',
    dates: '8-12 Maret 2024',
    duration: '5D4N',
    price: 8500000,
    seatsLeft: 2,
    totalSeats: 10,
    status: 'Last 2 Seats!',
    image: 'https://images.unsplash.com/photo-1516690561799-46d8f74f9abf?w=400&q=80'
  }
];

export const testimonials = [
  {
    id: 1,
    name: 'Andi',
    age: 32,
    trip: 'Raja Ampat 5D4N',
    date: 'Desember 2023',
    rating: 5,
    quote: 'Ini trip ketiga saya dengan Jelajah Nusantara. Raja Ampat trip kemarin literally life-changing. Guide-nya, Pak Yonas, adalah storyteller yang luar biasa. Dia bukan cuma tunjukin tempat, tapi ceritakan sejarah dan makna di baliknya.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80'
  },
  {
    id: 2,
    name: 'Sinta',
    age: 28,
    trip: 'Labuan Bajo 4D3N',
    date: 'November 2023',
    rating: 5,
    quote: 'Awalnya ragu karena solo trip. Ternyata di open trip ketemu teman-teman baru yang sekarang jadi travel buddy. Itinerary-nya pas - tidak terlalu padat tapi tetap seru. Will definitely book again!',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80'
  },
  {
    id: 3,
    name: 'Budi & wife',
    age: null,
    trip: 'Toraja 4D3N',
    date: 'Agustus 2023',
    rating: 5,
    quote: 'Toraja trip was beyond expectations. Bisa witness actual funeral ceremony yang jarang orang lihat. Tim sangat respectful terhadap culture lokal. Pengalaman yang tidak bisa dibeli di tempat lain.',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80'
  }
];

export const itinerary = [
  {
    day: 1,
    title: 'Arrival',
    image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=600&q=80',
    timeline: [
      { time: '10:00', activity: 'Tiba di Sorong, dijemput tim' },
      { time: '11:00', activity: 'Transfer ke pelabuhan' },
      { time: '12:00', activity: 'Speedboat ke Waisai (2 jam)' },
      { time: '15:00', activity: 'Check-in homestay, free time' },
      { time: '18:00', activity: 'Sunset di Waisai Pier' },
      { time: '19:00', activity: 'Welcome dinner dengan seafood lokal' }
    ],
    meals: 'L, D',
    accommodation: 'Waisai Homestay',
    highlight: null
  },
  {
    day: 2,
    title: 'Island Hopping',
    image: 'https://images.unsplash.com/photo-1516690561799-46d8f74f9abf?w=600&q=80',
    timeline: [
      { time: '06:00', activity: 'Sunrise breakfast' },
      { time: '07:00', activity: 'Boat trip to Pianemo' },
      { time: '09:00', activity: 'Hike ke iconic viewpoint' },
      { time: '11:00', activity: 'Snorkeling di Teluk Kabui' },
      { time: '13:00', activity: 'Lunch di floating platform' },
      { time: '15:00', activity: 'Visit Batu Pensil' },
      { time: '17:00', activity: 'Kembali ke homestay' },
      { time: '19:00', activity: 'Dinner & stargazing' }
    ],
    meals: 'B, L, D',
    accommodation: 'Waisai Homestay',
    highlight: 'THE iconic Raja Ampat view'
  },
  {
    day: 3,
    title: 'Diving/Snorkeling Day',
    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=600&q=80',
    timeline: [
      { time: '06:00', activity: 'Early breakfast' },
      { time: '07:00', activity: 'Boat ke spot diving/snorkeling' },
      { time: '08:00-16:00', activity: 'Full day di laut dengan 3-4 spot' },
      { time: '12:00', activity: 'Lunch di boat atau pulau' },
      { time: '17:00', activity: 'Kembali' },
      { time: '19:00', activity: 'BBQ dinner di beach' }
    ],
    meals: 'B, L, D',
    accommodation: 'Waisai Homestay',
    highlight: 'Some of the best marine life in the world'
  },
  {
    day: 4,
    title: 'Arborek & Local Culture',
    image: 'https://images.unsplash.com/photo-1523464862212-d6631d073194?w=600&q=80',
    timeline: [
      { time: '08:00', activity: 'Breakfast santai' },
      { time: '09:00', activity: 'Visit Arborek village' },
      { time: '10:00', activity: 'Meet locals, see traditional way of life' },
      { time: '12:00', activity: 'Lunch dengan keluarga lokal' },
      { time: '14:00', activity: 'Snorkeling di Arborek reef' },
      { time: '16:00', activity: 'Free time' },
      { time: '18:00', activity: 'Farewell dinner' }
    ],
    meals: 'B, L, D',
    accommodation: 'Waisai Homestay',
    highlight: 'Authentic interaction with Papuan community'
  },
  {
    day: 5,
    title: 'Departure',
    image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=600&q=80',
    timeline: [
      { time: '06:00', activity: 'Sunrise (terakhir!)' },
      { time: '07:00', activity: 'Breakfast & packing' },
      { time: '09:00', activity: 'Speedboat back to Sorong' },
      { time: '12:00', activity: 'Arrive Sorong, lunch' },
      { time: '14:00', activity: 'Transfer to airport' },
      { time: '15:00', activity: 'Selamat jalan!' }
    ],
    meals: 'B, L',
    accommodation: null,
    highlight: null
  }
];

export const faqs = [
  {
    question: 'Apa yang harus saya bawa?',
    answer: 'Setelah booking, Anda akan dapat packing list detail sesuai destinasi. Secara umum: pakaian nyaman, sunscreen, kamera, obat-obatan pribadi, dan semangat petualang! Untuk trip air, bawa underwater camera atau rental dari kami.'
  },
  {
    question: 'Apakah aman untuk solo female traveler?',
    answer: 'Absolutely! 40% traveler kami adalah solo female. Tim dan guide kami trained untuk memastikan keamanan semua peserta. Di open trip, biasanya ada beberapa solo travelers yang akhirnya jadi travel buddies.'
  },
  {
    question: 'Bagaimana jika cuaca buruk?',
    answer: 'Safety first. Jika kondisi tidak memungkinkan (badai, dll), aktivitas akan di-reschedule atau diganti alternatif yang tetap seru. Worst case, jika trip harus dibatalkan karena force majeure, refund penuh.'
  },
  {
    question: 'Apakah harus bisa berenang untuk trip laut?',
    answer: 'Tidak harus. Untuk snorkeling, kami sediakan life vest. Yang penting nyaman di air. Untuk diving, harus punya license kecuali ada program discover scuba diving untuk pemula.'
  },
  {
    question: 'Berapa lama sebelumnya harus booking?',
    answer: 'Untuk open trip, idealnya 2-4 minggu sebelumnya. Tapi untuk peak season (long weekend, libur sekolah) bisa full 1-2 bulan sebelumnya. Private trip minimal 1 bulan untuk arrangement.'
  }
];

export const heroSlides = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1516690561799-46d8f74f9abf?w=1920&q=80',
    title: 'Raja Ampat',
    subtitle: 'Papua Barat'
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?w=1920&q=80',
    title: 'Labuan Bajo',
    subtitle: 'Nusa Tenggara Timur'
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?w=1920&q=80',
    title: 'Bromo',
    subtitle: 'Jawa Timur'
  },
  {
    id: 4,
    image: 'https://images.unsplash.com/photo-1596402184320-417e7178b2cd?w=1920&q=80',
    title: 'Toraja',
    subtitle: 'Sulawesi Selatan'
  }
];
