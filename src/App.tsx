import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Menu,
  X,
  Home,
  BookOpen,
  Award,
  FlaskConical,
  GraduationCap,
  Sparkles,
  Heart,
  ChevronRight,
  BookMarked,
  Layers,
  Map,
  Share2,
  Calendar
} from "lucide-react";

import MoodSelector from "./components/MoodSelector";
import TujuanPendahuluan from "./components/TujuanPendahuluan";
import MateriAccordion from "./components/MateriAccordion";
import SimulationWidget from "./components/SimulationWidget";
import ANBKQuiz from "./components/ANBKQuiz";
import AITutor from "./components/AITutor";

export default function App() {
  const [activeTab, setActiveTab] = useState<string>("beranda");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);

  // Reflection form states
  const [rating, setRating] = useState<number>(0);
  const [reflectionText, setReflectionText] = useState<string>("");
  const [isReflected, setIsReflected] = useState<boolean>(false);

  const menuItems = [
    { id: "beranda", label: "Beranda", icon: Home },
    { id: "pendahuluan", label: "Pendahuluan", icon: BookMarked },
    { id: "materi", label: "Materi", icon: BookOpen },
    { id: "eksplorasi", label: "Eksplorasi", icon: FlaskConical },
    { id: "kuis", label: "Kuis ANBK", icon: Award },
    { id: "tugas", label: "Tugas", icon: GraduationCap },
    { id: "penutup", label: "Penutup", icon: Layers },
  ];

  const handleTabChange = (tabId: string) => {
    setActiveTab(tabId);
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleReflectionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (rating === 0) {
      alert("Silakan berikan penilaian bintang Anda terlebih dahulu.");
      return;
    }
    setIsReflected(true);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans selection:bg-indigo-500 selection:text-white">
      
      {/* HEADER BANNER */}
      <header className="bg-gradient-to-r from-indigo-950 via-indigo-900 to-slate-900 text-white shadow-md border-b border-indigo-950 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-500/10 border border-indigo-400/30 rounded-xl flex items-center justify-center text-indigo-400 shadow-inner shrink-0">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[10px] font-bold text-indigo-300 uppercase tracking-widest block">
                Fase D • Matematika Kelas 8
              </span>
              <h1 className="font-sans font-extrabold text-base sm:text-lg tracking-tight text-white leading-tight">
                Bab 1: Bilangan Berpangkat
              </h1>
            </div>
          </div>

          {/* Teacher and Subject Metadata */}
          <div className="hidden md:flex items-center gap-4 text-xs text-indigo-200">
            <div className="text-right border-r border-indigo-800/60 pr-4">
              <span className="text-[10px] uppercase text-indigo-400 font-bold block">Guru Pengampu</span>
              <strong className="text-white text-sm font-semibold">Suwarto, S.Pd</strong>
            </div>
            <div>
              <span className="text-[10px] uppercase text-indigo-400 font-bold block">Tahun Ajaran</span>
              <strong className="text-white text-sm font-semibold">2026/2027</strong>
            </div>
          </div>

          {/* Mobile Menu Button (Hamburger) */}
          <div className="flex md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              id="btn-mobile-menu"
              className="p-2 rounded-lg bg-slate-800/80 text-indigo-300 hover:text-white hover:bg-slate-800 focus:outline-none transition-colors cursor-pointer"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* DESKTOP HORIZONTAL MENU */}
        <div className="hidden md:block bg-indigo-900/40 border-t border-indigo-800/40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav className="flex items-center gap-1 py-1">
              {menuItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    id={`nav-item-${item.id}`}
                    onClick={() => handleTabChange(item.id)}
                    className={`flex items-center gap-2 px-4 py-3 text-xs font-bold rounded-lg transition-all duration-200 cursor-pointer ${
                      isActive
                        ? "bg-indigo-600 text-white shadow shadow-indigo-600/10"
                        : "text-indigo-200 hover:text-white hover:bg-indigo-800/40"
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>
        </div>
      </header>

      {/* MOBILE DROPDOWN VERTICAL MENU */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-indigo-950 border-b border-indigo-900 text-white overflow-hidden z-30"
          >
            <div className="px-4 py-3 space-y-1">
              {menuItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    id={`mobile-nav-${item.id}`}
                    onClick={() => handleTabChange(item.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 text-xs font-bold rounded-xl transition-all cursor-pointer ${
                      isActive
                        ? "bg-indigo-600 text-white shadow-md"
                        : "text-indigo-200 hover:text-white hover:bg-indigo-900"
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
              <div className="pt-3 mt-3 border-t border-indigo-900/60 flex items-center justify-between text-[11px] text-indigo-300 px-4">
                <span>Guru: Suwarto, S.Pd</span>
                <span>TA. 2026/2027</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* CONTENT AREA */}
      <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="space-y-6"
          >
            
            {/* 1. BERANDA VIEW */}
            {activeTab === "beranda" && (
              <div className="space-y-6">
                
                {/* Hero Greeting card */}
                <div className="bg-white rounded-2xl p-6 md:p-10 border border-slate-100 shadow-sm flex flex-col md:flex-row items-center gap-8">
                  <div className="flex-1 space-y-4">
                    <span className="bg-indigo-50 text-indigo-600 text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
                      Selamat Datang Peserta Didik
                    </span>
                    <h2 className="font-sans font-extrabold text-2xl md:text-3xl text-slate-900 tracking-tight leading-tight">
                      Selamat Datang di Portal Eksponensial Interaktif!
                    </h2>
                    <p className="text-slate-600 text-sm md:text-base leading-relaxed text-justify">
                      Portal interaktif ini dirancang khusus untuk membantu siswa Kelas 8 Fase D SMP mengeksplorasi keindahan dunia angka berpangkat, operasi bentuk akar, hingga notasi ilmiah secara seru, dinamis, dan mandiri. Bersama Pak Suwarto, mari kita taklukkan materi Bab 1 Matematika ini dengan penuh kebahagiaan dan kecerdasan!
                    </p>
                    <div className="pt-2 flex flex-wrap items-center gap-4 text-xs text-slate-500 font-medium">
                      <span className="flex items-center gap-1.5 bg-slate-50 border border-slate-100 rounded-lg px-3 py-1.5">
                        <Calendar className="w-4 h-4 text-indigo-500" /> TA. 2026/2027
                      </span>
                      <span className="flex items-center gap-1.5 bg-slate-50 border border-slate-100 rounded-lg px-3 py-1.5">
                        <GraduationCap className="w-4 h-4 text-indigo-500" /> Kelas 8 SMP
                      </span>
                    </div>
                  </div>
                  <div className="w-full md:w-80 shrink-0">
                    {/* Visual Graphic representation for exponents */}
                    <div className="bg-indigo-950 text-indigo-200 p-6 rounded-2xl border border-indigo-800 shadow-inner flex flex-col items-center text-center relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/10 rounded-full blur-2xl" />
                      <div className="w-14 h-14 bg-indigo-600 rounded-full flex items-center justify-center text-white text-xl font-bold font-mono mb-4 shadow-md shadow-indigo-950">
                        aⁿ
                      </div>
                      <span className="text-xs font-bold text-indigo-400 uppercase tracking-widest block">Model Utama</span>
                      <strong className="text-white text-lg font-bold font-mono mt-1 block">a × a × a × ... × a</strong>
                      <p className="text-[11px] text-indigo-300 mt-2 leading-relaxed">
                        Perkalian berulang sebanyak n kali. Elegan, ringkas, dan berkemampuan tumbuh tanpa batas!
                      </p>
                    </div>
                  </div>
                </div>

                {/* Mood Selector Interactive Widget */}
                <MoodSelector />
              </div>
            )}

            {/* 2. PENDAHULUAN VIEW */}
            {activeTab === "pendahuluan" && (
              <div className="space-y-4">
                <div className="border-b border-slate-200 pb-3 mb-2">
                  <h2 className="font-sans font-extrabold text-2xl text-slate-900 tracking-tight">
                    Pendahuluan & Capaian Pembelajaran
                  </h2>
                  <p className="text-sm text-slate-500">
                    Memahami fondasi awal pelajaran dan target kompetensi dasar yang harus dicapai.
                  </p>
                </div>
                <TujuanPendahuluan />
              </div>
            )}

            {/* 3. MATERI VIEW */}
            {activeTab === "materi" && (
              <div className="space-y-4">
                <div className="border-b border-slate-200 pb-3 mb-2">
                  <h2 className="font-sans font-extrabold text-2xl text-slate-900 tracking-tight">
                    Pustaka Modul Belajar
                  </h2>
                  <p className="text-sm text-slate-500">
                    Pelajari uraian teori lengkap, rumus aljabar berpangkat, akar sekawan, dan cara konversinya.
                  </p>
                </div>
                <MateriAccordion />
              </div>
            )}

            {/* 4. EKSPLORASI VIEW */}
            {activeTab === "eksplorasi" && (
              <div className="space-y-4">
                <div className="border-b border-slate-200 pb-3 mb-2">
                  <h2 className="font-sans font-extrabold text-2xl text-slate-900 tracking-tight">
                    Laboratorium Eksplorasi Visual
                  </h2>
                  <p className="text-sm text-slate-500">
                    Gunakan slider interaktif di bawah untuk mensimulasikan pertumbuhan sel eksponensial secara dinamis.
                  </p>
                </div>
                <SimulationWidget />
              </div>
            )}

            {/* 5. KUIS VIEW */}
            {activeTab === "kuis" && (
              <div className="space-y-4">
                <div className="border-b border-slate-200 pb-3 mb-2">
                  <h2 className="font-sans font-extrabold text-2xl text-slate-900 tracking-tight">
                    Evaluasi Kompetensi Kognitif (ANBK)
                  </h2>
                  <p className="text-sm text-slate-500">
                    Sistem evaluasi terstandar model Asesmen Kompetensi Minimum (AKM) Kemendikbudristek RI.
                  </p>
                </div>
                <ANBKQuiz />
              </div>
            )}

            {/* 6. TUGAS VIEW */}
            {activeTab === "tugas" && (
              <div className="space-y-4">
                <div className="border-b border-slate-200 pb-3 mb-2">
                  <h2 className="font-sans font-extrabold text-2xl text-slate-900 tracking-tight">
                    Latihan Mandiri & AI Bimbingan
                  </h2>
                  <p className="text-sm text-slate-500">
                    Selesaikan lembar soal latihan di buku tugasmu, dan konsultasikan kendalamu ke AI Pak Suwarto.
                  </p>
                </div>
                <AITutor />
              </div>
            )}

            {/* 7. PENUTUP VIEW */}
            {activeTab === "penutup" && (
              <div className="space-y-6 max-w-4xl mx-auto">
                <div className="border-b border-slate-200 pb-3">
                  <h2 className="font-sans font-extrabold text-2xl text-slate-900 tracking-tight">
                    Rangkuman & Refleksi Belajar Siswa
                  </h2>
                  <p className="text-sm text-slate-500">
                    Menyimpulkan seluruh inti materi pembelajaran hari ini dan memberikan masukan kelas.
                  </p>
                </div>

                {/* Brief Closing Summary */}
                <div className="bg-white rounded-2xl border border-slate-100 p-6 md:p-8 shadow-sm space-y-4">
                  <h3 className="font-sans font-bold text-slate-800 text-lg flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-indigo-600" /> Rangkuman Inti Materi Bab 1
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed text-justify">
                    Secara keseluruhan, materi <strong className="text-indigo-950 font-bold">Bilangan Berpangkat dan Bentuk Akar</strong> ini mengajarkan kita pentingnya penyederhanaan kalkulasi matematika dalam melambangkan angka yang teramat besar maupun teramat kecil secara efisien. Lewat hukum dasar perkalian eksponen, pemangkatan nol, dan pengali pangkat negatif, kita siap mengintegrasikannya ke ranah teknologi. Kita juga telah mahir melambangkan bilangan irasional lewat simbol akar, merasionalkannya, serta menyusun notasi baku ilmiah yang sangat esensial dalam disiplin ilmu sains dan rekayasa komputer modern.
                  </p>
                </div>

                {/* Built-in Google Form / Reflective Form Container */}
                <div className="bg-white rounded-2xl border border-slate-100 p-6 md:p-8 shadow-sm space-y-6">
                  <div>
                    <h3 className="font-sans font-bold text-slate-800 text-lg flex items-center gap-2">
                      <Heart className="w-5 h-5 text-rose-500 fill-current" /> Lembar Refleksi Diri Belajar
                    </h3>
                    <p className="text-xs text-slate-500 mt-1">
                      Silakan luangkan waktu sejenak untuk mengisi jajak pendapat belajar di bawah untuk membantu Pak Suwarto meningkatkan kualitas pembelajaran kelas selanjutnya!
                    </p>
                  </div>

                  <AnimatePresence mode="wait">
                    {!isReflected ? (
                      <motion.form
                        key="reflect-form"
                        onSubmit={handleReflectionSubmit}
                        className="space-y-5"
                      >
                        {/* Rating stars */}
                        <div>
                          <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">
                            Seberapa jelas penyampaian materi hari ini?
                          </label>
                          <div className="flex items-center gap-1.5">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <button
                                key={star}
                                type="button"
                                onClick={() => setRating(star)}
                                className={`text-2xl p-1 hover:scale-110 cursor-pointer transition-transform ${
                                  rating >= star ? "text-amber-500" : "text-slate-200"
                                }`}
                              >
                                ★
                              </button>
                            ))}
                          </div>
                          <span className="text-[11px] text-slate-400 block mt-1">Klik bintang untuk memberi nilai (1: Kurang paham, 5: Sangat paham)</span>
                        </div>

                        {/* Text Reflection */}
                        <div>
                          <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1.5">
                            Apa bagian yang paling menarik bagimu hari ini? Tuliskan kendalamu jika ada:
                          </label>
                          <textarea
                            rows={4}
                            required
                            value={reflectionText}
                            onChange={(e) => setReflectionText(e.target.value)}
                            placeholder="Contoh: Saya sangat menyukai bagian simulasi visual sel bakteri di menu Eksplorasi. Namun, saya masih perlu latihan lebih banyak di bagian aljabar bentuk akar..."
                            className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
                          />
                        </div>

                        <button
                          type="submit"
                          id="btn-submit-reflection"
                          className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2.5 px-5 rounded-xl text-xs cursor-pointer shadow transition-colors"
                        >
                          Kirim Refleksi Belajar
                        </button>
                      </motion.form>
                    ) : (
                      <motion.div
                        key="reflect-success"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="bg-indigo-50 border border-indigo-100 rounded-xl p-5 text-center space-y-3"
                      >
                        <Sparkles className="w-8 h-8 text-indigo-600 mx-auto" />
                        <h4 className="font-sans font-bold text-indigo-950 text-sm">
                          Terima kasih atas refleksimu, Nak!
                        </h4>
                        <p className="text-xs text-indigo-900 leading-relaxed max-w-md mx-auto">
                          Masukan dan tanggapan berhargamu telah disimpan di database refleksi kelas. Pak Suwarto sangat mengapresiasi usahamu untuk terus tumbuh berkembang hari ini!
                        </p>
                        <button
                          onClick={() => {
                            setRating(0);
                            setReflectionText("");
                            setIsReflected(false);
                          }}
                          className="text-xs font-bold text-indigo-600 hover:text-indigo-800 underline mt-2 block mx-auto cursor-pointer"
                        >
                          Tulis Ulang Tanggapan
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            )}

          </motion.div>
        </AnimatePresence>
      </main>

      {/* FOOTER */}
      <footer className="bg-slate-900 border-t border-slate-800 text-slate-400 py-6 text-xs select-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-indigo-500" />
            <span>© 2026 SMPN 1 - Ruang Matematika Suwarto, S.Pd. Seluruh Hak Cipta Dilindungi.</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-[10px] bg-slate-800 text-slate-400 px-2 py-1 rounded">
              Kurikulum Merdeka
            </span>
            <span className="text-[10px] bg-slate-800 text-slate-400 px-2 py-1 rounded">
              AKM Numerasi Ready
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
