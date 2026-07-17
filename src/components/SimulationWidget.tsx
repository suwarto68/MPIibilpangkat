import { useState } from "react";
import { motion } from "motion/react";
import { Sliders, RefreshCw, Layers, CheckCircle } from "lucide-react";

export default function SimulationWidget() {
  const [base, setBase] = useState<number>(2);
  const [exponent, setExponent] = useState<number>(3);
  const [mode, setMode] = useState<"positive" | "negative">("positive");

  const calcExponent = mode === "positive" ? exponent : -exponent;
  let result = 1;
  let expansionString = "";

  if (calcExponent === 0) {
    result = 1;
    expansionString = "1";
  } else if (calcExponent > 0) {
    result = Math.pow(base, calcExponent);
    expansionString = Array(calcExponent).fill(base).join(" × ");
  } else {
    // Negative exponent: a^-n = 1 / a^n
    const posPow = Math.pow(base, Math.abs(calcExponent));
    result = 1 / posPow;
    const baseMult = Array(Math.abs(calcExponent)).fill(base).join(" × ");
    expansionString = `1 / (${baseMult}) = 1 / ${posPow}`;
  }

  // Generate visual representations (e.g. circles splitting or tree representation)
  const totalCells = Math.min(Math.pow(base, exponent), 256); // cap visual dots at 256 for performance
  const displayCells = Array.from({ length: totalCells });

  return (
    <div className="bg-slate-950 text-slate-100 rounded-2xl p-6 md:p-8 border border-slate-800 shadow-xl">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-5 mb-6">
        <div>
          <span className="bg-indigo-900/50 text-indigo-400 text-xs font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
            Simulasi Interaktif
          </span>
          <h3 className="font-sans font-bold text-xl text-white mt-1.5">
            Laboratorium Visual Bilangan Berpangkat
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            Eksplorasi pembelahan sel dan pembentukan pangkat secara visual dan dinamis.
          </p>
        </div>
        <div className="flex bg-slate-900 p-1 rounded-lg border border-slate-800 self-start md:self-center">
          <button
            onClick={() => {
              setMode("positive");
              if (exponent === 0) setExponent(1);
            }}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-all cursor-pointer ${
              mode === "positive"
                ? "bg-indigo-600 text-white shadow-sm"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            Pangkat Positif & Nol
          </button>
          <button
            onClick={() => {
              setMode("negative");
              if (exponent === 0) setExponent(1);
            }}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-all cursor-pointer ${
              mode === "negative"
                ? "bg-indigo-600 text-white shadow-sm"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            Pangkat Negatif
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Controls Column */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-slate-900/60 p-5 rounded-xl border border-slate-800/80 space-y-5">
            <div className="flex items-center gap-2 text-slate-300 font-semibold text-sm mb-1">
              <Sliders className="w-4 h-4 text-indigo-400" />
              <span>Pengaturan Variabel</span>
            </div>

            {/* Slider 1: Base */}
            <div>
              <div className="flex justify-between text-xs font-medium mb-1.5 text-slate-400">
                <span>Nilai Basis (<span className="text-indigo-400 italic font-mono">a</span>)</span>
                <span className="text-white font-bold bg-slate-800 px-2 py-0.5 rounded font-mono text-sm">
                  {base}
                </span>
              </div>
              <input
                type="range"
                min="1"
                max="5"
                value={base}
                onChange={(e) => setBase(parseInt(e.target.value))}
                className="w-full accent-indigo-500 bg-slate-800 h-2 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-500 mt-1">
                <span>1 (Sangat Kecil)</span>
                <span>5 (Maksimum)</span>
              </div>
            </div>

            {/* Slider 2: Exponent */}
            <div>
              <div className="flex justify-between text-xs font-medium mb-1.5 text-slate-400">
                <span>
                  Nilai Eksponen (
                  <span className="text-indigo-400 italic font-mono">
                    {mode === "positive" ? "n" : "-n"}
                  </span>
                  )
                </span>
                <span className="text-white font-bold bg-slate-800 px-2 py-0.5 rounded font-mono text-sm">
                  {calcExponent}
                </span>
              </div>
              <input
                type="range"
                min={mode === "positive" ? "0" : "1"}
                max="6"
                value={exponent}
                onChange={(e) => setExponent(parseInt(e.target.value))}
                className="w-full accent-indigo-500 bg-slate-800 h-2 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-500 mt-1">
                <span>{mode === "positive" ? "Pangkat 0" : "Pangkat -1"}</span>
                <span>Pangkat {mode === "positive" ? "6" : "-6"}</span>
              </div>
            </div>
          </div>

          {/* Mathematical Explanation Box */}
          <div className="bg-indigo-950/30 border border-indigo-800/40 rounded-xl p-5 space-y-3.5">
            <h4 className="text-xs font-bold text-indigo-400 uppercase tracking-wider flex items-center gap-2">
              <Layers className="w-4 h-4" /> Notasi & Penjabaran Matematika
            </h4>
            <div className="text-center py-4 bg-slate-900/80 rounded-lg border border-slate-800">
              <div className="inline-block relative">
                <span className="text-5xl font-extrabold text-white font-mono">{base}</span>
                <span className="text-2xl font-bold text-indigo-400 font-mono align-super absolute -top-3 -right-6">
                  {calcExponent}
                </span>
              </div>
              <div className="text-slate-400 text-xs mt-3 font-medium">dibaca: &ldquo;{base} pangkat {calcExponent}&rdquo;</div>
            </div>

            <div className="space-y-2 text-xs text-slate-300">
              <div className="flex justify-between border-b border-slate-800 pb-1.5">
                <span className="text-slate-400">Proses Perkalian:</span>
                <span className="font-mono text-indigo-300 text-right font-semibold break-all">
                  {expansionString}
                </span>
              </div>
              <div className="flex justify-between items-center pt-1">
                <span className="text-slate-400 font-medium">Hasil Akhir:</span>
                <span className="font-mono text-xl text-emerald-400 font-bold">
                  {mode === "positive"
                    ? result.toLocaleString("id-ID")
                    : result.toFixed(5).replace(/\.?0+$/, "")}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Visualizer Column */}
        <div className="lg:col-span-7 flex flex-col bg-slate-900/40 border border-slate-800 rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-bold text-indigo-300 uppercase tracking-wider">
              Visualisasi Sel ({totalCells} Unit Terbentuk)
            </span>
            {exponent > 4 && (
              <span className="text-[10px] bg-slate-800 text-slate-400 px-2 py-0.5 rounded">
                Dibatasi demi performa
              </span>
            )}
          </div>

          <div className="flex-1 bg-slate-950 rounded-lg p-4 border border-slate-900 min-h-[220px] flex items-center justify-center relative overflow-hidden">
            {calcExponent === 0 ? (
              <div className="text-center max-w-sm">
                <div className="w-12 h-12 bg-indigo-500/10 border border-indigo-500/30 rounded-full flex items-center justify-center mx-auto mb-3 text-indigo-400 font-bold text-lg font-mono">
                  1
                </div>
                <h5 className="text-sm font-semibold text-white">Sifat Pangkat Nol (a⁰ = 1)</h5>
                <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                  Berapapun angka basisnya (kecuali nol), jika dipangkatkan 0 hasilnya akan selalu tepat 1. Tidak ada pembelahan sel yang terjadi, hanya menyisakan sel induk tunggal.
                </p>
              </div>
            ) : mode === "negative" ? (
              <div className="text-center max-w-sm">
                <div className="w-12 h-12 bg-amber-500/10 border border-amber-500/30 rounded-full flex items-center justify-center mx-auto mb-3 text-amber-400 font-bold text-sm font-mono">
                  1/{Math.pow(base, exponent)}
                </div>
                <h5 className="text-sm font-semibold text-white">Sifat Pangkat Negatif (a⁻ⁿ = 1/aⁿ)</h5>
                <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                  Pangkat negatif melambangkan pembagian terus-menerus. Hasilnya adalah pecahan pecahan mikro yang nilainya semakin mengecil mendekati nol.
                </p>
                <div className="mt-4 flex justify-center gap-1.5 flex-wrap">
                  {Array.from({ length: Math.pow(base, exponent) }).map((_, i) => (
                    <div key={i} className="w-3 h-3 bg-indigo-500/20 rounded-sm border border-indigo-500/40" title={`Pecahan ke-${i+1}`} />
                  ))}
                </div>
              </div>
            ) : (
              <div className="grid gap-2 items-center justify-center overflow-y-auto max-h-[300px] w-full"
                style={{
                  gridTemplateColumns: `repeat(${Math.ceil(Math.sqrt(totalCells))}, minmax(0, 1fr))`,
                  maxWidth: "320px"
                }}
              >
                {displayCells.map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20, delay: Math.min(i * 0.01, 1) }}
                    className="aspect-square w-full rounded-full bg-indigo-500 shadow-lg shadow-indigo-500/20 border border-white/20 flex items-center justify-center"
                    style={{ minWidth: "12px", minHeight: "12px" }}
                  />
                ))}
              </div>
            )}
          </div>

          <div className="mt-4 bg-slate-900/80 rounded-lg p-3.5 border border-slate-800">
            <div className="flex gap-2.5 items-start text-[11px] text-slate-300 leading-normal">
              <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <strong className="text-emerald-400 font-semibold block mb-0.5">Analogi Pembelahan Sel:</strong>
                Jika Anda memulai dengan 1 sel bakteri berkemampuan membelah diri menjadi <strong className="text-white">{base}</strong> sel setiap siklus, setelah <strong className="text-white">{exponent}</strong> kali pembelahan, Anda akan memiliki tepat <strong className="text-white">{Math.pow(base, exponent)}</strong> sel. Ini membuktikan pertumbuhan bilangan berpangkat bernilai sangat dahsyat!
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
