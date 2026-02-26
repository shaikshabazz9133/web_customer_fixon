"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import {
  Calendar,
  Clock,
  MapPin,
  User,
  LogOut,
  ChevronRight,
  X,
} from "lucide-react";
import {
  getCustomerOrders,
  getCustomerDetails,
  updateOrderStatus,
} from "@/lib/api";
import Loader from "@/components/Loader";
import { useRouter } from "next/navigation";

export default function DashboardPage() {
  const [upcomingBookings, setUpcomingBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [selected, setSelected] = useState<any | null>(null);
  const [confirmCancel, setConfirmCancel] = useState(false);
  const [customer, setCustomer] = useState<any>(null);
  const [toasts, setToasts] = useState<
    { id: string; type: "success" | "error" | "info"; msg: string }[]
  >([]);
  const router = useRouter();

  const showToast = (type: "success" | "error" | "info", msg: string) => {
    const id = Math.random().toString(36).slice(2, 9);
    setToasts((t) => [...t, { id, type, msg }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 4000);
  };

  useEffect(() => {
    fetchBookings();
    fetchCustomer();
  }, []);

  async function fetchCustomer() {
    try {
      const raw = await getCustomerDetails();
      let data: any = raw;
      if (Array.isArray(raw)) data = raw[0] ?? {};
      else if (raw?.data && Array.isArray(raw.data)) data = raw.data[0] ?? {};
      setCustomer(data);
    } catch (e) {
      console.error(e);
    }
  }

  async function fetchBookings() {
    setLoading(true);
    try {
      const resp = await getCustomerOrders();
      const records = resp?.data?.records ?? resp?.records ?? resp?.data ?? [];
      const mapped = (records as any[])
        .filter((r) => {
          const s = (r.order_status || "").toLowerCase();
          return s !== "canceled" && s !== "cancelled" && s !== "completed";
        })
        .map((r) => ({
          raw: r,
          id: r.order_id ? `#${r.order_id}` : r._id,
          orderId: r.order_id,
          service: r.service_name,
          date:
            r.service_date ||
            (r.createdAt ? new Date(r.createdAt).toLocaleDateString() : ""),
          time: r.service_time || "",
          technician: r.technicianDetails?.name ?? "Pending Assignment",
          status: r.order_status ?? "",
          address: r.user_info?.address ?? "",
        }));
      setUpcomingBookings(mapped);
    } catch (e) {
      console.error(e);
      showToast("error", "Failed to load bookings");
    } finally {
      setLoading(false);
    }
  }

  async function handleCancelConfirm() {
    if (!selected) return;
    try {
      showToast("info", "Cancelling order...");
      const idParam =
        selected.orderId ?? selected.raw?.order_id ?? selected.raw?._id;
      const resp = await updateOrderStatus(idParam, "canceled");
      showToast("success", "Order cancelled successfully");
      setConfirmCancel(false);
      setSelected(null);
      fetchBookings();
    } catch (err) {
      console.error(err);
      showToast("error", "Failed to cancel order");
    }
  }

  const handleLogout = () => {
    // Clear storage
    sessionStorage.clear();
    localStorage.clear();

    // Redirect to home
    router.push("/");
  };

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
          <button
            onClick={handleLogout}
            className="p-2 hover:bg-white/10 rounded-lg transition-colors"
          >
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
                <div className="w-20 h-20 bg-fixon-gradient rounded-full flex items-center justify-center text-white font-bold text-2xl mx-auto mb-3 overflow-hidden">
                  {customer?.profile_pic ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={customer.profile_pic}
                      alt="avatar"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span>
                      {(customer?.username || "")
                        .split(" ")
                        .map((n: string) => n[0])
                        .join("") || "U"}
                    </span>
                  )}
                </div>
                <h3 className="font-bold text-lg">
                  {customer?.username ?? "User"}
                </h3>
                <p className="text-gray-600 text-sm">
                  {customer?.email ?? customer?.mobile ?? ""}
                </p>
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
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3 space-y-6">
            {/* Quick Actions */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Link
                href="/#services"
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
                        <p className="text-gray-600">
                          {booking.machineType ?? ""}
                        </p>
                      </div>
                      <span
                        className={`px-3 py-1 rounded-full text-sm font-medium ${
                          booking.status?.toLowerCase() === "confirmed"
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
                      <button
                        onClick={() => setSelected(booking)}
                        className="flex-1 px-4 py-2 bg-fixon-gradient text-white rounded-lg font-medium hover:shadow-fixon-glow transition-all"
                      >
                        View Booking
                      </button>
                      <button
                        onClick={() => {
                          setSelected(booking);
                          setConfirmCancel(true);
                        }}
                        className="px-4 py-2 border-2 border-red-500 text-red-500 rounded-lg font-medium hover:bg-red-50 transition-all"
                      >
                        Cancel
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Booking Modal */}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/60"
            onClick={() => {
              setSelected(null);
              setConfirmCancel(false);
            }}
          />
          <div className="relative bg-white rounded-2xl shadow-2xl max-w-2xl w-full p-6 z-10">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-xl font-bold">{selected.service}</h3>
                <p className="text-sm text-gray-600">{selected.id}</p>
              </div>
              <button
                onClick={() => {
                  setSelected(null);
                  setConfirmCancel(false);
                }}
                className="p-2 rounded-md hover:bg-gray-100"
              >
                <X />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
              <div>
                <p className="text-sm text-gray-500">Date & Time</p>
                <p className="font-semibold">
                  {selected.date} {selected.time}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Address</p>
                <p className="font-semibold">{selected.address}</p>
              </div>
            </div>

            <div className="mt-6 flex gap-3">
              <button
                onClick={() => {
                  const link =
                    selected.raw?.order_link || selected.raw?.invoice_link;
                  if (link) window.open(link, "_blank");
                  else showToast("info", "Invoice not available");
                }}
                className="flex-1 px-4 py-3 bg-fixon-gradient text-white rounded-lg font-medium"
              >
                View Invoice
              </button>
              <button
                onClick={() => setConfirmCancel(true)}
                className="px-4 py-3 border-2 border-red-500 text-red-500 rounded-lg font-medium"
              >
                Cancel Order
              </button>
            </div>

            {confirmCancel && (
              <div className="mt-4 p-4 border rounded-lg bg-red-50">
                <p className="mb-3">
                  Are you sure you want to cancel this order?
                </p>
                <div className="flex gap-3">
                  <button
                    onClick={handleCancelConfirm}
                    className="px-4 py-2 bg-red-500 text-white rounded-lg"
                  >
                    Yes, Cancel
                  </button>
                  <button
                    onClick={() => setConfirmCancel(false)}
                    className="px-4 py-2 border rounded-lg"
                  >
                    No
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Toasts */}
      <div className="fixed bottom-6 right-6 flex flex-col gap-2 z-[999]">
        {toasts.map((t) => (
          <div
            key={t.id}
            className={`px-4 py-2 rounded-xl text-sm text-white shadow-lg ${{ success: "bg-green-500", error: "bg-red-500", info: "bg-gray-700" }[t.type]}`}
          >
            {t.msg}
          </div>
        ))}
      </div>
    </div>
  );
}
