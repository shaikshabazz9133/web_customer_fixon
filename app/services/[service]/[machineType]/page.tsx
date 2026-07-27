"use client";

import { useParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ChevronRight,
  Clock,
  IndianRupee,
  CheckCircle2,
} from "lucide-react";
import Link from "next/link";
import {
  getServiceBySlug,
  getMachineTypeBySlug,
  ServiceType,
} from "@/lib/bookingData";
import Navbar from "@/components/Navbar";

export default function MachineTypePage() {
  const params = useParams();
  const router = useRouter();
  const serviceSlug = params.service as string;
  const machineSlug = params.machineType as string;

  const service = getServiceBySlug(serviceSlug);
  const machineType = service
    ? getMachineTypeBySlug(service, machineSlug)
    : undefined;

  if (!service || !machineType) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <h1 className="text-2xl font-bold text-gray-700">Page not found</h1>
        <Link href="/" className="text-fixon-orange underline">
          ← Back to Home
        </Link>
      </div>
    );
  }

  const handleBookNow = (serviceType: ServiceType) => {
    const bookingSelection = {
      service: service.title,
      serviceSlug: service.slug,
      serviceColor: service.color,
      machineType: machineType.name,
      machineSlug: machineType.slug,
      machineIcon: machineType.icon,
      serviceTypeName: serviceType.name,
      serviceTypePrice: serviceType.price,
      serviceTypeDescription: serviceType.description,
      serviceTypeDuration: serviceType.duration,
    };
    sessionStorage.setItem(
      "fixon_booking_selection",
      JSON.stringify(bookingSelection),
    );
    router.push("/book");
  };

  const ServiceIcon = service.icon;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white">
      <Navbar />

      {/* Hero Banner */}
      <div
        className={`pt-24 pb-14 bg-gradient-to-br ${service.color} relative overflow-hidden`}
      >
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-6 right-16 w-36 h-36 rounded-full bg-white/30" />
          <div className="absolute bottom-4 left-24 w-20 h-20 rounded-full bg-white/20" />
        </div>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Link
              href={`/services/${service.slug}`}
              className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-6 transition-colors"
            >
              <ArrowLeft size={18} />
              Back to {service.title}
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-4"
          >
            <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm text-3xl">
              {machineType.icon}
            </div>
            <div>
              <p className="text-white/70 text-sm font-medium uppercase tracking-wider">
                {service.title}
              </p>
              <h1 className="text-3xl md:text-4xl font-bold text-white mt-0.5">
                {machineType.name}
              </h1>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Breadcrumb */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center gap-2 text-sm text-gray-500 flex-wrap">
          <Link href="/" className="hover:text-fixon-orange transition-colors">
            Home
          </Link>
          <ChevronRight size={14} />
          <Link
            href={`/services/${service.slug}`}
            className="hover:text-fixon-orange transition-colors"
          >
            {service.title}
          </Link>
          <ChevronRight size={14} />
          <span className="text-gray-800 font-medium">{machineType.name}</span>
        </div>
      </div>

      {/* Service Types List */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
          className="mb-8"
        >
          <h2 className="text-2xl font-bold text-gray-800 mb-2">
            Choose Service Type
          </h2>
          <p className="text-gray-500 text-sm">
            Select the type of service you need. Click{" "}
            <span className="font-semibold text-fixon-orange">Book Now</span> to
            continue.
          </p>
        </motion.div>

        <div className="flex flex-col gap-4">
          {machineType.serviceTypes.map((st, index) => (
            <motion.div
              key={st.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.07 }}
              className="group bg-white rounded-2xl border border-gray-200 hover:border-fixon-orange/40 hover:shadow-fixon-card transition-all duration-300 overflow-hidden"
            >
              <div className="p-6 flex flex-col sm:flex-row sm:items-center gap-4">
                {/* Left: Details */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-8 h-8 bg-fixon-orange/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <CheckCircle2 size={18} className="text-fixon-orange" />
                    </div>
                    <h3 className="text-lg font-bold text-gray-800">
                      {st.name}
                    </h3>
                  </div>
                  <p className="text-gray-500 text-sm leading-relaxed ml-11">
                    {st.description}
                  </p>
                  <div className="flex items-center gap-4 mt-3 ml-11">
                    <div className="flex items-center gap-1.5 text-gray-500 text-sm">
                      <Clock size={14} />
                      <span>{st.duration}</span>
                    </div>
                    <div className="flex items-center gap-1 font-bold text-gray-800 text-base">
                      <IndianRupee size={15} />
                      <span>{st.price.toLocaleString("en-IN")}</span>
                      <span className="text-xs font-normal text-gray-400 ml-1">
                        onwards
                      </span>
                    </div>
                  </div>
                </div>

                {/* Right: Price + CTA */}
                <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-4 sm:gap-3 flex-shrink-0">
                  <div className="text-right hidden sm:block">
                    <div className="flex items-center gap-0.5 text-2xl font-extrabold gradient-text">
                      <span className="text-base">₹</span>
                      {st.price.toLocaleString("en-IN")}
                    </div>
                    <p className="text-xs text-gray-400">Starting price</p>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => handleBookNow(st)}
                    className="px-6 py-3 bg-fixon-gradient text-white font-semibold rounded-xl hover:shadow-fixon-glow transition-all whitespace-nowrap"
                  >
                    Book Now
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Info Box */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-10 p-5 bg-blue-50 border border-blue-100 rounded-2xl"
        >
          <p className="text-sm text-blue-700 leading-relaxed">
            <span className="font-semibold">Note:</span> Prices shown are
            starting estimates. Final cost may vary based on parts required and
            site assessment by the technician. Our technician will provide a
            full quote before any work begins.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
