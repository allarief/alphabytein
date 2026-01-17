"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-100 border-t border-gray-700 mt-auto">
      <div className="max-w-7xl mx-auto px-6 py-10 grid md:grid-cols-3 gap-8">

        {/* Logo + Brand */}
        <div className="flex flex-col gap-4">
          <span className="text-xl font-bold tracking-wide text-white">
            ALPHABYTE<span className="text-gray-400">IN</span>
          </span>
          <p className="text-sm text-gray-300">
            Penyedia layanan IT Software & Hardware. Solusi teknologi untuk bisnis Anda.
          </p>
        </div>

        {/* Links */}
        <div className="flex flex-col gap-2">
          <h3 className="font-semibold text-white">Quick Links</h3>
          <Link href="/" className="hover:underline hover:text-white text-gray-300">Home</Link>
          <Link href="/services" className="hover:underline hover:text-white text-gray-300">Services</Link>
          <Link href="/portfolio" className="hover:underline hover:text-white text-gray-300">Portfolio</Link>
          <Link href="/about" className="hover:underline hover:text-white text-gray-300">About</Link>
          <Link href="/contact" className="hover:underline hover:text-white text-gray-300">Contact</Link>
        </div>

        {/* Contact */}
        <div className="flex flex-col gap-2">
          <h3 className="font-semibold text-white">Contact</h3>
          <p className="text-gray-300">Email: info@alphabytein.com</p>
          <p className="text-gray-300">Phone: +62 858 8135 1594</p>
          <p className="text-gray-300">Address: Bali, Indonesia</p>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-gray-700 mt-6 pt-4 text-center text-sm text-gray-400">
        &copy; {new Date().getFullYear()} Alphabytein. All rights reserved.
      </div>
    </footer>
  );
}
