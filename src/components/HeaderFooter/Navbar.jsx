import React from "react";
import { Link } from "react-router-dom";
import { ChevronDown } from "lucide-react";

export default function Navbar() {
  return (
    <header className="bg-white dark:bg-slate-800 shadow-md fixed w-full top-0 z-[999]">
      <nav className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4 relative">
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold text-blue-600">
          CourierXpress
        </Link>

        {/* Menu */}
        <ul className="flex items-center gap-8 text-gray-800 dark:text-gray-200 font-medium">
          <li>
            <Link to="/" className="hover:text-blue-600">
              Home
            </Link>
          </li>
          <li>
            <Link to="/services" className="hover:text-blue-600">
              Services
            </Link>
          </li>
          <li>
            <Link to="/fleet" className="hover:text-blue-600">
              Fleet
            </Link>
          </li>
          <li>
            <Link to="/about" className="hover:text-blue-600">
              About
            </Link>
          </li>
          <li>
            <Link to="/contact" className="hover:text-blue-600">
              Contact
            </Link>
          </li>

          {/* ✅ Dropdown fixed hover */}
          <li className="relative group">
            <div className="flex items-center gap-1 cursor-pointer select-none">
              More
              <ChevronDown
                size={16}
                className="transition-transform duration-200 group-hover:rotate-180"
              />
            </div>

            {/* Dropdown menu */}
            <div
              className="absolute top-full left-0 mt-2 w-44 bg-white dark:bg-slate-700 rounded-md shadow-xl border border-gray-100 dark:border-slate-600 
              transition-all duration-200 opacity-0 invisible group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 translate-y-2 z-[9999]"
            >
              <ul className="py-2">
                <li className="hover:bg-blue-50 dark:hover:bg-slate-600">
                  <Link
                    to="/testimonials"
                    className="block px-4 py-2 text-sm text-gray-800 dark:text-gray-200"
                  >
                    Testimonials
                  </Link>
                </li>
                <li className="hover:bg-blue-50 dark:hover:bg-slate-600">
                  <Link
                    to="/statistics"
                    className="block px-4 py-2 text-sm text-gray-800 dark:text-gray-200"
                  >
                    Statistics
                  </Link>
                </li>
              </ul>
            </div>
          </li>
        </ul>
      </nav>
    </header>
  );
}
