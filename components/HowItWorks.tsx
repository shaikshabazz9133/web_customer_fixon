"use client";

import { motion } from "framer-motion";
import { Search, Calendar, UserCheck, Receipt } from "lucide-react";

const steps = [
  {
    icon: Search,
    title: "Choose Service",
    description: "Select the service you need from our wide range of offerings",
    number: "01",
  },
  {
    icon: Calendar,
    title: "Pick Schedule",
    description: "Choose your preferred date and time slot",
    number: "02",
  },
  {
    icon: UserCheck,
    title: "Technician Visits",
    description: "Our verified professional arrives at your doorstep",
    number: "03",
  },
  {
    icon: Receipt,
    title: "Get Invoice",
    description: "Receive instant invoice after work order completion",
    number: "04",
  },
];

export default function HowItWorks() {
  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-4">
            How Fixon Works
          </h2>
          <p className="text-xl text-gray-600">
            Simple steps to get your service done
          </p>
        </motion.div>

        <div className="relative">
          {/* Timeline connector */}
          <div className="hidden lg:block absolute top-24 left-0 right-0 h-1 bg-gradient-to-r from-fixon-red via-fixon-orange to-fixon-red transform -translate-y-1/2" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="relative h-full"
              >
                <div className="bg-white rounded-2xl p-8 shadow-fixon-card hover:shadow-2xl transition-all duration-300 text-center relative z-10 h-full flex flex-col">
                  <div className="relative inline-block mb-6">
                    <div className="w-20 h-20 bg-fixon-gradient rounded-full flex items-center justify-center">
                      <step.icon className="text-white" size={36} />
                    </div>
                    <div className="absolute -top-2 -right-2 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center">
                      <span className="text-fixon-red font-bold">
                        {step.number}
                      </span>
                    </div>
                  </div>

                  <h3 className="text-2xl font-bold text-gray-800 mb-3">
                    {step.title}
                  </h3>

                  <p className="text-gray-600 flex-grow">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
