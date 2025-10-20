import React from "react";
import "../../csssources/Statistics.css";

export default function Statistics() {
  const stats = [
    { label: "Packages Delivered", value: "25K+" },
    { label: "Happy Clients", value: "12K+" },
    { label: "Delivery Vehicles", value: "180+" },
    { label: "Years Experience", value: "10+" },
  ];

  return (
    <section className="statistics-section py-20 bg-blue-600 text-white">
      <div className="container mx-auto text-center px-6">
        <h2 className="section-title mb-12">Our Achievements</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, idx) => (
            <div key={idx} className="stat-card">
              <h3 className="text-4xl font-bold mb-2">{stat.value}</h3>
              <p className="text-sm uppercase tracking-wide">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
