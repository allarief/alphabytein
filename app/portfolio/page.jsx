"use client";

import Image from "next/image";
import Link from "next/link";

// =====================
// Data Portfolio
// =====================
const portfolio = [
  { 
    title: "Project A", 
    img: "/project/project1.png", 
    subtitle: "Website Klinik", 
    desc: "Website klinik modern dengan sistem reservasi online yang memudahkan pasien dan staf.", 
    url: "https://www.klinikalmughni.com"
  },
  { 
    title: "Project B", 
    img: "/project/project2.png", 
    subtitle: "Website Rumah Sakit", 
    desc: "Platform profesional untuk rumah sakit, menampilkan informasi layanan, dokter, dan pendaftaran online.", 
    url: "https://klinik-artemisia.vercel.app/"
  },
  { 
    title: "Project C", 
    img: "/project/project3.png", 
    subtitle: "Website Jeep Tour", 
    desc: "Website interaktif untuk layanan adventure tour, menampilkan galeri, paket wisata, dan sistem booking online.", 
    url: "https://jeep-tour.vercel.app/"
  },
];

// =====================
// Portfolio Page
// =====================
export default function PortfolioPage() {
  return (
    <main className="bg-white text-black">

      {/* ================= HERO ================= */}
      <section className="py-32 bg-gray-50 text-center">
        <div className="max-w-4xl mx-auto px-6">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Portfolio Kami</h1>
          <p className="text-gray-700 mb-8">
            Lihat beberapa proyek terbaik kami yang telah membantu klien meningkatkan bisnis dan menghadirkan solusi IT profesional.
          </p>
          <Link
            href="/about"
            className="px-8 py-4 bg-black text-white font-semibold rounded hover:bg-gray-800 transition"
          >
            Hubungi Kami
          </Link>
        </div>
      </section>

      {/* ================= PORTFOLIO GRID ================= */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid sm:grid-cols-1 md:grid-cols-3 gap-8">

            {portfolio.map((item, i) => (
              <div
                key={i}
                className="relative group overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition transform hover:-translate-y-2 flex flex-col"
              >
                {/* Image */}
                <div className="w-full h-64 relative">
                  <Image
                    src={item.img}
                    alt={item.title}
                    fill
                    className="object-contain group-hover:scale-105 transition-transform duration-500 rounded-t-xl"
                  />
                </div>

                {/* Card Text */}
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-xl font-semibold mb-1">{item.title}</h3>
                  <span className="text-gray-500 mb-2">{item.subtitle}</span>
                  <p className="text-gray-700 flex-grow mb-4">{item.desc}</p>
                  <Link
                    href={item.url}
                    target="_blank"
                    className="mt-auto inline-block px-4 py-2 border border-black text-black font-semibold rounded hover:bg-black hover:text-white transition text-center"
                  >
                    Lihat Situs
                  </Link>
                </div>
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="py-24 bg-gray-50 text-center">
        <h2 className="text-3xl font-bold mb-6">Siap Mengembangkan Proyek Anda?</h2>
        <p className="text-gray-700 mb-8">
          Hubungi kami sekarang untuk mendapatkan solusi IT profesional yang sesuai dengan kebutuhan bisnis Anda.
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
