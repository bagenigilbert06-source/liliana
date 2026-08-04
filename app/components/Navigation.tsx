'use client'

import Link from 'next/link'
import { Mail } from 'lucide-react'

export function Navigation() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white rounded-b-3xl mx-6 mt-6 shadow-lg">
      <div className="max-w-7xl mx-auto px-8 py-6">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-12 h-12 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full flex items-center justify-center">
              <span className="text-white font-serif font-bold text-lg">LA</span>
            </div>
            <div className="hidden sm:block">
              <div className="text-sm font-serif text-amber-600">LILIANA</div>
              <div className="text-xs text-gray-600">ATHO</div>
            </div>
          </div>

          {/* Nav Links */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="#" className="text-amber-500 font-semibold text-sm hover:text-amber-600 transition">
              Home
            </Link>
            <Link href="#" className="text-gray-800 font-semibold text-sm hover:text-amber-600 transition">
              About Us
            </Link>
            <Link href="#" className="text-gray-800 font-semibold text-sm hover:text-amber-600 transition">
              Our Services
            </Link>
            <Link href="#" className="text-gray-800 font-semibold text-sm hover:text-amber-600 transition">
              Our Team
            </Link>
            <Link href="#" className="text-gray-800 font-semibold text-sm hover:text-amber-600 transition">
              News
            </Link>
          </div>

          {/* Right Section */}
          <div className="flex items-center space-x-4">
            <div className="text-right hidden lg:block border-r border-gray-300 pr-4">
              <div className="text-gray-800 font-semibold text-sm">+254 204 404 243</div>
            </div>
            <button className="bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-gray-900 font-semibold py-2 px-6 rounded-full transition flex items-center space-x-2">
              <Mail size={16} />
              <span className="text-sm">Get in Touch</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}
