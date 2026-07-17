import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown, BookOpen, Sparkles, CheckCircle2 } from "lucide-react";

interface AccordionItem {
  id: string;
  title: string;
  content: React.ReactNode;
}

export default function MateriAccordion() {
  const [activeId, setActiveId] = useState<string | null>("1.1");

  const toggleAccordion = (id: string) => {
    setActiveId(activeId === id ? null : id);
  };

  const materiItems: AccordionItem[] = [
    {
      id: "1.1",
      title: "1.1 Mengenal konsep bilangan berpangkat (positif, negatif, dan nol) serta sifat-sifat operasinya.",
      content: (
        <div className="space-y-4">
          <p className="text-slate-600 text-sm leading-relaxed">
            Bilangan berpangkat merupakan bentuk penulisan ringkas untuk perkalian berulang dari suatu bilangan yang sama. Jika <code className="bg-slate-100 text-pink-600 px-1 py-0.5 rounded font-mono">a</code> adalah bilangan riil dan <code className="bg-slate-100 text-pink-600 px-1 py-0.5 rounded font-mono">n</code> adalah bilangan bulat positif, maka pangkat <code className="bg-slate-100 text-pink-600 px-1 py-0.5 rounded font-mono">aⁿ</code> didefinisikan sebagai perkalian <code className="bg-slate-100 text-pink-600 px-1 py-0.5 rounded font-mono">a</code> sebanyak <code className="bg-slate-100 text-pink-600 px-1 py-0.5 rounded font-mono">n</code> faktor.
          </p>

          {/* Handdrawn style SVG diagram */}
          <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 flex flex-col md:flex-row items-center justify-around gap-6">
            <svg className="w-64 h-32 text-indigo-600" viewBox="0 0 300 150" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="300" height="150" rx="12" fill="#F8FAFC" />
              <text x="50" y="85" fontSize="48" fontWeight="bold" fill="#1E1B4B" fontFamily="monospace">a</text>
              <text x="80" y="55" fontSize="24" fontWeight="bold" fill="#4F46E5" fontFamily="monospace">n</text>
              <text x="130" y="55" fontSize="14" fill="#475569" fontWeight="600">n = Eksponen / Pangkat</text>
              <text x="130" y="90" fontSize="14" fill="#475569" fontWeight="600">a = Basis / Bilangan Pokok</text>
              <path d="M 75 75 L 125 50" stroke="#4F46E5" strokeWidth="2" strokeDasharray="4 4" />
              <path d="M 60 95 L 125 85" stroke="#1E1B4B" strokeWidth="2" strokeDasharray="4 4" />
            </svg>
            <div className="space-y-2 text-xs text-slate-500 flex-1">
              <strong className="text-slate-800 text-sm font-semibold block">Sifat-Sifat Utama Eksponen:</strong>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                <div className="bg-white p-2 rounded border border-slate-100 font-mono">aᵐ × aⁿ = aᵐ⁺ⁿ</div>
                <div className="bg-white p-2 rounded border border-slate-100 font-mono">aᵐ ÷ aⁿ = aᵐ⁻ⁿ</div>
                <div className="bg-white p-2 rounded border border-slate-100 font-mono">(aᵐ)ⁿ = aᵐ*ⁿ</div>
                <div className="bg-white p-2 rounded border border-slate-100 font-mono">(ab)ⁿ = aⁿbⁿ</div>
                <div className="bg-white p-2 rounded border border-slate-100 font-mono">a⁰ = 1 (a ≠ 0)</div>
                <div className="bg-white p-2 rounded border border-slate-100 font-mono">a⁻ⁿ = 1/aⁿ</div>
              </div>
            </div>
          </div>

          <div className="bg-indigo-50 border border-indigo-100 rounded-lg p-3 text-xs text-indigo-950 flex gap-2">
            <Sparkles className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />
            <div>
              <strong>Contoh Nyata:</strong> Jaringan internet membagikan pesan berantai. Mula-mula 1 orang mengirim pesan ke 3 teman (3¹), masing-masing dari 3 teman mengirim ke 3 orang lagi (3² = 9), lalu bertambah lagi (3³ = 27). Hanya dalam beberapa tingkat, ribuan orang telah menerima pesan tersebut!
            </div>
          </div>
        </div>
      ),
    },
    {
      id: "1.2",
      title: "1.2 Mengubah bentuk pangkat pecahan menjadi bentuk akar dan sebaliknya.",
      content: (
        <div className="space-y-4">
          <p className="text-slate-600 text-sm leading-relaxed">
            Pangkat pecahan memiliki hubungan yang sangat erat dengan bentuk akar. Secara matematis, bilangan berpangkat pecahan dapat didefinisikan sebagai akar pangkat dari suatu bilangan pokok. Pangkat pembilang menunjukkan pangkat dari basis di dalam akar, sedangkan penyebut menunjukkan indeks akarnya.
          </p>

          <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 flex flex-col md:flex-row items-center justify-around gap-6">
            <svg className="w-64 h-32 text-indigo-600" viewBox="0 0 300 150" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="300" height="150" rx="12" fill="#F8FAFC" />
              {/* Formula */}
              <text x="35" y="85" fontSize="28" fontWeight="bold" fill="#1E1B4B" fontFamily="sans-serif">a</text>
              <text x="50" y="60" fontSize="16" fontWeight="bold" fill="#4F46E5" fontFamily="sans-serif">m/n</text>
              
              <text x="90" y="80" fontSize="28" fill="#1E1B4B">=</text>
              
              {/* Root symbol */}
              <path d="M 125 80 L 135 80 L 145 100 L 155 55 L 210 55" stroke="#1E1B4B" strokeWidth="3" fill="none" />
              <text x="127" y="55" fontSize="14" fontWeight="bold" fill="#4F46E5" fontFamily="monospace">n</text>
              <text x="160" y="85" fontSize="28" fontWeight="bold" fill="#1E1B4B" fontFamily="monospace">a</text>
              <text x="180" y="65" fontSize="16" fontWeight="bold" fill="#F43F5E" fontFamily="monospace">m</text>
            </svg>
            <div className="space-y-2 text-xs text-slate-500 flex-1">
              <strong className="text-slate-800 text-sm font-semibold block">Cara Merubah Konversi:</strong>
              <ul className="space-y-1.5 list-disc pl-4 text-slate-600">
                <li>Pembilang (<code className="font-mono text-indigo-600">m</code>) menjadi pangkat asli bilangan di dalam akar.</li>
                <li>Penyebut (<code className="font-mono text-indigo-600">n</code>) menjadi derajat (indeks) akar di luar simbol akar.</li>
                <li>Jika derajat akar bernilai 2 (akar kuadrat), angka 2 pada indeks tidak perlu dituliskan secara eksplisit.</li>
              </ul>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
              <span className="font-bold text-slate-700 block mb-1">Contoh 1: Pangkat ke Akar</span>
              <span className="font-mono text-indigo-600 text-sm block">9^(1/2) = √9 = 3</span>
              <p className="text-slate-500 mt-1">Sembilan pangkat setengah adalah sama dengan akar kuadrat dari 9, yaitu 3.</p>
            </div>
            <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
              <span className="font-bold text-slate-700 block mb-1">Contoh 2: Akar ke Pangkat</span>
              <span className="font-mono text-indigo-600 text-sm block">³√27 = 27^(1/3) = (3³)^(1/3) = 3</span>
              <p className="text-slate-500 mt-1">Akar pangkat tiga dari 27 setara dengan tiga pangkat satu, yaitu 3.</p>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: "1.3",
      title: "1.3 Menyelesaikan operasi aljabar yang melibatkan bilangan bentuk akar.",
      content: (
        <div className="space-y-4">
          <p className="text-slate-600 text-sm leading-relaxed">
            Menyederhanakan dan mengoperasikan aljabar pada bentuk akar membutuhkan ketelitian tinggi. Kita hanya diperbolehkan melakukan operasi penjumlahan dan pengurangan jika akar-akar tersebut sejenis (memiliki basis angka di dalam akar yang sama). Sedangkan untuk operasi perkalian dan pembagian, tanda akar dapat langsung dioperasikan.
          </p>

          <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 flex flex-col md:flex-row items-center justify-around gap-6">
            <svg className="w-64 h-32 text-indigo-600" viewBox="0 0 300 150" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="300" height="150" rx="12" fill="#F8FAFC" />
              {/* Formula */}
              <text x="30" y="55" fontSize="16" fontWeight="bold" fill="#1E1B4B" fontFamily="monospace">p√a + q√a = (p+q)√a</text>
              <text x="30" y="95" fontSize="16" fontWeight="bold" fill="#E11D48" fontFamily="monospace">√a × √b = √(a × b)</text>
              <rect x="20" y="25" width="260" height="100" rx="8" stroke="#E2E8F0" strokeWidth="2" />
            </svg>
            <div className="space-y-2 text-xs text-slate-500 flex-1">
              <strong className="text-slate-800 text-sm font-semibold block">Langkah Menyederhanakan:</strong>
              <p className="text-slate-600">
                Pecah angka di dalam akar menjadi perkalian dua angka, di mana salah satu angkanya adalah <strong className="text-indigo-600">Bilangan Kuadrat Sempurna</strong> (1, 4, 9, 16, 25, 36, 49, dst.).
              </p>
              <div className="bg-white p-2.5 rounded border border-indigo-100 font-mono text-[11px] text-indigo-950">
                √18 = √(9 × 2) = √9 × √2 = 3√2
              </div>
            </div>
          </div>

          <div className="bg-amber-50 border border-amber-100 rounded-lg p-3 text-xs text-amber-950 flex gap-2">
            <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <strong>PENTING:</strong> <code className="font-mono text-red-600">√3 + √2</code> TIDAK BISA dijumlahkan menjadi <code className="font-mono text-red-600">√5</code> karena mereka bukan akar sejenis. Biarkan penulisan tetap apa adanya!
            </div>
          </div>
        </div>
      ),
    },
    {
      id: "1.4",
      title: "1.4 Merasionalkan penyebut pecahan bentuk akar.",
      content: (
        <div className="space-y-4">
          <p className="text-slate-600 text-sm leading-relaxed">
            Menuliskan penyebut pecahan dengan tanda akar dinilai kurang ideal dalam kaidah penulisan standar matematika. Untuk merasionalkannya, kalikan pembilang dan penyebut dengan bentuk akar sekawan (konjugat) penyebut tersebut. Hal ini memanfaatkan identitas selisih kuadrat: <code className="bg-slate-100 text-pink-600 px-1 py-0.5 font-mono">(a + √b)(a - √b) = a² - b</code> yang menghasilkan bilangan rasional bebas akar.
          </p>

          <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 flex flex-col md:flex-row items-center justify-around gap-6">
            <svg className="w-64 h-32" viewBox="0 0 300 150" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="300" height="150" rx="12" fill="#F8FAFC" />
              {/* Type 1 */}
              <text x="30" y="45" fontSize="13" fontWeight="bold" fill="#475569" fontFamily="sans-serif">Tipe Tunggal:</text>
              <text x="30" y="80" fontSize="16" fontWeight="bold" fill="#1E1B4B" fontFamily="monospace">c / √a  ➔  (c * √a) / a</text>
              
              {/* Type 2 */}
              <text x="30" y="110" fontSize="13" fontWeight="bold" fill="#475569" fontFamily="sans-serif">Tipe Campuran:</text>
              <text x="30" y="130" fontSize="13" fontWeight="bold" fill="#1E1B4B" fontFamily="monospace">c / (a - √b) ➔ c(a + √b) / (a² - b)</text>
              <line x1="20" y1="95" x2="280" y2="95" stroke="#E2E8F0" strokeWidth="1" />
            </svg>
            <div className="space-y-1.5 text-xs text-slate-500 flex-1">
              <strong className="text-slate-800 text-sm font-semibold block">Tabel Bentuk Sekawan:</strong>
              <div className="space-y-1 text-[11px]">
                <div className="flex justify-between bg-white px-2 py-1 rounded border border-slate-100">
                  <span>Penyebut: <code className="font-mono">√a</code></span>
                  <span className="text-indigo-600 font-semibold">Sekawan: <code className="font-mono">√a</code></span>
                </div>
                <div className="flex justify-between bg-white px-2 py-1 rounded border border-slate-100">
                  <span>Penyebut: <code className="font-mono">a + √b</code></span>
                  <span className="text-indigo-600 font-semibold">Sekawan: <code className="font-mono">a - √b</code></span>
                </div>
                <div className="flex justify-between bg-white px-2 py-1 rounded border border-slate-100">
                  <span>Penyebut: <code className="font-mono">√a - √b</code></span>
                  <span className="text-indigo-600 font-semibold">Sekawan: <code className="font-mono">√a + √b</code></span>
                </div>
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: "1.5",
      title: "1.5 Menggunakan notasi ilmiah (bentuk baku) untuk menuliskan bilangan sangat besar atau kecil.",
      content: (
        <div className="space-y-4">
          <p className="text-slate-600 text-sm leading-relaxed">
            Notasi ilmiah (bentuk baku) adalah metode yang diciptakan ilmuwan untuk mengekspresikan angka yang nilainya terlampau besar (seperti jarak bintang, kecepatan cahaya) atau terlampau kecil (seperti ukuran virus, massa elektron). Format penulisan bakunya berbentuk:
          </p>

          <div className="bg-slate-900 text-slate-100 rounded-xl p-5 border border-slate-800 flex flex-col md:flex-row items-center justify-around gap-6">
            <div className="text-center bg-slate-950 px-6 py-4 rounded-lg border border-slate-800">
              <span className="text-2xl font-bold font-mono text-emerald-400">a × 10ⁿ</span>
              <div className="text-[10px] text-slate-400 mt-2 font-medium">Syarat utama: 1 ≤ a &lt; 10 dan n = bulat</div>
            </div>
            <div className="text-xs space-y-2 flex-1">
              <div className="flex justify-between border-b border-slate-800 pb-1">
                <span className="text-slate-400">Dimensi Bumi (Besar):</span>
                <span className="font-mono text-white">5.970.000.000.000.000.000.000 kg ➔ 5,97 × 10²⁴ kg</span>
              </div>
              <div className="flex justify-between pt-1">
                <span className="text-slate-400">Ukuran Sel (Kecil):</span>
                <span className="font-mono text-white">0,00000000075 meter ➔ 7,5 × 10⁻¹⁰ meter</span>
              </div>
            </div>
          </div>

          <div className="bg-indigo-50 border border-indigo-100 rounded-lg p-3 text-xs text-indigo-950">
            <strong>Kunci Utama:</strong> Geser tanda koma desimal ke arah kiri (pangkat positif) untuk angka besar, atau geser ke arah kanan (pangkat negatif) untuk angka desimal kecil sampai menyisakan 1 angka utama di depan koma.
          </div>
        </div>
      ),
    },
  ];

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4 md:p-6 space-y-4">
      <div className="flex items-center gap-3 border-b border-slate-100 pb-4 mb-4">
        <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg">
          <BookOpen className="w-5 h-5" />
        </div>
        <div>
          <h3 className="font-sans font-bold text-lg text-slate-800">Pustaka Materi & Penjelasan</h3>
          <p className="text-xs text-slate-500">Klik pada setiap baris topik materi untuk membuka pembahasan lengkap beserta grafis penjelasnya.</p>
        </div>
      </div>

      <div className="space-y-3">
        {materiItems.map((item) => {
          const isOpen = activeId === item.id;
          return (
            <div
              key={item.id}
              className={`border rounded-xl transition-all duration-300 ${
                isOpen ? "border-indigo-200 bg-indigo-50/10 shadow-sm" : "border-slate-100 bg-white hover:border-slate-300"
              }`}
            >
              <button
                onClick={() => toggleAccordion(item.id)}
                className="w-full flex items-center justify-between p-4 text-left font-sans font-semibold text-slate-800 text-sm md:text-base cursor-pointer focus:outline-none"
              >
                <span className="pr-4 leading-normal">{item.title}</span>
                <ChevronDown
                  className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-300 ${
                    isOpen ? "transform rotate-180 text-indigo-600" : ""
                  }`}
                />
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="px-4 pb-5 pt-1 border-t border-slate-100">
                      {item.content}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}
