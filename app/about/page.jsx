"use client";

import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="bg-white min-h-screen">

      {/* ================= HERO / ABOUT ================= */}
      <section className="pt-24 pb-16 px-6 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-700 mb-4">
          Tentang Alphabytein
        </h1>
        <p className="text-gray-500 max-w-2xl mx-auto">
          Menyediakan layanan IT software & hardware premium untuk bisnis Anda.
          Profesional, cepat, dan inovatif.
        </p>
      </section>

      {/* ================= VISI & MISI ================= */}
      <section className="max-w-5xl mx-auto px-6 py-16 grid gap-12 md:grid-cols-2">
        <div className="bg-gray-50 rounded-2xl shadow-sm p-8">
          <h2 className="text-2xl font-semibold text-gray-700 mb-4">Visi</h2>
          <p className="text-gray-500">
            Menjadi penyedia layanan IT terdepan yang menghadirkan solusi inovatif dan handal untuk bisnis modern.
          </p>
        </div>
        <div className="bg-gray-50 rounded-2xl shadow-sm p-8">
          <h2 className="text-2xl font-semibold text-gray-700 mb-4">Misi</h2>
          <ul className="list-disc list-inside text-gray-500 space-y-2">
            <li>Menyediakan layanan IT profesional dengan standar tinggi.</li>
            <li>Mendukung efisiensi dan produktivitas bisnis klien.</li>
            <li>Memberikan layanan cepat, responsif, dan inovatif.</li>
            <li>Mengutamakan keamanan dan kualitas teknologi terbaru.</li>
          </ul>
        </div>
      </section>

      {/* ================= KONTAK ================= */}
      <section className="max-w-5xl mx-auto px-6 py-16 grid gap-10 md:grid-cols-2">
        <div className="bg-gray-50 rounded-2xl shadow-sm p-8">
          <h3 className="text-xl font-semibold text-gray-700 mb-6">Kontak Kami</h3>
          <ul className="space-y-5 text-gray-500">
            <li>
              <span className="font-semibold block mb-1">Email</span>
              <Link href="mailto:info@alphabytein.com" className="hover:underline">
                info@alphabytein.com
              </Link>
            </li>
            <li>
              <span className="font-semibold block mb-1">WhatsApp</span>
              <Link href="https://wa.me/6285881351594" target="_blank" className="hover:underline">
                +62 858 8135 1594
              </Link>
            </li>
            <li>
              <span className="font-semibold block mb-1">Instagram</span>
              <Link href="https://instagram.com/alphabytein" target="_blank" className="hover:underline">
                @alphabytein
              </Link>
            </li>
            <li>
              <span className="font-semibold block mb-1">Lokasi</span>
              Jimbaran, Bali
            </li>
          </ul>
        </div>

        {/* CTA */}
        <div className="bg-gray-500 rounded-2xl p-8 text-white flex flex-col justify-center">
          <h3 className="text-2xl font-semibold mb-4">Booking & Konsultasi</h3>
          <p className="text-gray-200 mb-8">
            Klik tombol di bawah untuk langsung terhubung dengan admin kami.
          </p>
          <Link
            href="https://wa.me/6285881351594"
            target="_blank"
            className="text-center bg-white text-gray-500 py-3 rounded-xl font-semibold hover:bg-gray-100 transition"
          >
            💬 Chat via WhatsApp
          </Link>
        </div>
      </section>

      {/* ================= REVIEW ================= */}
      <section className="max-w-6xl mx-auto px-6 pb-16">
        <h2 className="text-3xl font-semibold text-center text-gray-700 mb-12">
          Review Klien
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { name: "Rizky P.", text: "Layanan IT profesional & responsif, proyek selesai tepat waktu." },
            { name: "Sarah L.", text: "Solusi software dan hardware sangat memuaskan, sangat direkomendasikan." },
            { name: "Michael T.", text: "Support cepat dan teknisi handal, membuat bisnis kami lebih efisien." },
          ].map((r, i) => (
            <div key={i} className="bg-gray-50 rounded-2xl shadow-sm p-6">
              <div className="flex items-center mb-3">
                <span className="text-yellow-500 text-lg">★★★★★</span>
              </div>
              <p className="text-gray-500 mb-4 text-sm">“{r.text}”</p>
              <span className="font-semibold text-gray-700 text-sm">{r.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ================= MAP ================= */}
      <section className="max-w-6xl mx-auto px-6 pb-32">
        <div className="bg-gray-50 rounded-2xl shadow-sm overflow-hidden">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31543.73987331952!2d115.13937846771557!3d-8.78912497896338!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd24461fad25023%3A0x111cd5f0bda645dc!2sJimbaran%2C%20South%20Kuta%2C%20Badung%20Regency%2C%20Bali!5e0!3m2!1sen!2sid!4v1768645849979!5m2!1sen!2sid"
            width="100%"
            height="420"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>

    </div>
  );
}
