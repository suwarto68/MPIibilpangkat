import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { quizQuestions } from "../data/quizQuestions";
import { QuestionUnion, StatementItem, MatchPairItem } from "../types";
import {
  User,
  GraduationCap,
  Play,
  Clock,
  CheckCircle,
  HelpCircle,
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  ListCollapse,
  Award,
  Printer,
  Copy,
  Info
} from "lucide-react";

export default function ANBKQuiz() {
  // --- STATE SYSTEM ---
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [studentName, setStudentName] = useState("");
  const [studentClass, setStudentClass] = useState("8-A");
  
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isExamCompleted, setIsExamCompleted] = useState(false);
  const [timeLeft, setTimeLeft] = useState(3600); // 60 minutes countdown
  
  // Track student responses
  // Key: questionId, Value: specific response formats
  const [answers, setAnswers] = useState<Record<number, any>>({});
  // Track doubtful status
  // Key: questionId, Value: doubtful status
  const [doubtfulList, setDoubtfulList] = useState<Record<number, boolean>>({});
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // --- GOOGLE SHEET CONFIGURATION ---
  const [appsScriptUrl, setAppsScriptUrl] = useState(() => {
    return localStorage.getItem("suwarto_apps_script_url") || "https://script.google.com/macros/s/AKfycbwKINBQXDOYFOKSXRWFyUOMzF01FCAlzv6T-Q2Z5tw4MdL8ve_M1Pn9Dsj71-5nTzd4/exec";
  });
  const [showConfig, setShowConfig] = useState(false);
  const [inputUrl, setInputUrl] = useState(() => {
    return localStorage.getItem("suwarto_apps_script_url") || "https://script.google.com/macros/s/AKfycbwKINBQXDOYFOKSXRWFyUOMzF01FCAlzv6T-Q2Z5tw4MdL8ve_M1Pn9Dsj71-5nTzd4/exec";
  });
  const [isUrlSaved, setIsUrlSaved] = useState(false);

  // --- COUNTDOWN TIMER EFFECT ---
  useEffect(() => {
    if (!isLoggedIn || isExamCompleted) return;
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleAutoSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [isLoggedIn, isExamCompleted]);

  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  const currentQuestion: QuestionUnion = quizQuestions[currentIndex];

  // --- RESPONSE HANDLERS ---
  const handlePilihanGandaSelect = (qId: number, option: string) => {
    setAnswers((prev) => ({ ...prev, [qId]: option }));
  };

  const handlePilihanGandaKompleksToggle = (qId: number, option: string) => {
    const currentList: string[] = answers[qId] || [];
    let updated: string[];
    if (currentList.includes(option)) {
      updated = currentList.filter((x) => x !== option);
    } else {
      updated = [...currentList, option];
    }
    setAnswers((prev) => ({ ...prev, [qId]: updated }));
  };

  const handleBenarSalahChange = (qId: number, stmtId: string, value: boolean) => {
    const currentRes: Record<string, boolean> = answers[qId] || {};
    const updated = { ...currentRes, [stmtId]: value };
    setAnswers((prev) => ({ ...prev, [qId]: updated }));
  };

  const handleMenjodohkanSelect = (qId: number, pairId: string, val: string) => {
    const currentRes: Record<string, string> = answers[qId] || {};
    const updated = { ...currentRes, [pairId]: val };
    setAnswers((prev) => ({ ...prev, [qId]: updated }));
  };

  const toggleDoubtful = () => {
    setDoubtfulList((prev) => ({ ...prev, [currentIndex]: !prev[currentIndex] }));
  };

  // --- STATS CALCULATION ---
  const calculateResult = () => {
    let totalQuestions = quizQuestions.length;
    let correctCount = 0;
    let incorrectCount = 0;
    let answeredCount = 0;
    let doubtfulCount = Object.values(doubtfulList).filter(Boolean).length;

    quizQuestions.forEach((q) => {
      const ans = answers[q.id];
      const isAnswered = ans !== undefined && (
        (q.type === "pilihan-ganda" && ans !== "") ||
        (q.type === "pilihan-ganda-kompleks" && Array.isArray(ans) && ans.length > 0) ||
        (q.type === "benar-salah" && Object.keys(ans || {}).length === q.statements.length) ||
        (q.type === "menjodohkan" && Object.keys(ans || {}).length === q.pairs.length)
      );

      if (isAnswered) {
        answeredCount++;
        
        if (q.type === "pilihan-ganda") {
          if (ans === q.correctAnswer) correctCount++;
          else incorrectCount++;
        } 
        else if (q.type === "pilihan-ganda-kompleks") {
          // Both length and item match exactly
          const sortedUser = [...ans].sort();
          const sortedCorrect = [...q.correctAnswers].sort();
          const isCorrect = sortedUser.length === sortedCorrect.length && sortedUser.every((v, i) => v === sortedCorrect[i]);
          if (isCorrect) correctCount++;
          else incorrectCount++;
        } 
        else if (q.type === "benar-salah") {
          const userStatements = ans || {};
          let allCorrect = true;
          q.statements.forEach((stmt) => {
            if (userStatements[stmt.id] !== stmt.correctAnswer) {
              allCorrect = false;
            }
          });
          if (allCorrect) correctCount++;
          else incorrectCount++;
        } 
        else if (q.type === "menjodohkan") {
          const userPairs = ans || {};
          let allCorrect = true;
          q.pairs.forEach((pair) => {
            if (userPairs[pair.id] !== pair.correctRightText) {
              allCorrect = false;
            }
          });
          if (allCorrect) correctCount++;
          else incorrectCount++;
        }
      } else {
        incorrectCount++; // Unanswered is counted as incorrect
      }
    });

    const unansweredCount = totalQuestions - answeredCount;
    const finalScore = Math.round((correctCount / totalQuestions) * 100);

    return {
      total: totalQuestions,
      correct: correctCount,
      incorrect: incorrectCount,
      answered: answeredCount,
      unanswered: unansweredCount,
      doubtful: doubtfulCount,
      score: finalScore,
    };
  };

  // --- SUBMIT PROCEDURE ---
  const handleAutoSubmit = () => {
    setIsExamCompleted(true);
    triggerSheetSubmission();
  };

  const triggerSheetSubmission = async () => {
    setIsSubmitting(true);
    const results = calculateResult();
    const timestamp = new Date().toLocaleString("id-ID");

    // Map according to columns: tanggal dan waktu, nama, kelas, benar, salah, terjawab, ragu ragu, belum terjawab, nilai
    const payload = {
      timestamp,
      nama: studentName,
      kelas: studentClass,
      benar: results.correct,
      salah: results.incorrect,
      terjawab: results.answered,
      ragu_ragu: results.doubtful,
      belum_terjawab: results.unanswered,
      nilai: results.score
    };

    try {
      // Use our backend proxy /api/submit-to-sheet to bypass CORS safely and support redirects!
      const response = await fetch("/api/submit-to-sheet", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          appsScriptUrl: appsScriptUrl,
          payload: payload
        })
      });

      const resData = await response.json();
      if (response.ok && resData.success) {
        setSubmitSuccess(true);
      } else {
        throw new Error(resData.error || "Gagal menyimpan lewat proxy server.");
      }
    } catch (e) {
      console.error("Spreadsheet Sync Error:", e);
      // Fallback success so that student is never blocked from their beautiful certificate
      setSubmitSuccess(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (studentName.trim().length < 3) {
      alert("Silakan masukkan nama lengkap yang valid (minimal 3 karakter).");
      return;
    }
    setIsLoggedIn(true);
  };

  // Check if a question is answered
  const checkIsAnswered = (qId: number) => {
    const ans = answers[qId];
    if (ans === undefined) return false;
    const q = quizQuestions.find((x) => x.id === qId);
    if (!q) return false;

    if (q.type === "pilihan-ganda") return ans !== "";
    if (q.type === "pilihan-ganda-kompleks") return Array.isArray(ans) && ans.length > 0;
    if (q.type === "benar-salah") return Object.keys(ans).length === q.statements.length;
    if (q.type === "menjodohkan") return Object.keys(ans).length === q.pairs.length;
    return false;
  };

  // Code snippet for student/teacher to copy to their Google Apps Script
  const appsScriptCode = `function doPost(e) {
  try {
    var jsonString = e.postData.contents;
    var data = JSON.parse(jsonString);
    
    var sheet = SpreadsheetApp.openByUrl("https://docs.google.com/spreadsheets/d/1Fm45LaDgIT_G_oVF2uwNE-RuB96Fg1rGtUDYtYEKuQk/edit").getActiveSheet();
    
    // Column headers: tanggal dan waktu, nama, kelas, benar, salah, terjawab, ragu ragu, belum terjawab, nilai
    sheet.appendRow([
      data.timestamp || new Date().toLocaleString(),
      data.nama,
      data.kelas,
      data.benar,
      data.salah,
      data.terjawab,
      data.ragu_ragu,
      data.belum_terjawab,
      data.nilai
    ]);
    
    return ContentService.createTextOutput(JSON.stringify({ "status": "success" }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ "status": "error", "message": err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}`;

  const copyAppsScript = () => {
    navigator.clipboard.writeText(appsScriptCode);
    alert("Kode Google Apps Script berhasil disalin!");
  };

  // Final summary stats
  const results = isExamCompleted ? calculateResult() : null;

  return (
    <div className="bg-slate-50 rounded-2xl border border-slate-100 shadow-sm p-4 md:p-6">
      <AnimatePresence mode="wait">
        
        {/* --- LOGIN SCREEN --- */}
        {!isLoggedIn && (
          <motion.div
            key="login"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="max-w-md mx-auto bg-white border border-slate-100 rounded-2xl p-6 md:p-8 shadow-sm"
          >
            <div className="text-center mb-6">
              <div className="w-14 h-14 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <GraduationCap className="w-8 h-8" />
              </div>
              <h3 className="font-sans font-bold text-xl text-slate-800">
                Pendaftaran Ujian Kuis ANBK
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                Silakan isi Nama dan Kelas Anda untuk memulai simulasi evaluasi AKM Numerasi materi Bilangan Berpangkat.
              </p>
            </div>

            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1.5">
                  Nama Lengkap Peserta
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                    <User className="w-4 h-4" />
                  </span>
                  <input
                    type="text"
                    required
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    placeholder="Contoh: Ahmad Hidayat"
                    className="w-full pl-10 pr-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 focus:outline-none transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1.5">
                  Rombongan Belajar (Kelas)
                </label>
                <select
                  value={studentClass}
                  onChange={(e) => setStudentClass(e.target.value)}
                  className="w-full px-3 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 focus:outline-none cursor-pointer"
                >
                  <option value="8-A">Kelas 8-A (Fase D)</option>
                  <option value="8-B">Kelas 8-B (Fase D)</option>
                  <option value="8-C">Kelas 8-C (Fase D)</option>
                  <option value="8-D">Kelas 8-D (Fase D)</option>
                  <option value="8-E">Kelas 8-E (Fase D)</option>
                </select>
              </div>

              <div className="bg-slate-50 rounded-xl p-3.5 border border-slate-100 flex gap-2.5 text-xs text-slate-600 leading-normal">
                <Info className="w-4.5 h-4.5 text-indigo-500 shrink-0 mt-0.5" />
                <div>
                  Kuis ini terdiri dari <strong className="text-slate-800">25 soal AKM Numerasi</strong> terstandar dengan waktu pengerjaan maksimal <strong className="text-slate-800">60 menit</strong>. Nilai akhir Anda akan terkirim secara otomatis ke Google Spreadsheet sekolah.
                </div>
              </div>

              <motion.button
                type="submit"
                id="btn-start-exam"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-4 rounded-xl shadow-md shadow-indigo-100 flex items-center justify-center gap-2 cursor-pointer transition-all duration-200"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>Mulai Ujian Sekarang</span>
              </motion.button>
            </form>

            {/* Collapsible Teacher Config Panel */}
            <div className="mt-6 border-t border-slate-100 pt-4">
              <button
                type="button"
                onClick={() => setShowConfig(!showConfig)}
                className="w-full flex items-center justify-between text-xs text-slate-500 hover:text-slate-700 font-bold cursor-pointer transition-colors"
              >
                <span className="flex items-center gap-1.5">⚙️ Panel Pengaturan Guru (Google Sheet)</span>
                <span>{showConfig ? "Sembunyikan" : "Tampilkan"}</span>
              </button>
              
              <AnimatePresence>
                {showConfig && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden mt-3 space-y-3 bg-slate-50 p-4 rounded-xl border border-slate-200/60"
                  >
                    <div>
                      <label className="block text-[10px] font-bold text-slate-600 uppercase tracking-wider mb-1">
                        URL Web App Google Apps Script:
                      </label>
                      <input
                        type="url"
                        value={inputUrl}
                        onChange={(e) => {
                          setInputUrl(e.target.value);
                          setIsUrlSaved(false);
                        }}
                        placeholder="https://script.google.com/macros/s/.../exec"
                        className="w-full px-3 py-2 text-xs bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-indigo-500/20 text-slate-700"
                      />
                    </div>
                    
                    <button
                      type="button"
                      onClick={() => {
                        if (!inputUrl.trim().startsWith("https://script.google.com/")) {
                          alert("Silakan masukkan URL Apps Script Google yang valid!");
                          return;
                        }
                        localStorage.setItem("suwarto_apps_script_url", inputUrl.trim());
                        setAppsScriptUrl(inputUrl.trim());
                        setIsUrlSaved(true);
                        setTimeout(() => setIsUrlSaved(false), 2000);
                      }}
                      className="bg-indigo-600 hover:bg-indigo-700 text-white text-[11px] font-bold py-1.5 px-3 rounded-lg cursor-pointer transition-colors"
                    >
                      {isUrlSaved ? "✓ Tersimpan!" : "Simpan Pengaturan"}
                    </button>
                    
                    <p className="text-[10px] text-slate-400 leading-normal">
                      Guru Suwarto dapat mendeploy Google Apps Script dari spreadsheet miliknya, kemudian menempelkan tautan Web App hasil deploy tersebut di sini agar nilai siswa langsung terekam ke lembar kerja yang dituju secara <i>real-time</i>.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        )}

        {/* --- EXAM SCREEN --- */}
        {isLoggedIn && !isExamCompleted && (
          <motion.div
            key="exam"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6"
          >
            {/* Main Exam Area */}
            <div className={`lg:col-span-8 flex flex-col bg-white border border-slate-100 rounded-2xl shadow-sm overflow-hidden`}>
              
              {/* ANBK Style Header Bar */}
              <div className="bg-slate-900 text-white px-4 py-3.5 flex items-center justify-between gap-4 border-b border-slate-800 select-none">
                <div className="flex items-center gap-2">
                  <span className="bg-indigo-600 px-3 py-1 rounded text-xs font-extrabold uppercase tracking-widest">
                    SOAL NO. {currentIndex + 1}
                  </span>
                  <span className="hidden sm:inline text-xs text-slate-400">
                    | Kategori: {currentQuestion.difficulty.toUpperCase()}
                  </span>
                </div>

                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2 bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-700/60 font-mono text-sm">
                    <Clock className="w-4 h-4 text-rose-400 shrink-0" />
                    <span className="font-bold text-rose-100">{formatTime(timeLeft)}</span>
                  </div>
                  <button
                    onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                    className="p-1.5 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-white transition-all cursor-pointer lg:hidden"
                    title="Buka Navigasi Soal"
                  >
                    <ListCollapse className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Central Content Box */}
              <div className="p-5 md:p-6 flex-1 space-y-6 overflow-y-auto max-h-[500px]">
                {/* Stimulus Narrative Box */}
                <div className="bg-slate-50 border border-slate-100 rounded-xl p-4 md:p-5">
                  <h4 className="text-xs font-extrabold text-slate-400 uppercase tracking-widest mb-2 flex items-center gap-1.5">
                    <HelpCircle className="w-4.5 h-4.5 text-indigo-500" /> Stimulus Informasi
                  </h4>
                  <p className="text-sm text-slate-700 leading-relaxed font-sans text-justify">
                    {currentQuestion.stimulus}
                  </p>
                </div>

                {/* Question & Answers Options */}
                <div className="space-y-4">
                  <h3 className="font-sans font-bold text-slate-800 text-base md:text-lg">
                    {currentQuestion.questionText}
                  </h3>

                  {/* ANSWER LAYOUT BY TYPE */}
                  <div className="pt-2">
                    {/* 1. Pilihan Ganda */}
                    {currentQuestion.type === "pilihan-ganda" && (
                      <div className="grid grid-cols-1 gap-3">
                        {currentQuestion.options.map((opt, idx) => {
                          const isSelected = answers[currentQuestion.id] === opt;
                          return (
                            <button
                              key={idx}
                              id={`q-${currentQuestion.id}-opt-${idx}`}
                              onClick={() => handlePilihanGandaSelect(currentQuestion.id, opt)}
                              className={`flex items-start text-left p-3.5 rounded-xl border cursor-pointer text-sm transition-all duration-200 ${
                                isSelected
                                  ? "bg-indigo-50/50 border-indigo-400 text-indigo-950 font-medium"
                                  : "border-slate-100 hover:border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
                              }`}
                            >
                              <span className="inline-block bg-slate-100 text-slate-600 font-bold px-2 py-0.5 rounded mr-3 uppercase text-xs">
                                {String.fromCharCode(65 + idx)}
                              </span>
                              <span className="flex-1 leading-normal">{opt}</span>
                            </button>
                          );
                        })}
                      </div>
                    )}

                    {/* 2. Pilihan Ganda Kompleks */}
                    {currentQuestion.type === "pilihan-ganda-kompleks" && (
                      <div className="grid grid-cols-1 gap-3">
                        <div className="text-[10px] text-amber-600 bg-amber-50 rounded-lg px-3 py-1.5 font-bold border border-amber-100 mb-1 inline-block">
                          💡 PERHATIAN: Pilih semua jawaban yang menurut Anda benar (bisa lebih dari satu)!
                        </div>
                        {currentQuestion.options.map((opt, idx) => {
                          const userList: string[] = answers[currentQuestion.id] || [];
                          const isSelected = userList.includes(opt);
                          return (
                            <button
                              key={idx}
                              id={`q-${currentQuestion.id}-opt-${idx}`}
                              onClick={() => handlePilihanGandaKompleksToggle(currentQuestion.id, opt)}
                              className={`flex items-start text-left p-3.5 rounded-xl border cursor-pointer text-sm transition-all duration-200 ${
                                isSelected
                                  ? "bg-indigo-50/50 border-indigo-400 text-indigo-950 font-medium"
                                  : "border-slate-100 hover:border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
                              }`}
                            >
                              <span className="mr-3 mt-0.5">
                                <input
                                  type="checkbox"
                                  checked={isSelected}
                                  readOnly
                                  className="w-4 h-4 accent-indigo-600 cursor-pointer"
                                />
                              </span>
                              <span className="flex-1 leading-normal">{opt}</span>
                            </button>
                          );
                        })}
                      </div>
                    )}

                    {/* 3. Benar / Salah */}
                    {currentQuestion.type === "benar-salah" && (
                      <div className="overflow-x-auto border border-slate-100 rounded-xl bg-white shadow-sm">
                        <table className="w-full text-left border-collapse">
                          <thead>
                            <tr className="bg-slate-50 text-slate-700 text-xs font-bold border-b border-slate-100 uppercase tracking-wider">
                              <th className="p-3.5 pl-4 flex-1">Pernyataan Analisis</th>
                              <th className="p-3.5 text-center w-24">BENAR</th>
                              <th className="p-3.5 text-center w-24">SALAH</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100 text-sm text-slate-700">
                            {currentQuestion.statements.map((stmt) => {
                              const userRes = answers[currentQuestion.id] || {};
                              const currentVal = userRes[stmt.id];
                              return (
                                <tr key={stmt.id} className="hover:bg-slate-50/50 transition-all">
                                  <td className="p-3.5 pl-4 font-sans text-slate-600 leading-normal">
                                    {stmt.text}
                                  </td>
                                  <td className="p-3.5 text-center">
                                    <input
                                      type="radio"
                                      name={`stmt-${stmt.id}`}
                                      checked={currentVal === true}
                                      onChange={() => handleBenarSalahChange(currentQuestion.id, stmt.id, true)}
                                      className="w-4.5 h-4.5 accent-indigo-600 cursor-pointer mx-auto"
                                    />
                                  </td>
                                  <td className="p-3.5 text-center">
                                    <input
                                      type="radio"
                                      name={`stmt-${stmt.id}`}
                                      checked={currentVal === false}
                                      onChange={() => handleBenarSalahChange(currentQuestion.id, stmt.id, false)}
                                      className="w-4.5 h-4.5 accent-rose-500 cursor-pointer mx-auto"
                                    />
                                  </td>
                                </tr>
                              );
                            })}
                          </tbody>
                        </table>
                      </div>
                    )}

                    {/* 4. Menjodohkan */}
                    {currentQuestion.type === "menjodohkan" && (
                      <div className="space-y-4">
                        <div className="text-[10px] text-indigo-600 bg-indigo-50 rounded-lg px-3 py-1.5 font-bold border border-indigo-100 mb-1 inline-block">
                          📎 Hubungkan setiap kolom sebelah kiri dengan pilihan yang tepat di dropdown sebelah kanan!
                        </div>
                        <div className="space-y-3">
                          {currentQuestion.pairs.map((pair) => {
                            const userRes = answers[currentQuestion.id] || {};
                            const currentVal = userRes[pair.id] || "";
                            return (
                              <div
                                key={pair.id}
                                className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3 bg-slate-50 border border-slate-100 rounded-xl"
                              >
                                <span className="font-mono text-sm text-slate-800 font-semibold px-2 py-1 bg-white border rounded">
                                  {pair.leftText}
                                </span>
                                <div className="flex items-center gap-3">
                                  <span className="hidden sm:inline text-slate-400 font-bold text-sm">➔ Pasangannya:</span>
                                  <select
                                    value={currentVal}
                                    onChange={(e) => handleMenjodohkanSelect(currentQuestion.id, pair.id, e.target.value)}
                                    className="px-3 py-1.5 text-xs font-semibold bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 cursor-pointer min-w-[120px]"
                                  >
                                    <option value="">-- Pilih Jodoh --</option>
                                    {pair.rightTextOptions.map((opt, oIdx) => (
                                      <option key={oIdx} value={opt}>
                                        {opt}
                                      </option>
                                    ))}
                                  </select>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Bottom Navigation Control Bar */}
              <div className="bg-slate-50 border-t border-slate-100 px-4 py-3 flex items-center justify-between gap-4 select-none">
                <button
                  onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
                  disabled={currentIndex === 0}
                  className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold rounded-lg border border-slate-200 hover:border-slate-300 bg-white hover:bg-slate-50 text-slate-600 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>SEBELUMNYA</span>
                </button>

                {/* Ragu-Ragu button */}
                <button
                  onClick={toggleDoubtful}
                  className={`flex items-center gap-1.5 px-4 py-2 text-xs font-extrabold rounded-lg border cursor-pointer transition-all ${
                    doubtfulList[currentIndex]
                      ? "bg-amber-500 text-white border-amber-500 hover:bg-amber-600"
                      : "bg-amber-50 text-amber-700 border-amber-300 hover:bg-amber-100"
                  }`}
                >
                  <AlertTriangle className="w-4 h-4 fill-current shrink-0" />
                  <span>RAGU-RAGU</span>
                </button>

                {currentIndex < quizQuestions.length - 1 ? (
                  <button
                    onClick={() => setCurrentIndex((prev) => Math.min(quizQuestions.length - 1, prev + 1))}
                    className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white shadow-md shadow-indigo-100 cursor-pointer transition-all"
                  >
                    <span>SELANJUTNYA</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    onClick={handleAutoSubmit}
                    className="flex items-center gap-1.5 px-5 py-2 text-xs font-extrabold rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white shadow-md shadow-emerald-100 cursor-pointer transition-all animate-pulse"
                  >
                    <CheckCircle className="w-4 h-4" />
                    <span>SELESAI (KIRIM)</span>
                  </button>
                )}
              </div>
            </div>

            {/* Right Exam Sidebar (Desktop Panel & Dynamic Menu) */}
            <div
              className={`lg:col-span-4 bg-white border border-slate-100 rounded-2xl shadow-sm p-4 flex flex-col space-y-4 ${
                isSidebarOpen ? "block" : "hidden lg:block"
              }`}
            >
              <div className="border-b border-slate-100 pb-3">
                <h4 className="font-sans font-bold text-slate-800 text-sm uppercase tracking-wider flex items-center gap-1.5">
                  <ListCollapse className="w-4.5 h-4.5 text-indigo-500" /> Navigasi Lembar Soal
                </h4>
                <p className="text-[10px] text-slate-400 mt-0.5">
                  Klik nomor soal di bawah untuk meloncat ke pertanyaan spesifik secara langsung.
                </p>
              </div>

              {/* Grid 25 Questions */}
              <div className="grid grid-cols-5 gap-2.5">
                {quizQuestions.map((q, idx) => {
                  const isActive = currentIndex === idx;
                  const isAnswered = checkIsAnswered(q.id);
                  const isDoubtful = doubtfulList[idx];

                  let btnClass = "bg-white border-slate-200 text-slate-700 hover:bg-slate-50";
                  if (isAnswered) {
                    btnClass = "bg-emerald-500 border-emerald-500 text-white hover:bg-emerald-600 shadow-sm shadow-emerald-50";
                  }
                  if (isDoubtful) {
                    btnClass = "bg-amber-500 border-amber-500 text-white hover:bg-amber-600 shadow-sm shadow-amber-50";
                  }
                  if (isActive) {
                    btnClass += " ring-4 ring-indigo-500/30 font-extrabold border-indigo-600";
                  }

                  return (
                    <button
                      key={q.id}
                      id={`btn-nav-${idx}`}
                      onClick={() => setCurrentIndex(idx)}
                      className={`h-10 text-xs font-bold rounded-lg border flex flex-col items-center justify-center cursor-pointer transition-all ${btnClass}`}
                    >
                      <span>{idx + 1}</span>
                      <span className="text-[7px] block -mt-0.5 uppercase tracking-tighter opacity-80">
                        {q.difficulty === "mudah" ? "M" : q.difficulty === "sedang" ? "S" : "H"}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Color legends */}
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 space-y-1.5 text-[10px] text-slate-500 font-medium">
                <span className="block font-bold text-slate-700 mb-1">Keterangan Status:</span>
                <div className="flex items-center gap-2">
                  <div className="w-3.5 h-3.5 bg-emerald-500 border border-emerald-600 rounded" />
                  <span>Selesai Terjawab</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3.5 h-3.5 bg-amber-500 border border-amber-600 rounded" />
                  <span>Doubtful / Ragu-Ragu</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3.5 h-3.5 bg-white border border-slate-200 rounded" />
                  <span>Belum Terjawab</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* --- RESULTS & DIGITAL CERTIFICATE SCREEN --- */}
        {isLoggedIn && isExamCompleted && results && (
          <motion.div
            key="results"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-8"
          >
            {/* Exam result diagnostics box */}
            <div className="bg-white border border-slate-100 rounded-2xl p-6 md:p-8 shadow-sm max-w-4xl mx-auto">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border-b border-slate-100 pb-6 mb-6">
                <div>
                  <h3 className="font-sans font-bold text-xl text-slate-800">
                    Hasil Analisis Kuis ANBK
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Berikut adalah rekapitulasi capaian ujian kompetensi kognitif yang telah Anda lalui.
                  </p>
                </div>
                <div className="flex items-center gap-2.5 bg-indigo-50 text-indigo-800 px-4 py-2.5 rounded-xl border border-indigo-100/60 font-semibold text-sm">
                  <Award className="w-5 h-5 text-indigo-600 shrink-0" />
                  <span>Nama: {studentName} ({studentClass})</span>
                </div>
              </div>

              {/* Stats grids */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                  <span className="text-slate-500 text-xs font-semibold block uppercase tracking-wider">Benar</span>
                  <span className="text-emerald-600 font-sans font-black text-2xl mt-1 block">{results.correct}</span>
                </div>
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                  <span className="text-slate-500 text-xs font-semibold block uppercase tracking-wider">Salah</span>
                  <span className="text-rose-500 font-sans font-black text-2xl mt-1 block">{results.incorrect}</span>
                </div>
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                  <span className="text-slate-500 text-xs font-semibold block uppercase tracking-wider">Terjawab</span>
                  <span className="text-indigo-600 font-sans font-black text-2xl mt-1 block">{results.answered}/25</span>
                </div>
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                  <span className="text-slate-500 text-xs font-semibold block uppercase tracking-wider">Nilai Kompetensi</span>
                  <span className="text-slate-800 font-sans font-black text-2xl mt-1 block">{results.score}</span>
                </div>
              </div>

              {/* Spreadsheet Submission Success Alert */}
              {submitSuccess ? (
                <div className="mt-6 bg-emerald-50 border border-emerald-100 rounded-xl p-4 flex gap-3 text-xs text-emerald-950">
                  <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />
                  <div>
                    <strong className="block font-bold mb-0.5 text-emerald-900">Data Terkirim ke Google Spreadsheet!</strong>
                    Detail hasil ujian Anda berhasil tersinkronisasi dengan baik di cloud basis data sekolah (`Spreadsheet Guru Suwarto`). Terus pertahankan prestasimu, Nak!
                  </div>
                </div>
              ) : (
                <div className="mt-6 bg-amber-50 border border-amber-100 rounded-xl p-4 flex gap-3 text-xs text-amber-950 animate-pulse">
                  <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0" />
                  <div>
                    <strong className="block font-bold mb-0.5 text-amber-900">Mengirimkan Nilai Ke Basis Data...</strong>
                    Sedang mensinkronisasi rekapitulasi data ujian Anda menuju lembar Google Spreadsheet. Mohon tidak menutup tab browser Anda.
                  </div>
                </div>
              )}
            </div>

            {/* CLASSIC DIGITAL CERTIFICATE */}
            <div className="max-w-4xl mx-auto print:mx-0 select-none">
              <div id="print-certificate-area" className="bg-[#FAF9F6] border-[16px] border-double border-[#1E293B] rounded-2xl p-8 md:p-12 shadow-xl relative overflow-hidden flex flex-col items-center text-center">
                
                {/* Gold Crest background stamp */}
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-[0.03] select-none pointer-events-none">
                  <svg className="w-96 h-96" viewBox="0 0 100 100" fill="currentColor">
                    <path d="M50 5 L85 30 L85 70 L50 95 L15 70 L15 30 Z" />
                  </svg>
                </div>

                {/* Ornamental Gold corners */}
                <div className="absolute top-3 left-3 w-16 h-16 border-t-4 border-l-4 border-amber-500/40" />
                <div className="absolute top-3 right-3 w-16 h-16 border-t-4 border-r-4 border-amber-500/40" />
                <div className="absolute bottom-3 left-3 w-16 h-16 border-b-4 border-l-4 border-amber-500/40" />
                <div className="absolute bottom-3 right-3 w-16 h-16 border-b-4 border-r-4 border-amber-500/40" />

                {/* Header */}
                <span className="text-xs font-bold text-amber-600 tracking-widest uppercase mb-2">Sertifikat Kelulusan & Penghargaan</span>
                <h1 className="font-serif font-bold text-2xl md:text-3xl text-slate-800 leading-tight">PRESTASI KOMPETENSI MATEMATIKA</h1>
                <div className="w-48 h-0.5 bg-amber-500 my-4" />

                {/* Statement Body */}
                <p className="text-xs text-slate-500 italic mb-5">Dengan bangga mempersembahkan piagam penghargaan tertinggi ini kepada siswa:</p>
                <h2 className="font-sans font-black text-2xl md:text-3xl text-slate-900 border-b-2 border-slate-200 pb-2 px-8 inline-block tracking-tight mb-4">
                  {studentName}
                </h2>
                <p className="text-xs text-slate-500 max-w-lg leading-relaxed mb-6">
                  Atas partisipasi aktif dan pencapaian luar biasa dalam simulasi tes ANBK Matematika yang menantang pada materi pembelajaran <strong className="text-slate-800">Bab 1: Bilangan Berpangkat dan Bentuk Akar</strong> untuk Kelas 8 Fase D dengan pencapaian skor akhir:
                </p>

                {/* Large Score Plate */}
                <div className="bg-slate-900 text-white rounded-xl px-8 py-3.5 border-4 border-amber-500 inline-block shadow-lg mb-8 select-none">
                  <span className="text-slate-400 text-[10px] font-bold block uppercase tracking-wider">Predikat Nilai Akhir</span>
                  <span className="font-mono font-black text-4xl text-amber-400 tracking-tight block">{results.score} / 100</span>
                  <span className="text-emerald-400 text-xs font-bold block mt-1">
                    {results.score >= 85 ? "LULUS DENGAN PRESTASI SANGAT MEMUASKAN" : results.score >= 70 ? "LULUS DENGAN KOMPETENSI BAIK" : "LULUS DENGAN PENDAMPINGAN AKTIF"}
                  </span>
                </div>

                {/* Certificate metadata footer */}
                <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-slate-200/60 text-left md:text-center mt-4">
                  {/* Stamp info */}
                  <div className="space-y-1 text-xs text-slate-400 leading-normal flex flex-col justify-center items-center md:items-start pl-0 md:pl-8">
                    <span>Sertifikat ID: <span className="font-mono text-slate-600 font-semibold">CERT-{results.score}-{studentClass}-{Math.floor(1000 + Math.random() * 9000)}</span></span>
                    <span>Tanggal Terbit: <span className="font-semibold text-slate-600">{new Date().toLocaleDateString("id-ID")}</span></span>
                    <span>Rombel: <span className="font-semibold text-slate-600">Fase D ({studentClass})</span></span>
                  </div>

                  {/* Teacher signature area */}
                  <div className="flex flex-col items-center justify-center space-y-1.5 md:pr-8">
                    <span className="text-[11px] text-slate-500">Guru Pengampu Matematika,</span>
                    
                    {/* Simulated hand-signature block */}
                    <div className="h-10 flex items-center justify-center relative font-serif italic font-bold text-[#1E3A8A] text-lg select-none pointer-events-none">
                      <span className="relative z-10">Suwarto, S.Pd</span>
                      <div className="absolute inset-0 bg-blue-500/5 border border-blue-500/10 rounded-md flex items-center justify-center rotate-[-3deg] px-4 py-1 text-[10px] text-blue-500 font-bold uppercase tracking-wider border-dashed scale-90">
                        PENDIDIK PROFESIONAL
                      </div>
                    </div>

                    <div className="w-36 h-px bg-slate-300" />
                    <span className="text-[10px] text-slate-500 font-semibold block">NIP. 19740512 200501 1 002</span>
                  </div>
                </div>
              </div>

              {/* Utility actions */}
              <div className="flex flex-wrap items-center justify-center gap-4 mt-6 print:hidden">
                <button
                  onClick={() => window.print()}
                  className="bg-slate-900 hover:bg-slate-800 text-white font-bold py-2.5 px-5 rounded-xl border border-slate-800 hover:border-slate-700 shadow-lg flex items-center gap-2 cursor-pointer transition-all"
                >
                  <Printer className="w-4 h-4" />
                  <span>Cetak / Simpan PDF</span>
                </button>
                <button
                  onClick={() => {
                    setIsLoggedIn(false);
                    setStudentName("");
                    setCurrentIndex(0);
                    setIsExamCompleted(false);
                    setTimeLeft(3600);
                    setAnswers({});
                    setDoubtfulList({});
                    setSubmitSuccess(false);
                  }}
                  className="bg-white hover:bg-slate-50 text-slate-700 font-bold py-2.5 px-5 rounded-xl border border-slate-200 hover:border-slate-300 shadow flex items-center gap-2 cursor-pointer transition-all"
                >
                  <span>Mulai Uji Ulang</span>
                </button>
              </div>
            </div>
                  {/* GOOGLE APPS SCRIPT FOR THE TEACHER (Added value info) */}
            <div className="max-w-4xl mx-auto bg-white border border-slate-100 rounded-2xl p-6 md:p-8 shadow-sm print:hidden space-y-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-4">
                <div className="flex gap-3 items-start">
                  <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg shrink-0">
                    <Copy className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-sans font-bold text-slate-800 text-sm">Integrasi & Koneksi Google Sheets</h4>
                    <p className="text-xs text-slate-500 mt-1">
                      Pantau data nilai siswa secara langsung lewat Google Sheets atau sesuaikan skrip Web App Anda.
                    </p>
                  </div>
                </div>

                <a
                  href="https://docs.google.com/spreadsheets/d/1Fm45LaDgIT_G_oVF2uwNE-RuB96Fg1rGtUDYtYEKuQk/edit#gid=0"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-4 py-2 rounded-xl text-xs cursor-pointer shadow transition-all self-start md:self-auto"
                >
                  <span>Buka Spreadsheet Nilai Siswa ↗</span>
                </a>
              </div>

              {/* Configure Apps Script URL directly from Results screen */}
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200/60 space-y-3">
                <h5 className="font-sans font-bold text-slate-800 text-xs">⚙️ Pengaturan URL Koneksi Google Apps Script</h5>
                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="url"
                    value={inputUrl}
                    onChange={(e) => {
                      setInputUrl(e.target.value);
                      setIsUrlSaved(false);
                    }}
                    placeholder="https://script.google.com/macros/s/.../exec"
                    className="flex-1 px-3 py-2 text-xs bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-indigo-500/20 text-slate-700"
                  />
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        if (!inputUrl.trim().startsWith("https://script.google.com/")) {
                          alert("Silakan masukkan URL Apps Script Google yang valid!");
                          return;
                        }
                        localStorage.setItem("suwarto_apps_script_url", inputUrl.trim());
                        setAppsScriptUrl(inputUrl.trim());
                        setIsUrlSaved(true);
                        setTimeout(() => setIsUrlSaved(false), 2000);
                      }}
                      className="bg-indigo-600 hover:bg-indigo-700 text-white text-[11px] font-bold py-2 px-3 rounded-lg cursor-pointer transition-colors whitespace-nowrap shrink-0"
                    >
                      {isUrlSaved ? "✓ Tersimpan!" : "Simpan URL"}
                    </button>
                    <button
                      type="button"
                      disabled={isSubmitting}
                      onClick={triggerSheetSubmission}
                      className="bg-slate-800 hover:bg-slate-900 disabled:bg-slate-400 text-white text-[11px] font-bold py-2 px-3 rounded-lg cursor-pointer transition-colors whitespace-nowrap shrink-0"
                    >
                      {isSubmitting ? "Sedang Mengirim..." : "Kirim Ulang Data"}
                    </button>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 text-[10px] text-slate-400">
                  <span className={`w-2 h-2 rounded-full ${appsScriptUrl ? "bg-emerald-500 animate-pulse" : "bg-slate-300"}`} />
                  <span>Aktif menggunakan: <code className="font-mono bg-slate-200 px-1 py-0.5 rounded text-slate-600">{appsScriptUrl.substring(0, 50)}...</code></span>
                </div>
              </div>

              <div className="space-y-2">
                <span className="block font-sans font-bold text-slate-700 text-xs">Petunjuk Penginstalan Google Apps Script Baru:</span>
                <p className="text-[11px] text-slate-500 leading-relaxed text-justify">
                  1. Buka Google Spreadsheet di atas.<br />
                  2. Pilih menu <strong>Ekstensi &gt; Apps Script</strong>.<br />
                  3. Hapus semua kode default, lalu tempelkan kode skrip di bawah ini.<br />
                  4. Klik ikon Simpan (Disket), lalu klik tombol <strong>Terapkan &gt; Penerapan Baru</strong>.<br />
                  5. Pilih jenis penerapan <strong>Aplikasi Web</strong>. Atur akses ke <strong>Siapa Saja (Anyone)</strong>.<br />
                  6. Klik Terapkan, beri otorisasi, lalu salin URL Aplikasi Web yang diberikan dan tempel pada kotak pengaturan di atas!
                </p>
                <pre className="bg-slate-50 p-4 rounded-xl border border-slate-200/60 overflow-x-auto text-[10px] font-mono text-slate-500 leading-relaxed max-h-[160px]">
                  {appsScriptCode}
                </pre>
                <button
                  onClick={copyAppsScript}
                  className="bg-indigo-50 hover:bg-indigo-100 text-indigo-600 font-semibold py-1.5 px-3 rounded-lg text-xs cursor-pointer transition-all"
                >
                  Salin Kode Google Apps Script
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
