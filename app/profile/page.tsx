"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Edit2,
  Camera,
  ArrowLeft,
  FileText,
  Download,
  Eye,
  CheckCircle,
  Clock,
  XCircle,
} from "lucide-react";
import Link from "next/link";

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState("profile");
  const [isEditing, setIsEditing] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<any>(null);
  const [profileData, setProfileData] = useState({
    name: "John Doe",
    email: "john.doe@example.com",
    phone: "+1 (555) 123-4567",
    address: "123 Service Street, City, State 12345",
    joinDate: "January 2024",
  });

  const workOrders = [
    {
      id: "WO-2026-001",
      service: "AC Repair",
      date: "Feb 15, 2026",
      status: "Completed",
      technician: "Michael Smith",
      amount: "$150",
      description: "Split AC gas refill and general servicing",
      details: {
        startTime: "10:00 AM",
        endTime: "12:30 PM",
        duration: "2.5 hours",
        parts: ["Refrigerant Gas R22", "Air Filter"],
        laborCost: "$100",
        partsCost: "$50",
      },
    },
    {
      id: "WO-2026-002",
      service: "Plumbing Service",
      date: "Feb 10, 2026",
      status: "Completed",
      technician: "David Johnson",
      amount: "$80",
      description: "Kitchen sink pipe leak repair",
      details: {
        startTime: "2:00 PM",
        endTime: "3:30 PM",
        duration: "1.5 hours",
        parts: ["PVC Pipe", "Rubber Gasket"],
        laborCost: "$60",
        partsCost: "$20",
      },
    },
    {
      id: "WO-2026-003",
      service: "Electrical Work",
      date: "Feb 5, 2026",
      status: "In Progress",
      technician: "Robert Williams",
      amount: "$120",
      description: "Ceiling fan installation and wiring",
      details: {
        startTime: "11:00 AM",
        endTime: "-",
        duration: "-",
        parts: ["Ceiling Fan", "Wiring Cable"],
        laborCost: "$80",
        partsCost: "$40",
      },
    },
    {
      id: "WO-2026-004",
      service: "Washing Machine Repair",
      date: "Jan 28, 2026",
      status: "Cancelled",
      technician: "-",
      amount: "$0",
      description: "Cancelled by customer",
      details: {
        startTime: "-",
        endTime: "-",
        duration: "-",
        parts: [],
        laborCost: "$0",
        partsCost: "$0",
      },
    },
  ];

  const handleSave = () => {
    setIsEditing(false);
  };

  const handleChange = (field: string, value: string) => {
    setProfileData({ ...profileData, [field]: value });
  };

  const handleDownloadInvoice = (orderId: string) => {
    console.log("Downloading invoice for:", orderId);
    alert(`Invoice ${orderId} downloaded!`);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Completed":
        return <CheckCircle className="text-green-600" size={20} />;
      case "In Progress":
        return <Clock className="text-orange-600" size={20} />;
      case "Cancelled":
        return <XCircle className="text-red-600" size={20} />;
      default:
        return null;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Completed":
        return "bg-green-100 text-green-700";
      case "In Progress":
        return "bg-orange-100 text-orange-700";
      case "Cancelled":
        return "bg-red-100 text-red-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ArrowLeft size={24} className="text-gray-600" />
            </Link>
            <div>
              <h1 className="text-3xl font-bold gradient-text">My Profile</h1>
              <p className="text-gray-600">
                Manage your profile and work orders
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Left Sidebar - Profile Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:col-span-1"
          >
            <div className="bg-white rounded-2xl shadow-fixon-card p-8 text-center sticky top-8">
              <div className="relative inline-block mb-6">
                <div className="w-32 h-32 bg-fixon-gradient rounded-full flex items-center justify-center mx-auto">
                  <span className="text-white font-bold text-4xl">
                    {profileData.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")
                      .toUpperCase()}
                  </span>
                </div>
                <button className="absolute bottom-0 right-0 p-3 bg-white rounded-full shadow-lg hover:shadow-xl transition-all border-2 border-gray-100">
                  <Camera size={20} className="text-fixon-red" />
                </button>
              </div>

              <h2 className="text-2xl font-bold text-gray-800 mb-2">
                {profileData.name}
              </h2>
              <p className="text-gray-600 mb-4">{profileData.email}</p>

              <div className="flex items-center justify-center gap-2 text-sm text-gray-500 mb-6">
                <Calendar size={16} />
                <span>Member since {profileData.joinDate}</span>
              </div>

              <div className="space-y-3">
                <div className="p-4 bg-gradient-to-br from-fixon-red/5 to-fixon-orange/5 rounded-xl">
                  <p className="text-3xl font-bold gradient-text">
                    {workOrders.length}
                  </p>
                  <p className="text-sm text-gray-600">Total Orders</p>
                </div>
                <div className="p-4 bg-gradient-to-br from-fixon-red/5 to-fixon-orange/5 rounded-xl">
                  <p className="text-3xl font-bold gradient-text">
                    {
                      workOrders.filter(
                        (order) => order.status === "In Progress",
                      ).length
                    }
                  </p>
                  <p className="text-sm text-gray-600">Active Services</p>
                </div>
              </div>

              {/* Tab Navigation */}
              <div className="mt-8 space-y-2">
                <button
                  onClick={() => setActiveTab("profile")}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                    activeTab === "profile"
                      ? "bg-fixon-gradient text-white shadow-fixon-glow"
                      : "text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  <User size={20} />
                  <span className="font-medium">Profile Details</span>
                </button>
                <button
                  onClick={() => setActiveTab("orders")}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                    activeTab === "orders"
                      ? "bg-fixon-gradient text-white shadow-fixon-glow"
                      : "text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  <FileText size={20} />
                  <span className="font-medium">Work Orders</span>
                </button>
              </div>
            </div>
          </motion.div>

          {/* Right Content */}
          <div className="lg:col-span-3">
            <AnimatePresence mode="wait">
              {activeTab === "profile" && (
                <motion.div
                  key="profile"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="bg-white rounded-2xl shadow-fixon-card p-8">
                    <div className="flex justify-between items-center mb-8">
                      <h3 className="text-2xl font-bold text-gray-800">
                        Personal Information
                      </h3>
                      {!isEditing ? (
                        <button
                          onClick={() => setIsEditing(true)}
                          className="flex items-center gap-2 px-4 py-2 bg-fixon-gradient text-white rounded-lg hover:shadow-fixon-glow transition-all"
                        >
                          <Edit2 size={18} />
                          Edit Profile
                        </button>
                      ) : (
                        <div className="flex gap-3">
                          <button
                            onClick={() => setIsEditing(false)}
                            className="px-4 py-2 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-all"
                          >
                            Cancel
                          </button>
                          <button
                            onClick={handleSave}
                            className="px-4 py-2 bg-fixon-gradient text-white rounded-lg hover:shadow-fixon-glow transition-all"
                          >
                            Save Changes
                          </button>
                        </div>
                      )}
                    </div>

                    <div className="space-y-6">
                      {/* Full Name */}
                      <div>
                        <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                          <User size={18} className="text-fixon-red" />
                          Full Name
                        </label>
                        {isEditing ? (
                          <input
                            type="text"
                            value={profileData.name}
                            onChange={(e) =>
                              handleChange("name", e.target.value)
                            }
                            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-fixon-orange focus:ring-4 focus:ring-fixon-orange/10 outline-none transition-all"
                          />
                        ) : (
                          <p className="px-4 py-3 bg-gray-50 rounded-xl text-gray-800">
                            {profileData.name}
                          </p>
                        )}
                      </div>

                      {/* Email */}
                      <div>
                        <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                          <Mail size={18} className="text-fixon-red" />
                          Email Address
                        </label>
                        {isEditing ? (
                          <input
                            type="email"
                            value={profileData.email}
                            onChange={(e) =>
                              handleChange("email", e.target.value)
                            }
                            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-fixon-orange focus:ring-4 focus:ring-fixon-orange/10 outline-none transition-all"
                          />
                        ) : (
                          <p className="px-4 py-3 bg-gray-50 rounded-xl text-gray-800">
                            {profileData.email}
                          </p>
                        )}
                      </div>

                      {/* Phone */}
                      <div>
                        <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                          <Phone size={18} className="text-fixon-red" />
                          Phone Number
                        </label>
                        {isEditing ? (
                          <input
                            type="tel"
                            value={profileData.phone}
                            onChange={(e) =>
                              handleChange("phone", e.target.value)
                            }
                            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-fixon-orange focus:ring-4 focus:ring-fixon-orange/10 outline-none transition-all"
                          />
                        ) : (
                          <p className="px-4 py-3 bg-gray-50 rounded-xl text-gray-800">
                            {profileData.phone}
                          </p>
                        )}
                      </div>

                      {/* Address */}
                      <div>
                        <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                          <MapPin size={18} className="text-fixon-red" />
                          Address
                        </label>
                        {isEditing ? (
                          <textarea
                            value={profileData.address}
                            onChange={(e) =>
                              handleChange("address", e.target.value)
                            }
                            rows={3}
                            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-fixon-orange focus:ring-4 focus:ring-fixon-orange/10 outline-none transition-all resize-none"
                          />
                        ) : (
                          <p className="px-4 py-3 bg-gray-50 rounded-xl text-gray-800">
                            {profileData.address}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === "orders" && (
                <motion.div
                  key="orders"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="bg-white rounded-2xl shadow-fixon-card p-8">
                    <h3 className="text-2xl font-bold text-gray-800 mb-6">
                      Work Order History
                    </h3>

                    <div className="space-y-4">
                      {workOrders.map((order) => (
                        <div
                          key={order.id}
                          className="border-2 border-gray-100 rounded-xl p-6 hover:border-fixon-orange/30 transition-all"
                        >
                          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-4">
                            <div className="flex-1">
                              <div className="flex items-center gap-3 mb-2">
                                <h4 className="text-lg font-bold text-gray-800">
                                  {order.service}
                                </h4>
                                {getStatusIcon(order.status)}
                              </div>
                              <p className="text-sm text-gray-600 mb-1">
                                Order ID: {order.id}
                              </p>
                              <p className="text-sm text-gray-600">
                                {order.description}
                              </p>
                            </div>
                            <div className="flex flex-col items-end gap-2">
                              <span
                                className={`px-4 py-1.5 rounded-full text-sm font-medium ${getStatusColor(
                                  order.status,
                                )}`}
                              >
                                {order.status}
                              </span>
                              <p className="text-2xl font-bold gradient-text">
                                {order.amount}
                              </p>
                            </div>
                          </div>

                          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-4 p-4 bg-gray-50 rounded-xl">
                            <div>
                              <p className="text-xs text-gray-500 mb-1">Date</p>
                              <p className="font-semibold text-gray-800">
                                {order.date}
                              </p>
                            </div>
                            <div>
                              <p className="text-xs text-gray-500 mb-1">
                                Technician
                              </p>
                              <p className="font-semibold text-gray-800">
                                {order.technician}
                              </p>
                            </div>
                            <div className="col-span-2 md:col-span-1">
                              <p className="text-xs text-gray-500 mb-1">
                                Duration
                              </p>
                              <p className="font-semibold text-gray-800">
                                {order.details.duration}
                              </p>
                            </div>
                          </div>

                          <div className="flex flex-wrap gap-3">
                            <button
                              onClick={() => setSelectedOrder(order)}
                              className="flex items-center gap-2 px-4 py-2 border-2 border-fixon-orange text-fixon-red rounded-lg hover:bg-fixon-orange/5 transition-all font-medium"
                            >
                              <Eye size={18} />
                              View Details
                            </button>
                            {order.status === "Completed" && (
                              <button
                                onClick={() => handleDownloadInvoice(order.id)}
                                className="flex items-center gap-2 px-4 py-2 bg-fixon-gradient text-white rounded-lg hover:shadow-fixon-glow transition-all font-medium"
                              >
                                <Download size={18} />
                                Download Invoice
                              </button>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Order Details Modal */}
      <AnimatePresence>
        {selectedOrder && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedOrder(null)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />

            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="bg-white rounded-3xl shadow-2xl">
                {/* Modal Header */}
                <div className="relative h-32 bg-fixon-gradient flex items-center justify-center rounded-t-3xl">
                  <button
                    onClick={() => setSelectedOrder(null)}
                    className="absolute top-4 right-4 p-2 bg-white/20 rounded-full hover:bg-white/30 transition-all"
                  >
                    <XCircle className="text-white" size={24} />
                  </button>
                  <div className="text-center text-white">
                    <h2 className="text-2xl font-bold mb-2">
                      {selectedOrder.service}
                    </h2>
                    <p className="text-sm opacity-90">{selectedOrder.id}</p>
                  </div>
                </div>

                {/* Modal Content */}
                <div className="p-8">
                  {/* Status Banner */}
                  <div
                    className={`flex items-center justify-between p-4 rounded-xl mb-6 ${
                      selectedOrder.status === "Completed"
                        ? "bg-green-50 border-2 border-green-200"
                        : selectedOrder.status === "In Progress"
                          ? "bg-orange-50 border-2 border-orange-200"
                          : "bg-red-50 border-2 border-red-200"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      {getStatusIcon(selectedOrder.status)}
                      <span className="font-semibold">
                        Status: {selectedOrder.status}
                      </span>
                    </div>
                    <span className="text-2xl font-bold gradient-text">
                      {selectedOrder.amount}
                    </span>
                  </div>

                  {/* Order Info */}
                  <div className="space-y-4 mb-6">
                    <div>
                      <h3 className="text-sm font-medium text-gray-500 mb-1">
                        Description
                      </h3>
                      <p className="text-gray-800">
                        {selectedOrder.description}
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <h3 className="text-sm font-medium text-gray-500 mb-1">
                          Date
                        </h3>
                        <p className="text-gray-800 font-semibold">
                          {selectedOrder.date}
                        </p>
                      </div>
                      <div>
                        <h3 className="text-sm font-medium text-gray-500 mb-1">
                          Technician
                        </h3>
                        <p className="text-gray-800 font-semibold">
                          {selectedOrder.technician}
                        </p>
                      </div>
                      <div>
                        <h3 className="text-sm font-medium text-gray-500 mb-1">
                          Start Time
                        </h3>
                        <p className="text-gray-800 font-semibold">
                          {selectedOrder.details.startTime}
                        </p>
                      </div>
                      <div>
                        <h3 className="text-sm font-medium text-gray-500 mb-1">
                          End Time
                        </h3>
                        <p className="text-gray-800 font-semibold">
                          {selectedOrder.details.endTime}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Parts Used */}
                  {selectedOrder.details.parts.length > 0 && (
                    <div className="mb-6">
                      <h3 className="text-lg font-bold text-gray-800 mb-3">
                        Parts Used
                      </h3>
                      <div className="space-y-2">
                        {selectedOrder.details.parts.map(
                          (part: string, index: number) => (
                            <div
                              key={index}
                              className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg"
                            >
                              <div className="w-2 h-2 bg-fixon-gradient rounded-full" />
                              <span className="text-gray-800">{part}</span>
                            </div>
                          ),
                        )}
                      </div>
                    </div>
                  )}

                  {/* Cost Breakdown */}
                  <div className="border-t-2 border-gray-100 pt-6">
                    <h3 className="text-lg font-bold text-gray-800 mb-4">
                      Cost Breakdown
                    </h3>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">Labor Cost</span>
                        <span className="font-semibold text-gray-800">
                          {selectedOrder.details.laborCost}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">Parts Cost</span>
                        <span className="font-semibold text-gray-800">
                          {selectedOrder.details.partsCost}
                        </span>
                      </div>
                      <div className="flex justify-between items-center pt-3 border-t-2 border-gray-200">
                        <span className="text-lg font-bold text-gray-800">
                          Total Amount
                        </span>
                        <span className="text-2xl font-bold gradient-text">
                          {selectedOrder.amount}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  {selectedOrder.status === "Completed" && (
                    <div className="mt-6 flex gap-3">
                      <button
                        onClick={() => handleDownloadInvoice(selectedOrder.id)}
                        className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-fixon-gradient text-white rounded-xl font-semibold hover:shadow-fixon-glow transition-all"
                      >
                        <Download size={20} />
                        Download Invoice
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
