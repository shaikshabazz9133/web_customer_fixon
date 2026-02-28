"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

const slides = [
  {
    id: 1,
    title: "AC Repair & Service",
    subtitle: "Expert technicians for all AC brands",
    image:
      "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=1200&h=600&fit=crop&auto=format",
    fallback: "linear-gradient(135deg, #0a1628 0%, #0d2137 50%, #102a45 100%)",
  },
  {
    id: 2,
    title: "House Maintenance",
    subtitle: "Complete home care solutions",
    image:
      "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=1200&h=600&fit=crop",
    fallback: "linear-gradient(135deg, #2d4a22 0%, #1a3a12 50%, #2d5a1b 100%)",
  },
  {
    id: 3,
    title: "Plumbing Services",
    subtitle: "24/7 emergency plumbing support",
    image:
      "https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?w=1200&h=600&fit=crop",
    fallback: "linear-gradient(135deg, #1a3a5c 0%, #0d2840 50%, #1e4060 100%)",
  },
  {
    id: 4,
    title: "Electrical Services",
    subtitle: "Safe and certified electricians",
    image:
      "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=1200&h=600&fit=crop",
    fallback: "linear-gradient(135deg, #3d2a00 0%, #5c4000 50%, #3d2a00 100%)",
  },
  {
    id: 5,
    title: "Washing Machine Repair",
    subtitle: "Quick fixes for all washing machines",
    image:
      "https://images.unsplash.com/photo-1626806819282-2c1dc01a5e0c?w=1200&h=600&fit=crop",
    fallback: "linear-gradient(135deg, #1a2a4a 0%, #0d1f3c 50%, #1e2d52 100%)",
  },
  {
    id: 6,
    title: "Refrigerator Repair",
    subtitle: "Expert fridge repair & maintenance",
    image:
      "https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?w=1200&h=600&fit=crop",
    fallback: "linear-gradient(135deg, #0d2d3a 0%, #062030 50%, #0d3040 100%)",
  },
];

export default function HeroCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <div className="relative h-[500px] md:h-[550px] overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7 }}
          className="absolute inset-0"
        >
          {/* Fallback gradient — always visible, image layers on top when loaded */}
          <div
            className="absolute inset-0"
            style={{ background: slides[currentSlide].fallback }}
          />
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${slides[currentSlide].image})` }}
          />
          <div className="absolute inset-0 bg-black/30" />

          <div className="relative h-full flex items-center justify-start md:justify-center text-center px-4 pb-24">
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="max-w-3xl"
            >
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-3 md:mb-4">
                {slides[currentSlide].title}
              </h1>
              <p className="text-lg md:text-xl lg:text-2xl text-white/95 mb-0">
                {slides[currentSlide].subtitle}
              </p>
            </motion.div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation Buttons */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 p-2.5 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/40 transition-all z-20"
      >
        <ChevronLeft className="text-white" size={28} />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 p-2.5 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/40 transition-all z-20"
      >
        <ChevronRight className="text-white" size={28} />
      </button>

      {/* Indicators */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2 z-20">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-2.5 h-2.5 rounded-full transition-all ${
              currentSlide === index ? "bg-white w-8" : "bg-white/60"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
