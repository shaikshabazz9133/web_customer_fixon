"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin } from "lucide-react";

const contactInfo = [
  {
    icon: Phone,
    title: "Phone",
    details: "+91 63648 79344",
    link: "tel:+916364879344",
    description: "Call us anytime — we're happy to help",
  },
  {
    icon: Mail,
    title: "Email",
    details: "admin@codersnest.in",
    link: "mailto:admin@codersnest.in",
    description: "Drop us an email for any queries",
  },
  {
    icon: MapPin,
    title: "Address",
    details: "Kothanur, Bengaluru, Karnataka 560077",
    link: "https://maps.google.com/?q=Kothanur,Bengaluru,Karnataka+560077",
    description: "Visit us at our office",
  },
];

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="py-20 bg-gradient-to-br from-gray-50 to-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-4">
            Get In Touch
          </h2>
          <p className="text-xl text-gray-600">
            We&apos;d love to hear from you
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Contact Info Cards */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-bold text-gray-800 mb-3">
              Contact Information
            </h3>
            <p className="text-gray-500 mb-8 leading-relaxed">
              Have a question or need assistance? Reach out to us — our team is
              always ready to help.
            </p>

            <div className="space-y-4">
              {contactInfo.map((item, index) => (
                <motion.a
                  key={item.title}
                  href={item.link}
                  target={item.title === "Address" ? "_blank" : undefined}
                  rel={
                    item.title === "Address" ? "noopener noreferrer" : undefined
                  }
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex items-start gap-4 p-5 bg-white rounded-2xl shadow-sm border border-gray-100 hover:border-orange-200 hover:shadow-md transition-all duration-300 group"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-500 rounded-xl flex items-center justify-center flex-shrink-0 shadow-md group-hover:scale-110 transition-transform duration-300">
                    <item.icon className="text-white" size={22} />
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-bold text-gray-800 mb-0.5 text-sm uppercase tracking-wide">
                      {item.title}
                    </h4>
                    <p className="text-gray-800 font-semibold text-base break-words">
                      {item.details}
                    </p>
                    <p className="text-gray-400 text-xs mt-0.5">
                      {item.description}
                    </p>
                  </div>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Google Map Embed */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div
              className="rounded-2xl overflow-hidden shadow-lg border border-gray-200"
              style={{ height: "420px" }}
            >
              <iframe
                title="Fixon Location — Kothanur, Bengaluru"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                src="https://maps.google.com/maps?q=Kothanur,+Bengaluru,+Karnataka+560077&output=embed&z=15"
              />
            </div>
            <p className="text-center text-gray-400 text-xs mt-3 flex items-center justify-center gap-1">
              <MapPin size={12} className="text-orange-500" />
              Kothanur, Bengaluru, Karnataka 560077
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
