"use client";

import { useState, useEffect, useRef } from "react";
import { useParams, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Clock,
  IndianRupee,
  CheckCircle2,
  ChevronDown,
  CalendarDays,
  Info,
  Wrench,
  X,
} from "lucide-react";
import Link from "next/link";
// API-driven page: no local bookingData import
import Navbar from "@/components/Navbar";
import Loader from "@/components/Loader";
import toast from "react-hot-toast";

// ─── Constants ───────────────────────────────────────────────────────────────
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
const DAYS_SHORT = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const ALL_SLOTS = [
  { label: "9:00 AM", hour: 9 },
  { label: "10:00 AM", hour: 10 },
  { label: "11:00 AM", hour: 11 },
  { label: "12:00 PM", hour: 12 },
  { label: "1:00 PM", hour: 13 },
  { label: "2:00 PM", hour: 14 },
  { label: "3:00 PM", hour: 15 },
  { label: "4:00 PM", hour: 16 },
  { label: "5:00 PM", hour: 17 },
  { label: "6:00 PM", hour: 18 },
];

function getAvailableSlots(date: Date | null) {
  if (!date) return ALL_SLOTS;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const sel = new Date(date);
  sel.setHours(0, 0, 0, 0);
  if (sel.getTime() > today.getTime()) return ALL_SLOTS; // future — all ok
  // Today: only slots ≥ 3 hours from now
  const now = new Date();
  return ALL_SLOTS.filter(({ hour }) => {
    const slotTime = new Date();
    slotTime.setHours(hour, 0, 0, 0);
    return slotTime.getTime() - now.getTime() >= 3 * 60 * 60 * 1000;
  });
}

// ─── Mini Calendar ────────────────────────────────────────────────────────────
function MiniCalendar({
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
  const cells: (number | null)[] = [
    ...Array(firstDay).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];
  while (cells.length % 7 !== 0) cells.push(null);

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

  return (
    <div className="select-none">
      <div className="flex items-center justify-between mb-3">
        <button
          onClick={prevMonth}
          className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
        >
          <ChevronLeft size={16} />
        </button>
        <span className="font-bold text-gray-800 text-sm">
          {MONTHS[viewMonth]} {viewYear}
        </span>
        <button
          onClick={nextMonth}
          className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
        >
          <ChevronRight size={16} />
        </button>
      </div>
      <div className="grid grid-cols-7 mb-1">
        {DAYS_SHORT.map((d) => (
          <div
            key={d}
            className="text-center text-[10px] font-semibold text-gray-400 py-1"
          >
            {d}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-y-0.5">
        {cells.map((day, idx) => {
          if (!day) return <div key={idx} />;
          const date = new Date(viewYear, viewMonth, day);
          date.setHours(0, 0, 0, 0);
          const isPast = date < today;
          const isToday =
            today.getFullYear() === viewYear &&
            today.getMonth() === viewMonth &&
            today.getDate() === day;
          const isSelected =
            selectedDate &&
            selectedDate.getFullYear() === viewYear &&
            selectedDate.getMonth() === viewMonth &&
            selectedDate.getDate() === day;
          return (
            <button
              key={idx}
              disabled={isPast}
              onClick={() => onSelect(new Date(viewYear, viewMonth, day))}
              className={`h-8 w-full rounded-full text-xs font-medium transition-all
                ${isPast ? "text-gray-300 cursor-not-allowed" : "cursor-pointer hover:bg-fixon-orange/10"}
                ${isSelected ? "bg-fixon-gradient text-white shadow-sm" : ""}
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

// ─── Per-service Carousel ─────────────────────────────────────────────────────
function ServiceCarousel({
  slides,
}: {
  slides: { title: string; subtitle: string; image: string }[];
}) {
  const [current, setCurrent] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const restart = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(
      () => setCurrent((p) => (p + 1) % slides.length),
      5000,
    );
  };

  useEffect(() => {
    restart();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slides.length]);

  const go = (dir: 1 | -1) => {
    setCurrent((p) => (p + dir + slides.length) % slides.length);
    restart();
  };

  return (
    <div className="relative h-[420px] md:h-[480px] overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7 }}
          className="absolute inset-0"
        >
          <div
            className="absolute inset-0 bg-cover bg-center scale-105 transition-transform duration-[8000ms]"
            style={{ backgroundImage: `url(${slides[current].image})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-black/20" />
          <div className="relative h-full flex items-center justify-center text-center px-6 pb-16">
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.25, duration: 0.6 }}
              className="max-w-3xl"
            >
              <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-3 drop-shadow-lg">
                {slides[current].title}
              </h1>
              <p className="text-base md:text-xl text-white/90 drop-shadow">
                {slides[current].subtitle}
              </p>
            </motion.div>
          </div>
        </motion.div>
      </AnimatePresence>
      <button
        onClick={() => go(-1)}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 bg-white/20 hover:bg-white/40 backdrop-blur-sm rounded-full flex items-center justify-center transition-all"
      >
        <ChevronLeft className="text-white" size={20} />
      </button>
      <button
        onClick={() => go(1)}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 bg-white/20 hover:bg-white/40 backdrop-blur-sm rounded-full flex items-center justify-center transition-all"
      >
        <ChevronRight className="text-white" size={20} />
      </button>
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-2 z-20">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => {
              setCurrent(i);
              restart();
            }}
            className={`transition-all rounded-full ${i === current ? "w-6 h-2 bg-white" : "w-2 h-2 bg-white/50 hover:bg-white/80"}`}
          />
        ))}
      </div>
      <div className="absolute top-20 left-4 z-20">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-white/80 hover:text-white text-sm transition-colors bg-black/20 backdrop-blur-sm px-3 py-2 rounded-full"
        >
          <ArrowLeft size={16} /> All Services
        </Link>
      </div>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function ServicePage() {
  const params = useParams();
  const router = useRouter();
  const serviceSlug = params.service as string;

  const [service, setService] = useState<any | null>(null);
  const [loadingService, setLoadingService] = useState<boolean>(true);
  const [machines, setMachines] = useState<any[]>([]);
  const [serviceTypes, setServiceTypes] = useState<any[]>([]);

  const [selectedMachine, setSelectedMachine] = useState<string | null>(null);
  const [bookingFor, setBookingFor] = useState<any | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string>("");

  const [loadingMachines, setLoadingMachines] = useState(false);
  const [loadingServiceTypes, setLoadingServiceTypes] = useState(false);

  const serviceTypesRef = useRef<HTMLDivElement | null>(null);
  const bookingPanelRef = useRef<HTMLDivElement | null>(null);

  // Fetch service list and find the service by _id or service_id
  useEffect(() => {
    let mounted = true;
    setLoadingService(true);
    fetch("https://dev.backend.fixonn.in/api/v1/service/list")
      .then((r) => r.json())
      .then((d) => {
        if (!mounted) return;
        if (d && Array.isArray(d.data)) {
          const found = d.data.find(
            (s: any) => s._id === serviceSlug || s.service_id === serviceSlug,
          );
          if (found) setService(found);
          else toast.error("Service not found");
        } else {
          toast.error("Invalid service response");
        }
      })
      .catch((err) => {
        console.error(err);
        toast.error("Failed to load service");
      })
      .finally(() => mounted && setLoadingService(false));
    return () => {
      mounted = false;
    };
  }, [serviceSlug]);

  // Fetch machine types for the selected service
  useEffect(() => {
    if (!service) return;
    let mounted = true;
    setLoadingMachines(true);
    fetch(
      `https://dev.backend.fixonn.in/api/v1/machine/type/get-machinetype-by-service/${service._id}`,
    )
      .then((r) => r.json())
      .then((d) => {
        if (!mounted) return;
        if (d && Array.isArray(d.data))
          setMachines(d.data.filter((m: any) => m.status === "active"));
        else toast.error("Invalid machine types response");
      })
      .catch((err) => {
        console.error(err);
        toast.error("Failed to load machine types");
      })
      .finally(() => mounted && setLoadingMachines(false));
    return () => {
      mounted = false;
    };
  }, [service]);

  // Fetch service types for selected machine
  useEffect(() => {
    if (!service || !selectedMachine) return;
    let mounted = true;
    setLoadingServiceTypes(true);
    fetch(
      `https://dev.backend.fixonn.in/api/v1/service/type/get-servicetype-by-service-and-machineType/${service._id}/${selectedMachine}`,
    )
      .then((r) => r.json())
      .then((d) => {
        if (!mounted) return;
        if (d && Array.isArray(d.data)) {
          // API returns wrappers (one ServiceType document per item) with a
          // `service_types` array of sub-rows inside each. Flatten to the
          // sub-rows, but carry the parent ids onto every option so the
          // booking payload can send the real service_type_id (the parent
          // document _id) and selected_service_type_id (this sub-row _id).
          const flattened = d.data.flatMap((group: any) =>
            (group.service_types || []).map((st: any) => ({
              ...st,
              // Parent ServiceType document _id — this is the order's
              // `service_type_id`. Must differ from selected_service_type_id.
              service_type_id: group._id,
              // The specific chosen sub-row — the order's selected id.
              selected_service_type_id: st._id,
              // Parent refs so booking can send the correct service/machine.
              service_id: group.service_ref_id,
              machine_id: group.machine_ref_id,
            })),
          );
          setServiceTypes(flattened.filter((st: any) => !!st));
        } else toast.error("Invalid service types response");
      })
      .catch((err) => {
        console.error(err);
        toast.error("Failed to load service types");
      })
      .finally(() => mounted && setLoadingServiceTypes(false));
    return () => {
      mounted = false;
    };
  }, [selectedMachine, service]);

  if (loadingService) return <Loader text="Loading service..." />;
  if (!service)
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <h1 className="text-2xl font-bold text-gray-700">Service not found</h1>
        <Link href="/" className="text-fixon-orange underline">
          ← Back to Home
        </Link>
      </div>
    );

  const activeMachine = machines.find((m) => m._id === selectedMachine);
  const availableSlots = getAvailableSlots(selectedDate);
  const noSlotsToday =
    selectedDate !== null &&
    availableSlots.length === 0 &&
    (() => {
      const t = new Date();
      t.setHours(0, 0, 0, 0);
      const s = new Date(selectedDate);
      s.setHours(0, 0, 0, 0);
      return s.getTime() === t.getTime();
    })();

  const handleSelectMachine = (id: string) => {
    setSelectedMachine((prev) => (prev === id ? null : id));
    setBookingFor(null);
    setSelectedDate(null);
    setSelectedTime("");
    setTimeout(
      () =>
        serviceTypesRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        }),
      100,
    );
  };
  const handleBookNow = (st: any) => {
    const mapped = {
      name: st.service_type_name || st.service_type || st.name,
      price: st.service_charge || st.price || 0,
      description: st.service_type_description || st.description || "",
      duration: st.service_charge_type || st.visiting_charge || "",
      raw: st,
    } as any;
    if (bookingFor?.name === mapped.name) {
      setBookingFor(null);
      setSelectedDate(null);
      setSelectedTime("");
      return;
    }
    setBookingFor(mapped);
    setSelectedDate(null);
    setSelectedTime("");
    setTimeout(
      () =>
        bookingPanelRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        }),
      150,
    );
  };

  const handleDateSelect = (d: Date) => {
    setSelectedDate(d);
    setSelectedTime("");
  };

  const handleContinue = () => {
    if (!activeMachine || !bookingFor || !selectedDate || !selectedTime) return;
    sessionStorage.setItem(
      "fixon_booking_selection",
      JSON.stringify({
        service: service.service_name,
        serviceId: service._id,
        serviceImage: service.service_image?.[0] || null,
        machineType: activeMachine.name,
        machineTypeId: activeMachine._id,
        machineImage: activeMachine.machine_type_image?.[0] || null,
        serviceTypeName: bookingFor.name,
        serviceTypePrice: bookingFor.price,
        serviceTypeDescription: bookingFor.description,
        serviceTypeDuration: bookingFor.duration,
        // Real ids the order API needs so the backend can resolve
        // serviceTypeDetails (and the visiting charge) for this booking.
        service_id: bookingFor.raw?.service_id || service._id,
        machine_id: bookingFor.raw?.machine_id || activeMachine._id,
        service_type_id: bookingFor.raw?.service_type_id || null,
        selected_service_type_id:
          bookingFor.raw?.selected_service_type_id ||
          bookingFor.raw?._id ||
          null,
        serviceTypeVisitingCharge: bookingFor.raw?.visiting_charge || "",
        selectedDate: selectedDate.toISOString(),
        selectedTime,
      }),
    );
    router.push("/book");
  };

  const formatDate = (d: Date) =>
    d.toLocaleDateString("en-IN", {
      weekday: "short",
      day: "numeric",
      month: "short",
      year: "numeric",
    });

  const canContinue = !!selectedDate && !!selectedTime;

  const carouselSlides = (
    service.banner_image && service.banner_image.length
      ? service.banner_image
      : service.service_image || []
  ).map((img: string) => ({
    title: service.service_name || service.title,
    subtitle: "",
    image: img,
  }));

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white">
      <Navbar />

      <div className="pt-20">
        <ServiceCarousel slides={carouselSlides} />
      </div>

      {/* Breadcrumb */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-2">
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <Link href="/" className="hover:text-fixon-orange transition-colors">
            Home
          </Link>
          <ChevronRight size={14} />
          <span className="text-gray-800 font-medium">
            {service.service_name}
          </span>
        </div>
      </div>

      {/* Section Header */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-6">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl overflow-hidden bg-white shadow-lg flex items-center justify-center">
            <img
              src={service.service_image?.[0] || "/placeholder.jpg"}
              alt={service.service_name}
              className="w-10 h-10 object-cover"
            />
          </div>
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800">
              {service.service_name}
            </h2>
            <p className="text-gray-500 text-sm">
              {service.service_description}
            </p>
          </div>
        </div>
      </div>

      {/* Machine Types */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-6">
        <h3 className="text-lg font-bold text-gray-700 mb-4">
          Select Machine / Appliance Type
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {loadingMachines ? (
            <div className="col-span-4 flex justify-center py-4">
              <Loader text="Loading machine types..." />
            </div>
          ) : machines.length === 0 ? (
            <div className="col-span-4 text-center text-gray-500 py-8">
              No machine types available.
            </div>
          ) : (
            machines.map((machine: any, idx: number) => {
              const isActive = selectedMachine === machine._id;
              return (
                <motion.button
                  key={machine._id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: idx * 0.06 }}
                  onClick={() => handleSelectMachine(machine._id)}
                  className={`group relative rounded-2xl p-5 text-left border-2 transition-all duration-200 ${isActive ? "border-fixon-orange bg-fixon-orange/5 shadow-fixon-card" : "border-gray-200 bg-white hover:border-fixon-orange/50 hover:shadow-md"}`}
                >
                  <div className="mb-3 w-full">
                    <img
                      src={
                        machine.machine_type_image?.[0] || "/placeholder.jpg"
                      }
                      alt={machine.machine_name}
                      className="w-full h-28 object-cover rounded-lg"
                    />
                  </div>
                  <h4
                    className={`font-bold text-sm leading-tight ${isActive ? "text-fixon-orange" : "text-gray-800"}`}
                  >
                    {machine.machine_name}
                  </h4>
                  <p className="text-xs text-gray-400 mt-1">
                    {machine.machine_type_description}
                  </p>
                  <div
                    className={`absolute top-3 right-3 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${isActive ? "border-fixon-orange bg-fixon-orange" : "border-gray-300"}`}
                  >
                    {isActive && (
                      <div className="w-2 h-2 rounded-full bg-white" />
                    )}
                  </div>
                  {isActive && (
                    <ChevronDown
                      size={14}
                      className="absolute bottom-3 right-3 text-fixon-orange"
                    />
                  )}
                </motion.button>
              );
            })
          )}
        </div>
      </div>

      {/* Service Types + Inline Booking Panel */}
      <AnimatePresence>
        {activeMachine && (
          <motion.div
            ref={serviceTypesRef}
            key={activeMachine.slug}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-4">
              <div className="flex items-center gap-3 mb-5 pt-2">
                <span className="text-2xl">{activeMachine.icon}</span>
                <div>
                  <h3 className="text-xl font-bold text-gray-800">
                    {activeMachine.name} — Service Options
                  </h3>
                  <p className="text-sm text-gray-500">
                    Choose a service and click{" "}
                    <span className="font-semibold text-fixon-orange">
                      Book Now
                    </span>{" "}
                    to schedule.
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-4">
                {loadingServiceTypes ? (
                  <div className="flex justify-center py-4">
                    <Loader text="Loading service types..." />
                  </div>
                ) : serviceTypes.length === 0 ? (
                  <div className="py-8 text-center text-gray-500">
                    No services available for this machine type.
                  </div>
                ) : (
                  serviceTypes.map((st: any, i: number) => {
                    const name =
                      st.service_type_name ||
                      st.service_type ||
                      `Service ${i + 1}`;
                    const price = st.service_charge || 0;
                    const desc = st.service_type_description || "";
                    const duration =
                      st.service_charge_type || st.visiting_charge || "";
                    const isBookingThis = bookingFor?.name === name;
                    return (
                      <motion.div
                        key={st._id || name}
                        initial={{ opacity: 0, x: -16 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: i * 0.06 }}
                      >
                        <div
                          className={`bg-white rounded-2xl border transition-all duration-300 ${isBookingThis ? "border-fixon-orange shadow-fixon-card" : "border-gray-200 hover:border-fixon-orange/40 hover:shadow-md"}`}
                        >
                          <div className="p-5 flex flex-col sm:flex-row sm:items-center gap-4">
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-3 mb-2">
                                <div className="w-8 h-8 bg-fixon-orange/10 rounded-lg flex items-center justify-center flex-shrink-0">
                                  <CheckCircle2
                                    size={17}
                                    className="text-fixon-orange"
                                  />
                                </div>
                                <h4 className="text-base font-bold text-gray-800">
                                  {name}
                                </h4>
                              </div>
                              <div
                                className="text-gray-500 text-sm leading-relaxed ml-11"
                                dangerouslySetInnerHTML={{ __html: desc }}
                              />
                              <div className="flex items-center gap-4 mt-2.5 ml-11">
                                <span className="flex items-center gap-1 text-gray-400 text-xs">
                                  <Clock size={13} /> {duration}
                                </span>
                                <span className="flex items-center gap-0.5 font-bold text-gray-700 text-sm">
                                  <IndianRupee size={13} />
                                  {price.toLocaleString("en-IN")}
                                  <span className="text-xs font-normal text-gray-400 ml-1">
                                    onwards
                                  </span>
                                </span>
                              </div>
                            </div>
                            <div className="flex sm:flex-col items-center sm:items-end gap-3 flex-shrink-0">
                              <div className="hidden sm:block text-right">
                                <div className="text-xl font-extrabold gradient-text flex items-center gap-0.5">
                                  <span className="text-sm">₹</span>
                                  {price.toLocaleString("en-IN")}
                                </div>
                                <p className="text-xs text-gray-400">
                                  Starting price
                                </p>
                              </div>
                              <motion.button
                                whileHover={{ scale: 1.04 }}
                                whileTap={{ scale: 0.97 }}
                                onClick={() => handleBookNow(st)}
                                className={`px-6 py-3 font-semibold rounded-xl transition-all whitespace-nowrap text-sm flex items-center gap-2 ${isBookingThis ? "bg-gray-100 text-gray-600 hover:bg-gray-200" : "bg-fixon-gradient text-white hover:shadow-fixon-glow"}`}
                              >
                                {isBookingThis ? (
                                  <>
                                    <X size={15} /> Close
                                  </>
                                ) : (
                                  <>
                                    <CalendarDays size={15} /> Book Now
                                  </>
                                )}
                              </motion.button>
                            </div>
                          </div>
                        </div>

                        <AnimatePresence>
                          {isBookingThis && (
                            <motion.div
                              ref={bookingPanelRef}
                              key="booking-panel"
                              initial={{ opacity: 0, height: 0, y: -10 }}
                              animate={{ opacity: 1, height: "auto", y: 0 }}
                              exit={{ opacity: 0, height: 0, y: -10 }}
                              transition={{ duration: 0.45, ease: "easeInOut" }}
                              className="overflow-hidden"
                            >
                              <div className="mt-3 bg-gradient-to-br from-orange-50 to-white border-2 border-fixon-orange/20 rounded-2xl p-5 md:p-6">
                                <div className="flex items-center gap-3 mb-5">
                                  <div className="w-9 h-9 bg-fixon-gradient rounded-xl flex items-center justify-center shadow">
                                    <CalendarDays
                                      size={18}
                                      className="text-white"
                                    />
                                  </div>
                                  <div>
                                    <h4 className="font-bold text-gray-800">
                                      Schedule Your Booking
                                    </h4>
                                    <p className="text-xs text-gray-500">
                                      Pick a date and available time slot
                                    </p>
                                  </div>
                                </div>
                                <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                                  <div className="lg:col-span-1 bg-white rounded-2xl border border-gray-200 p-4">
                                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3 flex items-center gap-1.5">
                                      <CalendarDays size={13} /> Select Date
                                    </p>
                                    <MiniCalendar
                                      selectedDate={selectedDate}
                                      onSelect={handleDateSelect}
                                    />
                                    {selectedDate && (
                                      <div className="mt-3 text-center text-xs font-semibold text-fixon-orange bg-fixon-orange/10 rounded-lg py-2">
                                        {formatDate(selectedDate)}
                                      </div>
                                    )}
                                  </div>
                                  <div className="lg:col-span-1 bg-white rounded-2xl border border-gray-200 p-4">
                                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3 flex items-center gap-1.5">
                                      <Clock size={13} /> Select Time Slot
                                    </p>
                                    {!selectedDate ? (
                                      <div className="flex flex-col items-center justify-center h-48 gap-2 text-gray-400">
                                        <CalendarDays
                                          size={28}
                                          className="text-gray-300"
                                        />
                                        <p className="text-xs text-center">
                                          Pick a date first to see available
                                          slots
                                        </p>
                                      </div>
                                    ) : noSlotsToday ? (
                                      <div className="flex flex-col items-center justify-center h-48 gap-2">
                                        <Info
                                          size={26}
                                          className="text-amber-400"
                                        />
                                        <p className="text-xs text-center font-medium text-amber-600">
                                          No slots available for today
                                        </p>
                                        <p className="text-[11px] text-center text-gray-400 px-2">
                                          Bookings require at least 3 hours
                                          advance notice. Please select tomorrow
                                          or a later date.
                                        </p>
                                      </div>
                                    ) : (
                                      <div>
                                        <div className="grid grid-cols-2 gap-2">
                                          {ALL_SLOTS.map(({ label, hour }) => {
                                            const isAvailable =
                                              availableSlots.some(
                                                (s) => s.hour === hour,
                                              );
                                            const isSelected =
                                              selectedTime === label;
                                            return (
                                              <button
                                                key={label}
                                                disabled={!isAvailable}
                                                onClick={() =>
                                                  isAvailable &&
                                                  setSelectedTime(label)
                                                }
                                                className={`py-2.5 px-3 rounded-xl text-xs font-semibold text-center transition-all border ${!isAvailable ? "border-gray-100 bg-gray-50 text-gray-300 cursor-not-allowed" : isSelected ? "border-fixon-orange bg-fixon-gradient text-white shadow-sm" : "border-gray-200 bg-white text-gray-700 hover:border-fixon-orange/50 hover:bg-fixon-orange/5"}`}
                                              >
                                                {label}
                                              </button>
                                            );
                                          })}
                                        </div>
                                        <p className="mt-3 flex items-start gap-1.5 text-[11px] text-gray-400">
                                          <Info
                                            size={12}
                                            className="mt-0.5 flex-shrink-0"
                                          />
                                          Slots need 3-hour advance notice.
                                          Greyed slots are unavailable for
                                          today.
                                        </p>
                                      </div>
                                    )}
                                  </div>
                                  <div className="lg:col-span-1 bg-white rounded-2xl border border-gray-200 p-4 flex flex-col">
                                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3 flex items-center gap-1.5">
                                      <Wrench size={13} /> Order Summary
                                    </p>
                                    <div className="flex-1 space-y-3">
                                      <div className="bg-gray-50 rounded-xl p-3 space-y-2">
                                        <div className="flex items-center gap-2">
                                          <div
                                            className={`w-7 h-7 rounded-lg bg-white flex items-center justify-center flex-shrink-0`}
                                          >
                                            <img
                                              src={
                                                service.service_image?.[0] ||
                                                "/placeholder.jpg"
                                              }
                                              className="w-full h-full object-cover"
                                            />
                                          </div>
                                          <span className="text-sm font-semibold text-gray-800">
                                            {service.service_name}
                                          </span>
                                        </div>
                                        <div className="flex items-center gap-2 pl-1">
                                          <span className="text-base">
                                            {activeMachine?.machine_type_image ? (
                                              <img
                                                src={
                                                  activeMachine
                                                    ?.machine_type_image?.[0]
                                                }
                                                className="w-6 h-6 object-cover rounded"
                                              />
                                            ) : null}
                                          </span>
                                          <span className="text-xs text-gray-600">
                                            {activeMachine?.machine_name}
                                          </span>
                                        </div>
                                      </div>
                                      <div className="bg-fixon-orange/5 rounded-xl p-3 border border-fixon-orange/20">
                                        <p className="text-xs font-bold text-fixon-orange mb-1">
                                          {bookingFor?.name}
                                        </p>
                                        <p className="text-[11px] text-gray-500 leading-snug">
                                          {bookingFor?.description
                                            ?.replace(/<[^>]*>/g, "")
                                            .trim()}
                                        </p>
                                        <div className="flex items-center gap-3 mt-2">
                                          <span className="flex items-center gap-1 text-[11px] text-gray-400">
                                            <Clock size={11} />{" "}
                                            {bookingFor?.duration}
                                          </span>
                                        </div>
                                      </div>
                                      <AnimatePresence>
                                        {(selectedDate || selectedTime) && (
                                          <motion.div
                                            initial={{ opacity: 0, y: 4 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0 }}
                                            className="bg-blue-50 rounded-xl p-3 border border-blue-100 space-y-1"
                                          >
                                            {selectedDate && (
                                              <div className="flex items-center gap-1.5 text-xs text-blue-700">
                                                <CalendarDays size={12} />
                                                <span className="font-medium">
                                                  {formatDate(selectedDate)}
                                                </span>
                                              </div>
                                            )}
                                            {selectedTime && (
                                              <div className="flex items-center gap-1.5 text-xs text-blue-700">
                                                <Clock size={12} />
                                                <span className="font-medium">
                                                  {selectedTime}
                                                </span>
                                              </div>
                                            )}
                                          </motion.div>
                                        )}
                                      </AnimatePresence>
                                    </div>
                                    <div className="mt-4 pt-4 border-t border-gray-100">
                                      <div className="flex items-center justify-between mb-3">
                                        <span className="text-sm text-gray-500">
                                          Starting from
                                        </span>
                                        <div className="flex items-center gap-0.5 text-xl font-extrabold gradient-text">
                                          <span className="text-sm">₹</span>
                                          {bookingFor?.price?.toLocaleString(
                                            "en-IN",
                                          ) || "0"}
                                        </div>
                                      </div>
                                      <motion.button
                                        whileHover={
                                          canContinue ? { scale: 1.02 } : {}
                                        }
                                        whileTap={
                                          canContinue ? { scale: 0.98 } : {}
                                        }
                                        onClick={handleContinue}
                                        disabled={!canContinue}
                                        className={`w-full py-3.5 rounded-xl font-bold text-sm transition-all ${canContinue ? "bg-fixon-gradient text-white hover:shadow-fixon-glow" : "bg-gray-100 text-gray-400 cursor-not-allowed"}`}
                                      >
                                        {!selectedDate
                                          ? "Select a Date to Continue"
                                          : !selectedTime
                                            ? "Select a Time to Continue"
                                            : "Continue to Book →"}
                                      </motion.button>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </motion.div>
                    );
                  })
                )}
              </div>

              <p className="mt-6 text-xs text-gray-400 bg-gray-50 border border-gray-100 rounded-xl px-4 py-3">
                <span className="font-semibold">Note:</span> Prices are starting
                estimates. Final cost depends on parts and site assessment. Our
                technician provides a full quote before work begins.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="h-16" />
    </div>
  );
}
