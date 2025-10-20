import React, { useEffect, useState } from "react";
import containerImg from "../../assets/container.jpg";

export default function HomePage() {
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const handleScroll = () => setOffset(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="pt-20">
      {" "}
      {/* Đẩy xuống dưới navbar cố định */}
      {/* Hero Section */}
      <section className="relative w-full h-screen overflow-hidden">
        <div
          className="absolute inset-0 transition-transform duration-300 ease-out"
          style={{
            transform: `translateY(${offset * 0.4}px) scale(${
              1 + offset * 0.0005
            })`,
          }}
        >
          <img
            src={containerImg}
            alt="container"
            className="w-full h-full object-cover"
          />
          {/* Overlay để tạo độ sâu & gradient */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/10 to-white/5"></div>
        </div>

        {/* Text Content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white z-10 px-4">
          <h1 className="text-blue-500 text-5xl md:text-6xl font-bold drop-shadow-lg mb-4">
            Fast & Reliable Logistics
          </h1>
          <p className="text-lg md:text-xl text-gray-200 max-w-2xl mb-6">
            Delivering excellence in transportation and supply chain solutions.
          </p>
          <button className="bg-blue-600 hover:bg-blue-700 transition text-white font-semibold py-3 px-8 rounded-full shadow-lg">
            Get Started
          </button>
        </div>
      </section>
    </div>
  );
}
