import React from "react";
import { motion } from "framer-motion";
import Button from "../../components/ui/Button";
import "../../csssources/Services.css";

import service1 from "../../assets/services1.jpg";
import service2 from "../../assets/services2.jpg";
import service3 from "../../assets/services3.png";

export default function Services() {
  const services = [
    {
      title: "Motorbike",
      desc: "Fast, reliable road transport solutions for local and interstate delivery.",
      img: service1,
    },
    {
      title: "Car, Container",
      desc: "Express air transport for urgent cargo and business-critical goods.",
      img: service2,
    },
    {
      title: "Plane",
      desc: "Secure, modern warehousing services to manage your logistics efficiently.",
      img: service3,
    },
  ];

  return (
    <section className="services-section">
      <div className="services-container">
        <motion.div
          className="services-header"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="services-title">Our Services</h2>
          <p className="services-subtitle">
            Providing best logistics and transport solutions tailored to your
            business.
          </p>
        </motion.div>

        <div className="services-grid">
          {services.map((service, index) => (
            <motion.div
              className="service-card"
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <img
                src={service.img}
                alt={service.title}
                className="service-img"
              />
              <h3 className="service-title">{service.title}</h3>
              <p className="service-desc">{service.desc}</p>
              <Button className="service-btn mt-3">Read More</Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
