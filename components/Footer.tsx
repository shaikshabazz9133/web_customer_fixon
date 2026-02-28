"use client";

import Link from "next/link";
import {
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

// Official X (Twitter) SVG icon
function XIcon({ size = 20 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.748l7.73-8.835L1.254 2.25H8.08l4.259 5.631 5.905-5.631Zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="bg-fixon-dark text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-12 h-12 bg-fixon-gradient rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">F</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold">Fixon</h1>
                <p className="text-sm text-gray-400">High Quality Service</p>
              </div>
            </div>
            <p className="text-gray-400 mb-4">
              Your trusted partner for professional home services. Quality
              service, every time.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://www.facebook.com/CodersNestIndia"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-fixon-gradient transition-all"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
              <a
                href="https://x.com/CodersNest70901"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-fixon-gradient transition-all"
                aria-label="X (Twitter)"
              >
                <XIcon size={18} />
              </a>
              <a
                href="https://www.instagram.com/codrs_nest/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-fixon-gradient transition-all"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a
                href="https://www.linkedin.com/company/96594023/admin/dashboard/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-fixon-gradient transition-all"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-xl font-bold mb-4">Our Services</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="#"
                  className="text-gray-400 hover:text-fixon-orange transition-colors"
                >
                  AC Repair
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="text-gray-400 hover:text-fixon-orange transition-colors"
                >
                  Refrigerator Repair
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="text-gray-400 hover:text-fixon-orange transition-colors"
                >
                  Washing Machine
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="text-gray-400 hover:text-fixon-orange transition-colors"
                >
                  Plumbing
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="text-gray-400 hover:text-fixon-orange transition-colors"
                >
                  Electrical
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="text-gray-400 hover:text-fixon-orange transition-colors"
                >
                  Painting & Carpentry
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/"
                  className="text-gray-400 hover:text-fixon-orange transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="#services"
                  className="text-gray-400 hover:text-fixon-orange transition-colors"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="#about"
                  className="text-gray-400 hover:text-fixon-orange transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/dashboard"
                  className="text-gray-400 hover:text-fixon-orange transition-colors"
                >
                  My Bookings
                </Link>
              </li>
              <li>
                <Link
                  href="#contact"
                  className="text-gray-400 hover:text-fixon-orange transition-colors"
                >
                  Contact
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="text-gray-400 hover:text-fixon-orange transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Newsletter */}
          <div>
            <h3 className="text-xl font-bold mb-4">Get In Touch</h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <Phone
                  className="mr-2 mt-1 text-fixon-orange flex-shrink-0"
                  size={18}
                />
                <a
                  href="tel:+916364879344"
                  className="text-gray-400 hover:text-fixon-orange transition-colors"
                >
                  +91 63648 79344
                </a>
              </li>
              <li className="flex items-start">
                <Mail
                  className="mr-2 mt-1 text-fixon-orange flex-shrink-0"
                  size={18}
                />
                <a
                  href="mailto:admin@codersnest.in"
                  className="text-gray-400 hover:text-fixon-orange transition-colors"
                >
                  admin@codersnest.in
                </a>
              </li>
              <li className="flex items-start">
                <MapPin
                  className="mr-2 mt-1 text-fixon-orange flex-shrink-0"
                  size={18}
                />
                <span className="text-gray-400">
                  Kothanur, Bengaluru, Karnataka 560077
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8">
          <div className="text-center text-gray-400">
            <p>&copy; 2026 Fixon. All Rights Reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
