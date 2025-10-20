import React from "react";
import { Routes, Route } from "react-router-dom";
import Header from "./components/HeaderFooter/Navbar";
import Footer from "./components/HeaderFooter/Footer";
import Home from "./components/Content/HomePage";
import Services from "./components/Content/Services";
import Testimonials from "./components/Content/Testimonials";
import Statistics from "./components/Content/Statistic";
import Fleet from "./components/Pages/Fleet";
import Contact from "./components/Pages/Contact";
import About from "./components/Pages/About";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-900 transition-colors duration-500">
      <Header />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/fleet" element={<Fleet />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/about" element={<About />} />
          <Route path="/testimonials" element={<Testimonials />} />
          <Route path="/statistics" element={<Statistics />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
