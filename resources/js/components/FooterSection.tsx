import React from "react";
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Pin } from "lucide-react";

export default function FooterSection() {
  return (
    <footer className="w-full bg-[#232323] text-gray-200 pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row md:items-start md:justify-between gap-12">
        {/* Logo */}
        <div className="w-full md:w-auto flex flex-col items-center md:items-start mb-4 md:mb-0">
          <a href="/" aria-label="A1case Home" className="block">
            <picture>
              <source media="(max-width: 767px)" srcSet="/images/footer-logo.png" />
              <img src="/images/footer-logo.png" alt="A1case Logo" className="h-16 w-auto object-contain" />
            </picture>
          </a>
        </div>
        {/* Columns */}
        <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <h2 className="font-bold mb-2 text-base">Company</h2>
            <ul className="space-y-1 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-white">Return Policy</a></li>
              <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white">Terms and Conditions</a></li>
              <li><a href="#" className="hover:text-white">Payment Methods</a></li>
              <li><a href="#" className="hover:text-white">Shipping Information</a></li>
            </ul>
          </div>
          <div>
            <h2 className="font-bold mb-2 text-base">About Us</h2>
            <ul className="space-y-1 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-white">About Us</a></li>
              <li><a href="#" className="hover:text-white">Press Release</a></li>
              <li><a href="#" className="hover:text-white">Become an Affiliate</a></li>
              <li><a href="#" className="hover:text-white">Affiliate Login</a></li>
              <li><a href="#" className="hover:text-white">Patent</a></li>
            </ul>
          </div>
          <div>
            <h2 className="font-bold mb-2 text-base">Get Help</h2>
            <ul className="space-y-1 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-white">Offices</a></li>
              <li><a href="#" className="hover:text-white">Shipping Options</a></li>
              <li><a href="#" className="hover:text-white">Shipping Rates</a></li>
              <li><a href="#" className="hover:text-white">Brief Description</a></li>
            </ul>
          </div>
          <div>
            <h2 className="font-bold mb-2 text-base">Contact Info</h2>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li className="flex items-center gap-2">
                <Phone size={16} className="text-[#f7c873]" />
                <a href="tel:+13148922600" className="hover:text-white">+1-(314) 892-2600</a>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={16} className="text-[#f7c873]" />
                <a href="mailto:Jewelsmr@mail.com" className="hover:text-white">Jewelsmr@mail.com</a>
              </li>
              <li className="flex items-center gap-2">
                <MapPin size={16} className="text-[#f7c873]" />
                <span>969 Pine Street Grand Rapids, MI 49503</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
      {/* Divider */}
      <div className="max-w-7xl mx-auto px-6 mt-10">
        <div className="border-t border-gray-700 w-full" />
      </div>
      {/* Bottom bar */}
      <div className="max-w-7xl mx-auto px-6 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-gray-400 text-sm">
          © {new Date().getFullYear()} A1case. All rights reserved.
        </div>
        <div className="flex gap-4">
          <a href="#" aria-label="Facebook" className="hover:text-white"><Facebook size={20} /></a>
          <a href="#" aria-label="Twitter" className="hover:text-white"><Twitter size={20} /></a>
          <a href="#" aria-label="Pinterest" className="hover:text-white"><Pin size={20} /></a>
          <a href="#" aria-label="Instagram" className="hover:text-white"><Instagram size={20} /></a>
        </div>
      </div>
    </footer>
  );
} 