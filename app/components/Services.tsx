'use client'

import { Briefcase, Target, Users, TrendingUp } from 'lucide-react'

const services = [
  {
    icon: Briefcase,
    title: 'Consulting',
    description: 'Strategic business consulting to help you achieve your goals and maximize growth potential.',
  },
  {
    icon: Target,
    title: 'Solutions',
    description: 'Tailored solutions designed specifically for your business needs and objectives.',
  },
  {
    icon: Users,
    title: 'Support',
    description: 'Dedicated support team available 24/7 to assist with any challenges or queries.',
  },
  {
    icon: TrendingUp,
    title: 'Growth',
    description: 'Proven strategies to accelerate your business growth and market expansion.',
  },
]

export function Services() {
  return (
    <section className="bg-white py-20 px-4 sm:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="mb-16 text-center">
          <p className="text-amber-500 text-sm font-semibold tracking-widest uppercase mb-4">
            What We Offer
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-light text-gray-900 mb-6">
            Our Services
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Comprehensive solutions designed to meet all your business requirements with excellence and dedication.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <div
                key={index}
                className="group bg-gradient-to-br from-gray-50 to-gray-100 p-8 rounded-lg hover:shadow-xl transition-all duration-300 border border-gray-200 hover:border-amber-400"
              >
                <div className="w-14 h-14 bg-amber-400 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Icon size={24} className="text-gray-900" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {service.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
