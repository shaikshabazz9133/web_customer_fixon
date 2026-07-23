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
  CreditCard,
} from "lucide-react";
import {
  getCustomerOrders,
  getCustomerDetails,
  updateOrderStatus,
  createPaymentOrder,
  verifyPayment,
  getMyPayments,
} from "@/lib/api";
import Loader from "@/components/Loader";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

// Razorpay publishable key. Set NEXT_PUBLIC_RAZORPAY_KEY_ID in your env;
// falls back to a test-key placeholder for local development.
const RAZORPAY_KEY_ID =
  process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || "rzp_test_1DP5mmOlF5G5ag";

// Lazily load the Razorpay Checkout script only when needed.
function loadRazorpayScript(): Promise<boolean> {
  return new Promise((resolve) => {
    if (typeof window === "undefined") return resolve(false);
    if ((window as any).Razorpay) return resolve(true);
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

// A single payment/transaction row. Shared between the global Order History
// modal and the per-booking Order History modal so both stay in sync.
function PaymentCard({ p }: { p: any }) {
  const status = String(p.status || "").toLowerCase();
  const isPaid = status === "paid" || status === "captured";
  const isFailed = status === "failed";
  const badge = isPaid
    ? "bg-green-50 text-green-700 border-green-200"
    : isFailed
      ? "bg-red-50 text-red-700 border-red-200"
      : "bg-amber-50 text-amber-700 border-amber-200";
  const amount = Number(p.amount || 0) / 100;
  const method = p.method || p.payment_entity?.method || "—";
  const dateStr = p.createdAt
    ? new Date(p.createdAt).toLocaleString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      })
    : "";
  const errText =
    isFailed &&
    (p.error?.description || p.payment_entity?.error_description);

  return (
    <div className="rounded-xl border border-gray-100 p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="font-semibold text-gray-800">Order #{p.order_id}</p>
          <p className="text-xs text-gray-500 truncate">
            {p.payment_entity?.description || "Service Payment"}
          </p>
        </div>
        <div className="text-right shrink-0">
          <p className="font-bold text-gray-800">
            ₹{amount.toLocaleString("en-IN")}
          </p>
          <span
            className={`inline-block mt-1 px-2 py-0.5 rounded-full text-[11px] font-semibold border capitalize ${badge}`}
          >
            {status || "unknown"}
          </span>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-gray-500">
        <span className="flex items-center gap-1 capitalize">
          <CreditCard size={13} /> {method}
        </span>
        {dateStr && (
          <span className="flex items-center gap-1">
            <Clock size={13} /> {dateStr}
          </span>
        )}
        {p.razorpay_payment_id && (
          <span className="font-mono text-gray-400">
            {p.razorpay_payment_id}
          </span>
        )}
      </div>

      {errText && (
        <p className="mt-2 text-xs text-red-600 bg-red-50 border border-red-100 rounded-lg px-3 py-2">
          {errText}
        </p>
      )}
    </div>
  );
}

export default function DashboardPage() {
  const [upcomingBookings, setUpcomingBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [selected, setSelected] = useState<any | null>(null);
  const [confirmCancel, setConfirmCancel] = useState(false);
  const [paying, setPaying] = useState(false);
  const [customer, setCustomer] = useState<any>(null);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [activeTab, setActiveTab] = useState("all");
  const [payments, setPayments] = useState<any[]>([]);
  const [loadingPayments, setLoadingPayments] = useState(false);
  // Per-booking Order History (payments for a single order), opened from the
  // View Booking modal. Reuses the same payments list as the global history.
  const [historyOrder, setHistoryOrder] = useState<any | null>(null);
  const [paymentsLoaded, setPaymentsLoaded] = useState(false);
  const PAGE_SIZE = 3;
  const router = useRouter();

  // Normalize legacy "canceled" spelling to "cancelled" so both collapse
  // into a single status/tab.
  const normalizeStatus = (s: string) => {
    const key = (s || "").trim().toLowerCase();
    return key === "canceled" ? "cancelled" : key;
  };

  // Distinct statuses present in the data → drives the tabs.
  const statusTabs = useMemo(() => {
    const set = new Map<string, string>(); // normalized key -> display label
    upcomingBookings.forEach((b) => {
      const key = normalizeStatus(b.status);
      if (!key) return;
      if (!set.has(key)) {
        // Title-case the normalized key for a clean label.
        set.set(key, key.charAt(0).toUpperCase() + key.slice(1));
      }
    });
    return [
      { key: "all", label: "All", count: upcomingBookings.length },
      ...Array.from(set.entries()).map(([key, label]) => ({
        key,
        label,
        count: upcomingBookings.filter(
          (b) => normalizeStatus(b.status) === key,
        ).length,
      })),
    ];
  }, [upcomingBookings]);

  // Filter bookings by the active status tab and the search query.
  const filteredBookings = useMemo(() => {
    const q = search.trim().toLowerCase();
    return upcomingBookings.filter((b) => {
      const matchesTab =
        activeTab === "all" || normalizeStatus(b.status) === activeTab;
      if (!matchesTab) return false;
      if (!q) return true;
      return [
        b.service,
        b.machineType,
        b.date,
        b.time,
        b.technician,
        b.technicianMobile,
        b.status,
        b.address,
        b.id,
      ]
        .filter(Boolean)
        .some((v) => String(v).toLowerCase().includes(q));
    });
  }, [upcomingBookings, search, activeTab]);

  const totalPages = Math.max(1, Math.ceil(filteredBookings.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pagedBookings = filteredBookings.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE,
  );

  // Reset to first page whenever the search or active tab changes.
  useEffect(() => {
    setPage(1);
  }, [search, activeTab]);

  useEffect(() => {
    fetchBookings();
    fetchCustomer();
    // Preload the payment history so we know which orders actually have
    // transactions (drives the per-booking "Order History" button state).
    fetchPayments();
  }, []);

  // Backend identifier for a booking (numeric order_id preferred, else _id).
  const orderRefOf = (order: any) =>
    order?.orderId ?? order?.raw?.order_id ?? order?.raw?._id;

  // Payment transactions belonging to a specific booking.
  const paymentsForOrder = (order: any) => {
    const ref = String(orderRefOf(order) ?? "");
    if (!ref) return [];
    return payments.filter((p) => String(p.order_id ?? "") === ref);
  };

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
          paymentStatus: r.order_payment_status ?? "",
          address: r.user_info?.address ?? "",
          charge: r.service_charge ?? "",
          doorNo: r.user_info?.door_no ?? "",
          street: r.user_info?.street_name ?? "",
        }))
        // Show the most recently created booking first.
        .sort((a, b) => {
          const ta = new Date(a.raw?.createdAt ?? 0).getTime();
          const tb = new Date(b.raw?.createdAt ?? 0).getTime();
          return tb - ta;
        });
      setUpcomingBookings(mapped);
    } catch (e) {
      console.error(e);
      // API error toast shown by interceptor
    } finally {
      setLoading(false);
    }
  }

  async function fetchPayments() {
    setLoadingPayments(true);
    try {
      const data = await getMyPayments();
      setPayments(Array.isArray(data) ? data : []);
    } catch (e) {
      console.error(e);
      // API error toast shown by interceptor
    } finally {
      setLoadingPayments(false);
      setPaymentsLoaded(true);
    }
  }

  async function handleCancelConfirm() {
    if (!selected) return;
    try {
      const loadingToast = toast.loading("Cancelling order...");
      const idParam =
        selected.orderId ?? selected.raw?.order_id ?? selected.raw?._id;
      const resp = await updateOrderStatus(idParam, "cancelled");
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

  async function handlePayNow(order: any) {
    // Backend identifier for this Fixon order (numeric order_id or Mongo _id).
    const orderRef = order?.orderId ?? order?.raw?.order_id ?? order?.raw?._id;
    if (!orderRef) {
      toast.error("Could not determine the order to pay for");
      return;
    }

    setPaying(true);
    const loadingId = toast.loading("Opening payment gateway...");

    try {
      // Step 1: load the checkout SDK and create a server-side Razorpay order
      // in parallel. The backend is the source of truth for the amount.
      const amountHint = Number(order?.charge ?? order?.raw?.service_charge ?? 0);
      const [ok, payment] = await Promise.all([
        loadRazorpayScript(),
        createPaymentOrder(orderRef, amountHint > 0 ? amountHint : undefined),
      ]);

      if (!ok) {
        toast.dismiss(loadingId);
        setPaying(false);
        toast.error("Failed to load payment gateway. Please try again.");
        return;
      }
      toast.dismiss(loadingId);

      const options: any = {
        // Prefer the key returned by the backend; fall back to the env key.
        key: payment?.key_id || RAZORPAY_KEY_ID,
        order_id: payment.razorpay_order_id,
        amount: payment.amount, // already in paise from the backend
        currency: payment.currency || "INR",
        name: "Fixon",
        description: `Payment for ${order?.service ?? "service"} · Order ${order?.id ?? ""}`,
        // Razorpay renders this inside its own iframe, so it must be an
        // absolute URL — a relative path would resolve against razorpay.com.
        image:
          typeof window !== "undefined"
            ? `${window.location.origin}/fixon.jpeg`
            : "/fixon.jpeg",
        prefill: {
          name:
            payment?.prefill?.name ??
            customer?.username ??
            customer?.name ??
            "",
          email: payment?.prefill?.email ?? customer?.email ?? "",
          contact: payment?.prefill?.contact ?? customer?.mobile ?? "",
        },
        notes: payment?.notes ?? {
          order_id: String(orderRef),
        },
        theme: { color: "#C62828" },
        // Disable Razorpay's built-in retry screen so a failed payment closes
        // the checkout immediately (and fires payment.failed) instead of
        // getting stuck on the "Payment could not be completed" retry view.
        retry: { enabled: false },
        // Step 3: verify the signature server-side before trusting success.
        handler: async function (response: any) {
          const verifyId = toast.loading("Verifying payment...");
          try {
            await verifyPayment({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
            });
            toast.dismiss(verifyId);
            toast.success("Payment successful");
            setPaying(false);
            // Let the user see the success state briefly, then close the
            // booking modal and refresh so the "Paid" status is reflected.
            setTimeout(() => {
              setSelected(null);
              fetchBookings();
            }, 2500);
          } catch (e) {
            toast.dismiss(verifyId);
            // verify error toast is shown by the axios interceptor
            console.error(e);
            setPaying(false);
          }
        },
        modal: {
          ondismiss: function () {
            setPaying(false);
          },
        },
      };

      // Step 2: open the checkout with the server-created order.
      const rzp = new (window as any).Razorpay(options);
      rzp.on("payment.failed", function () {
        toast.error("Payment failed. Please try again.");
        setPaying(false);
        // With retry disabled the checkout closes itself; ensure it's gone.
        setTimeout(() => {
          try {
            rzp.close();
          } catch (_) {
            /* checkout may already be closed */
          }
        }, 1500);
      });
      rzp.open();
    } catch (e) {
      console.error(e);
      toast.dismiss(loadingId);
      setPaying(false);
      // create-order error toast is shown by the axios interceptor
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
      <div className="bg-fixon-gradient text-white py-3 px-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center gap-4">
          <div className="flex items-center gap-4">
            {/* Breadcrumb-style back link */}
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-white/80 hover:text-white text-sm font-medium transition-colors group"
            >
              <ChevronLeft
                size={16}
                className="transition-transform duration-200 group-hover:-translate-x-0.5"
              />
              Back to Home
            </Link>
            <span className="h-6 w-px bg-white/20" />
            <div>
              <Link
                href="/"
                className="text-xl font-bold hover:opacity-80 transition-opacity cursor-pointer leading-tight"
              >
                Fixon
              </Link>
              <p className="text-white/80 text-xs">Dashboard</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="p-2 hover:bg-white/10 rounded-lg transition-colors"
          >
            <LogOut size={22} />
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto py-8 px-4">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Profile card */}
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

              {/* Quick Actions */}
              <div className="mt-6 pt-6 border-t border-gray-100 space-y-3">
                <p className="text-xs font-semibold uppercase tracking-wide text-gray-400 mb-1">
                  Quick Actions
                </p>
                <Link
                  href="/#services"
                  className="flex items-center gap-3 p-3 rounded-xl hover:bg-fixon-orange/5 border border-transparent hover:border-fixon-orange/20 transition-all group"
                >
                  <div className="w-10 h-10 shrink-0 bg-fixon-gradient rounded-lg flex items-center justify-center group-hover:scale-105 transition-transform">
                    <Calendar className="text-white" size={20} />
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-semibold text-sm text-gray-800">
                      Book Service
                    </h4>
                    <p className="text-xs text-gray-500 truncate">
                      Schedule a new service
                    </p>
                  </div>
                </Link>

                <div className="flex items-center gap-3 p-3 rounded-xl hover:bg-green-50 border border-transparent hover:border-green-100 transition-all cursor-pointer group">
                  <div className="w-10 h-10 shrink-0 bg-green-500 rounded-lg flex items-center justify-center group-hover:scale-105 transition-transform">
                    <Clock className="text-white" size={20} />
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-semibold text-sm text-gray-800">
                      Track Service
                    </h4>
                    <p className="text-xs text-gray-500 truncate">
                      View live technician location
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 rounded-xl hover:bg-purple-50 border border-transparent hover:border-purple-100 transition-all cursor-pointer group">
                  <div className="w-10 h-10 shrink-0 bg-purple-500 rounded-lg flex items-center justify-center group-hover:scale-105 transition-transform">
                    <User className="text-white" size={20} />
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-semibold text-sm text-gray-800">
                      Help &amp; Support
                    </h4>
                    <p className="text-xs text-gray-500 truncate">
                      Contact customer care
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3 space-y-6">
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

              {/* Status Tabs */}
              {!loading && upcomingBookings.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-6 border-b border-gray-100 pb-4">
                  {statusTabs.map((tab) => (
                    <button
                      key={tab.key}
                      onClick={() => setActiveTab(tab.key)}
                      className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold capitalize transition-all ${
                        activeTab === tab.key
                          ? "bg-fixon-gradient text-white shadow-fixon-glow"
                          : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                      }`}
                    >
                      {tab.label}
                      <span
                        className={`inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full text-xs font-bold ${
                          activeTab === tab.key
                            ? "bg-white/25 text-white"
                            : "bg-white text-gray-500"
                        }`}
                      >
                        {tab.count}
                      </span>
                    </button>
                  ))}
                </div>
              )}

              {loading && <Loader text="Loading bookings..." />}
              {!loading && filteredBookings.length === 0 && (
                <div className="text-center py-12 text-gray-500">
                  {upcomingBookings.length === 0
                    ? "No upcoming bookings yet."
                    : search
                      ? `No bookings match "${search}".`
                      : "No bookings in this status."}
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
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3 className="text-xl font-bold text-gray-800">
                            {booking.service}
                          </h3>
                          <span className="px-2 py-0.5 rounded-md bg-fixon-orange/10 text-fixon-orange text-xs font-semibold">
                            Order {booking.id}
                          </span>
                        </div>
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
                      {normalizeStatus(booking.paymentStatus) === "paid" ? (
                        normalizeStatus(booking.status) === "completed" && (
                          <span className="px-4 py-2 bg-green-50 text-green-700 border border-green-200 rounded-lg font-medium flex items-center gap-1.5">
                            <IndianRupee size={16} />
                            Paid
                          </span>
                        )
                      ) : Number(booking.raw?.invoice_generated) === 1 &&
                        normalizeStatus(booking.status) !== "cancelled" ? (
                        <button
                          disabled={paying}
                          onClick={() => handlePayNow(booking)}
                          className="px-4 py-2 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition-all flex items-center gap-1.5 disabled:opacity-60 disabled:cursor-not-allowed"
                        >
                          <IndianRupee size={16} />
                          {paying ? "Processing..." : "Pay Now"}
                        </button>
                      ) : null}
                      {!["cancelled", "completed"].includes(
                        normalizeStatus(booking.status),
                      ) && (
                        <button
                          onClick={() => {
                            setSelected(booking);
                            setConfirmCancel(true);
                          }}
                          className="px-4 py-2 border-2 border-red-500 text-red-500 rounded-lg font-medium hover:bg-red-50 transition-all"
                        >
                          Cancel
                        </button>
                      )}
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

                {selected.charge && selected.raw?.invoice_generated !== 1 && (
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

              {/* Itemized bill — shown once the technician generates the invoice */}
              {selected.raw?.invoice_generated === 1 &&
                (() => {
                  const raw = selected.raw;
                  const inr = (n: any) =>
                    `₹${Number(n || 0).toLocaleString("en-IN")}`;
                  const serviceCharge = Number(raw.service_charge || 0);
                  const parts: any[] = (raw.order_parts_list || []).flatMap(
                    (g: any) => g.parts_details || [],
                  );
                  const labour: any[] = raw.order_labour || [];
                  const partsTotal = parts.reduce(
                    (s, p) =>
                      s + Number(p.total ?? Number(p.price) * Number(p.quantity)),
                    0,
                  );
                  const labourTotal = labour.reduce(
                    (s, l) => s + Number(l.total ?? l.price ?? 0),
                    0,
                  );
                  const grand = Number(
                    raw.order_grand_total ??
                      serviceCharge + partsTotal + labourTotal,
                  );

                  const Row = ({
                    label,
                    sub,
                    value,
                  }: {
                    label: string;
                    sub?: string;
                    value: string;
                  }) => (
                    <div className="flex items-start justify-between gap-3 py-2">
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-gray-800 truncate">
                          {label}
                        </p>
                        {sub && (
                          <p className="text-xs text-gray-500 truncate">{sub}</p>
                        )}
                      </div>
                      <p className="text-sm font-semibold text-gray-800 whitespace-nowrap">
                        {value}
                      </p>
                    </div>
                  );

                  return (
                    <div className="mt-4 rounded-xl border border-gray-100 overflow-hidden">
                      <div className="flex items-center gap-2 bg-gray-50 px-4 py-3 border-b border-gray-100">
                        <IndianRupee className="text-fixon-orange" size={18} />
                        <p className="text-sm font-bold text-gray-800">
                          Bill Details
                        </p>
                      </div>

                      <div className="px-4 divide-y divide-gray-100">
                        <Row label="Service Charge" value={inr(serviceCharge)} />

                        {parts.length > 0 && (
                          <div className="py-2">
                            <p className="text-xs font-semibold uppercase tracking-wide text-gray-400 mb-1">
                              Parts
                            </p>
                            {parts.map((p, i) => (
                              <Row
                                key={i}
                                label={`${p.part_name}${
                                  Number(p.quantity) > 1
                                    ? ` × ${p.quantity}`
                                    : ""
                                }`}
                                sub={p.description}
                                value={inr(
                                  p.total ??
                                    Number(p.price) * Number(p.quantity),
                                )}
                              />
                            ))}
                          </div>
                        )}

                        {labour.length > 0 && (
                          <div className="py-2">
                            <p className="text-xs font-semibold uppercase tracking-wide text-gray-400 mb-1">
                              Labour
                            </p>
                            {labour.map((l, i) => (
                              <Row
                                key={i}
                                label={l.name ?? l.labour_name ?? "Labour"}
                                sub={l.description}
                                value={inr(l.total ?? l.price)}
                              />
                            ))}
                          </div>
                        )}
                      </div>

                      <div className="flex items-center justify-between px-4 py-3 bg-fixon-orange/5 border-t border-gray-100">
                        <p className="text-base font-bold text-gray-800">
                          Grand Total
                        </p>
                        <p className="text-lg font-extrabold text-fixon-orange">
                          {inr(grand)}
                        </p>
                      </div>
                    </div>
                  );
                })()}

              {/* Visiting charges notice — shown only when the service type
                  actually carries a visiting charge from the API, and hidden
                  for terminal orders / once the invoice (with final charges)
                  has been generated */}
              {Number(selected.raw?.invoice_generated) !== 1 &&
                !["cancelled", "completed"].includes(
                  normalizeStatus(selected.status),
                ) &&
                (() => {
                  const vcRaw =
                    selected.raw?.serviceTypeDetails?.[0]?.visiting_charge;
                  const vc = Number(vcRaw);
                  // Only render when the API returned a real, positive charge.
                  if (vcRaw == null || vcRaw === "" || Number.isNaN(vc) || vc <= 0)
                    return null;
                  return (
                    <div className="mt-4 rounded-xl border border-fixon-orange/30 bg-fixon-orange/5 p-4">
                      <div className="flex items-center justify-between mb-1">
                        <p className="flex items-center gap-2 text-sm font-bold text-fixon-orange">
                          <Info size={16} /> Visiting Charges Applicable
                        </p>
                        <span className="flex items-center text-base font-extrabold text-fixon-orange">
                          <IndianRupee size={15} />
                          {vc.toLocaleString("en-IN")}
                        </span>
                      </div>
                      <p className="text-xs text-gray-600 leading-relaxed">
                        Visiting charges will be paid to the technician if the
                        service is no longer required after technician arrival.
                      </p>
                    </div>
                  );
                })()}

              {/* Actions */}
              {(() => {
                const isAccepted =
                  (selected.status || "").toLowerCase() === "accepted";
                const status = normalizeStatus(selected.status);
                const isTerminal =
                  status === "cancelled" || status === "completed";
                const invoiceLink =
                  selected.raw?.order_link || selected.raw?.invoice_link;
                const isPaid =
                  normalizeStatus(selected.paymentStatus) === "paid";
                const invoiceGenerated =
                  Number(selected.raw?.invoice_generated) === 1;
                // Payment is possible once the technician has generated the
                // invoice (final amount is known) and the order isn't paid or
                // cancelled yet — independent of accepted/completed status.
                const canPay =
                  !isPaid && invoiceGenerated && status !== "cancelled";

                if (confirmCancel) {
                  return (
                    <div className="mt-6 p-4 border border-red-200 rounded-xl bg-red-50">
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
                  );
                }

                return (
                  <div className="mt-6 flex gap-3">
                    {canPay && (
                      <button
                        disabled={paying}
                        onClick={() => handlePayNow(selected)}
                        className="flex-1 px-4 py-3 bg-green-600 text-white rounded-xl font-semibold hover:bg-green-700 transition-all flex items-center justify-center gap-1.5 disabled:opacity-60 disabled:cursor-not-allowed"
                      >
                        <IndianRupee size={18} />
                        {paying ? "Processing..." : "Pay Now"}
                      </button>
                    )}
                    <button
                      disabled={!invoiceGenerated || !invoiceLink}
                      onClick={() => {
                        if (invoiceLink) window.open(invoiceLink, "_blank");
                        else toast("Invoice not available");
                      }}
                      className="flex-1 px-4 py-3 bg-fixon-gradient text-white rounded-xl font-semibold hover:shadow-fixon-glow transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:shadow-none"
                    >
                      View Invoice
                    </button>
                    {paymentsForOrder(selected).length > 0 && (
                      <button
                        onClick={() => setHistoryOrder(selected)}
                        className="flex-1 px-4 py-3 border-2 border-fixon-orange text-fixon-orange rounded-xl font-semibold hover:bg-fixon-orange/5 transition-all flex items-center justify-center gap-1.5"
                      >
                        <IndianRupee size={18} />
                        Order History
                      </button>
                    )}
                    {!isTerminal && (
                      <button
                        disabled={isAccepted}
                        onClick={() => setConfirmCancel(true)}
                        className="px-4 py-3 border-2 border-red-500 text-red-500 rounded-xl font-semibold hover:bg-red-50 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-transparent"
                      >
                        Cancel Order
                      </button>
                    )}
                  </div>
                );
              })()}
            </div>
          </div>
        </div>
      )}

      {/* Per-booking Order History Modal */}
      {historyOrder && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/60"
            onClick={() => setHistoryOrder(null)}
          />
          <div className="relative bg-white rounded-2xl shadow-2xl max-w-2xl w-full z-10 overflow-hidden max-h-[90vh] flex flex-col">
            {/* Header */}
            <div className="bg-fixon-gradient text-white p-6 relative">
              <button
                onClick={() => setHistoryOrder(null)}
                className="absolute top-4 right-4 p-2 rounded-lg hover:bg-white/20 transition-colors"
                aria-label="Close"
              >
                <X size={20} />
              </button>
              <div className="flex items-center gap-2">
                <IndianRupee size={24} />
                <h3 className="text-2xl font-bold">Order History</h3>
              </div>
              <p className="text-sm text-white/80 mt-1">
                {historyOrder.service} · Order {historyOrder.id}
              </p>
            </div>

            {/* Body */}
            <div className="p-6 overflow-y-auto">
              {(() => {
                const orderPayments = paymentsForOrder(historyOrder);
                if (loadingPayments && !paymentsLoaded) {
                  return (
                    <div className="py-12">
                      <Loader />
                    </div>
                  );
                }
                if (orderPayments.length === 0) {
                  return (
                    <div className="py-12 text-center text-gray-500">
                      <CreditCard
                        className="mx-auto mb-3 text-gray-300"
                        size={40}
                      />
                      <p className="text-sm">
                        No payment history for this order yet.
                      </p>
                    </div>
                  );
                }
                return (
                  <div className="space-y-3">
                    {orderPayments.map((p) => (
                      <PaymentCard
                        key={p._id || p.razorpay_payment_id}
                        p={p}
                      />
                    ))}
                  </div>
                );
              })()}
            </div>
          </div>
        </div>
      )}

      {/* Confirm cancel dialog omitted if not open */}
    </div>
  );
}
