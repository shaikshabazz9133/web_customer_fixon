"use client";

import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  User,
  Mail,
  Phone,
  Calendar,
  MapPin,
  Settings,
  LogOut,
  ChevronRight,
  Camera,
  Save,
} from "lucide-react";
import toast from "react-hot-toast";

export default function ProfilePage() {
  const [form, setForm] = useState({
    name: "Shaik Rafi Ahmad",
    email: "rafi@example.com",
    phone: "9876543210",
    dob: "1995-06-15",
  });
  const [saved, setSaved] = useState(false);

  const set =
    (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) => {
      if (key === "phone") {
        // Restrict to digits only, max 10
        const digits = e.target.value.replace(/\D/g, "").slice(0, 10);
        setForm({ ...form, phone: digits });
        return;
      }
      setForm({ ...form, [key]: e.target.value });
    };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    // Validate phone
    if (form.phone.length !== 10) {
      toast.error("Mobile number must be exactly 10 digits");
      return;
    }
    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email)) {
      toast.error("Please enter a valid email address");
      return;
    }
    setSaved(true);
    toast.success("Profile saved successfully!");
    setTimeout(() => setSaved(false), 2500);
  };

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
            <p className="text-white/80 text-sm">My Profile</p>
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
                  {
                    href: "/dashboard/profile",
                    label: "Profile",
                    Icon: User,
                    active: true,
                  },
                  {
                    href: "/dashboard/settings",
                    label: "Settings",
                    Icon: Settings,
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
            {/* Avatar */}
            <div className="glass-effect rounded-2xl p-6 flex items-center gap-6">
              <div className="relative">
                <div className="w-20 h-20 bg-fixon-gradient rounded-full flex items-center justify-center text-white font-bold text-2xl">
                  {form.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")
                    .slice(0, 2)
                    .toUpperCase()}
                </div>
                <button className="absolute -bottom-1 -right-1 w-7 h-7 bg-white border-2 border-gray-200 rounded-full flex items-center justify-center hover:bg-gray-50 transition-colors">
                  <Camera size={13} className="text-gray-500" />
                </button>
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-800">{form.name}</h2>
                <p className="text-gray-500 text-sm">{form.email}</p>
              </div>
            </div>

            {/* Form */}
            <div className="glass-effect rounded-2xl p-6">
              <h3 className="text-lg font-bold text-gray-800 mb-5">
                Personal Information
              </h3>
              <form onSubmit={handleSave} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      Full Name
                    </label>
                    <div className="relative">
                      <User
                        size={16}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                      />
                      <input
                        type="text"
                        value={form.name}
                        onChange={set("name")}
                        className="w-full pl-9 pr-4 py-3 rounded-xl border border-gray-200 focus:border-fixon-orange focus:ring-2 focus:ring-fixon-orange/20 outline-none text-sm"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      Phone Number
                    </label>
                    <div className="relative">
                      <Phone
                        size={16}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                      />
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={set("phone")}
                        inputMode="numeric"
                        maxLength={10}
                        placeholder="10-digit mobile number"
                        className="w-full pl-9 pr-4 py-3 rounded-xl border border-gray-200 focus:border-fixon-orange focus:ring-2 focus:ring-fixon-orange/20 outline-none text-sm"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail
                      size={16}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                    />
                    <input
                      type="email"
                      value={form.email}
                      onChange={set("email")}
                      className="w-full pl-9 pr-4 py-3 rounded-xl border border-gray-200 focus:border-fixon-orange focus:ring-2 focus:ring-fixon-orange/20 outline-none text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Date of Birth
                  </label>
                  <div className="relative">
                    <Calendar
                      size={16}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                    />
                    <input
                      type="date"
                      value={form.dob}
                      onChange={set("dob")}
                      className="w-full pl-9 pr-4 py-3 rounded-xl border border-gray-200 focus:border-fixon-orange focus:ring-2 focus:ring-fixon-orange/20 outline-none text-sm"
                    />
                  </div>
                </div>

                <div className="flex items-center gap-3 pt-2">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="flex items-center gap-2 px-6 py-3 bg-fixon-gradient text-white font-semibold rounded-xl hover:shadow-fixon-glow transition-all"
                  >
                    <Save size={16} />
                    Save Changes
                  </motion.button>
                  {saved && (
                    <motion.span
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0 }}
                      className="text-green-600 text-sm font-medium"
                    >
                      ✓ Changes saved!
                    </motion.span>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
