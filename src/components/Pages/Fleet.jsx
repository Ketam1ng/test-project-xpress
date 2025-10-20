import React from "react";
import { motion } from "framer-motion";
import Button from "../../components/ui/Button";
import "../../csssources/Fleet.css";

import fleetTruck from "../../assets/fleet-truck.jpg"; // thêm ảnh

export default function Fleet() {
  return (
    <section className="fleet-section">
      <div className="fleet-container">
        <motion.div
          className="fleet-left"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >
          <img src={fleetTruck} alt="Fleet Truck" className="fleet-img" />
        </motion.div>

        <motion.div
          className="fleet-right"
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="fleet-title">
            Safe, Fast and Reliable <br /> <span>Fleet Solutions</span>
          </h2>

          <p className="fleet-desc">
            At CourierXpress, we operate a modern fleet equipped with the latest
            technology to ensure the safe and timely delivery of your cargo. Our
            drivers are highly trained and committed to providing exceptional
            transport experiences.
          </p>

          <ul className="fleet-list">
            <li>✔ Modern trucks with GPS tracking</li>
            <li>✔ Temperature-controlled delivery</li>
            <li>✔ National & international coverage</li>
          </ul>

          <Button className="fleet-btn mt-6">Learn More</Button>
        </motion.div>
      </div>
    </section>
  );
}
