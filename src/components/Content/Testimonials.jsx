import React from "react";
import "../../csssources/Testimonials.css";

export default function Testimonials() {
  return (
    <section className="testimonials-section py-20 bg-gray-50 dark:bg-slate-900">
      <div className="container mx-auto text-center px-6">
        <h2 className="section-title mb-10">What Our Clients Say</h2>
        <div className="testimonial-grid grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              name: "David Tran",
              text: "CourierXpress helped our business deliver goods on time consistently. Excellent service!",
            },
            {
              name: "Sarah Johnson",
              text: "They are fast, reliable, and professional. Highly recommended for logistics solutions.",
            },
            {
              name: "Michael Lee",
              text: "I’m impressed by their transparency and real-time tracking system.",
            },
          ].map((item, idx) => (
            <div
              key={idx}
              className="testimonial-card bg-white dark:bg-slate-800 p-6 rounded-xl shadow-md"
            >
              <p className="italic mb-4 text-gray-600 dark:text-gray-300">
                “{item.text}”
              </p>
              <h4 className="font-semibold text-blue-600 dark:text-blue-400">
                — {item.name}
              </h4>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
