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
import Loader from "@/components/Loader";
import toast from "react-hot-toast";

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

// Saved mobiles can come back from the API with a country code
// ("+919502219119"). Every form here works with the bare 10-digit number, so
// strip anything else before it reaches an input or a validator.
const toTenDigits = (value: unknown) =>
  String(value ?? "")
    .replace(/\D/g, "")
    .slice(-10);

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
function AuthForm({ onSuccess }: { onSuccess: (user: UserData) => void }) {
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
          toast.error("Please enter mobile and password");
          setLoading(false);
          return;
        }
        if (form.mobile.length !== 10) {
          toast.error("Mobile number must be exactly 10 digits");
          setLoading(false);
          return;
        }
        await login(form.mobile, form.password);
        toast.success("Logged in successfully");
        const details = await getCustomerDetails();
        const c = Array.isArray(details) ? details[0] : details;
        const user: UserData = {
          name: c?.username || form.mobile,
          email: c?.email || "",
          phone: toTenDigits(c?.mobile) || form.mobile,
        } as any;
        try {
          sessionStorage.setItem("fixon_user", JSON.stringify(user));
        } catch {}
        onSuccess(user);
      } else {
        if (!form.name || !form.mobile || !form.password) {
          toast.error("Please fill name, mobile and password");
          setLoading(false);
          return;
        }
        if (form.mobile.length !== 10) {
          toast.error("Mobile number must be exactly 10 digits");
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
        toast.success("Account created — logged in");
        await login(form.mobile, form.password);
        const details = await getCustomerDetails();
        const c = Array.isArray(details) ? details[0] : details;
        const user: UserData = {
          name: c?.username || form.name,
          email: c?.email || "",
          phone: toTenDigits(c?.mobile) || form.mobile,
        } as any;
        try {
          sessionStorage.setItem("fixon_user", JSON.stringify(user));
        } catch {}
        onSuccess(user);
      }
    } catch (err: any) {
      console.error(err);
      // API error toast is shown by the interceptor automatically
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
              placeholder="Mobile Number (10 digits)"
              required
              value={form.mobile}
              inputMode="numeric"
              maxLength={10}
              onChange={(e) =>
                setForm({
                  ...form,
                  mobile: e.target.value.replace(/\D/g, "").slice(0, 10),
                })
              }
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
  errors = {},
}: {
  user: UserData;
  address: AddressData;
  onChange: (a: AddressData) => void;
  errors?: Partial<Record<keyof AddressData, string>>;
}) {
  const set =
    (key: keyof AddressData) => (e: React.ChangeEvent<HTMLInputElement>) =>
      onChange({ ...address, [key]: e.target.value });
  // Input classes, red-bordered when the field has a validation error.
  const inputCls = (field: keyof AddressData) =>
    `w-full px-4 py-3 rounded-xl border outline-none text-sm transition-colors ${
      errors[field]
        ? "border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-200"
        : "border-gray-200 focus:border-fixon-orange focus:ring-2 focus:ring-fixon-orange/20"
    }`;
  const ErrorText = ({ field }: { field: keyof AddressData }) =>
    errors[field] ? (
      <p className="mt-1 text-xs text-red-500">{errors[field]}</p>
    ) : null;
  // Google Places Autocomplete for full address
  const inputRef = useRef<HTMLInputElement | null>(null);
  // Always hold the latest address/onChange so the (once-registered) Google
  // place_changed listener never merges into a stale snapshot.
  const addressRef = useRef(address);
  const onChangeRef = useRef(onChange);
  useEffect(() => {
    addressRef.current = address;
    onChangeRef.current = onChange;
  });

  useEffect(() => {
    const key = "AIzaSyBhXIILVsHoo0FDym93WcZkryavuEOXJv0";
    const src = `https://maps.googleapis.com/maps/api/js?key=${key}&libraries=places`;
    let mounted = true;
    let ac: any = null;
    let pollId: ReturnType<typeof setTimeout> | null = null;
    let attempts = 0;

    function initAutocomplete() {
      if (!mounted || ac) return;
      try {
        // @ts-ignore
        const google = (window as any).google;
        if (!google?.maps?.places || !inputRef.current) return;
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        // @ts-ignore
        ac = new google.maps.places.Autocomplete(inputRef.current, {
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
          const cur = addressRef.current;
          onChangeRef.current({
            ...cur,
            address: formatted,
            pin: pincode || cur.pin,
            city: city || cur.city,
            state: state || cur.state,
            lat: lat != null ? String(lat) : cur.lat,
            lng: lng != null ? String(lng) : cur.lng,
          });
        });
      } catch (e) {
        // ignore
      }
    }

    // Poll until BOTH the Google Places library is loaded and the address
    // input is mounted, then initialize once. This handles soft navigations
    // where the script tag exists but hasn't finished loading yet (previously
    // it bailed and never retried, so it only worked after a hard refresh).
    function waitAndInit() {
      if (!mounted || ac) return;
      const ready = (window as any).google?.maps?.places && inputRef.current;
      if (ready) {
        initAutocomplete();
        return;
      }
      if (attempts++ > 100) return; // ~20s safety cap
      pollId = setTimeout(waitAndInit, 200);
    }

    if (typeof window !== "undefined") {
      if (!(window as any).google && !document.querySelector(`script[src="${src}"]`)) {
        const s = document.createElement("script");
        s.src = src;
        s.async = true;
        s.defer = true;
        document.head.appendChild(s);
      }
      waitAndInit();
    }

    return () => {
      mounted = false;
      if (pollId) clearTimeout(pollId);
    };
  }, []);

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
            className={inputCls("name")}
          />
          <ErrorText field="name" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            Mobile *
          </label>
          <input
            type="tel"
            value={address.phone}
            onChange={(e) =>
              onChange({
                ...address,
                phone: e.target.value.replace(/\D/g, "").slice(0, 10),
              })
            }
            placeholder="10-digit mobile number"
            required
            inputMode="numeric"
            maxLength={10}
            className={inputCls("phone")}
          />
          <ErrorText field="phone" />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">
          Alternate Mobile (Optional)
        </label>
        <input
          type="tel"
          value={address.alternate_phone}
          onChange={(e) =>
            onChange({
              ...address,
              alternate_phone: e.target.value.replace(/\D/g, "").slice(0, 10),
            })
          }
          placeholder="10-digit alternate mobile number"
          inputMode="numeric"
          maxLength={10}
          className={inputCls("alternate_phone")}
        />
        <ErrorText field="alternate_phone" />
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
          className={inputCls("address")}
        />
        <ErrorText field="address" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            Door No *
          </label>
          <input
            type="text"
            value={address.door_no}
            onChange={set("door_no")}
            placeholder="Door / Flat No"
            required
            className={inputCls("door_no")}
          />
          <ErrorText field="door_no" />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            Street *
          </label>
          <input
            type="text"
            value={address.street}
            onChange={set("street")}
            placeholder="Street name"
            required
            className={inputCls("street")}
          />
          <ErrorText field="street" />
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
            className={inputCls("pin")}
          />
          <ErrorText field="pin" />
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
  alternate_phone: string;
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
  alternate_phone: "",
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

// Resolve lat/lng for a free-typed address via the Google Geocoder.
// The backend requires lat/lng, so we fall back to this when the user didn't
// pick a Places suggestion (or geometry wasn't returned).
const geocodeAddress = (
  addressStr: string,
): Promise<{ lat: string; lng: string } | null> => {
  return new Promise((resolve) => {
    try {
      const google = (window as any).google;
      if (!google?.maps?.Geocoder || !addressStr.trim()) {
        resolve(null);
        return;
      }
      const geocoder = new google.maps.Geocoder();
      geocoder.geocode(
        { address: addressStr },
        (results: any[], status: string) => {
          if (status === "OK" && results?.[0]?.geometry?.location) {
            const loc = results[0].geometry.location;
            resolve({ lat: String(loc.lat()), lng: String(loc.lng()) });
          } else {
            resolve(null);
          }
        },
      );
    } catch {
      resolve(null);
    }
  });
};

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

  // DateTime state
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<string>("");

  // Address state
  const [address, setAddress] = useState<AddressData>(emptyAddress());
  const [addressErrors, setAddressErrors] = useState<
    Partial<Record<keyof AddressData, string>>
  >({});
  const [creatingOrder, setCreatingOrder] = useState(false);

  // Determine effective steps (skip step 2 if already logged in)
  // steps: 1=datetime, then if logged: 3=address, else 2=auth, 3=address, 4=confirm
  // We track logical step 1-4 but skip auth (step 2) if logged in

  useEffect(() => {
    // load selection
    const stored = sessionStorage.getItem("fixon_booking_selection");
    let parsed: BookingSelection | null = null;
    if (stored) {
      parsed = JSON.parse(stored) as BookingSelection;
      setSelection(parsed);
      // If date+time were pre-selected on the service page, restore them
      if (parsed.selectedDate) setSelectedDate(new Date(parsed.selectedDate));
      if (parsed.selectedTime) setSelectedSlot(parsed.selectedTime);
    }
    // load user
    const storedUser = sessionStorage.getItem("fixon_user");
    let loggedInUser: UserData | null = null;
    if (storedUser) {
      loggedInUser = JSON.parse(storedUser);
      setUser(loggedInUser);
      setAddress((a) => ({
        ...a,
        name: loggedInUser!.name,
        phone: toTenDigits(loggedInUser!.phone),
      }));
      // fetch latest customer details from API and patch into form
      (async () => {
        try {
          const resp = await getCustomerDetails();
          if (resp && resp.length) {
            const c = resp[0];
            const username = c.username || loggedInUser!.name;
            const mobile =
              toTenDigits(c.mobile) || toTenDigits(loggedInUser!.phone);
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
              sessionStorage.setItem(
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
    setAddress((a) => ({ ...a, name: u.name, phone: toTenDigits(u.phone) }));
    setStep(3);
  }, []);

  const validateAddress = (): Partial<Record<keyof AddressData, string>> => {
    const e: Partial<Record<keyof AddressData, string>> = {};
    if (!address.name.trim()) e.name = "Full name is required";
    if (!address.phone.trim()) e.phone = "Mobile number is required";
    else if (!/^\d{10}$/.test(address.phone.trim()))
      e.phone = "Enter a valid 10-digit mobile number";
    if (
      address.alternate_phone.trim() &&
      !/^\d{10}$/.test(address.alternate_phone.trim())
    )
      e.alternate_phone = "Alternate mobile must be 10 digits";
    if (!address.address.trim()) e.address = "Address is required";
    if (!address.door_no.trim()) e.door_no = "Door / Flat No is required";
    if (!address.street.trim()) e.street = "Street is required";
    if (!address.pin.trim()) e.pin = "Pincode is required";
    else if (address.pin.trim().length !== 6)
      e.pin = "Pincode must be 6 digits";
    return e;
  };

  // Once the user has attempted to continue, re-validate live as they type
  // so resolved errors clear immediately.
  useEffect(() => {
    setAddressErrors((prev) =>
      Object.keys(prev).length ? validateAddress() : prev,
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [address]);

  const formatDate = (d: Date) =>
    d.toLocaleDateString("en-IN", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    });

  if (loadingUser) {
    return <Loader text="Loading booking details..." />;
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
            <div className="w-8 h-8 rounded-lg overflow-hidden flex items-center justify-center shadow-fixon-glow">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/fixon.jpeg"
                alt="Fixon"
                className="w-full h-full object-cover"
              />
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
                  <AuthForm onSuccess={handleAuthSuccess} />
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
                    errors={addressErrors}
                  />

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      const errs = validateAddress();
                      setAddressErrors(errs);
                      if (Object.keys(errs).length) {
                        toast.error("Please fix the highlighted fields");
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
                          ? `${selectedDate.getFullYear()}-${String(
                              selectedDate.getMonth() + 1,
                            ).padStart(
                              2,
                              "0",
                            )}-${String(selectedDate.getDate()).padStart(2, "0")}`
                          : (selection.selectedDate ?? "");
                        const service_time =
                          selectedSlot || selection.selectedTime || "";

                        // Backend requires lat/lng. Use captured coords from the
                        // Places selection; otherwise geocode the typed address.
                        let lat = address.lat || "";
                        let lng = address.lng || "";
                        if (!lat || !lng) {
                          const geo = await geocodeAddress(address.address);
                          if (geo) {
                            lat = geo.lat;
                            lng = geo.lng;
                          }
                        }
                        if (!lat || !lng) {
                          toast.error(
                            "Could not determine location for this address. Please pick your address from the suggestions.",
                          );
                          setCreatingOrder(false);
                          return;
                        }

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
                            alternate_mobile: address.alternate_phone || "",
                            address: address.address,
                            door_no: address.door_no || "",
                            street_name: address.street || "",
                            landmark: address.landmark || "",
                            lat,
                            lng,
                            pincode: address.pin || "",
                          },
                          order_reason: address.issue || "",
                        };

                        await createOrder(orderBody);
                        sessionStorage.removeItem("fixon_booking_selection");
                        toast.success("Booking confirmed");
                        router.push("/dashboard");
                      } catch (err) {
                        console.error("Failed to create order", err);
                        // API error toast shown by interceptor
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

                    {(address.address || address.city) && (
                      <div className="p-3 bg-gray-50 rounded-xl">
                        <p className="text-xs text-gray-500 flex items-start gap-1">
                          <MapPin size={12} className="mt-0.5 shrink-0" />
                          <span className="line-clamp-3">
                            {address.address ||
                              `${address.city}${address.state ? `, ${address.state}` : ""}`}
                            {address.pin &&
                            !address.address.includes(address.pin)
                              ? ` – ${address.pin}`
                              : ""}
                          </span>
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
