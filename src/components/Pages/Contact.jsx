import React from "react";
import { motion } from "framer-motion";
export default function Contact() {
  return (
    <motion.section
      className="container py-16"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <h3 className="text-3xl font-bold text-center mb-6">Contact Us</h3>
      <form className="max-w-xl mx-auto bg-white dark:bg-slate-800 p-6 rounded-xl shadow-md">
        <div className="grid gap-3">
          <input placeholder="Full name" />
          <input placeholder="Email" />
          <textarea rows={5} placeholder="Your message" />
          <button className="mt-3 btn-primary">Send Message</button>
        </div>
      </form>
    </motion.section>
  );
}
