import React, { useState } from 'react';

const Ai = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    { type: 'bot', text: "Hello! I'm your Fergus Motors AI assistant. Ask me anything about cars, pricing, financing, brands, or our services! 🚗💬" },
  ]);

  const getBotResponse = (userText) => {
    const lowerText = userText.toLowerCase();

    // Pricing and Financing
    if (lowerText.includes('price') || lowerText.includes('cost') || lowerText.includes('how much')) {
      if (lowerText.includes('toyota')) return 'Toyota models range from Ksh. 800,000 to Ksh. 3,500,000 depending on the model and year.';
      if (lowerText.includes('bmw')) return 'BMW vehicles start from Ksh. 2,500,000 for certified pre-owned models.';
      if (lowerText.includes('mercedes')) return 'Mercedes-Benz luxury vehicles range from Ksh. 3,000,000 to Ksh. 8,000,000+';
      if (lowerText.includes('audi')) return 'Audi premium vehicles start from Ksh. 2,800,000.';
      if (lowerText.includes('range rover') || lowerText.includes('land rover')) return 'Range Rover SUVs start from Ksh. 4,500,000.';
      return 'Our car prices range from Ksh. 500,000 to Ksh. 10,000,000+. We offer financing options with 0% down payment!';
    }

    // Car Brands
    if (lowerText.includes('toyota')) {
      return 'Toyota is our most popular brand! We have Corolla, Camry, Prado, Land Cruiser, and more. Known for reliability and fuel efficiency. 🚗';
    }
    if (lowerText.includes('bmw')) {
      return 'BMW offers luxury and performance. We have 3 Series, 5 Series, X3, X5, and M-series sports cars. Ultimate driving experience! 🏎️';
    }
    if (lowerText.includes('mercedes') || lowerText.includes('benz')) {
      return 'Mercedes-Benz represents luxury and innovation. Available: C-Class, E-Class, S-Class, GLC, GLE, and G-Wagon SUVs.';
    }
    if (lowerText.includes('audi')) {
      return 'Audi combines German engineering with luxury. Models include A3, A4, A6, Q3, Q5, Q7, and the sporty RS series.';
    }
    if (lowerText.includes('range rover') || lowerText.includes('land rover')) {
      return 'Range Rover offers premium SUVs with off-road capability. Available: Evoque, Velar, Sport, and Autobiography editions.';
    }
    if (lowerText.includes('mazda')) {
      return 'Mazda provides sporty driving dynamics. Popular models: Mazda3, Mazda6, CX-3, CX-5, CX-9, and MX-5 Miata.';
    }
    if (lowerText.includes('nissan')) {
      return 'Nissan offers reliable and affordable vehicles. Available: Altima, Sentra, Rogue, Pathfinder, and Titan trucks.';
    }
    if (lowerText.includes('honda')) {
      return 'Honda is known for reliability and value. Models include Civic, Accord, CR-V, Pilot, and Odyssey.';
    }
    if (lowerText.includes('ford')) {
      return 'Ford provides American muscle and capability. Available: Mustang, Explorer, F-150, Ranger, and EcoSport.';
    }

    // Buying Process
    if (lowerText.includes('buy') || lowerText.includes('purchase') || lowerText.includes('how to')) {
      return 'To buy a car: 1) Browse our listings, 2) Add to cart or contact us, 3) Schedule a test drive, 4) Complete paperwork, 5) Make payment via MPESA. We handle everything! 📋';
    }

    // Financing
    if (lowerText.includes('finance') || lowerText.includes('loan') || lowerText.includes('payment') || lowerText.includes('installment')) {
      return 'We offer flexible financing: 0% down payment, up to 7-year terms, competitive interest rates. Monthly payments from Ksh. 15,000! 💰';
    }

    // Insurance
    if (lowerText.includes('insurance') || lowerText.includes('cover')) {
      return 'We partner with leading insurers for comprehensive coverage. Third-party, comprehensive, and personal accident insurance available. Get quotes with your purchase! 🛡️';
    }

    // Trade-in
    if (lowerText.includes('trade') || lowerText.includes('exchange')) {
      return 'Trade-in your old car! We offer competitive valuations and can apply the value toward your new purchase. Any make/model accepted! 🔄';
    }

    // Maintenance & Service
    if (lowerText.includes('service') || lowerText.includes('maintenance') || lowerText.includes('repair')) {
      return 'Full service center available! Oil changes, brake repairs, diagnostics, body work. Genuine parts and certified technicians. 📞 Call for appointment.';
    }

    // Features & Technology
    if (lowerText.includes('feature') || lowerText.includes('tech') || lowerText.includes('automatic') || lowerText.includes('manual')) {
      return 'Our cars feature: GPS navigation, Bluetooth, backup cameras, automatic transmission, leather seats, sunroof, and advanced safety systems like ABS and airbags. 🚙';
    }

    // Fuel Efficiency
    if (lowerText.includes('fuel') || lowerText.includes('gas') || lowerText.includes('mileage') || lowerText.includes('economy')) {
      return 'Fuel efficiency varies by model: Sedans get 12-18 km/l, SUVs 8-12 km/l, hybrids up to 25 km/l. Toyota hybrids are most efficient! ⛽';
    }

    // Warranty
    if (lowerText.includes('warranty') || lowerText.includes('guarantee')) {
      return 'Manufacturer warranties: Toyota (3-5 years), BMW (2-4 years), Mercedes (2-4 years). We offer extended warranty options! 📜';
    }

    // Test Drive
    if (lowerText.includes('test drive') || lowerText.includes('drive') || lowerText.includes('try')) {
      return 'Test drives available! Schedule online or call us. We have demo vehicles ready. Bring your license and let\'s hit the road! 🛣️';
    }

    // Location & Contact
    if (lowerText.includes('location') || lowerText.includes('address') || lowerText.includes('where') || lowerText.includes('find')) {
      return 'Located in Nairobi CBD. Use our "Get Directions" button on the About Us page, or call us at +254 XXX XXX XXX for exact location! 📍';
    }

    // Hours & Availability
    if (lowerText.includes('hour') || lowerText.includes('open') || lowerText.includes('time') || lowerText.includes('when')) {
      return 'Open: Mon-Fri 8AM-6PM, Sat 9AM-4PM, Sun by appointment. Walk-ins welcome, but appointments preferred for test drives! 🕐';
    }

    // Car Types
    if (lowerText.includes('suv') || lowerText.includes('crossover')) {
      return 'SUVs available: Toyota Prado, Land Cruiser, BMW X3/X5, Mercedes GLC/GLE, Range Rover, Mazda CX-9. Perfect for families and adventures! 🚙';
    }
    if (lowerText.includes('sedan') || lowerText.includes('saloon')) {
      return 'Sedans: Toyota Corolla/Camry, BMW 3/5 Series, Mercedes C/E-Class, Audi A4/A6, Mazda6. Comfortable and efficient! 🚗';
    }
    if (lowerText.includes('truck') || lowerText.includes('pickup')) {
      return 'Pickup trucks: Toyota Hilux, Ford Ranger, Nissan Titan. Built tough for work and play! 🚛';
    }
    if (lowerText.includes('sports') || lowerText.includes('coupe')) {
      return 'Sports cars: BMW M-series, Audi RS, Mazda MX-5 Miata. For the driving enthusiast! 🏎️';
    }
    if (lowerText.includes('luxury') || lowerText.includes('premium')) {
      return 'Luxury vehicles: Mercedes S-Class, BMW 7 Series, Audi A8, Range Rover Autobiography. The finest automotive luxury! ✨';
    }

    // Safety
    if (lowerText.includes('safe') || lowerText.includes('safety') || lowerText.includes('security')) {
      return 'All our cars feature advanced safety: ABS brakes, airbags, stability control, backup cameras, blind spot monitoring, and emergency braking. Your safety first! 🛡️';
    }

    // Electric/Hybrid
    if (lowerText.includes('electric') || lowerText.includes('hybrid') || lowerText.includes('ev')) {
      return 'We have hybrid options from Toyota (Prius, Camry Hybrid) with excellent fuel economy. Electric vehicles coming soon! 🔋';
    }

    // General Questions
    if (lowerText.includes('hello') || lowerText.includes('hi') || lowerText.includes('hey')) {
      return 'Hello! Welcome to Fergus Motors! I\'m here to help you find your perfect car. What are you looking for today? 🚗';
    }
    if (lowerText.includes('thank') || lowerText.includes('thanks')) {
      return 'You\'re welcome! Happy to help you find the perfect car. Visit us or give us a call when you\'re ready! 😊';
    }
    if (lowerText.includes('bye') || lowerText.includes('goodbye')) {
      return 'Goodbye! Don\'t hesitate to reach out if you have more questions about cars. Drive safe! 👋';
    }

    // Default response for unrecognized questions
    return "I'm here to help with all your car questions! Ask me about pricing, brands, financing, insurance, maintenance, or any car-related topic. What would you like to know? 🚗";
  };

  const sendMessage = (event) => {
    event.preventDefault();
    if (!input.trim()) return;

    const userMsg = { type: 'user', text: input.trim() };
    const botMsg = { type: 'bot', text: getBotResponse(input) };

    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput('');
  };

  return (
    <div className="floating-chat">
      {!isOpen && (
        <button className="chat-toggle" onClick={() => setIsOpen(true)}>
          <i className="fas fa-robot"></i>
        </button>
      )}

      {isOpen && (
        <div className="chat-widget">
          <div className="chat-box">
            <div className="chat-header">
              🤖 Fergus Motors AI Assistant
              <button className="close-btn" onClick={() => setIsOpen(false)}>
                ×
              </button>
            </div>
            <div className="chat-body">
              {messages.map((msg, index) => (
                <div
                  key={index}
                  className={`msg ${msg.type === 'user' ? 'user' : 'bot'}`}
                >
                  {msg.text}
                </div>
              ))}
            </div>
            <form onSubmit={sendMessage} className="chat-input">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask me about cars, pricing, financing..."
                className="form-control"
              />
              <button type="submit" className="btn btn-primary">
                Send
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Ai;
