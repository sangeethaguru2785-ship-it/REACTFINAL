import { useState } from "react";
 
 
 
export default function Contact() {
 
  const [formData, setFormData] = useState({
 
    name: "",
 
    email: "",
 
    message: "",
 
  });
 
 
 
  const handleChange = (e) => {
 
    setFormData({
 
      ...formData,
 
      [e.target.name]:
 
        e.target.value,
 
    });
 
  };
 
 
 
  const handleSubmit = (e) => {
 
    e.preventDefault();
 
 
 
    alert("Message Sent Successfully");
 
 
 
    setFormData({
 
      name: "",
 
      email: "",
 
      message: "",
 
    });
 
  };
 
 
 
  return (
 
    <section className="section">
 
      <h1>Contact Us</h1>
 
 
 
      <form
 
        className="contact-form"
 
        onSubmit={handleSubmit}
 
      >
 
        <input
 
          type="text"
 
          name="name"
 
          placeholder="Enter Name"
 
          value={formData.name}
 
          onChange={handleChange}
 
        />
 
 
 
        <input
 
          type="email"
 
          name="email"
 
          placeholder="Enter Email"
 
          value={formData.email}
 
          onChange={handleChange}
 
        />
 
 
 
        <textarea
 
          name="message"
 
          placeholder="Your Message"
 
          rows="6"
 
          value={formData.message}
 
          onChange={handleChange}
 
        />
 
 
 
        <button type="submit">
 
          Send Message
 
        </button>
 
      </form>
 
    </section>
 
  );
 
}
 
 
 