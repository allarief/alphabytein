"use client";

import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { services } from "../serviceData";

export default function ServiceDetail() {
  const params = useParams();
  const slug = params.slug;

  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    setAnimate(true);
  }, []);

  const service = services.find((s) => s.slug === slug);

  if (!service) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h1 className="text-3xl font-bold">Layanan Tidak Ditemukan</h1>
      </div>
    );
  }

  return (
    <main className="bg-white text-black">

      {/* ================= BREADCRUMB ================= */}
      <section className="py-4 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 text-sm text-gray-500">
          <Link href="/services" className="hover:underline">Layanan</Link> &gt; {service.title}
        </div>
      </section>

      {/* ================= BANNER & DETAIL ================= */}
      <section className="relative py-24 bg-gradient-to-r from-gray-50 via-white to-gray-50">
        <div className="max-w-7xl mx-auto px-6 md:flex md:items-center md:gap-12">

          {/* Banner Image */}
          <div
            className={`md:w-1/2 mb-8 md:mb-0 rounded-xl overflow-hidden shadow-lg transform transition duration-700 ${
              animate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            <Image
              src={service.img}
              alt={service.title}
              width={600}
              height={400}
              className="object-cover rounded-xl hover:scale-105 transition-transform duration-500"
            />
          </div>

          {/* Text Detail */}
          <div
            className={`md:w-1/2 transform transition duration-700 ${
              animate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-6">{service.title}</h1>
            <p className="text-gray-700 mb-6">{service.detail}</p>
            <Link
              href="/about"
              className="px-6 py-3 bg-black text-white font-semibold rounded hover:bg-gray-800 transition"
            >
              Hubungi Kami
            </Link>
          </div>
        </div>
      </section>

      {/* ================= FEATURES / BENEFIT ================= */}
      <section className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12">Fitur & Benefit</h2>

          <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-8">
            {service.features.map((feat, i) => (
              <div
                key={i}
                className={`flex items-start gap-4 bg-gray-50 p-6 rounded-xl shadow hover:shadow-lg transition transform duration-500 ${
                  animate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
                }`}
              >
                <div className="w-12 h-12 flex items-center justify-center bg-black text-white rounded-full font-bold text-lg">
                  {i + 1}
                </div>
                <p className="text-gray-700 font-medium">{feat}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= TESTIMONIALS ================= */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12">Apa Kata Klien Kami</h2>

          <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {service.testimonials.map((t, i) => (
              <div
                key={i}
                className={`bg-white p-6 rounded-xl shadow-lg flex flex-col items-center text-center transform transition duration-500 ${
                  animate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
                }`}
              >
                <p className="text-gray-700 italic mb-4">"{t.review}"</p>
                <p className="font-semibold">{t.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="py-24 bg-white text-center">
        <h2 className="text-3xl font-bold mb-6">Siap Meningkatkan Bisnis Anda?</h2>
        <p className="text-gray-700 mb-8">
          Hubungi kami sekarang dan dapatkan solusi IT profesional sesuai kebutuhan Anda.
        </p>
        <Link
          href="/about"
          className="px-8 py-4 bg-black text-white font-semibold rounded hover:bg-gray-800 transition"
        >
          Hubungi Kami
        </Link>
      </section>
    </main>
  );
}
