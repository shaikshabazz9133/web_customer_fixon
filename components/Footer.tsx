'use client'

import Link from 'next/link'
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react'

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
              Your trusted partner for professional home services. Quality service, every time.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-fixon-gradient transition-all">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-fixon-gradient transition-all">
                <Twitter size={20} />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-fixon-gradient transition-all">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-fixon-gradient transition-all">
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-xl font-bold mb-4">Our Services</h3>
            <ul className="space-y-2">
              <li><Link href="#" className="text-gray-400 hover:text-fixon-orange transition-colors">AC Repair</Link></li>
              <li><Link href="#" className="text-gray-400 hover:text-fixon-orange transition-colors">Refrigerator Repair</Link></li>
              <li><Link href="#" className="text-gray-400 hover:text-fixon-orange transition-colors">Washing Machine</Link></li>
              <li><Link href="#" className="text-gray-400 hover:text-fixon-orange transition-colors">Plumbing</Link></li>
              <li><Link href="#" className="text-gray-400 hover:text-fixon-orange transition-colors">Electrical</Link></li>
              <li><Link href="#" className="text-gray-400 hover:text-fixon-orange transition-colors">Painting & Carpentry</Link></li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link href="/" className="text-gray-400 hover:text-fixon-orange transition-colors">Home</Link></li>
              <li><Link href="#services" className="text-gray-400 hover:text-fixon-orange transition-colors">Services</Link></li>
              <li><Link href="#about" className="text-gray-400 hover:text-fixon-orange transition-colors">About Us</Link></li>
              <li><Link href="/dashboard" className="text-gray-400 hover:text-fixon-orange transition-colors">My Bookings</Link></li>
              <li><Link href="#contact" className="text-gray-400 hover:text-fixon-orange transition-colors">Contact</Link></li>
              <li><Link href="#" className="text-gray-400 hover:text-fixon-orange transition-colors">Privacy Policy</Link></li>
            </ul>
          </div>

          {/* Contact & Newsletter */}
          <div>
            <h3 className="text-xl font-bold mb-4">Get In Touch</h3>
            <ul className="space-y-3 mb-6">
              <li className="flex items-start">
                <Phone className="mr-2 mt-1 text-fixon-orange" size={18} />
                <span className="text-gray-400">+91 1800-123-4567</span>
              </li>
              <li className="flex items-start">
                <Mail className="mr-2 mt-1 text-fixon-orange" size={18} />
                <span className="text-gray-400">support@fixon.com</span>
              </li>
              <li className="flex items-start">
                <MapPin className="mr-2 mt-1 text-fixon-orange" size={18} />
                <span className="text-gray-400">Mumbai, Maharashtra, India</span>
              </li>
            </ul>
            
            <div>
              <h4 className="font-semibold mb-2">Subscribe to Newsletter</h4>
              <div className="flex">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 px-4 py-2 rounded-l-lg bg-white/10 border border-white/20 focus:outline-none focus:border-fixon-orange"
                />
                <button className="px-4 py-2 bg-fixon-gradient rounded-r-lg hover:shadow-fixon-glow transition-all">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8">
          <div className="text-center text-gray-400">
            <p>&copy; 2026 Fixon. All Rights Reserved. | Made with ❤️ for Quality Service</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
