'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { 
  ChevronRight, 
  Wind, 
  Refrigerator, 
  Waves, 
  Calendar, 
  MapPin,
  CheckCircle
} from 'lucide-react'

export default function BookingPage() {
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState({
    service: '',
    machineType: '',
    serviceType: '',
    date: '',
    timeSlot: '',
    address: '',
  })

  const services = [
    { name: 'AC Repair', icon: Wind, color: 'from-blue-500 to-cyan-500' },
    { name: 'Refrigerator Repair', icon: Refrigerator, color: 'from-purple-500 to-pink-500' },
    { name: 'Washing Machine', icon: Waves, color: 'from-green-500 to-emerald-500' },
  ]

  const machineTypes = {
    'AC Repair': ['Split AC', 'Window AC', 'Cassette AC', 'Portable AC'],
    'Refrigerator Repair': ['Single Door', 'Double Door', 'Side by Side', 'Mini Fridge'],
    'Washing Machine': ['Front Load', 'Top Load', 'Semi-Automatic', 'Fully Automatic'],
  }

  const serviceTypes = [
    'Installation',
    'Repair',
    'Maintenance',
    'Cleaning',
    'Gas Refill',
  ]

  const timeSlots = [
    '9:00 AM - 12:00 PM',
    '12:00 PM - 3:00 PM',
    '3:00 PM - 6:00 PM',
    '6:00 PM - 9:00 PM',
  ]

  const steps = [
    { number: 1, title: 'Select Service' },
    { number: 2, title: 'Machine Type' },
    { number: 3, title: 'Service Type' },
    { number: 4, title: 'Date & Time' },
    { number: 5, title: 'Address' },
    { number: 6, title: 'Confirm' },
  ]

  const handleNext = () => {
    if (currentStep < 6) setCurrentStep(currentStep + 1)
  }

  const handlePrevious = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white py-12 px-4">
      {/* Header */}
      <div className="max-w-5xl mx-auto mb-8">
        <Link href="/" className="inline-flex items-center text-fixon-red hover:text-fixon-orange mb-6">
          ← Back to Home
        </Link>
        
        <h1 className="text-4xl font-bold gradient-text mb-2">Book Your Service</h1>
        <p className="text-gray-600">Complete the steps to book your service</p>
      </div>

      {/* Progress Steps */}
      <div className="max-w-5xl mx-auto mb-12">
        <div className="flex items-center justify-between">
          {steps.map((step, index) => (
            <div key={step.number} className="flex items-center flex-1">
              <div className="flex flex-col items-center flex-1">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg transition-all ${
                  currentStep >= step.number
                    ? 'bg-fixon-gradient text-white shadow-fixon-glow'
                    : 'bg-gray-200 text-gray-400'
                }`}>
                  {currentStep > step.number ? <CheckCircle size={24} /> : step.number}
                </div>
                <span className={`text-xs mt-2 hidden md:block ${
                  currentStep >= step.number ? 'text-fixon-red font-semibold' : 'text-gray-400'
                }`}>
                  {step.title}
                </span>
              </div>
              {index < steps.length - 1 && (
                <div className={`h-1 flex-1 mx-2 rounded ${
                  currentStep > step.number ? 'bg-fixon-gradient' : 'bg-gray-200'
                }`} />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <motion.div
        key={currentStep}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3 }}
        className="max-w-3xl mx-auto"
      >
        <div className="glass-effect rounded-3xl p-8 shadow-fixon-card">
          {/* Step 1: Select Service */}
          {currentStep === 1 && (
            <div>
              <h2 className="text-2xl font-bold mb-6">Select Service</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {services.map((service) => (
                  <button
                    key={service.name}
                    onClick={() => setFormData({ ...formData, service: service.name })}
                    className={`p-6 rounded-2xl border-2 transition-all ${
                      formData.service === service.name
                        ? 'border-fixon-orange bg-fixon-gradient/10'
                        : 'border-gray-200 hover:border-fixon-orange/50'
                    }`}
                  >
                    <div className={`w-16 h-16 bg-gradient-to-br ${service.color} rounded-xl flex items-center justify-center mb-4 mx-auto`}>
                      <service.icon className="text-white" size={32} />
                    </div>
                    <h3 className="font-semibold text-center">{service.name}</h3>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 2: Machine Type */}
          {currentStep === 2 && (
            <div>
              <h2 className="text-2xl font-bold mb-6">Select Machine Type</h2>
              <div className="grid grid-cols-2 gap-4">
                {machineTypes[formData.service as keyof typeof machineTypes]?.map((type) => (
                  <button
                    key={type}
                    onClick={() => setFormData({ ...formData, machineType: type })}
                    className={`p-4 rounded-xl border-2 transition-all ${
                      formData.machineType === type
                        ? 'border-fixon-orange bg-fixon-gradient/10'
                        : 'border-gray-200 hover:border-fixon-orange/50'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 3: Service Type */}
          {currentStep === 3 && (
            <div>
              <h2 className="text-2xl font-bold mb-6">Select Service Type</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {serviceTypes.map((type) => (
                  <button
                    key={type}
                    onClick={() => setFormData({ ...formData, serviceType: type })}
                    className={`p-4 rounded-xl border-2 transition-all ${
                      formData.serviceType === type
                        ? 'border-fixon-orange bg-fixon-gradient/10'
                        : 'border-gray-200 hover:border-fixon-orange/50'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 4: Date & Time */}
          {currentStep === 4 && (
            <div>
              <h2 className="text-2xl font-bold mb-6">Select Date & Time</h2>
              <div className="space-y-6">
                <div>
                  <label className="block font-medium mb-2">Select Date</label>
                  <input
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-fixon-orange outline-none"
                  />
                </div>
                <div>
                  <label className="block font-medium mb-2">Select Time Slot</label>
                  <div className="grid grid-cols-2 gap-4">
                    {timeSlots.map((slot) => (
                      <button
                        key={slot}
                        onClick={() => setFormData({ ...formData, timeSlot: slot })}
                        className={`p-4 rounded-xl border-2 transition-all ${
                          formData.timeSlot === slot
                            ? 'border-fixon-orange bg-fixon-gradient/10'
                            : 'border-gray-200 hover:border-fixon-orange/50'
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 5: Address */}
          {currentStep === 5 && (
            <div>
              <h2 className="text-2xl font-bold mb-6">Enter Address</h2>
              <textarea
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                placeholder="Enter your complete address"
                rows={4}
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-fixon-orange outline-none"
              />
            </div>
          )}

          {/* Step 6: Confirmation */}
          {currentStep === 6 && (
            <div>
              <h2 className="text-2xl font-bold mb-6">Order Summary</h2>
              <div className="space-y-4 bg-gray-50 rounded-xl p-6">
                <div className="flex justify-between">
                  <span className="text-gray-600">Service:</span>
                  <span className="font-semibold">{formData.service}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Machine Type:</span>
                  <span className="font-semibold">{formData.machineType}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Service Type:</span>
                  <span className="font-semibold">{formData.serviceType}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Date & Time:</span>
                  <span className="font-semibold">{formData.date} | {formData.timeSlot}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Address:</span>
                  <span className="font-semibold text-right max-w-xs">{formData.address}</span>
                </div>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex justify-between mt-8">
            {currentStep > 1 && (
              <button
                onClick={handlePrevious}
                className="px-6 py-3 border-2 border-gray-300 rounded-xl font-semibold hover:bg-gray-50 transition-all"
              >
                Previous
              </button>
            )}
            {currentStep < 6 ? (
              <button
                onClick={handleNext}
                className="ml-auto px-6 py-3 bg-fixon-gradient text-white rounded-xl font-semibold hover:shadow-fixon-glow transition-all flex items-center"
              >
                Next <ChevronRight size={20} className="ml-1" />
              </button>
            ) : (
              <Link
                href="/dashboard"
                className="ml-auto px-6 py-3 bg-fixon-gradient text-white rounded-xl font-semibold hover:shadow-fixon-glow transition-all"
              >
                Place Work Order
              </Link>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  )
}
