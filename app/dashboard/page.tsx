"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Calendar,
  Clock,
  MapPin,
  User,
  Settings,
  LogOut,
  ChevronRight,
  X,
} from "lucide-react";

export default function DashboardPage() {
  const upcomingBookings = [
    {
      id: 1,
      service: "AC Repair",
      machineType: "Split AC",
      date: "2026-02-25",
      time: "9:00 AM - 12:00 PM",
      technician: "Ramesh Kumar",
      status: "Confirmed",
      address: "123, MG Road, Mumbai",
    },
    {
      id: 2,
      service: "Washing Machine",
      machineType: "Front Load",
      date: "2026-02-28",
      time: "3:00 PM - 6:00 PM",
      technician: "Pending Assignment",
      status: "Pending",
      address: "456, Park Street, Mumbai",
    },
  ];

  const bookingHistory = [
    {
      id: 3,
      service: "Refrigerator Repair",
      date: "2026-02-10",
      status: "Completed",
      amount: "₹800",
    },
    {
      id: 4,
      service: "Plumbing",
      date: "2026-01-15",
      status: "Completed",
      amount: "₹500",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white">
      {/* Header */}
      <div className="bg-fixon-gradient text-white py-6 px-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div>
            <Link
              href="/"
              className="text-2xl font-bold hover:opacity-80 transition-opacity cursor-pointer"
            >
              Fixon
            </Link>
            <p className="text-white/80 text-sm">Dashboard</p>
          </div>
          <button className="p-2 hover:bg-white/10 rounded-lg transition-colors">
            <LogOut size={24} />
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto py-8 px-4">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="glass-effect rounded-2xl p-6 sticky top-6">
              <div className="text-center mb-6">
                <div className="w-20 h-20 bg-fixon-gradient rounded-full flex items-center justify-center text-white font-bold text-2xl mx-auto mb-3">
                  SK
                </div>
                <h3 className="font-bold text-lg">Shaik Rafi Ahmad</h3>
                <p className="text-gray-600 text-sm">rafi@example.com</p>
              </div>

              <nav className="space-y-2">
                <Link
                  href="/dashboard"
                  className="flex items-center justify-between p-3 bg-fixon-gradient/10 text-fixon-red rounded-xl font-medium"
                >
                  <span className="flex items-center">
                    <Calendar className="mr-2" size={20} />
                    My Bookings
                  </span>
                  <ChevronRight size={18} />
                </Link>
                <Link
                  href="/dashboard/addresses"
                  className="flex items-center justify-between p-3 hover:bg-gray-100 rounded-xl transition-colors"
                >
                  <span className="flex items-center">
                    <MapPin className="mr-2" size={20} />
                    Addresses
                  </span>
                  <ChevronRight size={18} />
                </Link>
                <Link
                  href="/dashboard/profile"
                  className="flex items-center justify-between p-3 hover:bg-gray-100 rounded-xl transition-colors"
                >
                  <span className="flex items-center">
                    <User className="mr-2" size={20} />
                    Profile
                  </span>
                  <ChevronRight size={18} />
                </Link>
                <Link
                  href="/dashboard/settings"
                  className="flex items-center justify-between p-3 hover:bg-gray-100 rounded-xl transition-colors"
                >
                  <span className="flex items-center">
                    <Settings className="mr-2" size={20} />
                    Settings
                  </span>
                  <ChevronRight size={18} />
                </Link>
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3 space-y-6">
            {/* Quick Actions */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Link
                href="/booking"
                className="glass-effect rounded-2xl p-6 hover:shadow-fixon-card transition-all group"
              >
                <div className="w-12 h-12 bg-fixon-gradient rounded-xl flex items-center justify-center mb-3">
                  <Calendar className="text-white" size={24} />
                </div>
                <h3 className="font-bold mb-1">Book Service</h3>
                <p className="text-sm text-gray-600">Schedule a new service</p>
              </Link>

              <div className="glass-effect rounded-2xl p-6">
                <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center mb-3">
                  <Clock className="text-white" size={24} />
                </div>
                <h3 className="font-bold mb-1">Track Service</h3>
                <p className="text-sm text-gray-600">
                  View live technician location
                </p>
              </div>

              <div className="glass-effect rounded-2xl p-6">
                <div className="w-12 h-12 bg-purple-500 rounded-xl flex items-center justify-center mb-3">
                  <User className="text-white" size={24} />
                </div>
                <h3 className="font-bold mb-1">Help & Support</h3>
                <p className="text-sm text-gray-600">Contact customer care</p>
              </div>
            </div>

            {/* Upcoming Bookings */}
            <div className="glass-effect rounded-2xl p-6">
              <h2 className="text-2xl font-bold mb-6">Upcoming Bookings</h2>
              <div className="space-y-4">
                {upcomingBookings.map((booking) => (
                  <motion.div
                    key={booking.id}
                    whileHover={{ scale: 1.02 }}
                    className="bg-white rounded-xl p-6 border-2 border-gray-100 hover:border-fixon-orange/30 transition-all"
                  >
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-gray-800">
                          {booking.service}
                        </h3>
                        <p className="text-gray-600">{booking.machineType}</p>
                      </div>
                      <span
                        className={`px-3 py-1 rounded-full text-sm font-medium ${
                          booking.status === "Confirmed"
                            ? "bg-green-100 text-green-700"
                            : "bg-yellow-100 text-yellow-700"
                        }`}
                      >
                        {booking.status}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
                      <div className="flex items-center text-gray-600">
                        <Calendar
                          className="mr-2 text-fixon-orange"
                          size={18}
                        />
                        {booking.date}
                      </div>
                      <div className="flex items-center text-gray-600">
                        <Clock className="mr-2 text-fixon-orange" size={18} />
                        {booking.time}
                      </div>
                      <div className="flex items-center text-gray-600">
                        <User className="mr-2 text-fixon-orange" size={18} />
                        {booking.technician}
                      </div>
                      <div className="flex items-center text-gray-600">
                        <MapPin className="mr-2 text-fixon-orange" size={18} />
                        {booking.address}
                      </div>
                    </div>

                    <div className="flex space-x-3">
                      <button className="flex-1 px-4 py-2 bg-fixon-gradient text-white rounded-lg font-medium hover:shadow-fixon-glow transition-all">
                        Track Technician
                      </button>
                      <button className="px-4 py-2 border-2 border-red-500 text-red-500 rounded-lg font-medium hover:bg-red-50 transition-all">
                        <X size={20} />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Booking History */}
            <div className="glass-effect rounded-2xl p-6">
              <h2 className="text-2xl font-bold mb-6">Booking History</h2>
              <div className="space-y-3">
                {bookingHistory.map((booking) => (
                  <div
                    key={booking.id}
                    className="flex justify-between items-center p-4 bg-white rounded-xl border border-gray-100"
                  >
                    <div>
                      <h4 className="font-semibold">{booking.service}</h4>
                      <p className="text-sm text-gray-600">{booking.date}</p>
                    </div>
                    <div className="text-right">
                      <span className="block text-green-600 font-bold">
                        {booking.amount}
                      </span>
                      <span className="text-sm text-gray-500">
                        {booking.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
