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
import {
  getCustomerOrders,
  getCustomerDetails,
  updateCustomer,
  uploadFile,
} from "@/lib/api";
import { toTitleCase } from "@/lib/status";
import Loader from "@/components/Loader";
import { useEffect } from "react";
import { useRef } from "react";
import toast from "react-hot-toast";

// The backend may hand back the mobile with a country code ("+919502219119").
// The form only ever deals in the bare 10-digit number, so strip everything
// else and keep the last 10 digits.
const toTenDigits = (value: unknown) =>
  String(value ?? "")
    .replace(/\D/g, "")
    .slice(-10);

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState("profile");
  const [isEditing, setIsEditing] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<any>(null);
  const [profileData, setProfileData] = useState<any>({
    name: "",
    email: "",
    phone: "",
    address: "",
    pincode: "",
    profile_pic: "",
    joinDate: "",
  });
  const fileRef = useRef<HTMLInputElement | null>(null);
  const addressInputRef = useRef<HTMLInputElement | null>(null);

  const [workOrders, setWorkOrders] = useState<any[]>([]);
  const [allOrders, setAllOrders] = useState<any[]>([]);
  const [totalOrdersCount, setTotalOrdersCount] = useState(0);
  const [cancelledCount, setCancelledCount] = useState(0);
  const [completedCount, setCompletedCount] = useState(0);
  const [loadingOrders, setLoadingOrders] = useState(false);

  useEffect(() => {
    if (activeTab !== "orders") return;
    fetchAndSetOrders();
  }, [activeTab]);

  // Fetch orders on mount so counts are visible immediately
  useEffect(() => {
    fetchAndSetOrders();
  }, []);

  // shared loader for orders
  async function fetchAndSetOrders() {
    setLoadingOrders(true);
    try {
      const resp = await getCustomerOrders();
      const records = resp?.data?.records ?? resp?.records ?? resp?.data ?? [];
      const mapped = (records as any[]).map((r) => {
        const partsArr: string[] = [];
        (r.order_parts_list || []).forEach((grp: any) => {
          (grp.parts_details || []).forEach((p: any) => {
            partsArr.push(`${p.part_name} x${p.quantity} - ₹${p.total}`);
          });
        });
        return {
          id: r.order_id ? `#${r.order_id}` : r._id,
          orderId: r.order_id,
          service: r.service_name,
          date:
            r.service_date ||
            (r.createdAt ? new Date(r.createdAt).toLocaleDateString() : ""),
          status: toTitleCase(r.order_status),
          technician: r.technicianDetails?.name ?? "",
          amount: `₹${r.order_grand_total ?? r.order_total ?? r.service_charge ?? 0}`,
          description: r.order_reason || "",
          details: {
            startTime: r.service_time || "",
            endTime: "",
            duration: r.duration || "",
            parts: partsArr,
            laborCost: r.technician_amount
              ? `₹${r.technician_amount}`
              : r.order_total
                ? `₹${r.order_total}`
                : "₹0",
            partsCost: r.order_total ? `₹${r.order_total}` : "₹0",
          },
          raw: r,
        };
      });
      console.log("mapped", mapped);
      setAllOrders(mapped);
      setTotalOrdersCount(mapped.length);
      // const cancelled = mapped.filter((o) => o.status === "Cancelled");
      // const canceled = mapped.filter((o) => o.status === "canceled");
      const cancelledCount = mapped.filter(
        (o) =>
          o.status?.toLowerCase() === "cancelled" ||
          o.status?.toLowerCase() === "canceled",
      ).length;
      const completed = mapped.filter((o) => o.status === "Completed");
      setCancelledCount(cancelledCount);
      setCompletedCount(completed.length);
      // Only show Completed and Cancelled orders in orders tab
      const filtered = mapped.filter(
        (o) =>
          o.status === "Completed" ||
          o.status === "Cancelled" ||
          o.status === "Canceled",
      );
      setWorkOrders(filtered);
    } catch (err: any) {
      console.error(err);
      // API error toast shown by interceptor
    } finally {
      setLoadingOrders(false);
    }
  }

  // Fetch profile details on mount
  useEffect(() => {
    let mounted = true;
    const load = async () => {
      try {
        const raw = await getCustomerDetails();
        console.log("getCustomerDetails raw:", raw);
        if (!mounted) return;
        // Normalize response: API may return object or array (with customer at index 0)
        let data: any = raw;
        if (Array.isArray(raw)) data = raw[0] ?? {};
        else if (raw?.data && Array.isArray(raw.data)) data = raw.data[0] ?? {};
        // API shape may vary; try common paths
        const u = data?.customer ?? data ?? {};
        setProfileData((prev: any) => ({
          ...prev,
          name: u.username ?? u.name ?? prev.name,
          email: u.email ?? prev.email,
          phone: toTenDigits(u.mobile ?? u.phone) || prev.phone,
          address: u.address ?? prev.address,
          pincode: u.pincode ?? u.pin ?? prev.pincode,
          profile_pic: u.profile_pic ?? u.profile_picture ?? prev.profile_pic,
          joinDate: u.createdAt
            ? new Date(u.createdAt).toLocaleDateString()
            : prev.joinDate,
        }));
      } catch (e) {
        // API error toast shown by interceptor
      }
    };
    load();
    return () => {
      mounted = false;
    };
  }, []);

  // Initialize Google Places Autocomplete for address when editing
  useEffect(() => {
    if (!isEditing) return;
    let mounted = true;
    const key = "AIzaSyBhXIILVsHoo0FDym93WcZkryavuEOXJv0";
    const src = `https://maps.googleapis.com/maps/api/js?key=${key}&libraries=places`;

    function initAutocomplete() {
      if (!mounted) return;
      try {
        // @ts-ignore
        const google = (window as any).google;
        if (!google || !addressInputRef.current) return;
        // @ts-ignore
        const ac = new google.maps.places.Autocomplete(
          addressInputRef.current,
          {
            types: ["geocode"],
            fields: ["address_components", "formatted_address", "geometry"],
          },
        );
        ac.addListener("place_changed", () => {
          const place = ac.getPlace();
          if (!place) return;
          const formatted = place.formatted_address || "";
          const comp: any[] = place.address_components || [];
          let pincode = "";
          for (const c of comp) {
            if (c.types.includes("postal_code")) pincode = c.long_name;
          }
          const lat = place.geometry?.location?.lat?.() ?? null;
          const lng = place.geometry?.location?.lng?.() ?? null;
          setProfileData((p: any) => ({
            ...p,
            address: formatted,
            pincode: pincode || p.pincode,
            lat: lat ? String(lat) : p.lat,
            lng: lng ? String(lng) : p.lng,
          }));
        });
      } catch (e) {
        // ignore
      }
    }

    if (typeof window !== "undefined" && !(window as any).google) {
      const existing = document.querySelector(`script[src="${src}"]`);
      if (!existing) {
        const s = document.createElement("script");
        s.src = src;
        s.async = true;
        s.defer = true;
        s.onload = initAutocomplete;
        document.head.appendChild(s);
      } else {
        initAutocomplete();
      }
    } else {
      initAutocomplete();
    }

    return () => {
      mounted = false;
    };
  }, [isEditing]);

  const handleSave = () => {
    // Validate mobile
    const mobile = toTenDigits(profileData.phone);
    if (profileData.phone && mobile.length !== 10) {
      toast.error("Mobile number must be exactly 10 digits");
      return;
    }
    // Validate email
    if (profileData.email) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(profileData.email)) {
        toast.error("Please enter a valid email address");
        return;
      }
    }
    // Save profile to backend
    (async () => {
      const loadingId = toast.loading("Updating profile...");
      try {
        const payload = {
          username: profileData.name,
          email: profileData.email,
          mobile,
          address: profileData.address,
          pincode: profileData.pincode ?? profileData.pin ?? "",
          profile_pic: profileData.profile_pic ?? "",
        };
        const resp = await updateCustomer(payload);
        // resp may contain updated customer; if so update local state
        const updated = resp?.data ?? resp?.customer ?? resp ?? {};
        const nextName = updated.username ?? updated.name ?? profileData.name;
        const nextEmail = updated.email ?? profileData.email;
        setProfileData((p: any) => ({
          ...p,
          ...{
            name: nextName,
            email: nextEmail,
            phone: toTenDigits(updated.mobile) || mobile || p.phone,
            address: updated.address ?? p.address,
            pincode: updated.pincode ?? p.pincode,
            profile_pic: updated.profile_pic ?? p.profile_pic,
          },
        }));
        // Keep the navbar/header in sync with the updated name & email
        // without requiring a logout/login cycle.
        try {
          sessionStorage.setItem(
            "fixon_user",
            JSON.stringify({ name: nextName, email: nextEmail }),
          );
          window.dispatchEvent(new Event("fixon-user-updated"));
        } catch {}
        setIsEditing(false);
        toast.dismiss(loadingId);
        toast.success("Profile updated successfully");
      } catch (e: any) {
        console.error(e);
        toast.dismiss(loadingId);
        // API error toast shown by interceptor
      }
    })();
  };

  const triggerFileSelect = () => {
    fileRef.current?.click();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    const loadingId = toast.loading("Uploading image...");
    try {
      const resp = await uploadFile(f as File);
      // response shape: { data: [ { filepath: "..." } ], message: "..." }
      const fp =
        resp?.data?.[0]?.filepath ??
        resp?.data?.filepath ??
        resp?.filepath ??
        null;
      if (!fp) {
        toast.dismiss(loadingId);
        toast.error("Upload finished but no file returned");
        return;
      }
      // Persist the new photo using the same profile-update API so it is
      // saved without needing to open Edit Profile.
      toast.loading("Saving photo...", { id: loadingId });
      const payload = {
        username: profileData.name,
        email: profileData.email,
        mobile: toTenDigits(profileData.phone),
        address: profileData.address,
        pincode: profileData.pincode ?? profileData.pin ?? "",
        profile_pic: fp,
      };
      const updateResp = await updateCustomer(payload);
      const updated = updateResp?.data ?? updateResp?.customer ?? updateResp ?? {};
      setProfileData((p: any) => ({
        ...p,
        profile_pic: updated.profile_pic ?? fp,
      }));
      toast.dismiss(loadingId);
      toast.success("Profile photo updated");
    } catch (err) {
      console.error(err);
      toast.dismiss(loadingId);
      // API error toast shown by interceptor
    }
  };

  const handleChange = (field: string, value: string) => {
    setProfileData({ ...profileData, [field]: value });
  };

  const handleDownloadInvoice = (order: any) => {
    const link = order?.raw?.order_link;
    if (link) {
      try {
        window.open(link, "_blank");
        toast("Invoice link opened in a new tab.");
      } catch (e) {
        toast("Invoice link opened in a new tab.");
      }
    } else {
      toast("Invoice not available for this order.");
    }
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
      <div className="bg-fixon-gradient text-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-5">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <Link
                href="/"
                className="p-2 hover:bg-white/15 rounded-lg transition-colors shrink-0"
                aria-label="Go back"
              >
                <ArrowLeft size={22} className="text-white" />
              </Link>
              <div className="min-w-0">
                <h1 className="text-xl sm:text-2xl md:text-3xl font-bold truncate">
                  My Profile
                </h1>
                <p className="text-white/80 text-xs sm:text-sm truncate">
                  Manage your profile
                </p>
              </div>
            </div>
            <Link
              href="/"
              className="flex items-center gap-2 shrink-0 hover:opacity-90 transition-opacity"
            >
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg overflow-hidden ring-2 ring-white/30 shadow-sm">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/fixon.jpeg"
                  alt="Fixon"
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="hidden sm:block font-bold text-lg">Fixon</span>
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {loadingOrders && <Loader text="Loading orders..." />}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Left Sidebar - Profile Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:col-span-1"
          >
            <div className="bg-white rounded-2xl shadow-fixon-card p-8 text-center sticky top-8">
              <div className="relative inline-block mb-6">
                <div className="w-32 h-32 bg-fixon-gradient rounded-full flex items-center justify-center mx-auto overflow-hidden">
                  {profileData.profile_pic ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={profileData.profile_pic}
                      alt="profile"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="text-white font-bold text-4xl">
                      {profileData.name
                        ? profileData.name
                            .split(" ")
                            .map((n: string) => n[0])
                            .join("")
                            .toUpperCase()
                        : "U"}
                    </span>
                  )}
                </div>
                <button
                  onClick={triggerFileSelect}
                  className="absolute bottom-0 right-0 p-3 bg-white rounded-full shadow-lg hover:shadow-xl transition-all border-2 border-gray-100"
                >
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
                <div className="p-4 bg-fixon-primary/5 rounded-xl">
                  <p className="text-3xl font-bold gradient-text">
                    {totalOrdersCount}
                  </p>
                  <p className="text-sm text-gray-600">Total Orders</p>
                </div>
                <div className="p-4 bg-fixon-primary/5 rounded-xl">
                  <div className="flex gap-6 justify-center">
                    <div className="text-center">
                      <p className="text-2xl font-bold gradient-text">
                        {completedCount}
                      </p>
                      <p className="text-sm text-gray-600">Completed</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold gradient-text">
                        {cancelledCount}
                      </p>
                      <p className="text-sm text-gray-600">Cancelled</p>
                    </div>
                  </div>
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
                {/* Work Orders tab temporarily hidden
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
                */}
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
                              handleChange(
                                "phone",
                                e.target.value.replace(/\D/g, "").slice(0, 10),
                              )
                            }
                            inputMode="numeric"
                            maxLength={10}
                            placeholder="10-digit mobile number"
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
                          <div className="space-y-3">
                            <input
                              ref={addressInputRef}
                              type="text"
                              value={profileData.address}
                              onChange={(e) =>
                                handleChange("address", e.target.value)
                              }
                              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-fixon-orange focus:ring-4 focus:ring-fixon-orange/10 outline-none transition-all"
                            />
                            <input
                              type="text"
                              value={profileData.pincode ?? ""}
                              onChange={(e) =>
                                handleChange("pincode", e.target.value)
                              }
                              placeholder="Pincode"
                              className="w-40 px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-fixon-orange focus:ring-4 focus:ring-fixon-orange/10 outline-none transition-all"
                            />
                          </div>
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
                                {order.technician || "No technician assigned"}
                              </p>
                            </div>
                          </div>

                          <div className="flex flex-wrap gap-3">
                            <button
                              onClick={() => setSelectedOrder(order)}
                              className="flex items-center gap-2 px-4 py-2 border-2 border-fixon-orange text-fixon-red rounded-lg hover:bg-fixon-primary/5 transition-all font-medium"
                            >
                              <Eye size={18} />
                              View Details
                            </button>
                            {order.status === "Completed" && (
                              <button
                                onClick={() => handleDownloadInvoice(order)}
                                disabled={Number(order.raw?.invoice_generated) !== 1}
                                title={
                                  Number(order.raw?.invoice_generated) !== 1
                                    ? "Invoice not generated yet"
                                    : undefined
                                }
                                className="flex items-center gap-2 px-4 py-2 bg-fixon-gradient text-white rounded-lg hover:shadow-fixon-glow transition-all font-medium disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:shadow-none"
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

                    <div className="grid grid-cols-1 gap-4">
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
                          {selectedOrder.technician || "No technician assigned"}
                        </p>
                      </div>

                      <div>
                        <h3 className="text-sm font-medium text-gray-500 mb-1">
                          Address
                        </h3>
                        <p className="text-gray-800 font-semibold">
                          {(() => {
                            const u = selectedOrder.raw?.user_info || {};
                            const parts = [
                              u.address,
                              u.door_no,
                              u.street_name,
                              u.landmark,
                            ].filter(Boolean);
                            return parts.length
                              ? parts.join(", ")
                              : "Address not available";
                          })()}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Parts Removed per request */}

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
                    <div className="mt-6 flex flex-col gap-2">
                      <button
                        onClick={() => handleDownloadInvoice(selectedOrder)}
                        disabled={
                          Number(selectedOrder.raw?.invoice_generated) !== 1
                        }
                        className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-fixon-gradient text-white rounded-xl font-semibold hover:shadow-fixon-glow transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:shadow-none"
                      >
                        <Download size={20} />
                        Download Invoice
                      </button>
                      {Number(selectedOrder.raw?.invoice_generated) !== 1 && (
                        <p className="text-xs text-gray-500 text-center">
                          Invoice not generated yet.
                        </p>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
      <input
        ref={fileRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
      />
    </div>
  );
}
