import Booking from "./Booking";
import { useEffect, useState } from "react";
import { getServices, getGalleryImages } from "../services/api";

function Home() {
  const [galleryImages, setGalleryImages] = useState([]);
  const [galleryLoading, setGalleryLoading] = useState(true);
  const [galleryError, setGalleryError] = useState("");
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getGalleryImages()
      .then((data) => {
        console.log("Gallery images:", data);
        setGalleryImages(data);
      })
      .catch((error) => {
        console.error("Gallery loading error:", error);
        setGalleryError("Unable to load gallery images.");
      })
      .finally(() => {
        setGalleryLoading(false);
      });
  }, []);

  useEffect(() => {
    getServices()
      .then((data) => {
        setServices(data.filter((service) => service.active));
      })
      .catch((error) => {
        console.error("Error loading services:", error);
        setError("Unable to load services. Please try again later.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);
  return (
    <>
      {/* Hero Section */}
      <section className="hero" id="home">
        <div className="hero-content">
          <span className="eyebrow">THE DETAILING SHARKS COMPANY · PUNE</span>

          <h1>
            PERFECTION IN
            <span> EVERY DETAIL.</span>
          </h1>

          <p>
            Give your car the care and protection it deserves. Experience
            professional car and bike detailing with The Detailing Sharks
            Company.
          </p>

          <div className="hero-buttons">
            <a href="#booking" className="btn-primary">
              Book a Service
            </a>

            <a href="#services" className="btn-secondary">
              Explore Services
            </a>
          </div>

          <div className="hero-info">
            <div>
              <strong>5.0 ★</strong>
              <span>Google rating shown</span>
            </div>

            <div>
              <strong>116+</strong>
              <span>Customer reviews</span>
            </div>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1400&q=85"
            alt="Luxury sports car"
          />

          <div className="image-label">
            <span>PREMIUM AUTOMOTIVE CARE</span>
            <strong>DETAILS MAKE THE DIFFERENCE</strong>
          </div>
        </div>
      </section>
      {/* About Section */}
      <section className="section about-section" id="about">
        <div className="section-heading">
          <span className="eyebrow">ABOUT OUR STUDIO</span>
          <h2>
            CARE THAT GOES <span>BEYOND CLEAN.</span>
          </h2>
        </div>

        <div className="about-content">
          <p>
            The Detailing Sharks Company is a car and bike detailing studio
            based in Pune, Maharashtra. We focus on vehicle appearance, surface
            protection and professional detailing services.
          </p>

          <a href="#contact" className="text-link">
            Visit Our Studio →
          </a>
        </div>
      </section>
      {/* Services Section */}
      <section className="section services-section" id="services">
        <div className="section-heading">
          <span className="eyebrow">WHAT WE OFFER</span>
          <h2>
            OUR DETAILING <span>SERVICES.</span>
          </h2>
          <p>Professional care for every vehicle, inside and out.</p>
        </div>

        <div className="service-grid">
          {loading && <p>Loading services...</p>}

          {error && <p>{error}</p>}

          {!loading && !error && services.length === 0 && (
            <p>No services are currently available.</p>
          )}

          {!loading &&
            services.map((service) => (
              <article className="service-card" key={service.id}>
                <span className="service-number">
                  {String(service.id).padStart(2, "0")}
                </span>

                <h3>{service.serviceName}</h3>

                <p>{service.description}</p>

                <a href="#booking" className="service-link">
                  Enquire Now →
                </a>
              </article>
            ))}
        </div>
      </section>{" "}
      {/* Closing Services Section */}
      /* Gallery Section */
      <section className="section gallery-section" id="gallery">
        <div className="section-heading">
          <span className="eyebrow">OUR WORK</span>

          <h2>
            DETAILING IN <span>ACTION.</span>
          </h2>

          <p>A glimpse of our car and bike detailing work.</p>
        </div>

        <div className="gallery-grid">
          {galleryLoading && <p>Loading gallery...</p>}

          {galleryError && <p>{galleryError}</p>}

          {!galleryLoading && !galleryError && galleryImages.length === 0 && (
            <p>No gallery images available.</p>
          )}

          {!galleryLoading &&
            galleryImages.map((image) => (
              <div className="gallery-item" key={image.id}>
                <img
                  src={`http://localhost:8080${image.imagePath}`}
                  alt={image.imageName}
                  loading="lazy"
                />

                <span>
                  {image.category === "cars"
                    ? "Car Detailing"
                    : "Bike Detailing"}
                </span>
              </div>
            ))}
        </div>
      </section>
      {/* Booking Section */}
      <Booking />
      {/* Contact Section */}
      <section className="section contact-section" id="contact">
        <div className="section-heading">
          <span className="eyebrow">FIND OUR STUDIO</span>
          <h2>
            GET IN <span>TOUCH.</span>
          </h2>
        </div>

        <div className="contact-details">
          <div>
            <h3>Our Address</h3>
            <p>Bibwewadi Road, Pune, Maharashtra 411037, India</p>
          </div>

          <div>
            <h3>Contact Number</h3>
            <a href="tel:+919370411662">+91 93704 11662</a>
          </div>

          <div>
            <h3>Business Information</h3>
            <p>Closing time shown: 9 PM</p>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
