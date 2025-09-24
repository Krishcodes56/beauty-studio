import HeroSection from "../components/HeroSection";
import Services from "../components/Services";
import About from "../components/About";
import VideoTestimonials from "../components/VideoTestimonials";
import WrittenTestimonials from "../components/WrittenTestimonials";
import Banners from "../components/Banners";
import MediaCoverage from "../components/MediaCoverage";
import HowItWorks from "../components/HowItWorks";
import DownloadApp from "../components/DownloadApp";
import Footer from "../components/Footer";

export default function Home({ user, setUser }) {
  return (
    <div>
      {/* Home / Hero Section */}
      <section id="home">
        <HeroSection />
      </section>

      {/* Services */}
      <section id="services">
        <Services user={user} setUser={setUser} />
      </section>

      {/* About */}
      <About />

      {/* Testimonials */}
      <section id="testimonials">
        <VideoTestimonials />
        <WrittenTestimonials />
      </section>

      {/* Banners */}
      <section id="offers">
        <Banners />
      </section>

      {/* Media Coverage */}
      <section id="media">
        <MediaCoverage />
      </section>

      {/* How It Works */}
      <section id="howitworks">
        <HowItWorks />
      </section>

      {/* Download App */}
      <section id="download">
        <DownloadApp />
      </section>

      {/* Footer / Contact */}
      <section id="contact">
        <Footer />
      </section>
    </div>
  );
}
