"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import {
  ArrowLeft,
  Calendar,
  Clock,
  MapPin,
  User,
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  Phone,
  Mail,
  Lock,
  Eye,
  EyeOff,
  IndianRupee,
  Shield,
  Loader2,
} from "lucide-react";
import { getCustomerDetails, createOrder, login, signup } from "@/lib/api";

interface BookingSelection {
  service: string;
  serviceSlug: string;
  serviceColor: string;
  machineType: string;
  machineSlug: string;
  machineIcon: string;
  serviceTypeName: string;
  serviceTypePrice: number;
  serviceTypeDescription: string;
  serviceTypeDuration: string;
  selectedDate?: string; // ISO string — pre-filled from service page
  selectedTime?: string; // e.g. "10:00 AM"
}

interface UserData {
  name: string;
  email: string;
  phone?: string;
  profile_pic?: string;
}

const TIME_SLOTS = [
  "8:00 AM – 10:00 AM",
  "10:00 AM – 12:00 PM",
  "12:00 PM – 2:00 PM",
  "2:00 PM – 4:00 PM",
  "4:00 PM – 6:00 PM",
  "6:00 PM – 8:00 PM",
];

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];
const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

// ─── Mini Calendar ─────────────────────────────────────────────────────────
function CalendarPicker({
  selectedDate,
  onSelect,
}: {
  selectedDate: Date | null;
  onSelect: (d: Date) => void;
}) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());

  const firstDay = new Date(viewYear, viewMonth, 1).getDay();
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();

  const prevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else setViewMonth((m) => m - 1);
  };
  const nextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else setViewMonth((m) => m + 1);
  };

  const cells: (number | null)[] = [
    ...Array(firstDay).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];
  while (cells.length % 7 !== 0) cells.push(null);

  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-4 select-none">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={prevMonth}
          className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
        >
          <ChevronLeft size={18} />
        </button>
        <span className="font-bold text-gray-800">
          {MONTHS[viewMonth]} {viewYear}
        </span>
        <button
          onClick={nextMonth}
          className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
        >
          <ChevronRight size={18} />
        </button>
      </div>

      {/* Day headers */}
      <div className="grid grid-cols-7 mb-2">
        {DAYS.map((d) => (
          <div
            key={d}
            className="text-center text-xs font-semibold text-gray-400 py-1"
          >
            {d}
          </div>
        ))}
      </div>

      {/* Date cells */}
      <div className="grid grid-cols-7 gap-y-1">
        {cells.map((day, idx) => {
          if (!day) return <div key={idx} />;
          const date = new Date(viewYear, viewMonth, day);
          date.setHours(0, 0, 0, 0);
          const isPast = date < today;
          const isSelected =
            selectedDate &&
            selectedDate.getFullYear() === viewYear &&
            selectedDate.getMonth() === viewMonth &&
            selectedDate.getDate() === day;
          const isToday =
            today.getFullYear() === viewYear &&
            today.getMonth() === viewMonth &&
            today.getDate() === day;

          return (
            <button
              key={idx}
              disabled={isPast}
              onClick={() => onSelect(new Date(viewYear, viewMonth, day))}
              className={`
                h-9 w-full rounded-full text-sm font-medium transition-all
                ${isPast ? "text-gray-300 cursor-not-allowed" : "hover:bg-fixon-orange/10 cursor-pointer"}
                ${isSelected ? "bg-fixon-gradient text-white shadow-fixon-glow hover:bg-none" : ""}
                ${isToday && !isSelected ? "border-2 border-fixon-orange text-fixon-orange font-bold" : ""}
                ${!isSelected && !isToday && !isPast ? "text-gray-700" : ""}
              `}
            >
              {day}
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ─── Auth Form ──────────────────────────────────────────────────────────────
function AuthForm({
  onSuccess,
  showToast,
}: {
  onSuccess: (user: UserData) => void;
  showToast: (type: "success" | "error" | "info", msg: string) => void;
}) {
  const [isLogin, setIsLogin] = useState(true);
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    mobile: "",
    password: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (isLogin) {
        if (!form.mobile || !form.password) {
          showToast("error", "Please enter mobile and password");
          setLoading(false);
          return;
        }
        await login(form.mobile, form.password);
        showToast("success", "Logged in successfully");
        const details = await getCustomerDetails();
        const c = Array.isArray(details) ? details[0] : details;
        const user: UserData = {
          name: c?.username || form.mobile,
          email: c?.email || "",
          phone: c?.mobile || form.mobile,
        } as any;
        try {
          localStorage.setItem("fixon_user", JSON.stringify(user));
        } catch {}
        onSuccess(user);
      } else {
        if (!form.name || !form.mobile || !form.password) {
          showToast("error", "Please fill name, mobile and password");
          setLoading(false);
          return;
        }
        const body = {
          username: form.name,
          mobile: form.mobile,
          email: `${form.mobile}@noemail.fixon`,
          password: form.password,
        };
        await signup(body);
        showToast("success", "Account created — logged in");
        await login(form.mobile, form.password);
        const details = await getCustomerDetails();
        const c = Array.isArray(details) ? details[0] : details;
        const user: UserData = {
          name: c?.username || form.name,
          email: c?.email || "",
          phone: c?.mobile || form.mobile,
        } as any;
        try {
          localStorage.setItem("fixon_user", JSON.stringify(user));
        } catch {}
        onSuccess(user);
      }
    } catch (err: any) {
      console.error(err);
      showToast("error", err?.message || "Authentication failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-2xl border border-gray-200 overflow-hidden"
    >
      {/* Tabs */}
      <div className="flex border-b border-gray-100">
        {["Login", "Sign Up"].map((tab) => (
          <button
            key={tab}
            onClick={() => setIsLogin(tab === "Login")}
            className={`flex-1 py-4 text-sm font-semibold transition-colors ${
              (tab === "Login") === isLogin
                ? "text-fixon-orange border-b-2 border-fixon-orange"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="p-6">
        <div className="flex items-center gap-3 p-3 bg-amber-50 rounded-xl mb-5 border border-amber-100">
          <Shield size={18} className="text-amber-500 flex-shrink-0" />
          <p className="text-xs text-amber-700">
            {isLogin
              ? "Login to continue booking and manage your orders."
              : "Create a free account to book services and track orders."}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <div className="relative">
              <User
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                type="text"
                placeholder="Full Name"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full pl-9 pr-4 py-3 rounded-xl border border-gray-200 focus:border-fixon-orange focus:ring-2 focus:ring-fixon-orange/20 outline-none text-sm"
              />
            </div>
          )}
          <div className="relative">
            <Phone
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="tel"
              placeholder="Mobile Number"
              required
              value={form.mobile}
              onChange={(e) => setForm({ ...form, mobile: e.target.value })}
              className="w-full pl-9 pr-4 py-3 rounded-xl border border-gray-200 focus:border-fixon-orange focus:ring-2 focus:ring-fixon-orange/20 outline-none text-sm"
            />
          </div>
          <div className="relative">
            <Lock
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type={showPw ? "text" : "password"}
              placeholder="Password"
              required
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className="w-full pl-9 pr-10 py-3 rounded-xl border border-gray-200 focus:border-fixon-orange focus:ring-2 focus:ring-fixon-orange/20 outline-none text-sm"
            />
            <button
              type="button"
              onClick={() => setShowPw(!showPw)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-fixon-gradient text-white font-semibold rounded-xl hover:shadow-fixon-glow transition-all flex items-center justify-center gap-2"
          >
            {loading && <Loader2 size={18} className="animate-spin" />}
            {loading
              ? "Please wait…"
              : isLogin
                ? "Login & Continue"
                : "Create Account & Continue"}
          </motion.button>
        </form>
      </div>
    </motion.div>
  );
}

// ─── Address Form ───────────────────────────────────────────────────────────
function AddressForm({
  user,
  address,
  onChange,
}: {
  user: UserData;
  address: AddressData;
  onChange: (a: AddressData) => void;
}) {
  const set =
    (key: keyof AddressData) => (e: React.ChangeEvent<HTMLInputElement>) =>
      onChange({ ...address, [key]: e.target.value });
  // Google Places Autocomplete for full address
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const key = "AIzaSyBhXIILVsHoo0FDym93WcZkryavuEOXJv0";
    const src = `https://maps.googleapis.com/maps/api/js?key=${key}&libraries=places`;
    let mounted = true;
    function initAutocomplete() {
      if (!mounted) return;
      try {
        // @ts-ignore
        const google = (window as any).google;
        if (!google || !inputRef.current) return;
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        // @ts-ignore
        const ac = new google.maps.places.Autocomplete(inputRef.current, {
          types: ["geocode"],
          fields: ["address_components", "formatted_address", "geometry"],
        });
        ac.addListener("place_changed", () => {
          const place = ac.getPlace();
          if (!place) return;
          const formatted = place.formatted_address || "";
          const comp: any[] = place.address_components || [];
          let pincode = "";
          let city = "";
          let state = "";
          for (const c of comp) {
            if (c.types.includes("postal_code")) pincode = c.long_name;
            if (c.types.includes("locality") || c.types.includes("postal_town"))
              city = c.long_name;
            if (c.types.includes("administrative_area_level_1"))
              state = c.long_name;
          }
          const lat = place.geometry?.location?.lat?.() ?? null;
          const lng = place.geometry?.location?.lng?.() ?? null;
          onChange({
            ...address,
            address: formatted,
            pin: pincode || address.pin,
            city: city || address.city,
            state: state || address.state,
            lat: lat ? String(lat) : address.lat,
            lng: lng ? String(lng) : address.lng,
          });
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
  }, [inputRef.current]);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            Full Name *
          </label>
          <input
            type="text"
            value={address.name}
            onChange={set("name")}
            placeholder="Your full name"
            required
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-fixon-orange focus:ring-2 focus:ring-fixon-orange/20 outline-none text-sm"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            Mobile *
          </label>
          <input
            type="tel"
            value={address.phone}
            onChange={set("phone")}
            placeholder="10-digit mobile number"
            required
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-fixon-orange focus:ring-2 focus:ring-fixon-orange/20 outline-none text-sm"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">
          Full Address *
        </label>
        <input
          ref={inputRef}
          type="text"
          value={address.address}
          onChange={(e) => onChange({ ...address, address: e.target.value })}
          placeholder="Enter your complete address"
          required
          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-fixon-orange focus:ring-2 focus:ring-fixon-orange/20 outline-none text-sm"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            Door No
          </label>
          <input
            type="text"
            value={address.door_no}
            onChange={set("door_no")}
            placeholder="Door / Flat No"
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-fixon-orange focus:ring-2 focus:ring-fixon-orange/20 outline-none text-sm"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            Street
          </label>
          <input
            type="text"
            value={address.street}
            onChange={set("street")}
            placeholder="Street name"
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-fixon-orange focus:ring-2 focus:ring-fixon-orange/20 outline-none text-sm"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            Pincode *
          </label>
          <input
            type="text"
            value={address.pin}
            onChange={set("pin")}
            placeholder="6-digit PIN"
            maxLength={6}
            required
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-fixon-orange focus:ring-2 focus:ring-fixon-orange/20 outline-none text-sm"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">
          Landmark (Optional)
        </label>
        <input
          type="text"
          value={address.landmark}
          onChange={set("landmark")}
          placeholder="e.g. Near Inorbit Mall"
          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-fixon-orange focus:ring-2 focus:ring-fixon-orange/20 outline-none text-sm"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">
          Issue (Optional)
        </label>
        <input
          type="text"
          value={address.issue}
          onChange={(e) => onChange({ ...address, issue: e.target.value })}
          placeholder="Brief issue description"
          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-fixon-orange focus:ring-2 focus:ring-fixon-orange/20 outline-none text-sm"
        />
      </div>
    </div>
  );
}

// ─── Types ──────────────────────────────────────────────────────────────────
interface AddressData {
  name: string;
  phone: string;
  address: string; // Full address
  door_no: string;
  street: string;
  landmark: string;
  pin: string;
  city?: string;
  state?: string;
  issue?: string;
  lat?: string;
  lng?: string;
}

const emptyAddress = (): AddressData => ({
  name: "",
  phone: "",
  address: "",
  door_no: "",
  street: "",
  landmark: "",
  pin: "",
  city: "",
  state: "",
  issue: "",
  lat: "",
  lng: "",
});

// ─── Step indicator ─────────────────────────────────────────────────────────
const STEPS = [
  { id: 1, label: "Date & Time" },
  { id: 2, label: "Login" },
  { id: 3, label: "Address" },
  { id: 4, label: "Confirm" },
];

// ─── Main Page ───────────────────────────────────────────────────────────────
export default function BookPage() {
  const router = useRouter();

  const [selection, setSelection] = useState<BookingSelection | null>(null);
  const [user, setUser] = useState<UserData | null>(null);
  const [step, setStep] = useState(1); // 1=datetime, 2=auth, 3=address, 4=confirm
  const [loadingUser, setLoadingUser] = useState(true);
  // Toasts
  const [toasts, setToasts] = useState<
    { id: number; type: "success" | "error" | "info"; msg: string }[]
  >([]);
  const showToast = (type: "success" | "error" | "info", msg: string) => {
    const id = Date.now();
    setToasts((t) => [...t, { id, type, msg }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 4000);
  };

  // DateTime state
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<string>("");

  // Address state
  const [address, setAddress] = useState<AddressData>(emptyAddress());
  const [creatingOrder, setCreatingOrder] = useState(false);

  // Determine effective steps (skip step 2 if already logged in)
  // steps: 1=datetime, then if logged: 3=address, else 2=auth, 3=address, 4=confirm
  // We track logical step 1-4 but skip auth (step 2) if logged in

  useEffect(() => {
    // load selection
    const stored = localStorage.getItem("fixon_booking_selection");
    let parsed: BookingSelection | null = null;
    if (stored) {
      parsed = JSON.parse(stored) as BookingSelection;
      setSelection(parsed);
      // If date+time were pre-selected on the service page, restore them
      if (parsed.selectedDate) setSelectedDate(new Date(parsed.selectedDate));
      if (parsed.selectedTime) setSelectedSlot(parsed.selectedTime);
    }
    // load user
    const storedUser = localStorage.getItem("fixon_user");
    let loggedInUser: UserData | null = null;
    if (storedUser) {
      loggedInUser = JSON.parse(storedUser);
      setUser(loggedInUser);
      setAddress((a) => ({
        ...a,
        name: loggedInUser!.name,
        phone: loggedInUser!.phone || "",
      }));
      // fetch latest customer details from API and patch into form
      (async () => {
        try {
          const resp = await getCustomerDetails();
          if (resp && resp.length) {
            const c = resp[0];
            const username = c.username || loggedInUser!.name;
            const mobile = c.mobile || loggedInUser!.phone || "";
            const email = c.email || loggedInUser!.email || "";
            const addressStr = c.address || "";
            const pincode = c.pincode || "";
            setUser({ name: username, email, phone: mobile });
            setAddress((a) => ({
              ...a,
              name: username,
              phone: mobile,
              address: addressStr,
              pin: pincode,
            }));
            // persist minimal user info
            try {
              localStorage.setItem(
                "fixon_user",
                JSON.stringify({ name: username, email, phone: mobile }),
              );
            } catch {}
          }
        } catch (err) {
          console.error("Failed to fetch customer details", err);
        }
      })();
    }
    // Skip step 1 (datetime) if already filled in from service page
    if (parsed?.selectedDate && parsed?.selectedTime) {
      setStep(loggedInUser ? 3 : 2);
    }
    setLoadingUser(false);
  }, []);

  const handleDateTimeNext = () => {
    if (!selectedDate || !selectedSlot) return;
    if (user) {
      setStep(3); // skip auth
    } else {
      setStep(2);
    }
  };

  const handleAuthSuccess = useCallback((u: UserData) => {
    setUser(u);
    setAddress((a) => ({ ...a, name: u.name, phone: u.phone || "" }));
    setStep(3);
  }, []);

  const isAddressValid = () =>
    address.name.trim() &&
    address.phone.trim() &&
    address.address.trim() &&
    address.pin.trim().length === 6;

  const formatDate = (d: Date) =>
    d.toLocaleDateString("en-IN", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    });

  if (loadingUser) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 size={40} className="animate-spin text-fixon-orange" />
      </div>
    );
  }

  if (!selection) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <p className="text-gray-600 text-lg">No booking selection found.</p>
        <Link
          href="/"
          className="px-6 py-3 bg-fixon-gradient text-white rounded-xl font-semibold"
        >
          Browse Services
        </Link>
      </div>
    );
  }

  // Visible steps depend on auth
  const visibleSteps = user
    ? [
        { id: 1, label: "Date & Time" },
        { id: 3, label: "Address" },
        { id: 4, label: "Confirm" },
      ]
    : STEPS;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white">
      <Toasts items={toasts} />
      {/* Top Bar */}
      <div className="sticky top-0 z-40 bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <button
            onClick={() => {
              if (step === 1) router.back();
              else if (step === 2) setStep(1);
              else if (step === 3) setStep(user ? 1 : 2);
              else if (step === 4) setStep(3);
            }}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-800 transition-colors"
          >
            <ArrowLeft size={20} />
            <span className="text-sm font-medium">Back</span>
          </button>
          <Link
            href="/"
            className="flex items-center gap-2 hover:opacity-80 transition-opacity"
          >
            <div className="w-8 h-8 bg-fixon-gradient rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">F</span>
            </div>
            <span className="font-bold gradient-text text-lg">Fixon</span>
          </Link>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* ── Left column: Steps ── */}
          <div className="lg:col-span-2 space-y-6">
            {/* Progress */}
            <div className="flex items-center gap-2">
              {visibleSteps.map((s, idx) => {
                const isActive = s.id === step;
                const isDone = s.id < step;
                return (
                  <div
                    key={s.id}
                    className="flex items-center gap-2 flex-1 last:flex-none"
                  >
                    <div className="flex flex-col items-center gap-1">
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all ${
                          isDone
                            ? "bg-green-500 text-white"
                            : isActive
                              ? "bg-fixon-gradient text-white shadow-fixon-glow"
                              : "bg-gray-200 text-gray-400"
                        }`}
                      >
                        {isDone ? <CheckCircle size={16} /> : idx + 1}
                      </div>
                      <span
                        className={`text-xs font-medium ${
                          isActive
                            ? "text-fixon-orange"
                            : isDone
                              ? "text-green-600"
                              : "text-gray-400"
                        }`}
                      >
                        {s.label}
                      </span>
                    </div>
                    {idx < visibleSteps.length - 1 && (
                      <div
                        className={`h-0.5 flex-1 mb-4 rounded ${
                          isDone ? "bg-green-400" : "bg-gray-200"
                        }`}
                      />
                    )}
                  </div>
                );
              })}
            </div>

            {/* ── Step 1: Date & Time ── */}
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6"
                >
                  <div>
                    <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2 mb-1">
                      <Calendar size={22} className="text-fixon-orange" />
                      Select Date
                    </h2>
                    <p className="text-sm text-gray-500">
                      Choose a date for your service appointment.
                    </p>
                  </div>

                  <CalendarPicker
                    selectedDate={selectedDate}
                    onSelect={setSelectedDate}
                  />

                  {selectedDate && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="space-y-4"
                    >
                      <div>
                        <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2 mb-3">
                          <Clock size={20} className="text-fixon-orange" />
                          Select Time Slot
                        </h3>
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                          {TIME_SLOTS.map((slot) => (
                            <button
                              key={slot}
                              onClick={() => setSelectedSlot(slot)}
                              className={`py-3 px-3 rounded-xl border-2 text-sm font-medium transition-all ${
                                selectedSlot === slot
                                  ? "border-fixon-orange bg-fixon-orange/10 text-fixon-orange"
                                  : "border-gray-200 hover:border-fixon-orange/50 text-gray-700"
                              }`}
                            >
                              {slot}
                            </button>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleDateTimeNext}
                    disabled={!selectedDate || !selectedSlot}
                    className="w-full py-4 bg-fixon-gradient text-white font-semibold rounded-xl hover:shadow-fixon-glow transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    Continue
                  </motion.button>
                </motion.div>
              )}

              {/* ── Step 2: Auth ── */}
              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-4"
                >
                  <div>
                    <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2 mb-1">
                      <User size={22} className="text-fixon-orange" />
                      Login or Sign Up
                    </h2>
                    <p className="text-sm text-gray-500">
                      You need to be logged in to complete the booking.
                    </p>
                  </div>
                  <AuthForm
                    onSuccess={handleAuthSuccess}
                    showToast={showToast}
                  />
                </motion.div>
              )}

              {/* ── Step 3: Address ── */}
              {step === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6"
                >
                  <div>
                    <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2 mb-1">
                      <MapPin size={22} className="text-fixon-orange" />
                      Service Address
                    </h2>
                    <p className="text-sm text-gray-500">
                      Where should our technician come?
                    </p>
                  </div>

                  {user && (
                    <div className="flex items-center gap-3 p-3 bg-green-50 rounded-xl border border-green-100">
                      <CheckCircle
                        size={18}
                        className="text-green-500 flex-shrink-0"
                      />
                      <p className="text-sm text-green-700">
                        Logged in as{" "}
                        <span className="font-semibold">{user.name}</span> (
                        {user.email})
                      </p>
                    </div>
                  )}

                  <AddressForm
                    user={user!}
                    address={address}
                    onChange={setAddress}
                  />

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      if (!isAddressValid()) {
                        try {
                          showToast(
                            "error",
                            "Please fill Name, Mobile, Address and Pincode before continuing.",
                          );
                        } catch {}
                        return;
                      }
                      setStep(4);
                    }}
                    className="w-full py-4 bg-fixon-gradient text-white font-semibold rounded-xl hover:shadow-fixon-glow transition-all"
                  >
                    Review Booking
                  </motion.button>
                </motion.div>
              )}

              {/* ── Step 4: Confirm ── */}
              {step === 4 && (
                <motion.div
                  key="step4"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6"
                >
                  <div>
                    <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2 mb-1">
                      <CheckCircle size={22} className="text-fixon-orange" />
                      Review & Confirm
                    </h2>
                    <p className="text-sm text-gray-500">
                      Please review your booking details before confirming.
                    </p>
                  </div>

                  {/* Summary Card */}
                  <div className="bg-white rounded-2xl border border-gray-200 divide-y divide-gray-100">
                    <SummaryRow label="Service" value={selection.service} />
                    {/* <SummaryRow
                      label="Machine Type"
                      value={`${selection.machineIcon} ${selection.machineType}`}
                    /> */}
                    <SummaryRow
                      label="Service Type"
                      value={selection.serviceTypeName}
                    />
                    <SummaryRow
                      label="Date"
                      value={selectedDate ? formatDate(selectedDate) : ""}
                    />
                    <SummaryRow label="Time Slot" value={selectedSlot} />
                    <SummaryRow
                      label="Customer"
                      value={`${address.name} · ${address.phone}`}
                    />
                    <SummaryRow
                      label="Address"
                      value={`${address.address}${address.door_no ? `, ${address.door_no}` : ""}${address.street ? `, ${address.street}` : ""}${address.landmark ? `, Near ${address.landmark}` : ""} – ${address.pin}`}
                    />
                    <div className="flex items-center justify-between px-6 py-4">
                      <span className="text-gray-500 text-sm font-medium">
                        Estimated Price
                      </span>
                      <span className="text-xl font-extrabold gradient-text flex items-center gap-0.5">
                        <IndianRupee size={16} />
                        {selection.serviceTypePrice.toLocaleString("en-IN")}
                        <span className="text-xs font-normal text-gray-400 ml-1">
                          onwards
                        </span>
                      </span>
                    </div>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={async () => {
                      if (!selection) return;
                      setCreatingOrder(true);
                      try {
                        const service_date = selectedDate
                          ? selectedDate.toISOString().split("T")[0]
                          : (selection.selectedDate ?? "");
                        const service_time =
                          selectedSlot || selection.selectedTime || "";

                        const orderBody = {
                          service_id:
                            (selection as any).service_id ??
                            "696f222f18e47e5fdb4577ec",
                          machine_id:
                            (selection as any).machine_id ??
                            "696f229118e47e5fdb4577fb",
                          service_type_id:
                            (selection as any).service_type_id ??
                            (selection as any).selected_service_type_id ??
                            "696f236118e47e5fdb457814",
                          selected_service_type_id:
                            (selection as any).selected_service_type_id ??
                            "696f236118e47e5fdb457814",
                          technician_id: null,
                          service_name:
                            selection.serviceTypeName || selection.service,
                          partner_profile_pic:
                            (user as any)?.profile_pic ||
                            (selection as any).partner_profile_pic ||
                            "",
                          service_charge: String(
                            selection.serviceTypePrice || "0",
                          ),
                          service_date,
                          service_time,
                          user_info: {
                            name: address.name,
                            email: (user && user.email) || "",
                            mobile: address.phone,
                            address: address.address,
                            door_no: address.door_no || "",
                            street_name: address.street || "",
                            landmark: address.landmark || "",
                            lat: address.lat || "",
                            lng: address.lng || "",
                            pincode: address.pin || "",
                          },
                          order_reason: address.issue || "",
                        };

                        await createOrder(orderBody);
                        localStorage.removeItem("fixon_booking_selection");
                        try {
                          // show success toast if available
                          // @ts-ignore
                          if (typeof showToast === "function")
                            showToast("success", "Booking confirmed");
                        } catch {}
                        router.push("/dashboard");
                      } catch (err) {
                        console.error("Failed to create order", err);
                        try {
                          // @ts-ignore
                          if (typeof showToast === "function")
                            showToast("error", "Failed to create order");
                        } catch {}
                      } finally {
                        setCreatingOrder(false);
                      }
                    }}
                    className="w-full py-4 bg-fixon-gradient text-white font-bold rounded-xl hover:shadow-fixon-glow transition-all text-lg"
                  >
                    {creatingOrder ? (
                      <span className="flex items-center justify-center gap-2">
                        <Loader2 size={18} className="animate-spin" />{" "}
                        Confirming…
                      </span>
                    ) : (
                      "Confirm Booking"
                    )}
                  </motion.button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* ── Right column: Order Summary ── */}
          <div className="hidden lg:block">
            <div className="sticky top-24">
              <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
                <div
                  className={`h-2 bg-gradient-to-r ${selection.serviceColor}`}
                />
                <div className="p-5">
                  <h3 className="font-bold text-gray-400 mb-4 text-sm uppercase tracking-wide">
                    Order Summary
                  </h3>

                  <div className="space-y-3">
                    <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                      <span className="text-2xl">{selection.machineIcon}</span>
                      <div>
                        <p className="font-semibold text-gray-800 text-sm">
                          {selection.machineType}
                        </p>
                        <p className="text-xs text-gray-500">
                          {selection.service}
                        </p>
                      </div>
                    </div>

                    <div className="p-3 bg-fixon-orange/5 rounded-xl border border-fixon-orange/20">
                      <p className="font-bold text-gray-800 text-sm">
                        {selection.serviceTypeName}
                      </p>
                      <p className="text-xs text-gray-500 mt-1">
                        {selection.serviceTypeDescription
                          ? selection.serviceTypeDescription
                              .replace(/<[^>]*>/g, "")
                              .trim()
                          : ""}
                      </p>
                      <div className="flex items-center justify-between mt-2">
                        <span className="text-xs text-gray-400 flex items-center gap-1">
                          <Clock size={11} /> {selection.serviceTypeDuration}
                        </span>
                        <span className="font-bold text-fixon-orange text-sm">
                          ₹{selection.serviceTypePrice.toLocaleString("en-IN")}
                        </span>
                      </div>
                    </div>

                    {selectedDate && (
                      <div className="p-3 bg-gray-50 rounded-xl">
                        <p className="text-xs text-gray-500 flex items-center gap-1">
                          <Calendar size={12} /> {formatDate(selectedDate)}
                        </p>
                        {selectedSlot && (
                          <p className="text-xs text-gray-500 flex items-center gap-1 mt-1">
                            <Clock size={12} /> {selectedSlot}
                          </p>
                        )}
                      </div>
                    )}

                    {address.city && (
                      <div className="p-3 bg-gray-50 rounded-xl">
                        <p className="text-xs text-gray-500 flex items-center gap-1">
                          <MapPin size={12} /> {address.city}
                          {address.state ? `, ${address.state}` : ""}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Toast UI (rendered by BookPage)
function Toasts({
  items,
}: {
  items: { id: number; type: "success" | "error" | "info"; msg: string }[];
}) {
  return (
    <div className="fixed right-4 top-20 z-50 flex flex-col gap-2">
      {items.map((t) => (
        <div
          key={t.id}
          className={`px-4 py-2 rounded-lg text-sm shadow-md text-white ${
            t.type === "success"
              ? "bg-green-500"
              : t.type === "error"
                ? "bg-red-500"
                : "bg-blue-500"
          }`}
        >
          {t.msg}
        </div>
      ))}
    </div>
  );
}

// Helper
function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start justify-between px-6 py-4 gap-4">
      <span className="text-gray-500 text-sm font-medium flex-shrink-0 w-28">
        {label}
      </span>
      <span className="text-gray-800 text-sm font-semibold text-right">
        {value}
      </span>
    </div>
  );
}
