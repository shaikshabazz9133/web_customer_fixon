"use client";

import { motion } from "framer-motion";
import { Calendar, Clock } from "lucide-react";

export default function FloatingBookingCard() {
  return (
    <motion.div
      initial={{ scale: 0.95, opacity: 0, y: 50 }}
      animate={{ scale: 1, opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.5 }}
      className="absolute -bottom-24 md:-bottom-20 left-0 right-0 mx-auto w-[95%] md:w-[90%] max-w-5xl z-30"
    >
      <div className="glass-effect rounded-2xl md:rounded-3xl shadow-2xl p-6 md:p-8 border border-white/50">
        <h3 className="text-xl md:text-2xl font-bold gradient-text mb-5 md:mb-6 text-center">
          Book Your Service Now
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Select Service
            </label>
            <select className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-fixon-orange focus:ring-2 focus:ring-fixon-orange/20 outline-none transition-all">
              <option>AC Repair</option>
              <option>Refrigerator Repair</option>
              <option>Washing Machine</option>
              <option>Microwave</option>
              <option>Plumbing</option>
              <option>Electrical</option>
              <option>Painting</option>
              <option>Carpentry</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Machine Type
            </label>
            <select className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-fixon-orange focus:ring-2 focus:ring-fixon-orange/20 outline-none transition-all">
              <option>Split AC</option>
              <option>Window AC</option>
              <option>Double Door Fridge</option>
              <option>Front Load Washing Machine</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Service Type
            </label>
            <select className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-fixon-orange focus:ring-2 focus:ring-fixon-orange/20 outline-none transition-all">
              <option>Repair</option>
              <option>Installation</option>
              <option>Maintenance</option>
              <option>Cleaning</option>
              <option>Gas Refill</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div className="relative">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Select Date
            </label>
            <div className="relative">
              <Calendar
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                size={20}
              />
              <input
                type="date"
                className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 focus:border-fixon-orange focus:ring-2 focus:ring-fixon-orange/20 outline-none transition-all"
              />
            </div>
          </div>

          <div className="relative">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Time Slot
            </label>
            <div className="relative">
              <Clock
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                size={20}
              />
              <select className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 focus:border-fixon-orange focus:ring-2 focus:ring-fixon-orange/20 outline-none transition-all">
                <option>9:00 AM - 12:00 PM</option>
                <option>12:00 PM - 3:00 PM</option>
                <option>3:00 PM - 6:00 PM</option>
                <option>6:00 PM - 9:00 PM</option>
              </select>
            </div>
          </div>
        </div>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full py-4 bg-fixon-gradient text-white rounded-xl font-semibold text-lg shadow-fixon-glow hover:shadow-2xl transition-all"
        >
          Book Now
        </motion.button>
      </div>
    </motion.div>
  );
}
