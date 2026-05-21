export default function Services() {
  const services = [
    "Spa & Wellness",
    "Restaurant & Cafe",
    "24/7 Room Service",
    "Gym & Fitness Center",
   
  ];
 
  return (
    <section className="section">
      <h1>Our Services</h1>
 
      <div className="service-grid">
        {services.map((service, index) => (
          <div className="service-card" key={index}>
            {service}
          </div>
        ))}
      </div>
    </section>
  );
}
 
 