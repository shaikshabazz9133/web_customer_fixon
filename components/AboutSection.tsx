"use client";

import { motion } from "framer-motion";
import { Award, Users, Clock, Shield } from "lucide-react";

const features = [
  {
    icon: Award,
    title: "Expert Professionals",
    description: "Highly trained and certified technicians",
  },
  {
    icon: Users,
    title: "10K+ Happy Customers",
    description: "Trusted by thousands of satisfied clients",
  },
  {
    icon: Clock,
    title: "24/7 Support",
    description: "Round-the-clock customer service",
  },
  {
    icon: Shield,
    title: "Quality Guarantee",
    description: "100% satisfaction guaranteed",
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-6">
              About Fixon
            </h2>
            <p className="text-lg text-gray-600 mb-6">
              Fixon is your trusted partner for all home service needs. We
              connect you with verified, skilled professionals who deliver
              exceptional service quality at your doorstep.
            </p>
            <p className="text-lg text-gray-600 mb-8">
              With years of experience and thousands of satisfied customers,
              we're committed to making home maintenance simple, reliable, and
              hassle-free. Our mission is to provide high-quality services that
              exceed your expectations every time.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-6">
              <div className="text-center p-4 bg-gradient-to-br from-fixon-red/10 to-fixon-orange/10 rounded-xl">
                <h3 className="text-4xl font-bold gradient-text mb-1">10K+</h3>
                <p className="text-gray-600">Happy Customers</p>
              </div>
              <div className="text-center p-4 bg-gradient-to-br from-fixon-red/10 to-fixon-orange/10 rounded-xl">
                <h3 className="text-4xl font-bold gradient-text mb-1">500+</h3>
                <p className="text-gray-600">Expert Technicians</p>
              </div>
              <div className="text-center p-4 bg-gradient-to-br from-fixon-red/10 to-fixon-orange/10 rounded-xl">
                <h3 className="text-4xl font-bold gradient-text mb-1">98%</h3>
                <p className="text-gray-600">Satisfaction Rate</p>
              </div>
              <div className="text-center p-4 bg-gradient-to-br from-fixon-red/10 to-fixon-orange/10 rounded-xl">
                <h3 className="text-4xl font-bold gradient-text mb-1">24/7</h3>
                <p className="text-gray-600">Service Available</p>
              </div>
            </div>
          </motion.div>

          {/* Right Features */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white p-6 rounded-2xl shadow-fixon-card hover:shadow-2xl transition-all border-2 border-transparent hover:border-fixon-orange/30"
              >
                <div className="w-14 h-14 bg-fixon-gradient rounded-xl flex items-center justify-center mb-4">
                  <feature.icon className="text-white" size={28} />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
