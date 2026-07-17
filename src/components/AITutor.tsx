import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChatMessage } from "../types";
import {
  BookOpen,
  Send,
  Sparkles,
  User,
  GraduationCap,
  MessageSquare,
  HelpCircle,
  AlertCircle
} from "lucide-react";

interface HomeworkTask {
  id: number;
  question: string;
  topic: string;
  hint: string;
}

export default function AITutor() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "model",
      text: "Halo, Nak! Saya adalah Pak Suwarto AI. Selamat datang di ruang konsultasi tugas mandiri! Silakan tanyakan kesulitanmu mengenai soal tugas di sebelah kiri, Bapak akan memberikan petunjuk cara penyelesaiannya tanpa membocorkan jawaban akhirnya ya!"
    }
  ]);
  const [inputMessage, setInputMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [activeHintId, setActiveHintId] = useState<number | null>(null);

  const homeworkTasks: HomeworkTask[] = [
    {
      id: 1,
      topic: "Konsep Bilangan Berpangkat",
      question: "Sederhanakan bentuk perkalian dan pembagian eksponen berikut: (2⁴ × 2³) ÷ 2⁵",
      hint: "Sifat eksponen: Jika basisnya sama (yaitu 2), maka untuk perkalian pangkatnya dijumlahkan, dan untuk pembagian pangkatnya dikurangkan. Jadi: 2^(4 + 3 - 5)."
    },
    {
      id: 2,
      topic: "Pangkat Pecahan & Bentuk Akar",
      question: "Hitunglah nilai numerik murni dari bilangan berpangkat pecahan: (27)^(2/3)",
      hint: "Ubah terlebih dahulu angka basis 27 menjadi bilangan berpangkat terkecilnya, yaitu 3³. Maka persamaannya menjadi (3³)^(2/3). Gunakan sifat (aᵐ)ⁿ = aᵐ*ⁿ."
    },
    {
      id: 3,
      topic: "Merasionalkan Penyebut Akar",
      question: "Sederhanakan pecahan dengan cara merasionalkan penyebut berikut: 10 ÷ √5",
      hint: "Kalikan pembilang dan penyebut dengan bentuk sekawan penyebutnya, yaitu √5. Maka: (10 / √5) × (√5 / √5)."
    },
    {
      id: 4,
      topic: "Notasi Ilmiah (Bentuk Baku)",
      question: "Nyatakan tebal dinding sel bakteri yang berukuran 0,000000045 meter ke dalam bentuk baku ilmiah!",
      hint: "Bentuk baku ilmiah adalah a × 10ⁿ dengan 1 ≤ a < 10. Geser koma desimal ke kanan hingga di belakang angka 4 (menjadi 4,5). Hitung berapa kali koma tersebut bergeser untuk menentukan pangkat negatif n."
    }
  ];

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMessage.trim() || isLoading) return;

    const userMsg = inputMessage;
    setInputMessage("");
    
    // Add user message to history
    const updatedMessages = [...messages, { role: "user" as const, text: userMsg }];
    setMessages(updatedMessages);
    setIsLoading(true);

    try {
      const response = await fetch("/api/ai-helper", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: userMsg,
          chatHistory: updatedMessages.slice(0, -1) // Send past messages except the last one
        })
      });

      const data = await response.json();
      if (response.ok && data.reply) {
        setMessages((prev) => [...prev, { role: "model" as const, text: data.reply }]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            role: "model" as const,
            text: "Maaf Nak, server bimbingan Pak Suwarto sedang mengalami gangguan. Silakan coba kirim ulang pertanyaanmu ya."
          }
        ]);
      }
    } catch (err) {
      console.error("AI chat client error:", err);
      setMessages((prev) => [
        ...prev,
        {
          role: "model" as const,
          text: "Waduh, koneksi internet terputus. Silakan periksa jaringanmu dan tanyakan kembali pada Bapak."
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      
      {/* Homework assignments panel */}
      <div className="lg:col-span-5 bg-white border border-slate-100 rounded-2xl p-5 md:p-6 shadow-sm flex flex-col space-y-4">
        <div className="flex items-center gap-2.5 border-b border-slate-100 pb-3">
          <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg">
            <BookOpen className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-sans font-bold text-slate-800 text-sm">Lembar Tugas Mandiri</h4>
            <p className="text-[10px] text-slate-500 mt-0.5">Kerjakan 4 soal tantangan eksponen berikut secara mandiri di buku tulis Anda.</p>
          </div>
        </div>

        <div className="space-y-4 flex-1 overflow-y-auto max-h-[420px] pr-1">
          {homeworkTasks.map((task) => (
            <div
              key={task.id}
              className="p-4 bg-slate-50 rounded-xl border border-slate-100 space-y-2 text-xs relative group"
            >
              <div className="flex justify-between items-center gap-2">
                <span className="bg-slate-200 text-slate-700 font-bold px-2 py-0.5 rounded text-[10px] uppercase">
                  SOAL {task.id}
                </span>
                <span className="text-indigo-600 font-semibold text-[10px]">
                  {task.topic}
                </span>
              </div>
              <p className="font-sans text-slate-800 text-xs font-semibold leading-relaxed">
                {task.question}
              </p>
              
              <div className="pt-1.5 flex justify-between items-center">
                <button
                  onClick={() => setActiveHintId(activeHintId === task.id ? null : task.id)}
                  className="text-[10px] text-indigo-600 hover:text-indigo-800 font-bold flex items-center gap-1 cursor-pointer transition-colors"
                >
                  <HelpCircle className="w-3.5 h-3.5" />
                  <span>{activeHintId === task.id ? "Sembunyikan Petunjuk" : "Lihat Petunjuk Guru"}</span>
                </button>
              </div>

              <AnimatePresence>
                {activeHintId === task.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden bg-white rounded-lg p-2.5 border border-indigo-100/60 text-slate-600 leading-normal text-[10px] mt-2 italic font-medium"
                  >
                    💡 {task.hint}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>

      {/* AI Chat Bot Assistant Panel */}
      <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-2xl flex flex-col h-[480px] lg:h-auto overflow-hidden shadow-xl">
        {/* Chat header */}
        <div className="bg-slate-950 px-4 py-3.5 flex items-center justify-between gap-4 border-b border-slate-800 select-none">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-indigo-500/10 border border-indigo-500/30 rounded-full flex items-center justify-center text-indigo-400">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-sans font-bold text-slate-100 text-sm">Konsultasi Pak Suwarto AI</h4>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                <span className="text-[10px] text-slate-400">Guru Matematika Aktif di Kelas</span>
              </div>
            </div>
          </div>
          <span className="bg-indigo-900/40 text-indigo-400 text-[10px] font-bold px-2 py-0.5 rounded border border-indigo-800/20">
            Powered by Gemini
          </span>
        </div>

        {/* Messages list container */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-950/20">
          {messages.map((msg, i) => {
            const isAI = msg.role === "model";
            return (
              <div
                key={i}
                className={`flex gap-3 max-w-[85%] ${isAI ? "self-start" : "ml-auto flex-row-reverse"}`}
              >
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 border select-none ${
                    isAI
                      ? "bg-indigo-900/50 text-indigo-400 border-indigo-800/40"
                      : "bg-slate-800 text-slate-300 border-slate-700"
                  }`}
                >
                  {isAI ? <GraduationCap className="w-4 h-4" /> : <User className="w-4 h-4" />}
                </div>
                <div
                  className={`rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${
                    isAI
                      ? "bg-slate-900 text-slate-100 rounded-tl-none border border-slate-800"
                      : "bg-indigo-600 text-white rounded-tr-none shadow-md shadow-indigo-900/20"
                  }`}
                >
                  <p className="whitespace-pre-line font-medium">{msg.text}</p>
                </div>
              </div>
            );
          })}

          {isLoading && (
            <div className="flex gap-3 max-w-[85%] self-start animate-pulse">
              <div className="w-7 h-7 rounded-full bg-indigo-900/50 text-indigo-400 border border-indigo-800/40 flex items-center justify-center shrink-0">
                <GraduationCap className="w-4 h-4" />
              </div>
              <div className="bg-slate-900 text-slate-100 rounded-2xl rounded-tl-none border border-slate-800 px-3.5 py-2.5 text-xs flex items-center gap-2 font-medium">
                <Sparkles className="w-3.5 h-3.5 text-indigo-400 animate-spin" />
                <span>Pak Suwarto AI sedang mengetik penjelasan...</span>
              </div>
            </div>
          )}
        </div>

        {/* Input form */}
        <form onSubmit={handleSendMessage} className="bg-slate-950 border-t border-slate-800 p-3 flex gap-2.5">
          <input
            type="text"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            disabled={isLoading}
            placeholder="Tanyakan rumus, sifat, atau cara pengerjaan tugas di sini..."
            className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-slate-100 focus:outline-none focus:border-indigo-500 placeholder-slate-500 transition-colors disabled:opacity-50"
          />
          <button
            type="submit"
            id="btn-send-message"
            disabled={isLoading || !inputMessage.trim()}
            className="bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-800 text-white p-2.5 rounded-xl cursor-pointer disabled:cursor-not-allowed shadow transition-colors shrink-0"
          >
            <Send className="w-4 h-4 fill-current" />
          </button>
        </form>
      </div>
    </div>
  );
}
