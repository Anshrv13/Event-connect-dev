import React from 'react';
import { Facebook, Twitter, Instagram } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#111827] text-white py-8 mt-10 overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-5 flex flex-col md:flex-row justify-between items-center">
        {/* Left Side: Logo and Tagline */}
        <div className="text-left mb-6 md:mb-0">
          <h3 className="text-[1.8rem] font-bold text-white">
            EventConnect
          </h3>
          <p className="text-base text-[#9ca3af]">
            Connecting event professionals with opportunities.
          </p>
        </div>

        {/* Right Side: Quick Links with Label */}
        <div className="flex flex-col items-center">
          <h4 className="text-lg font-semibold text-white mb-2">
            Quick Links
          </h4>
          <div className="flex space-x-6">
            <a
              href="/about"
              className="text-[#9ca3af] transition-colors duration-300 hover:text-white"
            >
              About Us
            </a>
            <a
              href="/contact"
              className="text-[#9ca3af] transition-colors duration-300 hover:text-white"
            >
              Contact
            </a>
            <a
              href="/faq"
              className="text-[#9ca3af] transition-colors duration-300 hover:text-white"
            >
              FAQ
            </a>
          </div>
        </div>
      </div>

      {/* Divider */}
      <hr className="border border-[#9ca3af] my-5" />

      {/* Social Links Section */}
      <div className="flex justify-center space-x-10 mb-3">
        <a
          href="https://facebook.com"
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center transition-colors duration-300 hover:text-white"
        >
          <Facebook
            size={24}
            className="text-[#9ca3af] transition-transform duration-300 hover:scale-110"
          />
          <span className="mt-1 text-[#9ca3af] hover:text-white">Facebook</span>
        </a>
        <a
          href="https://twitter.com"
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center transition-colors duration-300 hover:text-white"
        >
          <Twitter
            size={24}
            className="text-[#9ca3af] transition-transform duration-300 hover:scale-110"
          />
          <span className="mt-1 text-[#9ca3af] hover:text-white">Twitter</span>
        </a>
        <a
          href="https://instagram.com"
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center transition-colors duration-300 hover:text-white"
        >
          <Instagram
            size={24}
            className="text-[#9ca3af] transition-transform duration-300 hover:scale-110"
          />
          <span className="mt-1 text-[#9ca3af] hover:text-white">Instagram</span>
        </a>
      </div>

      {/* Copyright */}
      <p className="text-center text-[0.9rem] text-[#9ca3af]">
        &copy; 2025 EventConnect. All rights reserved.
      </p>
    </footer>
  );
}
