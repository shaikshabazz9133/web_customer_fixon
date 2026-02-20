"use client";

import { motion } from "framer-motion";
import {
  Wind,
  Refrigerator,
  Waves,
  Microwave,
  Wrench,
  Zap,
  PaintBucket,
  Hammer,
  ArrowRight,
} from "lucide-react";

const services = [
  {
    icon: Wind,
    title: "AC Repair",
    description:
      "Professional AC installation, repair, and maintenance services",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: Refrigerator,
    title: "Refrigerator Repair",
    description: "Expert fridge repair for all brands and models",
    color: "from-purple-500 to-pink-500",
  },
  {
    icon: Waves,
    title: "Washing Machine",
    description: "Complete washing machine repair and service",
    color: "from-green-500 to-emerald-500",
  },
  {
    icon: Microwave,
    title: "Microwave",
    description: "Quick microwave repair and maintenance",
    color: "from-orange-500 to-red-500",
  },
  {
    icon: Wrench,
    title: "Plumbing",
    description: "24/7 emergency plumbing services",
    color: "from-indigo-500 to-blue-500",
  },
  {
    icon: Zap,
    title: "Electrical",
    description: "Certified electrical repair and installation",
    color: "from-yellow-500 to-orange-500",
  },
  {
    icon: PaintBucket,
    title: "Painting",
    description: "Professional painting services for homes and offices",
    color: "from-pink-500 to-rose-500",
  },
  {
    icon: Hammer,
    title: "Carpentry",
    description: "Custom carpentry and furniture repair",
    color: "from-amber-600 to-orange-600",
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-4">
            Our Services
          </h2>
          <p className="text-xl text-gray-600">
            Professional services for all your home needs
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group relative h-full"
            >
              <div className="glass-effect rounded-2xl p-6 h-full hover:shadow-fixon-card transition-all duration-300 border-2 border-transparent hover:border-fixon-orange/30 flex flex-col">
                <div
                  className={`w-16 h-16 bg-gradient-to-br ${service.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
                >
                  <service.icon className="text-white" size={32} />
                </div>

                <h3 className="text-xl font-bold text-gray-800 mb-2">
                  {service.title}
                </h3>

                <p className="text-gray-600 mb-4 flex-grow">
                  {service.description}
                </p>

                <button className="flex items-center text-fixon-orange font-medium group-hover:gap-2 transition-all mt-auto">
                  View Details
                  <ArrowRight
                    size={18}
                    className="ml-1 group-hover:translate-x-1 transition-transform"
                  />
                </button>

                <div className="absolute inset-0 rounded-2xl bg-fixon-gradient opacity-0 group-hover:opacity-5 transition-opacity" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
