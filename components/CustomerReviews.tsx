'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Star, Quote } from 'lucide-react'

const reviews = [
  {
    id: 1,
    name: 'Rajesh Kumar',
    rating: 5,
    review: 'Excellent service! The technician was professional and fixed my AC in no time. Highly recommended!',
    service: 'AC Repair',
    avatar: 'RK',
  },
  {
    id: 2,
    name: 'Priya Sharma',
    rating: 5,
    review: 'Very satisfied with the washing machine repair. Quick response and affordable pricing.',
    service: 'Washing Machine Repair',
    avatar: 'PS',
  },
  {
    id: 3,
    name: 'Amit Patel',
    rating: 5,
    review: 'Professional plumbers who solved my issue within hours. Great customer service!',
    service: 'Plumbing',
    avatar: 'AP',
  },
  {
    id: 4,
    name: 'Neha Singh',
    rating: 5,
    review: 'Best electrical service in town. They installed ceiling fans perfectly. Will use again!',
    service: 'Electrical Services',
    avatar: 'NS',
  },
]

export default function CustomerReviews() {
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % reviews.length)
    }, 4000)
    return () => clearInterval(timer)
  }, [])

  return (
    <section className="py-20 bg-gradient-to-br from-fixon-red to-fixon-orange relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-64 h-64 bg-white rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-white rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            What Our Customers Say
          </h2>
          <p className="text-xl text-white/90">
            Trusted by thousands of happy customers
          </p>
        </motion.div>

        <div className="relative max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.5 }}
              className="bg-white rounded-3xl p-8 md:p-12 shadow-2xl"
            >
              <Quote className="text-fixon-orange mb-4" size={48} />
              
              <div className="flex mb-4">
                {[...Array(reviews[currentIndex].rating)].map((_, i) => (
                  <Star key={i} className="text-yellow-400 fill-yellow-400" size={24} />
                ))}
              </div>

              <p className="text-xl text-gray-700 mb-6 italic">
                "{reviews[currentIndex].review}"
              </p>

              <div className="flex items-center">
                <div className="w-14 h-14 bg-fixon-gradient rounded-full flex items-center justify-center text-white font-bold text-lg mr-4">
                  {reviews[currentIndex].avatar}
                </div>
                <div>
                  <h4 className="font-bold text-gray-800 text-lg">
                    {reviews[currentIndex].name}
                  </h4>
                  <p className="text-fixon-orange">
                    {reviews[currentIndex].service}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="flex justify-center mt-8 space-x-2">
            {reviews.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-all ${
                  currentIndex === index ? 'bg-white w-8' : 'bg-white/50'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
