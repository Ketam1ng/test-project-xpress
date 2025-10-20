import React from "react";
export default function Footer() {
  return (
    <footer className="bg-slate-800 text-slate-300 py-8 mt-12">
      <div className="container flex flex-col md:flex-row justify-between gap-6">
        <div>
          <div className="font-bold text-white">CourierXpress</div>
          <div className="text-sm mt-2">
            © {new Date().getFullYear()} CourierXpress. All rights reserved.
          </div>
        </div>
        <div className="flex gap-6 text-sm">
          <div>Privacy Policy</div>
          <div>Terms</div>
          <div>Careers</div>
        </div>
      </div>
    </footer>
  );
}
