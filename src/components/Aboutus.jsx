import React from 'react';
import { Link } from 'react-router-dom';

const Aboutus = () => {

  // Handle Get Directions button click
  const handleGetDirections = () => {
    // Coordinates for Nairobi CBD (from the embedded map)
    const latitude = -1.2921;
    const longitude = 36.8219;
    const destination = `${latitude},${longitude}`;

    // Open Google Maps with directions
    const googleMapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${destination}`;
    window.open(googleMapsUrl, '_blank');
  };

  return (
    <section className="about-page py-5">
      <div className="container">
        <div className="row align-items-center mb-5">
          <div className="col-lg-6 mb-4 mb-lg-0">
            <img
              src="https://images.unsplash.com/photo-1494976388531-d1058494cdd8"
              alt="Cars"
              className="img-fluid rounded shadow-sm"
            />
          </div>
          <div className="col-lg-6">
            <h1 className="mb-3">Who We Are</h1>
            <p>
              Fergus Motors is a trusted vehicle dealership focused on quality,
              transparency, and customer satisfaction. We help buyers find the
              right car for their budget and lifestyle.
            </p>
            <p>
              From new models to well-maintained used cars, our team delivers
              exceptional support and reliable service.
            </p>
          </div>
        </div>

        <div className="row gy-4 mb-5">
          <div className="col-md-6">
            <div className="card h-100 shadow-sm p-4">
              <h3>Our Mission</h3>
              <p>
                To offer affordable, high-quality vehicles backed by honest
                support and seamless service.
              </p>
            </div>
          </div>
          <div className="col-md-6">
            <div className="card h-100 shadow-sm p-4">
              <h3>Our Vision</h3>
              <p>
                To be the most trusted motor dealer by putting buyers first and
                delivering value on every transaction.
              </p>
            </div>
          </div>
        </div>

        <div className="row text-center mb-5">
          <div className="col-md-3 mb-3">
            <div className="stat-card p-4 shadow-sm rounded">
              <h2>500+</h2>
              <p>Cars Sold</p>
            </div>
          </div>
          <div className="col-md-3 mb-3">
            <div className="stat-card p-4 shadow-sm rounded">
              <h2>300+</h2>
              <p>Happy Clients</p>
            </div>
          </div>
          <div className="col-md-3 mb-3">
            <div className="stat-card p-4 shadow-sm rounded">
              <h2>10+</h2>
              <p>Years Experience</p>
            </div>
          </div>
          <div className="col-md-3 mb-3">
            <div className="stat-card p-4 shadow-sm rounded">
              <h2>24/7</h2>
              <p>Support</p>
            </div>
          </div>
        </div>

        <div className="row gx-4 gy-4 mb-5">
          <div className="col-lg-4">
            <div className="service-card p-4 shadow-sm rounded h-100">
              <h4>Car Sales</h4>
              <p>New and used vehicles at competitive prices.</p>
            </div>
          </div>
          <div className="col-lg-4">
            <div className="service-card p-4 shadow-sm rounded h-100">
              <h4>Servicing</h4>
              <p>Professional servicing and repair solutions.</p>
            </div>
          </div>
          <div className="col-lg-4">
            <div className="service-card p-4 shadow-sm rounded h-100">
              <h4>Financing</h4>
              <p>Flexible payment plans tailored to your needs.</p>
            </div>
          </div>
        </div>

        <div className="faq-section mb-5">
          <h2 className="mb-4 text-center">Frequently Asked Questions</h2>
          <div className="accordion" id="faqAccordion">
            {[
              {
                title: 'Do you offer used EV cars for sale too?',
                body:
                  'Yes, we offer a variety of used EV cars depending on availability.',
                target: 'a1',
              },
              {
                title: 'Do you have cars under 700k for sale in Kenya?',
                body:
                  'Yes, we have several affordable options under 700k. Availability may vary.',
                target: 'a2',
              },
              {
                title: 'Can I find cars under 300k for sale in Kenya?',
                body:
                  'Cars under 300k are rare but may be available occasionally.',
                target: 'a3',
              },
              {
                title: 'What financing options do you offer?',
                body:
                  'We offer flexible financing options including bank loans, hire purchase, and in-house financing with competitive interest rates.',
                target: 'a4',
              },
              {
                title: 'Do you provide car insurance services?',
                body:
                  'Yes, we partner with leading insurance companies to provide comprehensive car insurance coverage for all our vehicles.',
                target: 'a5',
              },
              {
                title: 'What is your warranty policy for used cars?',
                body:
                  'We offer a 6-month warranty on all used cars, covering major mechanical components and providing peace of mind.',
                target: 'a6',
              },
              {
                title: 'Do you offer vehicle servicing and maintenance?',
                body:
                  'Yes, we have a fully equipped service center offering routine maintenance, repairs, and emergency services.',
                target: 'a7',
              },
              {
                title: 'Can I trade in my old car?',
                body:
                  'Absolutely! We offer competitive trade-in values for your old vehicle when purchasing a new or used car from us.',
                target: 'a8',
              },
              {
                title: 'What documents do I need to buy a car?',
                body:
                  'You will need a valid ID, proof of income, KRA PIN, and residence details. Additional documents may be required for financing.',
                target: 'a9',
              },
              {
                title: 'Do you deliver cars to other towns?',
                body:
                  'Yes, we offer delivery services within Kenya. Delivery charges apply based on distance and vehicle type.',
                target: 'a10',
              },
            ].map((item, index) => (
              <div className="accordion-item" key={item.target}>
                <h2 className="accordion-header" id={`heading-${item.target}`}>
                  <button
                    className={`accordion-button ${index > 0 ? 'collapsed' : ''}`}
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target={`#${item.target}`}
                    aria-expanded={index === 0}
                    aria-controls={item.target}
                  >
                    {item.title}
                  </button>
                </h2>
                <div
                  id={item.target}
                  className={`accordion-collapse collapse ${index === 0 ? 'show' : ''}`}
                  aria-labelledby={`heading-${item.target}`}
                  data-bs-parent="#faqAccordion"
                >
                  <div className="accordion-body">{item.body}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="testimonials-section mb-5">
          <h2 className="mb-4 text-center">What Our Customers Say</h2>
          <div className="row">
            <div className="col-md-4 mb-4">
              <div className="testimonial">
                <div className="testimonial-image">
                  <img
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face&auto=format&q=90"
                    alt="John Doe"
                  />
                </div>
                <p>
                  "Fergus Motors made buying my first car so easy. Great service and
                  honest pricing!"
                </p>
                <div className="testimonial-author">
                  <strong>John Doe</strong>
                  <br />
                  <span>Happy Customer</span>
                </div>
              </div>
            </div>
            <div className="col-md-4 mb-4">
              <div className="testimonial">
                <div className="testimonial-image">
                  <img
                    src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&crop=face&auto=format&q=90"
                    alt="Jane Smith"
                  />
                </div>
                <p>
                  "Excellent selection of cars and the team was very helpful
                  throughout the process."
                </p>
                <div className="testimonial-author">
                  <strong>Jane Smith</strong>
                  <br />
                  <span>Satisfied Buyer</span>
                </div>
              </div>
            </div>
            <div className="col-md-4 mb-4">
              <div className="testimonial">
                <div className="testimonial-image">
                  <img
                    src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face&auto=format&q=90"
                    alt="Mike Johnson"
                  />
                </div>
                <p>
                  "I found the perfect car at Fergus Motors. Highly recommend
                  their services!"
                </p>
                <div className="testimonial-author">
                  <strong>Mike Johnson</strong>
                  <br />
                  <span>Repeat Customer</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <section className="cta-card text-center p-5 rounded shadow-sm bg-primary text-white">
          <h2>Looking for your next car?</h2>
          <p>Contact us today and let our team help you find the perfect vehicle.</p>
          <Link to="/" className="btn btn-light btn-lg">
            Get in Touch
          </Link>
        </section>

        {/* MAP */}
        <div className="map-section col-md-12">
          <div className="container">
            <h2 className="text-center map-title">Find Us on the Map</h2>

            <div className="card map-card">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15955.123456!2d36.8219!3d-1.2921!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182f10d0c0000000%3A0x123456789abcdef!2sNairobi%20CBD!5e0!3m2!1sen!2ske!4v0000000000000"
                width="100%"
                height="400"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                title="Map"
              />
            </div>

            <div className="text-center mt-4">
              <button className="btn btn-primary get-directions-btn" onClick={handleGetDirections}>Get Directions</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Aboutus;
