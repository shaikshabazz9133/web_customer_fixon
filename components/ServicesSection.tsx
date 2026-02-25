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
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {services.map((service, index) => (
              <motion.div
                key={service._id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.07 }}
                whileHover={{ y: -6 }}
                className="group relative h-64 rounded-2xl overflow-hidden cursor-pointer shadow-md hover:shadow-fixon-card transition-all duration-300"
                onClick={() => handleClick(service)}
              >
                {/* Background image */}
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                  style={{
                    backgroundImage: `url(${service.service_image?.[0] || "/placeholder.jpg"})`,
                  }}
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/10 group-hover:from-black/90 group-hover:via-black/50 transition-all duration-300" />

                <div className="absolute top-3 left-3">
                  <div
                    className={`w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center shadow-lg`}
                  >
                    <img
                      src={service.service_image?.[0] || "/placeholder.jpg"}
                      alt={service.service_name}
                      className="w-6 h-6 object-cover rounded"
                    />
                  </div>
                </div>

                <div className="absolute top-3 right-3">
                  <span className="text-xs font-semibold bg-white/20 backdrop-blur-sm text-white px-2 py-1 rounded-full border border-white/30">
                    {/* Unknown count from API; show Types */}
                    Types
                  </span>
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <h3 className="text-lg font-bold text-white leading-tight mb-1">
                    {service.service_name}
                  </h3>
                  <p className="text-white/75 text-xs leading-snug line-clamp-2 mb-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-2 group-hover:translate-y-0">
                    {service.service_description}
                  </p>
                  <div className="flex items-center gap-1 text-fixon-orange text-xs font-semibold">
                    <span>Book Now</span>
                    <ArrowRight
                      size={14}
                      className="group-hover:translate-x-1 transition-transform"
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
