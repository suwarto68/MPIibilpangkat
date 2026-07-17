import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, BrainCircuit, HeartHandshake } from "lucide-react";

interface Mood {
  id: string;
  emoji: string;
  label: string;
  color: string;
  bgSelected: string;
  borderColor: string;
  motivationalMessage: string;
  tip: string;
  icon: any;
}

export default function MoodSelector() {
  const [selectedMood, setSelectedMood] = useState<string | null>(null);

  const moods: Mood[] = [
    {
      id: "sedih",
      emoji: "😢",
      label: "Sedih / Lelah",
      color: "text-blue-500",
      bgSelected: "bg-blue-50 border-blue-300 text-blue-900 shadow-blue-100",
      borderColor: "border-blue-100 hover:border-blue-300",
      motivationalMessage: "Tidak apa-apa merasa lelah atau kesulitan, Nak. Matematika itu seperti tangga kuadrat, kita mendaki satu demi satu langkah kecil. Jangan berkecil hati, Bapak siap membimbingmu hari ini!",
      tip: "Tips Belajar: Ambil nafas dalam-dalam, minum segelas air hangat, dan mari kita mulai dari contoh yang paling sederhana terlebih dahulu.",
      icon: HeartHandshake,
    },
    {
      id: "biasa",
      emoji: "😐",
      label: "Biasa Saja",
      color: "text-gray-500",
      bgSelected: "bg-amber-50 border-amber-300 text-amber-950 shadow-amber-100",
      borderColor: "border-gray-200 hover:border-gray-400",
      motivationalMessage: "Suasana tenang seperti ini adalah kondisi yang sangat ideal untuk memahami sifat-sifat eksponen! Pikiranmu jernih dan fokus. Mari kita jadikan hari biasa ini luar biasa dengan menguasai bilangan berpangkat!",
      tip: "Tips Belajar: Cobalah mencoret-coret rumus di kertas buram selagi membaca bagian Materi. Coretan tangan membantu memperkuat memori otak.",
      icon: BrainCircuit,
    },
    {
      id: "senang",
      emoji: "😊",
      label: "Senang / Semangat",
      color: "text-emerald-500",
      bgSelected: "bg-emerald-50 border-emerald-300 text-emerald-900 shadow-emerald-100",
      borderColor: "border-emerald-100 hover:border-emerald-300",
      motivationalMessage: "Luar biasa! Energi positifmu sangat membanggakan! Mari kita salurkan semangat tinggi ini untuk menaklukkan soal-soal tantangan bentuk akar yang menantang. Kamu pasti bisa melampaui targetmu hari ini!",
      tip: "Tips Belajar: Manfaatkan antusiasmemu untuk mencoba menu Eksplorasi Visual dan bantu teman sekelasmu jika mereka mengalami kesulitan.",
      icon: Sparkles,
    },
  ];

  const currentMoodObj = moods.find((m) => m.id === selectedMood);

  return (
    <div className="bg-white rounded-2xl border border-slate-100 p-6 md:p-8 shadow-sm">
      <div className="text-center mb-6">
        <h3 className="font-sans font-semibold text-lg text-slate-800">
          Bagaimana perasaanmu sebelum mulai belajar hari ini?
        </h3>
        <p className="text-sm text-slate-500 mt-1">
          Pilih salah satu tombol di bawah untuk mendapatkan sapaan hangat dan tips belajar khusus dari Pak Suwarto.
        </p>
      </div>

      <div className="grid grid-cols-3 gap-4 max-w-lg mx-auto">
        {moods.map((mood) => {
          const isSelected = selectedMood === mood.id;
          return (
            <motion.button
              key={mood.id}
              id={`btn-mood-${mood.id}`}
              onClick={() => setSelectedMood(mood.id)}
              whileHover={{ scale: 1.05, y: -4 }}
              whileTap={{ scale: 0.95 }}
              className={`flex flex-col items-center justify-center p-4 rounded-xl border cursor-pointer transition-all duration-300 ${
                isSelected
                  ? `${mood.bgSelected} border-2 shadow-md`
                  : `${mood.borderColor} bg-slate-50 hover:bg-white text-slate-700`
              }`}
            >
              <span className="text-4xl md:text-5xl mb-2 filter drop-shadow-sm select-none">
                {mood.emoji}
              </span>
              <span className="text-xs md:text-sm font-medium tracking-tight text-center">
                {mood.label}
              </span>
            </motion.button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        {currentMoodObj && (
          <motion.div
            key={currentMoodObj.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="mt-6 p-5 bg-slate-50 rounded-xl border border-slate-100 max-w-xl mx-auto"
          >
            <div className="flex items-start gap-3">
              <div className={`p-2 bg-white rounded-lg shadow-sm mt-0.5 ${currentMoodObj.color}`}>
                <currentMoodObj.icon className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-slate-700 font-medium italic leading-relaxed">
                  &ldquo;{currentMoodObj.motivationalMessage}&rdquo;
                </p>
                <div className="mt-3 pt-2 border-t border-slate-200/60 flex items-center gap-2">
                  <span className="inline-block bg-indigo-50 text-indigo-600 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                    Saran Pak Suwarto
                  </span>
                  <p className="text-xs text-indigo-950 font-medium leading-normal">
                    {currentMoodObj.tip}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
