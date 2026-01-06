import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WhyUs from './components/WhyUs';
import Destinations from './components/Destinations';
import TripTypes from './components/TripTypes';
import UpcomingTrips from './components/UpcomingTrips';
import WhatsIncluded from './components/WhatsIncluded';
import SampleItinerary from './components/SampleItinerary';
import Testimonials from './components/Testimonials';
import BookingProcess from './components/BookingProcess';
import FAQ from './components/FAQ';
import CTASection from './components/CTASection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <WhyUs />
        <Destinations />
        <TripTypes />
        <UpcomingTrips />
        <WhatsIncluded />
        <SampleItinerary />
        <Testimonials />
        <BookingProcess />
        <FAQ />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
