"use client";

import { useState } from "react";

interface Project {
  title: string;
  image: string;
  description: string;
  docs: string;
  github: string;
  link?: string;
}

const projects: Project[] = [
    {
      title: "TaskFlow - Task Manager",
      image: "/taskflow.png",
      description: "Aplikasi manajemen tugas berbasis web dengan fitur CRUD, filter, dan penyimpanan localStorage.",
      docs: "TaskFlow adalah aplikasi todo list interaktif yang memungkinkan pengguna menambah, menandai selesai, menghapus, dan menyaring tugas. Data tersimpan otomatis di browser menggunakan localStorage.",
      github: "https://github.com/naylazahiranisa/taskflow-app.git",
      link: "",
    },
    {
      title: "WeatherApp - Dashboard Cuaca",
      image: "/weatherapp.png",
      description: "Aplikasi cuaca real-time menggunakan Open-Meteo API. Cari cuaca kota mana pun di dunia.",
      docs: "WeatherApp menampilkan suhu, kelembaban, kecepatan angin, tekanan udara, dan kondisi cuaca terkini. Menggunakan geocoding API untuk pencarian kota dan Open-Meteo untuk data cuaca.",
      github: "https://github.com/naylazahiranisa/wheaterapp.git",
      link: "",
    },
    {
      title: "AnimeSearch - Cari Anime",
      image: "/animesearch.png",
      description: "Aplikasi pencarian anime menggunakan Jikan API (MyAnimeList). Jelajahi ribuan anime.",
      docs: "AnimeSearch memungkinkan pengguna mencari anime, melihat detail seperti skor, tahun rilis, jumlah episode, sinopsis, dan link ke MyAnimeList. Data diambil dari Jikan API v4 tanpa perlu API key.",
      github: "https://github.com/naylazahiranisa/animesearch-app.git",
      link: "",
    },
  {
    title: "TiketKita - Desain UX/UI",
    image: "/tiketkita.png",
    description: "Desain UI/UX menggunakan Canva untuk keperluan branding dan presentasi.",
    docs: "Koleksi desain visual yang dibuat di Canva meliputi poster, presentasi, dan desain branding untuk berbagai keperluan.",
    github: "#",
    link: "https://www.figma.com/proto/KkXcf2FRjeMVX6Isb6FjUG/UI-TIKETKITA?node-id=205-1232&p=f&t=ndissuGABH7LoNEO-0&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=205%3A1232",
  },
  {
    title: "Portfolio Website",
    image: "/myporto.png",
    description: "Website portofolio profesional berbasis Next.js dan Tailwind CSS dengan desain modern dan responsif.",
    docs: "Portfolio website ini dibangun menggunakan Next.js 16 dengan TypeScript dan Tailwind CSS. Fitur meliputi: navbar sticky, typing animation, skill grid dengan icons8, project cards dengan modal detail, contact form terintegrasi Formspree, dan 3 web app demo (TaskFlow, WeatherApp, AnimeSearch) yang bisa diakses langsung.",
    github: "https://github.com/naylazahiranisa/Portfolio-NZ.git",
    link: "/",
  },
  {
    title: "AssetOptima - IT Asset & License Optimizer",
    image: "/P7.png",
    description: "Enterprise IT Asset & License Optimizer dengan AI Analytics untuk deteksi pemborosan lisensi SaaS dan tracking aset fisik.",
    docs: "AssetOptima adalah platform enterprise yang mengintegrasikan mobile asset inventory tracking, QR-based asset validation, AI-driven SaaS cost optimization, predictive license forecasting menggunakan Prophet/ARIMA, anomaly detection dengan Isolation Forest untuk mendeteksi akun dormant, dan smart offboarding recommendation system. Target: mengurangi SaaS wastage 20-30%, akurasi anomaly detection >85% F1-Score, MAPE forecasting <15%.",
    github: "https://github.com/naylazahiranisa/UTS-Artificial-Intelligence-Nayla-Zahiranisa.git",
    link: "#",
  },
];

export default function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);

  return (
    <section id="projects" className="py-20 px-6 bg-gray-50">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-sm font-medium text-primary tracking-widest uppercase mb-3">
            My work
          </p>
          <h2 className="text-3xl md:text-4xl font-bold">
            Featured <span className="gradient-text">Projects</span>
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
          {projects.map((project, index) => (
            <div
              key={index}
              onClick={() => setSelected(project)}
              className="group relative h-44 rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer hover:-translate-y-1"
              style={{ backgroundImage: `url(${project.image})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <p className="text-white font-semibold text-sm">{project.title}</p>
                <p className="text-white/60 text-xs mt-0.5">Klik untuk detail</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
          onClick={() => setSelected(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl animate-fade-in-up max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-48 rounded-xl overflow-hidden mb-4 bg-gray-100">
              <img src={selected.image} alt={selected.title} className="w-full h-full object-cover" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">{selected.title}</h3>
            <p className="text-gray-600 text-sm mb-3">{selected.description}</p>
            <div className="bg-gray-50 rounded-lg p-3 mb-4">
              <p className="text-xs font-semibold text-gray-500 uppercase mb-1">Dokumentasi</p>
              <p className="text-gray-600 text-sm">{selected.docs}</p>
            </div>
            <div className="flex gap-3 flex-wrap">
              <a
                href={selected.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 bg-gray-900 text-white rounded-lg text-sm font-medium hover:bg-gray-800 transition-colors"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
                GitHub
              </a>
              {selected.link && selected.link !== "#" && (
                <a
                  href={selected.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg text-sm font-medium hover:bg-primary-dark transition-colors"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                  Live Demo
                </a>
              )}
              <button
                onClick={() => setSelected(null)}
                className="px-4 py-2 border border-gray-200 text-gray-600 rounded-lg text-sm font-medium hover:border-primary hover:text-primary transition-colors ml-auto"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
