import React from "react";
import { motion } from "framer-motion";
import Button from "../../components/ui/Button";
import "../../csssources/About.css";

import aboutImg from "../../assets/about-team.jpg"; // thêm ảnh hoặc placeholder

export default function About() {
  return (
    <section className="about-section">
      <div className="about-container">
        <motion.div
          className="about-left"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="about-title">
            Why Choose <span>CourierXpress</span>?
          </h2>

          <p className="about-desc">
            We are dedicated to providing reliable, cost-effective logistics and
            courier solutions across all industries. With years of experience
            and a passionate team, CourierXpress ensures your packages arrive
            safely, on time, every time.
          </p>

          <ul className="about-list">
            <li>🚚 Fast and Secure Deliveries</li>
            <li>📦 Real-time Order Tracking</li>
            <li>💼 Professional Logistics Experts</li>
            <li>🌍 Nationwide & International Service</li>
          </ul>

          <Button className="about-btn mt-6">Discover More</Button>
        </motion.div>

        <motion.div
          className="about-right"
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <img src={aboutImg} alt="Courier Team" className="about-img" />
        </motion.div>
      </div>
    </section>
  );
}
