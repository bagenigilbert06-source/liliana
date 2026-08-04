'use client'

import Image from 'next/image'

export function Hero() {
  return (
    <div className="relative w-full h-screen bg-gradient-to-b from-gray-600 to-gray-800 overflow-hidden">
      {/* Background Image Overlay */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/40 to-black/50 z-10" />
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-80"
          style={{
            backgroundImage: `url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800"><defs><linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" style="stop-color:rgb(120,90,60);stop-opacity:0.4" /><stop offset="100%" style="stop-color:rgb(80,50,30);stop-opacity:0.6" /></linearGradient></defs><rect width="1200" height="800" fill="url(%23grad)"/><ellipse cx="150" cy="100" rx="200" ry="300" fill="rgb(100,70,40)" opacity="0.3"/><ellipse cx="1050" cy="150" rx="250" ry="350" fill="rgb(90,60,30)" opacity="0.2"/></svg>')`,
            backgroundSize: 'cover',
            backgroundAttachment: 'fixed'
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-20 h-full flex flex-col items-center justify-center text-center px-4 sm:px-8">
        <div className="max-w-4xl mx-auto mt-20">
          {/* Subtitle */}
          <p className="text-amber-300 text-sm sm:text-base font-semibold tracking-widest mb-6 uppercase">
            Welcome to Excellence
          </p>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-serif font-light text-white leading-tight mb-8 text-balance">
            Your Global Bridge to Solutions That Work
          </h1>

          {/* Description */}
          <p className="text-lg sm:text-xl text-gray-200 mb-12 max-w-3xl mx-auto leading-relaxed">
            We are a conglomerate of service-driven companies committed to delivering high-quality, convenient, efficient, and value-for-money solutions to its clients.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="bg-amber-400 hover:bg-amber-500 text-gray-900 font-semibold py-3 px-8 rounded-full transition transform hover:scale-105">
              Learn More
            </button>
            <button className="border-2 border-amber-400 text-amber-300 hover:bg-amber-400 hover:text-gray-900 font-semibold py-3 px-8 rounded-full transition">
              Get in Touch
            </button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 animate-bounce">
        <div className="text-amber-400 text-xs font-semibold tracking-widest uppercase mb-2">Scroll</div>
        <svg className="w-5 h-8 text-amber-400 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </div>
  )
}
