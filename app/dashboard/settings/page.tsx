"use client";

import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  Bell,
  Lock,
  Globe,
  Shield,
  Trash2,
  Calendar,
  MapPin,
  User,
  Settings,
  LogOut,
  ChevronRight,
} from "lucide-react";

export default function SettingsPage() {
  const [notifications, setNotifications] = useState({
    bookingUpdates: true,
    promotions: false,
    reminders: true,
    sms: true,
  });

  const toggle = (key: keyof typeof notifications) =>
    setNotifications((n) => ({ ...n, [key]: !n[key] }));

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white">
      {/* Header */}
      <div className="bg-fixon-gradient text-white py-6 px-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div>
            <Link
              href="/"
              className="text-2xl font-bold hover:opacity-80 transition-opacity"
            >
              Fixon
            </Link>
            <p className="text-white/80 text-sm">Settings</p>
          </div>
          <Link
            href="/dashboard"
            className="p-2 hover:bg-white/10 rounded-lg transition-colors"
          >
            <LogOut size={24} className="rotate-180" />
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto py-8 px-4">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="glass-effect rounded-2xl p-6 sticky top-6">
              <nav className="space-y-2">
                {[
                  { href: "/dashboard", label: "My Bookings", Icon: Calendar },
                  {
                    href: "/dashboard/addresses",
                    label: "Addresses",
                    Icon: MapPin,
                  },
                  { href: "/dashboard/profile", label: "Profile", Icon: User },
                  {
                    href: "/dashboard/settings",
                    label: "Settings",
                    Icon: Settings,
                    active: true,
                  },
                ].map(({ href, label, Icon, active }) => (
                  <Link
                    key={href}
                    href={href}
                    className={`flex items-center justify-between p-3 rounded-xl transition-colors font-medium ${
                      active
                        ? "bg-fixon-gradient/10 text-fixon-red"
                        : "hover:bg-gray-100 text-gray-700"
                    }`}
                  >
                    <span className="flex items-center">
                      <Icon className="mr-2" size={20} />
                      {label}
                    </span>
                    <ChevronRight size={18} />
                  </Link>
                ))}
              </nav>
            </div>
          </div>

          {/* Main */}
          <div className="lg:col-span-3 space-y-6">
            {/* Notifications */}
            <div className="glass-effect rounded-2xl p-6">
              <h3 className="text-lg font-bold text-gray-800 mb-1 flex items-center gap-2">
                <Bell size={20} className="text-fixon-orange" />
                Notifications
              </h3>
              <p className="text-sm text-gray-500 mb-5">
                Manage how you receive updates.
              </p>
              <div className="space-y-4">
                {[
                  {
                    key: "bookingUpdates" as const,
                    label: "Booking Updates",
                    desc: "Status changes, technician assignment",
                  },
                  {
                    key: "reminders" as const,
                    label: "Appointment Reminders",
                    desc: "Reminder before your service visit",
                  },
                  {
                    key: "promotions" as const,
                    label: "Offers & Promotions",
                    desc: "Discounts and seasonal deals",
                  },
                  {
                    key: "sms" as const,
                    label: "SMS Alerts",
                    desc: "Receive updates via SMS",
                  },
                ].map(({ key, label, desc }) => (
                  <div
                    key={key}
                    className="flex items-center justify-between gap-4"
                  >
                    <div>
                      <p className="font-medium text-gray-800 text-sm">
                        {label}
                      </p>
                      <p className="text-xs text-gray-500">{desc}</p>
                    </div>
                    <button
                      onClick={() => toggle(key)}
                      className={`relative w-11 h-6 rounded-full transition-colors flex-shrink-0 ${
                        notifications[key] ? "bg-fixon-orange" : "bg-gray-200"
                      }`}
                    >
                      <motion.span
                        layout
                        className="absolute top-0.5 w-5 h-5 bg-white rounded-full shadow"
                        animate={{
                          left: notifications[key]
                            ? "calc(100% - 22px)"
                            : "2px",
                        }}
                        transition={{
                          type: "spring",
                          stiffness: 500,
                          damping: 30,
                        }}
                      />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Security */}
            <div className="glass-effect rounded-2xl p-6">
              <h3 className="text-lg font-bold text-gray-800 mb-1 flex items-center gap-2">
                <Lock size={20} className="text-fixon-orange" />
                Security
              </h3>
              <p className="text-sm text-gray-500 mb-5">
                Manage your account security.
              </p>
              <div className="space-y-3">
                <button className="w-full flex items-center justify-between p-4 bg-gray-50 hover:bg-gray-100 rounded-xl transition-colors">
                  <div className="flex items-center gap-3">
                    <Lock size={18} className="text-gray-500" />
                    <span className="text-sm font-medium text-gray-700">
                      Change Password
                    </span>
                  </div>
                  <ChevronRight size={16} className="text-gray-400" />
                </button>
                <button className="w-full flex items-center justify-between p-4 bg-gray-50 hover:bg-gray-100 rounded-xl transition-colors">
                  <div className="flex items-center gap-3">
                    <Shield size={18} className="text-gray-500" />
                    <span className="text-sm font-medium text-gray-700">
                      Two-Factor Authentication
                    </span>
                  </div>
                  <span className="text-xs px-2 py-0.5 bg-yellow-100 text-yellow-700 rounded-full font-medium">
                    Off
                  </span>
                </button>
                <button className="w-full flex items-center justify-between p-4 bg-gray-50 hover:bg-gray-100 rounded-xl transition-colors">
                  <div className="flex items-center gap-3">
                    <Globe size={18} className="text-gray-500" />
                    <span className="text-sm font-medium text-gray-700">
                      Active Sessions
                    </span>
                  </div>
                  <ChevronRight size={16} className="text-gray-400" />
                </button>
              </div>
            </div>

            {/* Danger zone */}
            <div className="glass-effect rounded-2xl p-6 border border-red-100">
              <h3 className="text-lg font-bold text-red-600 mb-1 flex items-center gap-2">
                <Trash2 size={20} />
                Danger Zone
              </h3>
              <p className="text-sm text-gray-500 mb-5">
                Irreversible actions for your account.
              </p>
              <button className="flex items-center gap-2 px-5 py-2.5 border-2 border-red-200 text-red-500 font-semibold rounded-xl hover:bg-red-50 transition-all text-sm">
                <Trash2 size={16} />
                Delete Account
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
