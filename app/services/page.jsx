"use client";

import Image from "next/image";
import Link from "next/link";
import { services } from "./serviceData"; // ✅ relative path benar

export default function ServicesPage() {
  return (
    <main className="bg-white text-black min-h-screen">
      <section className="py-24 max-w-7xl mx-auto px-6">
        <h1 className="text-4xl font-bold text-center mb-12">Layanan Kami</h1>
        <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {services.map((service) => (
            <div
              key={service.slug}
              className="bg-gray-50 rounded-xl shadow hover:shadow-xl transition flex flex-col"
            >
              <div className="w-full h-64 relative rounded-t-xl overflow-hidden">
                <Image
                  src={service.img}
                  alt={service.title}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
                <p className="text-gray-700 flex-grow">{service.desc}</p>
                <Link
                  href={`/services/${service.slug}`} // ✅ Link ke [slug]
                  className="mt-4 inline-block px-4 py-2 border border-black text-black font-semibold rounded hover:bg-black hover:text-white transition"
                >
                  Pelajari Lebih Lanjut
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
