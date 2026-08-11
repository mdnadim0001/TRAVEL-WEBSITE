import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Destinations from "./components/Destinations";
import Packages from "./components/Packages";
import Testimonials from "./components/Testimonials";
import Newsletter from "./components/Newsletter";
import Footer from "./components/Footer";

function App() {
  return (
    <div>
      <Navbar />

      <main>
        <Hero />
        <Destinations />
        <Packages />
        <Testimonials />
        <Newsletter />
      </main>

      <Footer />
    </div>
  );
}

export default App;
