'use client'

import { motion } from 'framer-motion'
import { Shield, Clock, DollarSign, Award, Headphones } from 'lucide-react'

const features = [
  {
    icon: Shield,
    title: 'Verified Professionals',
    description: 'All technicians are background-verified and certified',
  },
  {
    icon: Clock,
    title: 'On-Time Service',
    description: 'We value your time and ensure punctual service delivery',
  },
  {
    icon: DollarSign,
    title: 'Affordable Pricing',
    description: 'Transparent pricing with no hidden charges',
  },
  {
    icon: Award,
    title: 'Service Warranty',
    description: '30-day warranty on all services and repairs',
  },
  {
    icon: Headphones,
    title: '24/7 Support',
    description: 'Round-the-clock customer support for emergencies',
  },
]

export default function WhyChooseUs() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-4">
            Why Choose Fixon?
          </h2>
          <p className="text-xl text-gray-600">
            Your trusted partner for all home services
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="text-center group"
            >
              <div className="inline-block p-6 bg-gradient-to-br from-fixon-red/10 to-fixon-orange/10 rounded-2xl mb-4 group-hover:shadow-fixon-glow transition-all">
                <feature.icon 
                  className="text-fixon-red group-hover:scale-110 transition-transform" 
                  size={48} 
                />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
