"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">

          {/* Logo + Text */}
          <Link href="/" className="flex items-center gap-2">
            <Image
              src="/logo.png" // ✅ langsung dari folder public
              alt="Logo Alphabytein"
              width={36}
              height={36}
              className="object-contain"
            />
            <span className="text-xl font-bold tracking-wide text-black">
              ALPHABYTE<span className="text-gray-500">IN</span>
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center text-black gap-8 text-sm font-medium">
            <Link href="/" className="hover:underline underline-offset-4">
              Home
            </Link>
            <Link href="/services" className="hover:underline underline-offset-4">
              Services
            </Link>
            <Link href="/portfolio" className="hover:underline underline-offset-4">
              Portfolio
            </Link>
            <Link href="/about" className="hover:underline underline-offset-4">
              About
            </Link>

          </div>

          {/* Mobile Button */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden flex flex-col gap-1"
          >
            <span className="w-6 h-0.5 bg-black" />
            <span className="w-6 h-0.5 bg-black" />
            <span className="w-6 h-0.5 bg-black" />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-white border-t border-black">
          <div className="flex flex-col px-6 py-4 gap-4 text-sm">
            <Link href="/" onClick={() => setOpen(false)}>Home</Link>
            <Link href="/services" onClick={() => setOpen(false)}>Services</Link>
            <Link href="/portfolio" onClick={() => setOpen(false)}>Portfolio</Link>
            <Link href="/about" onClick={() => setOpen(false)}>About</Link>
 
          </div>
        </div>
      )}
    </nav>
  );
}
