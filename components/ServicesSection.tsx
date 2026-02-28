"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";

type ApiService = {
  _id: string;
  service_name: string;
  service_description?: string;
  service_image?: string[];
  status?: string;
};

export default function ServicesSection() {
  const router = useRouter();
  const [services, setServices] = useState<ApiService[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    fetch("https://dev.backend.fixonn.in/api/v1/service/list")
      .then((r) => r.json())
      .then((d) => {
        if (!mounted) return;
        if (d && Array.isArray(d.data)) {
          const active = d.data.filter((s: any) => s.status === "active");
          setServices(active);
        } else {
          setError("Invalid response from services API");
        }
      })
      .catch((err) => {
        console.error(err);
        setError("Failed to load services");
      })
      .finally(() => mounted && setLoading(false));
    return () => {
      mounted = false;
    };
  }, []);

  const handleClick = async (service: ApiService) => {
    // Prefetch machine types for the selected service and save to sessionStorage
    try {
      const res = await fetch(
        `https://dev.backend.fixonn.in/api/v1/machine/type/get-machinetype-by-service/${service._id}`,
      );
      const data = await res.json();
      if (data && Array.isArray(data.data)) {
        const machines = data.data.filter((m: any) => m.status === "active");
        try {
          sessionStorage.setItem(
            `fixon_prefetch_machines_${service._id}`,
            JSON.stringify(machines),
          );
        } catch {}
      }
    } catch (err) {
      // ignore prefetch errors — navigation still proceeds
      console.error("Prefetch machines failed", err);
    }
    router.push(`/services/${service._id}`);
  };

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-4">
            Our Services
          </h2>
          <p className="text-xl text-gray-600">
            Tap a service to get started — choose your appliance &amp; book in
            minutes
          </p>
        </motion.div>

        {loading ? (
          <div className="text-center py-10">Loading services…</div>
        ) : error ? (
          <div className="text-center py-10 text-red-500">{error}</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <motion.div
                key={service._id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.07 }}
                whileHover={{
                  y: -6,
                  boxShadow: "0 20px 40px rgba(0,0,0,0.12)",
                }}
                className="group bg-white rounded-2xl overflow-hidden cursor-pointer shadow-sm border border-gray-100 hover:border-orange-200 transition-all duration-300"
                onClick={() => handleClick(service)}
              >
                {/* Image container */}
                <div className="relative h-44 overflow-hidden bg-gradient-to-br from-orange-50 to-red-50">
                  <img
                    src={service.service_image?.[0] || "/placeholder.jpg"}
                    alt={service.service_name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  {/* Subtle overlay on hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  {/* Top-right badge */}
                  <div className="absolute top-3 right-3">
                    <span className="text-xs font-semibold bg-white/90 backdrop-blur-sm text-orange-600 px-2.5 py-1 rounded-full shadow-sm border border-orange-100">
                      Available
                    </span>
                  </div>
                </div>

                {/* Card body */}
                <div className="p-5">
                  <h3 className="text-base font-bold text-gray-800 mb-2 leading-snug group-hover:text-orange-600 transition-colors duration-200">
                    {service.service_name}
                  </h3>
                  <p className="text-gray-500 text-xs leading-relaxed line-clamp-2 mb-4 min-h-[2.5rem]">
                    {service.service_description ||
                      "Professional service with certified experts. Fast, reliable & affordable."}
                  </p>

                  {/* CTA row */}
                  <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                    <span className="text-orange-600 text-xs font-bold uppercase tracking-wide">
                      Book Now
                    </span>
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center shadow-md group-hover:shadow-orange-300 group-hover:scale-110 transition-all duration-300">
                      <ArrowRight
                        size={14}
                        className="text-white group-hover:translate-x-0.5 transition-transform"
                      />
                    </div>
                  </div>
                </div>

                {/* Bottom accent line */}
                <div className="h-0.5 bg-gradient-to-r from-orange-400 to-red-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
