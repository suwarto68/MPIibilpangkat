import { QuestionUnion } from "../types";

export const quizQuestions: QuestionUnion[] = [
  // --- PILIHAN GANDA (10 Soal) ---
  {
    id: 1,
    type: "pilihan-ganda",
    difficulty: "mudah",
    stimulus: "Laboratorium Biologi SMPN 1 melakukan pengamatan terhadap bakteri Escherichia coli. Di awal pengamatan pukul 08:00, terdapat 100 bakteri pada cawan petri. Bakteri tersebut membelah diri menjadi 2 setiap 20 menit. Proses pembelahan bakteri ini merupakan contoh nyata dari pertumbuhan eksponensial dalam kehidupan sehari-hari, di mana jumlahnya berlipat ganda secara konstan. Model matematika pertumbuhan bakteri ini dapat dirumuskan sebagai N = N0 * 2^t, dengan N0 adalah jumlah awal dan t adalah jumlah siklus pembelahan.",
    questionText: "Berapakah jumlah bakteri setelah waktu pengamatan berjalan selama 1 jam (60 menit)?",
    options: ["400 bakteri", "800 bakteri", "1.600 bakteri", "3.200 bakteri"],
    correctAnswer: "800 bakteri"
  },
  {
    id: 2,
    type: "pilihan-ganda",
    difficulty: "mudah",
    stimulus: "Nanoteknologi adalah bidang ilmu yang memanipulasi materi pada skala atomik dan molekuler. Ukuran satu nanometer setara dengan sepermiliar meter (10^-9 m). Untuk perbandingan, selembar kertas memiliki ketebalan sekitar 100.000 nanometer. Pemahaman akan pangkat negatif sangat penting di sini, di mana pangkat negatif menunjukkan pembagian berulang atau nilai yang sangat kecil di bawah angka satu.",
    questionText: "Bentuk baku/notasi ilmiah untuk menyatakan ukuran 0,000000025 meter dalam satuan nanometer adalah...",
    options: ["2,5 nm", "25 nm", "0,25 nm", "250 nm"],
    correctAnswer: "25 nm"
  },
  {
    id: 3,
    type: "pilihan-ganda",
    difficulty: "mudah",
    stimulus: "Dalam dunia komputer, memori RAM atau penyimpanan SSD diukur menggunakan basis biner (2^n). Sebagai contoh, 1 Kilobyte (KB) secara tradisional setara dengan 2^10 Bytes, 1 Megabyte (MB) setara dengan 2^20 Bytes, dan 1 Gigabyte (GB) setara dengan 2^30 Bytes. Perkembangan kapasitas memori meningkat pesat seiring waktu untuk mengimbangi kompleksitas aplikasi modern.",
    questionText: "Jika sebuah file foto berukuran 32 Megabytes, ukuran file tersebut jika dinyatakan dalam perkalian basis biner (Bytes) adalah...",
    options: ["2^25 Bytes", "2^24 Bytes", "2^20 Bytes", "2^32 Bytes"],
    correctAnswer: "2^25 Bytes"
  },
  {
    id: 4,
    type: "pilihan-ganda",
    difficulty: "sedang",
    stimulus: "Jarak rata-rata antara Bumi dan Matahari adalah sekitar 150.000.000 km, yang juga dikenal sebagai 1 Satuan Astronomi (AU). Cahaya merambat dengan kecepatan sangat tinggi yaitu sekitar 3 * 10^5 km/detik. Kita dapat menghitung waktu yang dibutuhkan cahaya matahari untuk sampai ke bumi dengan membagi jarak total dengan kecepatan rambat cahaya tersebut.",
    questionText: "Berapa detik waktu yang dibutuhkan cahaya matahari untuk mencapai permukaan bumi? (Nyatakan dalam bentuk bilangan biasa)",
    options: ["500 detik", "50 detik", "5.000 detik", "150 detik"],
    correctAnswer: "500 detik"
  },
  {
    id: 5,
    type: "pilihan-ganda",
    difficulty: "sedang",
    stimulus: "Pak Suwarto membangun kolam ikan hias berbentuk kubus di belakang rumahnya. Volume total kolam tersebut dirancang agar dapat menampung air sebanyak 3,375 meter kubik ketika diisi penuh. Hubungan antara volume kubus V dengan panjang rusuknya r dinyatakan dengan persamaan r = V^(1/3) atau akar pangkat tiga dari volume tersebut.",
    questionText: "Berapakah panjang rusuk (kedalaman) kolam kubus milik Pak Suwarto tersebut dalam meter?",
    options: ["1,5 meter", "1,2 meter", "1,8 meter", "2,5 meter"],
    correctAnswer: "1,5 meter"
  },
  {
    id: 6,
    type: "pilihan-ganda",
    difficulty: "sedang",
    stimulus: "Sebuah pabrik kertas menggunakan mesin pemotong otomatis untuk menghasilkan lembaran kertas persegi dengan luas (8 + 4 akar(3)) cm^2. Presisi ukuran kertas ini sangat penting untuk dipasang di mesin cetak digital. Dalam matematika aljabar, ukuran panjang sisi persegi didapatkan dengan menarik akar kuadrat dari luasnya, yaitu s = akar(Luas).",
    questionText: "Bentuk sederhana dari akar(8 + 4 akar(3)) yang melambangkan panjang sisi kertas tersebut adalah...",
    options: ["(akar(6) + akar(2)) cm", "(akar(5) + akar(3)) cm", "(2 + akar(3)) cm", "(akar(8) + 2) cm"],
    correctAnswer: "(akar(6) + akar(2)) cm"
  },
  {
    id: 7,
    type: "pilihan-ganda",
    difficulty: "sedang",
    stimulus: "Zat radioaktif Bismut-210 mengalami peluruhan (decay) secara bertahap seiring waktu. Setiap 5 hari, setengah bagian dari zat tersebut meluruh menjadi zat lain yang stabil. Rumus sisa zat radioaktif setelah t hari dengan massa awal M0 adalah M(t) = M0 * (1/2)^(t/5). Peluruhan ini mengikuti aturan eksponen pecahan dan negatif.",
    questionText: "Jika mula-mula terdapat 80 gram Bismut-210, berapakah massa zat yang tersisa setelah disimpan selama 15 hari?",
    options: ["10 gram", "20 gram", "40 gram", "5 gram"],
    correctAnswer: "10 gram"
  },
  {
    id: 8,
    type: "pilihan-ganda",
    difficulty: "sedang",
    stimulus: "Dalam fisika kelistrikan, daya listrik (P) yang mengalir pada suatu hambatan kawat R dengan kuat arus I dirumuskan dengan rumus P = I^2 * R. Persamaan ini menunjukkan hubungan kuadratis di mana peningkatan kuat arus dua kali lipat akan memicu lonjakan energi daya sebesar empat kali lipat. Pemahaman konsep pangkat sangat vital untuk menghindari korsleting.",
    questionText: "Jika arus listrik yang mengalir adalah (2 * 10^-2) Ampere dan hambatan kawat adalah 5.000 Ohm, berapakah besar daya listrik yang dihasilkan?",
    options: ["2 Watt", "0,2 Watt", "20 Watt", "0,02 Watt"],
    correctAnswer: "2 Watt"
  },
  {
    id: 9,
    type: "pilihan-ganda",
    difficulty: "sulit",
    stimulus: "Kecepatan komputer super (supercomputer) diukur menggunakan satuan FLOPS (Floating Point Operations Per Second). Sebuah supercomputer generasi terbaru mampu melakukan kalkulasi hingga 4 * 10^15 operasi matematika dalam waktu satu detik (4 Petaflops). Sedangkan komputer laptop biasa rata-rata hanya mampu melakukan sekitar 8 * 10^9 operasi per detik (8 Gigaflops).",
    questionText: "Berapa kali lipat kecepatan supercomputer tersebut jika dibandingkan dengan kecepatan komputer laptop biasa?",
    options: ["5 * 10^5 kali", "5 * 10^6 kali", "2 * 10^5 kali", "5 * 10^4 kali"],
    correctAnswer: "5 * 10^5 kali"
  },
  {
    id: 10,
    type: "pilihan-ganda",
    difficulty: "sulit",
    stimulus: "Suatu hari, sekelompok peneliti mengukur intensitas cahaya yang menembus ke dalam air laut jernih. Setiap kedalaman bertambah 3 meter, intensitas cahaya matahari berkurang sebesar 20%. Artinya, sisa intensitas cahaya pada kedalaman h meter dinyatakan dengan rumus I = I0 * (0,8)^(h/3), di mana I0 adalah intensitas cahaya di permukaan laut.",
    questionText: "Pada kedalaman berapa meter intensitas cahaya matahari di dalam laut tersebut menyusut menjadi tepat 51,2% dari intensitas permukaan?",
    options: ["9 meter", "6 meter", "12 meter", "15 meter"],
    correctAnswer: "9 meter"
  },

  // --- PILIHAN GANDA KOMPLEKS (5 Soal, lebih dari 1 jawaban) ---
  {
    id: 11,
    type: "pilihan-ganda-kompleks",
    difficulty: "mudah",
    stimulus: "Sifat-sifat operasi bilangan berpangkat merupakan dasar utama untuk menyelesaikan berbagai perhitungan aljabar yang rumit. Di bawah ini adalah beberapa hukum perkalian, pembagian, dan pemangkatan yang berlaku untuk basis bilangan riil a dan b, serta pangkat bilangan bulat m dan n.",
    questionText: "Pilihlah SEMUA pernyataan matematika tentang eksponen berikut yang bernilai BENAR! (Jawaban benar lebih dari satu)",
    options: [
      "a^m * a^n = a^(m + n)",
      "(a^m)^n = a^(m * n)",
      "a^m / a^n = a^(m - n) (dengan a tidak sama dengan 0)",
      "a^m + a^n = a^(m + n)"
    ],
    correctAnswers: [
      "a^m * a^n = a^(m + n)",
      "(a^m)^n = a^(m * n)",
      "a^m / a^n = a^(m - n) (dengan a tidak sama dengan 0)"
    ]
  },
  {
    id: 12,
    type: "pilihan-ganda-kompleks",
    difficulty: "sedang",
    stimulus: "Mengubah bentuk pangkat pecahan menjadi bentuk akar adalah keterampilan penting dalam menyederhanakan persamaan matematika. Secara umum, a^(m/n) didefinisikan sebagai akar pangkat-n dari a^m. Demikian pula sebaliknya, bentuk akar selalu bisa dinyatakan dalam bentuk eksponen pecahan agar dapat dioperasikan secara aljabar.",
    questionText: "Dari persamaan berikut, manakah penyederhanaan bentuk eksponen dan akar yang BENAR? (Pilih semua yang sesuai)",
    options: [
      "8^(2/3) = 4",
      "akar(32) = 4 * akar(2)",
      "27^(1/3) = 9",
      "125^(-1/3) = 1/5"
    ],
    correctAnswers: [
      "8^(2/3) = 4",
      "akar(32) = 4 * akar(2)",
      "125^(-1/3) = 1/5"
    ]
  },
  {
    id: 13,
    type: "pilihan-ganda-kompleks",
    difficulty: "sedang",
    stimulus: "Operasi penjumlahan dan pengurangan bentuk akar hanya dapat dilakukan pada suku-suku akar yang sejenis. Akar sejenis memiliki radikan (angka di dalam tanda akar) dan indeks akar yang sama persis. Jika radikannya berbeda, kita harus menyederhanakan bentuk akar tersebut terlebih dahulu dengan memisahkan faktor kuadrat sempurnanya.",
    questionText: "Manakah dari operasi penjumlahan/pengurangan bentuk akar berikut yang menghasilkan nilai tepat? (Pilih semua yang sesuai)",
    options: [
      "akar(2) + akar(8) = 3 * akar(2)",
      "5 * akar(3) - akar(12) = 3 * akar(3)",
      "akar(5) + akar(5) = akar(10)",
      "3 * akar(7) + 2 * akar(7) = 5 * akar(7)"
    ],
    correctAnswers: [
      "akar(2) + akar(8) = 3 * akar(2)",
      "5 * akar(3) - akar(12) = 3 * akar(3)",
      "3 * akar(7) + 2 * akar(7) = 5 * akar(7)"
    ]
  },
  {
    id: 14,
    type: "pilihan-ganda-kompleks",
    difficulty: "sedang",
    stimulus: "Menuliskan angka yang sangat besar atau sangat kecil dalam kehidupan sehari-hari seringkali menyulitkan dan rawan kesalahan penulisan nol. Oleh karena itu, para ilmuwan menggunakan Notasi Ilmiah (Bentuk Baku) dengan format a * 10^n, di mana nilai a harus berkisar antara 1 <= a < 10 dan n merupakan bilangan bulat.",
    questionText: "Manakah penulisan bentuk baku ilmiah berikut yang tepat dan sesuai aturan? (Pilih semua yang benar)",
    options: [
      "0,000034 = 3,4 * 10^-5",
      "1.250.000 = 12,5 * 10^5",
      "5.600.000.000 = 5,6 * 10^9",
      "0,000456 = 4,56 * 10^-4"
    ],
    correctAnswers: [
      "0,000034 = 3,4 * 10^-5",
      "5.600.000.000 = 5,6 * 10^9",
      "0,000456 = 4,56 * 10^-4"
    ]
  },
  {
    id: 15,
    type: "pilihan-ganda-kompleks",
    difficulty: "sulit",
    stimulus: "Dalam merasionalkan penyebut pecahan berbentuk akar, kita bertujuan untuk menghilangkan tanda akar dari penyebut pecahan tersebut agar nilainya lebih mudah dihitung secara matematis. Cara merasionalkannya adalah dengan mengalikan pembilang dan penyebut pecahan tersebut dengan bentuk sekawan (conjugate) dari penyebutnya.",
    questionText: "Manakah hasil rasionalkan penyebut berikut yang sudah disederhanakan dengan benar? (Pilih semua yang sesuai)",
    options: [
      "6 / akar(3) = 2 * akar(3)",
      "2 / (akar(5) - akar(3)) = akar(5) + akar(3)",
      "10 / (3 + akar(5)) = 2,5 * (3 - akar(5))",
      "4 / (akar(2)) = 2 * akar(2)"
    ],
    correctAnswers: [
      "6 / akar(3) = 2 * akar(3)",
      "2 / (akar(5) - akar(3)) = akar(5) + akar(3)",
      "4 / (akar(2)) = 2 * akar(2)"
    ]
  },

  // --- BENAR / SALAH (5 Soal, masing-masing dengan 3 pernyataan) ---
  {
    id: 16,
    type: "benar-salah",
    difficulty: "mudah",
    stimulus: "Pemahaman mengenai eksponen berpangkat nol dan pangkat negatif sangat fundamental. Seringkali muncul miskonsepsi bahwa suatu bilangan jika dipangkatkan nol hasilnya adalah nol, atau bilangan berpangkat negatif menghasilkan nilai negatif. Aturan standar matematika menetapkan x^0 = 1 (untuk x tidak sama dengan 0) dan x^-n = 1 / x^n.",
    questionText: "Tentukan apakah pernyataan-pernyataan di bawah ini bernilai Benar (B) atau Salah (S) berdasarkan aturan pangkat nol dan negatif!",
    statements: [
      { id: "16a", text: "Nilai dari (-5)^0 adalah 1.", correctAnswer: true },
      { id: "16b", text: "Nilai dari 2^-3 sama dengan -8.", correctAnswer: false },
      { id: "16c", text: "Nilai dari 10^-2 setara dengan 0,01.", correctAnswer: true }
    ]
  },
  {
    id: 17,
    type: "benar-salah",
    difficulty: "sedang",
    stimulus: "Bentuk akar merupakan bentuk lain untuk menyatakan bilangan berpangkat pecahan. Namun, perlu dicatat tidak semua bilangan di dalam tanda akar merupakan bilangan irasional. Kita harus membedakan akar kuadrat murni (yang menghasilkan bilangan irasional seperti akar(2)) dengan akar dari bilangan kuadrat sempurna (seperti akar(9) yang merupakan bilangan rasional).",
    questionText: "Analisis kebenaran setiap pernyataan mengenai penyederhanaan dan nilai bentuk akar berikut!",
    statements: [
      { id: "17a", text: "akar(18) jika disederhanakan menjadi 3 * akar(2).", correctAnswer: true },
      { id: "17b", text: "akar(0,09) memiliki nilai tepat sebesar 0,3.", correctAnswer: true },
      { id: "17c", text: "akar(20) + akar(45) sama dengan akar(65).", correctAnswer: false }
    ]
  },
  {
    id: 18,
    type: "benar-salah",
    difficulty: "sedang",
    stimulus: "Notasi ilmiah mempermudah penulisan angka-angka astronomis seperti massa bintang atau ukuran sel biologis. Dalam mengalikan atau membagi dua bilangan dalam notasi ilmiah, kita dapat mengalikan atau membagi koefisiennya, lalu menjumlahkan atau mengurangkan nilai pangkat eksponen basis 10 sesuai hukum perkalian dan pembagian eksponen.",
    questionText: "Periksa kebenaran hasil operasi matematika notasi ilmiah berikut!",
    statements: [
      { id: "18a", text: "(2 * 10^4) * (3 * 10^5) = 6 * 10^9.", correctAnswer: true },
      { id: "18b", text: "(8 * 10^8) / (2 * 10^3) = 4 * 10^5.", correctAnswer: true },
      { id: "18c", text: "Nilai dari (5 * 10^3) + (2 * 10^2) adalah 7 * 10^3.", correctAnswer: false }
    ]
  },
  {
    id: 19,
    type: "benar-salah",
    difficulty: "sedang",
    stimulus: "Dalam arsitektur modern, rasio estetis sering memanfaatkan penyederhanaan pecahan bentuk akar. Proses merasionalkan penyebut bertujuan membuat pecahan lebih sederhana dan mempermudah proses sketsa atau perhitungan di lapangan tanpa bantuan kalkulator digital.",
    questionText: "Ujilah kebenaran teknik merasionalkan penyebut pecahan akar di bawah ini!",
    statements: [
      { id: "19a", text: "Pecahan 3 / akar(6) memiliki bentuk rasionalkan 1/2 * akar(6).", correctAnswer: true },
      { id: "19b", text: "Bentuk rasionalkan dari 1 / (2 + akar(3)) adalah (2 - akar(3)).", correctAnswer: true },
      { id: "19c", text: "Pecahan 5 / (akar(5)) jika dirasionalkan nilainya akan tetap lebih kecil dari 1.", correctAnswer: false }
    ]
  },
  {
    id: 20,
    type: "benar-salah",
    difficulty: "sulit",
    stimulus: "Hubungan antara kuadrat panjang sisi miring segitiga siku-siku dengan kuadrat panjang sisi-sisi siku-sikunya dikenal sebagai Teorema Pythagoras. Persamaan c = akar(a^2 + b^2) sering kali melibatkan pengerjaan aljabar bentuk akar yang memerlukan manipulasi eksponen untuk menemukan panjang sisi yang tidak diketahui dalam bentuk paling sederhana.",
    questionText: "Evaluasilah hasil perhitungan panjang sisi miring (c) berikut berdasarkan panjang sisi tegak a dan b yang diberikan!",
    statements: [
      { id: "20a", text: "Jika a = akar(5) cm dan b = akar(11) cm, maka panjang sisi miring c adalah 4 cm.", correctAnswer: true },
      { id: "20b", text: "Jika a = 2 * akar(3) cm dan b = 4 cm, maka panjang sisi miring c adalah 2 * akar(7) cm.", correctAnswer: true },
      { id: "20c", text: "Jika a = akar(7) cm dan b = akar(7) cm, maka panjang sisi miring c adalah 14 cm.", correctAnswer: false }
    ]
  },

  // --- MENJODOHKAN (5 Soal, masing-masing dengan 4 baris pasangan) ---
  {
    id: 21,
    type: "menjodohkan",
    difficulty: "mudah",
    stimulus: "Mari kita tinjau nilai numerik sederhana dari berbagai bentuk pangkat bulat positif yang sering dijumpai dalam matematika kelas 8. Menghafal atau memahami beberapa pola bilangan berpangkat dasar seperti pangkat dua (bilangan kuadrat) dan pangkat tiga (bilangan kubik) akan sangat mempercepat kemampuan berhitung Anda.",
    questionText: "Jodohkanlah operasi bilangan berpangkat di sebelah kiri dengan nilai numerik yang tepat di sebelah kanan!",
    pairs: [
      { id: "21-1", leftText: "4^3", rightTextOptions: ["16", "64", "81", "125"], correctRightText: "64" },
      { id: "21-2", leftText: "3^4", rightTextOptions: ["16", "64", "81", "125"], correctRightText: "81" },
      { id: "21-3", leftText: "2^4", rightTextOptions: ["16", "64", "81", "125"], correctRightText: "16" },
      { id: "21-4", leftText: "5^3", rightTextOptions: ["16", "64", "81", "125"], correctRightText: "125" }
    ]
  },
  {
    id: 22,
    type: "menjodohkan",
    difficulty: "sedang",
    stimulus: "Pangkat negatif dapat dipandang sebagai kebalikan dari pangkat positif. Memahami konversi dari bilangan berpangkat bulat negatif ke pecahan biasa merupakan kunci untuk memecahkan soal perhitungan aljabar berpangkat campuran yang melibatkan pembagian.",
    questionText: "Hubungkanlah bentuk pangkat negatif berikut dengan nilai pecahan biasanya yang ekuivalen!",
    pairs: [
      { id: "22-1", leftText: "2^-2", rightTextOptions: ["1/4", "1/9", "1/25", "1/1000"], correctRightText: "1/4" },
      { id: "22-2", leftText: "3^-2", rightTextOptions: ["1/4", "1/9", "1/25", "1/1000"], correctRightText: "1/9" },
      { id: "22-3", leftText: "5^-2", rightTextOptions: ["1/4", "1/9", "1/25", "1/1000"], correctRightText: "1/25" },
      { id: "22-4", leftText: "10^-3", rightTextOptions: ["1/4", "1/9", "1/25", "1/1000"], correctRightText: "1/1000" }
    ]
  },
  {
    id: 23,
    type: "menjodohkan",
    difficulty: "sedang",
    stimulus: "Sederhanakan bentuk akar dengan mencari faktor kuadrat sempurna terbesar dari angka di dalam akar, kemudian keluarkan faktor tersebut dari tanda akar. Ini adalah metode dasar untuk menyederhanakan suku-suku irasional agar siap untuk dijumlahkan atau dikurangkan.",
    questionText: "Jodohkanlah bentuk akar berikut dengan hasil bentuk penyederhanaan paling sederhananya!",
    pairs: [
      { id: "23-1", leftText: "akar(50)", rightTextOptions: ["5 * akar(2)", "4 * akar(3)", "2 * akar(5)", "3 * akar(5)"], correctRightText: "5 * akar(2)" },
      { id: "23-2", leftText: "akar(48)", rightTextOptions: ["5 * akar(2)", "4 * akar(3)", "2 * akar(5)", "3 * akar(5)"], correctRightText: "4 * akar(3)" },
      { id: "23-3", leftText: "akar(20)", rightTextOptions: ["5 * akar(2)", "4 * akar(3)", "2 * akar(5)", "3 * akar(5)"], correctRightText: "2 * akar(5)" },
      { id: "23-4", leftText: "akar(45)", rightTextOptions: ["5 * akar(2)", "4 * akar(3)", "2 * akar(5)", "3 * akar(5)"], correctRightText: "3 * akar(5)" }
    ]
  },
  {
    id: 24,
    type: "menjodohkan",
    difficulty: "sedang",
    stimulus: "Merasionalkan pecahan dengan bentuk penyebut akar tunggal atau penjumlahan akar melibatkan perkalian pembilang dan penyebut dengan faktor pengali sekawannya. Perhatikan kecocokan hasil penyederhanaan di bawah ini.",
    questionText: "Pasangkanlah pecahan bentuk akar berikut dengan bentuk rasional penyebutnya yang tepat!",
    pairs: [
      { id: "24-1", leftText: "8 / akar(2)", rightTextOptions: ["4 * akar(2)", "3 * akar(3)", "2 * akar(5)", "2 * akar(2)"], correctRightText: "4 * akar(2)" },
      { id: "24-2", leftText: "9 / akar(3)", rightTextOptions: ["4 * akar(2)", "3 * akar(3)", "2 * akar(5)", "2 * akar(2)"], correctRightText: "3 * akar(3)" },
      { id: "24-3", leftText: "10 / akar(5)", rightTextOptions: ["4 * akar(2)", "3 * akar(3)", "2 * akar(5)", "2 * akar(2)"], correctRightText: "2 * akar(5)" },
      { id: "24-4", leftText: "4 / akar(2)", rightTextOptions: ["4 * akar(2)", "3 * akar(3)", "2 * akar(5)", "2 * akar(2)"], correctRightText: "2 * akar(2)" }
    ]
  },
  {
    id: 25,
    type: "menjodohkan",
    difficulty: "sulit",
    stimulus: "Aplikasi notasi ilmiah sangat luas di bidang sains antariksa (astronomi) dan mikrobiologi. Mengonversi angka desimal yang sangat kecil atau angka ribuan juta yang sangat besar menjadi notasi bentuk baku sangat mempermudah pembandingan skala dimensi alam semesta.",
    questionText: "Jodohkanlah angka desimal biasa berikut dengan bentuk penulisan notasi ilmiah bakunya yang tepat!",
    pairs: [
      { id: "25-1", leftText: "384.000.000", rightTextOptions: ["3,84 * 10^8", "3,84 * 10^-6", "1,5 * 10^11", "1,5 * 10^-4"], correctRightText: "3,84 * 10^8" },
      { id: "25-2", leftText: "0,00000384", rightTextOptions: ["3,84 * 10^8", "3,84 * 10^-6", "1,5 * 10^11", "1,5 * 10^-4"], correctRightText: "3,84 * 10^-6" },
      { id: "25-3", leftText: "150.000.000.000", rightTextOptions: ["3,84 * 10^8", "3,84 * 10^-6", "1,5 * 10^11", "1,5 * 10^-4"], correctRightText: "1,5 * 10^11" },
      { id: "25-4", leftText: "0,00015", rightTextOptions: ["3,84 * 10^8", "3,84 * 10^-6", "1,5 * 10^11", "1,5 * 10^-4"], correctRightText: "1,5 * 10^-4" }
    ]
  }
];
