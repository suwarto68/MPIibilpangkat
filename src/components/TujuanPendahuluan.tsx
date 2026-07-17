import { motion } from "motion/react";
import { Compass, CheckCircle2, AlertCircle, HelpCircle } from "lucide-react";

export default function TujuanPendahuluan() {
  const objectives = [
    "Menyatakan bilangan berpangkat bulat positif, bulat negatif, dan nol beserta sifat-sifat operasi aljabarnya secara kritis.",
    "Mengubah bentuk pangkat pecahan menjadi bentuk akar dan sebaliknya secara presisi.",
    "Menyelesaikan operasi aljabar dasar (penjumlahan, pengurangan, perkalian, pembagian) yang melibatkan bentuk akar.",
    "Merasionalkan penyebut pecahan bentuk akar secara mandiri dan teliti.",
    "Menggunakan notasi ilmiah (bentuk baku) untuk menuliskan bilangan yang sangat besar atau sangat kecil dalam memecahkan masalah kehidupan nyata."
  ];

  return (
    <div className="space-y-6">
      
      {/* Apersepsi / Pemantik */}
      <div className="bg-gradient-to-r from-indigo-50 to-indigo-100/50 rounded-2xl p-6 md:p-8 border border-indigo-100 flex flex-col md:flex-row items-center gap-6">
        <div className="w-16 h-16 bg-white text-indigo-600 rounded-full flex items-center justify-center shrink-0 shadow-sm border border-indigo-100">
          <Compass className="w-8 h-8 animate-spin" style={{ animationDuration: "12s" }} />
        </div>
        <div className="space-y-2">
          <h3 className="font-sans font-bold text-slate-800 text-lg flex items-center gap-2">
            Apersepsi Pemantik: Kenapa Belajar Bilangan Berpangkat?
          </h3>
          <p className="text-slate-600 text-sm leading-relaxed text-justify">
            Nak, bayangkan bagaimana para dokter mengukur kecepatan replikasi virus Corona di dalam tubuh, atau bagaimana ahli astronomi mengukur jarak galaksi Andromeda yang luar biasa jauh dari Bumi? Menuliskan angka nol sepanjang puluhan digit tentu tidak efisien dan rawan salah hitung. Di sinilah keajaiban <strong className="text-indigo-900">Bilangan Berpangkat dan Notasi Ilmiah</strong> hadir menyelamatkan kita! Dengan menguasai konsep ini, kita bisa meringkas kompleksitas alam semesta ke dalam lembar catatan kita. Mari kita buka gerbang petualangan matematika kita hari ini dengan penuh semangat!
          </p>
        </div>
      </div>

      {/* Tujuan Pembelajaran */}
      <div className="bg-white border border-slate-100 rounded-2xl p-6 md:p-8 shadow-sm">
        <div className="border-b border-slate-100 pb-4 mb-5">
          <h3 className="font-sans font-bold text-slate-800 text-lg">
            Target Capaian Pembelajaran (Tujuan Pembelajaran)
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Berikut adalah 5 kompetensi dasar utama materi Bab 1 Bilangan Berpangkat yang wajib Anda kuasai setelah menyelesaikan modul ini:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {objectives.map((obj, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="flex items-start gap-3 p-4 bg-slate-50 rounded-xl border border-slate-100"
            >
              <div className="p-1 bg-white text-emerald-500 rounded-lg shadow-sm border border-slate-100 shrink-0">
                <CheckCircle2 className="w-4.5 h-4.5" />
              </div>
              <div>
                <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-wider block mb-0.5">
                  KOMPETENSI {i + 1}
                </span>
                <p className="text-xs text-slate-700 leading-normal font-medium text-justify">
                  {obj}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Info Tambahan */}
      <div className="bg-amber-50 rounded-xl p-4 border border-amber-100 flex gap-3 text-xs text-amber-950">
        <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
        <div>
          <strong className="block font-bold mb-0.5 text-amber-900">Petunjuk Pembelajaran:</strong>
          Pelajari modul ini secara berurutan. Mulailah dari menu <strong className="text-slate-800">Beranda</strong> untuk menyetel suasana hati (Mood Selector), buka menu <strong className="text-slate-800">Materi</strong> untuk membaca ringkasan teori lengkap dengan grafis, jalankan simulasi di menu <strong className="text-slate-800">Eksplorasi</strong>, lalu uji kemampuan Anda di menu <strong className="text-slate-800">Kuis ANBK</strong> dan <strong className="text-slate-800">Tugas Mandiri</strong>. Selamat belajar!
        </div>
      </div>
    </div>
  );
}
