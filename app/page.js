import Image from "next/image";
import Link from "next/link";

// =====================
// Data Services & Portfolio
// =====================
const services = [
  { title: "Software Development", desc: "Solusi aplikasi kustom untuk bisnis Anda.", img: "/layanan/layanan1.jpg" },
  { title: "Hardware Installation", desc: "Instalasi perangkat IT profesional.", img: "/layanan/layanan2.jpg" },
  { title: "IT Support", desc: "Layanan support 24/7 untuk bisnis Anda.", img: "/layanan/layanan31.jpg" },
];

const portfolio = [
  { title: "Project A", img: "/project/project1.png", subtitle: "Website Klinik" },
  { title: "Project B", img: "/project/project2.png", subtitle: "Website Rumah Sakit" },
  { title: "Project C", img: "/project/project3.png", subtitle: "Website Jeep Tour" },
];

// =====================
// HomePage Component
// =====================
export default function HomePage() {
  return (
    <main className="bg-white text-black">

      {/* ================= HERO ================= */}
      <section className="relative bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 py-32 text-center md:text-left md:flex md:items-center md:justify-between">
          <div className="md:w-1/2">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Solusi IT Premium untuk Bisnis Anda
            </h1>
            <p className="text-gray-700 mb-8">
              Alphabytein menyediakan layanan software dan hardware terbaik untuk meningkatkan produktivitas dan efisiensi perusahaan Anda.
            </p>
            <div className="flex justify-center md:justify-start gap-4">
              <Link
                href="/services"
                className="px-6 py-3 bg-black text-white font-semibold rounded hover:bg-gray-800 transition"
              >
                Lihat Layanan
              </Link>
              <Link
                href="/about"
                className="px-6 py-3 border border-black font-semibold rounded hover:bg-black hover:text-white transition"
              >
                Hubungi Kami
              </Link>
            </div>
          </div>

          <div className="hidden md:block md:w-1/2 relative">
            <Image
              src="/banner/herobanner.jpg"
              alt="Hero Image"
              width={500}
              height={400}
              className="rounded-xl object-cover shadow-xl"
            />
          </div>
        </div>
      </section>

      {/* ================= SERVICES ================= */}
      <section className="py-24 bg-white">
        <h2 className="text-3xl font-bold text-center mb-14">Layanan Kami</h2>
        <div className="max-w-6xl mx-auto grid sm:grid-cols-1 md:grid-cols-3 gap-8 px-6">
          {services.map((service, i) => (
            <div
              key={i}
              className="bg-gray-50 p-6 rounded-xl shadow hover:shadow-xl transition flex flex-col"
            >
              <div className="w-full h-64 relative mb-4">
                <Image
                  src={service.img}
                  alt={service.title}
                  fill
                  className="rounded-md object-cover"
                />
              </div>
              <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
              <p className="text-gray-700 flex-grow">{service.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= PORTFOLIO ================= */}
      <section className="py-24 bg-gray-50">
        <h2 className="text-3xl font-bold text-center mb-14">Portfolio</h2>

        <div className="max-w-6xl mx-auto px-6">
          <div className="grid sm:grid-cols-1 md:grid-cols-3 gap-6">
            {portfolio.map((item, i) => (
              <div key={i} className="relative group overflow-hidden rounded-xl shadow-lg">
                <div className="w-full h-64 relative">
                  <Image
                    src={item.img}
                    alt={item.title}
                    fill
                    className="object-contain group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                {/* Overlay teks di bawah */}
                <div className="absolute bottom-0 left-0 w-full bg-gray-900 bg-opacity-40 py-2 flex flex-col items-center opacity-0 group-hover:opacity-100 transition">
                  <span className="text-white font-semibold text-lg">{item.title}</span>
                  <span className="text-gray-200 text-sm">{item.subtitle}</span>
                </div>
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
