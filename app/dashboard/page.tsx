"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useEffect, useState, useMemo } from "react";
import {
  Calendar,
  Clock,
  MapPin,
  User,
  LogOut,
  ChevronRight,
  X,
  Search,
  ChevronLeft,
  Info,
  Phone,
  Home,
  Milestone,
  IndianRupee,
} from "lucide-react";
import {
  getCustomerOrders,
  getCustomerDetails,
  updateOrderStatus,
} from "@/lib/api";
import Loader from "@/components/Loader";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

export default function DashboardPage() {
  const [upcomingBookings, setUpcomingBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [selected, setSelected] = useState<any | null>(null);
  const [confirmCancel, setConfirmCancel] = useState(false);
  const [customer, setCustomer] = useState<any>(null);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const PAGE_SIZE = 3;
  const router = useRouter();

  // Filter bookings by the search query across the visible fields.
  const filteredBookings = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return upcomingBookings;
    return upcomingBookings.filter((b) =>
      [b.service, b.machineType, b.date, b.time, b.technician, b.technicianMobile, b.status, b.address, b.id]
        .filter(Boolean)
        .some((v) => String(v).toLowerCase().includes(q)),
    );
  }, [upcomingBookings, search]);

  const totalPages = Math.max(1, Math.ceil(filteredBookings.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pagedBookings = filteredBookings.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE,
  );

  // Reset to first page whenever the search changes.
  useEffect(() => {
    setPage(1);
  }, [search]);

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
          technicianMobile: r.technicianDetails?.mobile ?? "",
          status: r.order_status ?? "",
          address: r.user_info?.address ?? "",
          charge: r.service_charge ?? "",
          doorNo: r.user_info?.door_no ?? "",
          street: r.user_info?.street_name ?? "",
        }));
      setUpcomingBookings(mapped);
    } catch (e) {
      console.error(e);
      // API error toast shown by interceptor
    } finally {
      setLoading(false);
    }
  }

  async function handleCancelConfirm() {
    if (!selected) return;
    try {
      const loadingToast = toast.loading("Cancelling order...");
      const idParam =
        selected.orderId ?? selected.raw?.order_id ?? selected.raw?._id;
      const resp = await updateOrderStatus(idParam, "canceled");
      toast.dismiss(loadingToast);
      toast.success("Order cancelled successfully");
      setConfirmCancel(false);
      setSelected(null);
      fetchBookings();
    } catch (err) {
      console.error(err);
      // API error toast shown by interceptor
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
          <div className="flex items-center gap-3">
            <button
              onClick={() => router.push("/")}
              className="group flex items-center gap-2 pl-2.5 pr-4 py-2 rounded-full bg-white/15 hover:bg-white/25 border border-white/25 backdrop-blur-sm shadow-sm hover:shadow-md text-sm font-semibold transition-all duration-200"
              aria-label="Back to home"
            >
              <span className="flex items-center justify-center w-6 h-6 rounded-full bg-white/25 group-hover:bg-white/40 transition-colors">
                <ChevronLeft
                  size={16}
                  className="transition-transform duration-200 group-hover:-translate-x-0.5"
                />
              </span>
              Back
            </button>
            <div>
              <Link
                href="/"
                className="text-2xl font-bold hover:opacity-80 transition-opacity cursor-pointer"
              >
                Fixon
              </Link>
              <p className="text-white/80 text-sm">Dashboard</p>
            </div>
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
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                <h2 className="text-2xl font-bold">Upcoming Bookings</h2>
                <div className="relative w-full sm:w-72">
                  <Search
                    size={18}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  />
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search bookings..."
                    className="w-full pl-10 pr-9 py-2.5 rounded-xl border border-gray-200 bg-white focus:border-fixon-orange focus:ring-2 focus:ring-fixon-orange/20 outline-none text-sm"
                  />
                  {search && (
                    <button
                      onClick={() => setSearch("")}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                      aria-label="Clear search"
                    >
                      <X size={16} />
                    </button>
                  )}
                </div>
              </div>
              {loading && <Loader text="Loading bookings..." />}
              {!loading && filteredBookings.length === 0 && (
                <div className="text-center py-12 text-gray-500">
                  {upcomingBookings.length === 0
                    ? "No upcoming bookings yet."
                    : `No bookings match "${search}".`}
                </div>
              )}
              <div className="space-y-4">
                {pagedBookings.map((booking) => (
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
                        {booking.technicianMobile && (
                          <span className="ml-1 text-gray-500">
                            · {booking.technicianMobile}
                          </span>
                        )}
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

              {/* Pagination */}
              {!loading && totalPages > 1 && (
                <div className="flex items-center justify-center gap-2 mt-6">
                  <button
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    disabled={currentPage === 1}
                    className="flex items-center justify-center w-9 h-9 rounded-lg border border-gray-200 text-gray-600 hover:border-fixon-orange hover:text-fixon-orange disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:border-gray-200 disabled:hover:text-gray-600 transition-all"
                    aria-label="Previous page"
                  >
                    <ChevronLeft size={18} />
                  </button>

                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                    (p) => (
                      <button
                        key={p}
                        onClick={() => setPage(p)}
                        className={`w-9 h-9 rounded-lg text-sm font-semibold transition-all ${
                          p === currentPage
                            ? "bg-fixon-gradient text-white shadow-fixon-glow"
                            : "border border-gray-200 text-gray-600 hover:border-fixon-orange hover:text-fixon-orange"
                        }`}
                      >
                        {p}
                      </button>
                    ),
                  )}

                  <button
                    onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                    disabled={currentPage === totalPages}
                    className="flex items-center justify-center w-9 h-9 rounded-lg border border-gray-200 text-gray-600 hover:border-fixon-orange hover:text-fixon-orange disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:border-gray-200 disabled:hover:text-gray-600 transition-all"
                    aria-label="Next page"
                  >
                    <ChevronRight size={18} />
                  </button>
                </div>
              )}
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
          <div className="relative bg-white rounded-2xl shadow-2xl max-w-2xl w-full z-10 overflow-hidden max-h-[90vh] flex flex-col">
            {/* Header */}
            <div className="bg-fixon-gradient text-white p-6 relative">
              <button
                onClick={() => {
                  setSelected(null);
                  setConfirmCancel(false);
                }}
                className="absolute top-4 right-4 p-2 rounded-lg hover:bg-white/20 transition-colors"
                aria-label="Close"
              >
                <X size={20} />
              </button>
              <div className="flex items-center gap-2">
                <h3 className="text-2xl font-bold">{selected.service}</h3>
                {selected.status && (
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-white/20 backdrop-blur">
                    {selected.status}
                  </span>
                )}
              </div>
              <p className="text-sm text-white/80 mt-1">Order {selected.id}</p>
            </div>

            {/* Body */}
            <div className="p-6 overflow-y-auto">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex items-start gap-3 rounded-xl border border-gray-100 p-3">
                  <Calendar className="text-fixon-orange mt-0.5" size={20} />
                  <div>
                    <p className="text-xs text-gray-500">Date & Time</p>
                    <p className="font-semibold text-gray-800">
                      {selected.date} {selected.time}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-xl border border-gray-100 p-3">
                  <User className="text-fixon-orange mt-0.5" size={20} />
                  <div>
                    <p className="text-xs text-gray-500">Technician</p>
                    <p className="font-semibold text-gray-800">
                      {selected.technician}
                    </p>
                    {selected.technicianMobile && (
                      <p className="text-sm text-gray-500 flex items-center gap-1 mt-0.5">
                        <Phone size={13} /> {selected.technicianMobile}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-xl border border-gray-100 p-3 sm:col-span-2">
                  <MapPin className="text-fixon-orange mt-0.5" size={20} />
                  <div>
                    <p className="text-xs text-gray-500">Address</p>
                    <p className="font-semibold text-gray-800">
                      {selected.address}
                    </p>
                  </div>
                </div>

                {selected.doorNo && (
                  <div className="flex items-start gap-3 rounded-xl border border-gray-100 p-3">
                    <Home className="text-fixon-orange mt-0.5" size={20} />
                    <div>
                      <p className="text-xs text-gray-500">Door No</p>
                      <p className="font-semibold text-gray-800">
                        {selected.doorNo}
                      </p>
                    </div>
                  </div>
                )}

                {selected.street && (
                  <div className="flex items-start gap-3 rounded-xl border border-gray-100 p-3">
                    <Milestone className="text-fixon-orange mt-0.5" size={20} />
                    <div>
                      <p className="text-xs text-gray-500">Street</p>
                      <p className="font-semibold text-gray-800">
                        {selected.street}
                      </p>
                    </div>
                  </div>
                )}

                {selected.charge && (
                  <div className="flex items-start gap-3 rounded-xl border border-gray-100 p-3 sm:col-span-2">
                    <IndianRupee className="text-fixon-orange mt-0.5" size={20} />
                    <div>
                      <p className="text-xs text-gray-500">Service Charge</p>
                      <p className="font-semibold text-gray-800">
                        ₹{Number(selected.charge).toLocaleString("en-IN")}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Visiting charges notice */}
              <div className="mt-4 rounded-xl border border-fixon-orange/30 bg-fixon-orange/5 p-4">
                <div className="flex items-center justify-between mb-1">
                  <p className="flex items-center gap-2 text-sm font-bold text-fixon-orange">
                    <Info size={16} /> Visiting Charges Applicable
                  </p>
                  <span className="flex items-center text-base font-extrabold text-fixon-orange">
                    <IndianRupee size={15} />0
                  </span>
                </div>
                <p className="text-xs text-gray-600 leading-relaxed">
                  Visiting charges will be paid to the technician if the service
                  is no longer required after technician arrival.
                </p>
              </div>

              {/* Actions */}
              <div className="mt-6 flex gap-3">
                <button
                  onClick={() => {
                    const link =
                      selected.raw?.order_link || selected.raw?.invoice_link;
                    if (link) window.open(link, "_blank");
                    else toast("Invoice not available");
                  }}
                  className="flex-1 px-4 py-3 bg-fixon-gradient text-white rounded-xl font-semibold hover:shadow-fixon-glow transition-all"
                >
                  View Invoice
                </button>
                <button
                  onClick={() => setConfirmCancel(true)}
                  className="px-4 py-3 border-2 border-red-500 text-red-500 rounded-xl font-semibold hover:bg-red-50 transition-all"
                >
                  Cancel Order
                </button>
              </div>

              {confirmCancel && (
                <div className="mt-4 p-4 border border-red-200 rounded-xl bg-red-50">
                  <p className="mb-3 text-sm text-gray-700">
                    Are you sure you want to cancel this order?
                  </p>
                  <div className="flex gap-3">
                    <button
                      onClick={handleCancelConfirm}
                      className="px-4 py-2 bg-red-500 text-white rounded-lg font-medium hover:bg-red-600 transition-colors"
                    >
                      Yes, Cancel
                    </button>
                    <button
                      onClick={() => setConfirmCancel(false)}
                      className="px-4 py-2 border rounded-lg font-medium hover:bg-gray-50 transition-colors"
                    >
                      No
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Confirm cancel dialog omitted if not open */}
    </div>
  );
}
