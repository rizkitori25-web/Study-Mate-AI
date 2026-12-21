/* ============================================================
   StudyMate AI — app.js
   Handles: routing, API calls, demo mode fallbacks, i18n
   ============================================================ */

'use strict';

// ===== CONFIG =====
const API_BASE = '/api';

// ===== STATE =====
let isLiveMode = false;
let chatHistory = [];
let currentLang = localStorage.getItem('lang') || 'en';

// ===== TRANSLATIONS =====
const I18N = {
  en: {
    nav_dashboard: 'Dashboard',
    nav_chat: 'AI Study Chat',
    nav_summarize: 'Summarizer',
    nav_quiz: 'Practice Questions',
    nav_tips: 'Study Tips',
    dash_title: 'Welcome back, Student! 👋',
    dash_sub: 'What would you like to study today?',
    dash_chat_desc: 'Ask any academic question and get a clear, step-by-step explanation instantly.',
    dash_chat_btn: 'Start Chatting',
    dash_sum_desc: 'Paste your notes or textbook text and get a concise summary of key points.',
    dash_sum_btn: 'Summarize Now',
    dash_quiz_desc: 'Generate custom practice questions on any topic to test your understanding.',
    dash_quiz_btn: 'Generate Quiz',
    dash_tips_desc: 'Discover proven study strategies and techniques to boost your performance.',
    dash_tips_btn: 'Get Tips',
    chat_sub: 'Ask anything about your academic subjects.',
    chat_send: 'Send',
    chat_welcome: "Hello! I'm your AI study assistant. Ask me anything — a concept, a formula, a historical event, or any subject you're studying. I'm here to help! 🎓",
    chat_placeholder: "e.g. Explain Newton's second law of motion…",
    sum_sub: 'Paste your text below and get the key points instantly.',
    sum_label: 'Your Text',
    sum_placeholder: 'Paste your lecture notes, textbook paragraph, or any learning material here…',
    sum_btn: 'Summarize',
    sum_result_title: 'Key Points',
    quiz_sub: 'Pick a topic and generate practice questions to test yourself.',
    quiz_topic_label: 'Topic',
    quiz_topic_placeholder: 'e.g. Photosynthesis, World War II, Calculus derivatives…',
    quiz_subject_label: 'Subject Area',
    quiz_count_label: 'Number of Questions',
    quiz_btn: 'Generate Questions',
    quiz_result_title: 'Practice Questions',
    quiz_show_answer: 'Show suggested answer',
    subj_general: 'General', subj_science: 'Science', subj_math: 'Mathematics',
    subj_history: 'History', subj_lit: 'Literature', subj_cs: 'Computer Science', subj_econ: 'Economics',
    tips_sub: 'Personalized strategies to help you study smarter, not harder.',
    tips_challenge_label: "What's your biggest study challenge?",
    tips_challenge_placeholder: "e.g. I keep forgetting what I study, I can't focus for long, exam anxiety…",
    tips_style_label: 'Your learning style',
    tips_btn: 'Get My Tips',
    tips_result_title: 'Your Personalized Study Tips',
    style_visual: 'Visual (diagrams, charts)',
    style_auditory: 'Auditory (listening, discussion)',
    style_rw: 'Reading / Writing',
    style_kines: 'Kinesthetic (hands-on practice)',
    loading: 'Thinking…',
    demo_mode: 'Demo Mode',
    live_mode: 'Live Mode 🟢',
    alert_paste: 'Please paste some text to summarize.',
    alert_topic: 'Please enter a topic to generate questions.',
    alert_error: 'Something went wrong. Please try again.',
    chat_error: 'Sorry, something went wrong. Please try again.',
  },
  id: {
    nav_dashboard: 'Dasbor',
    nav_chat: 'Chat Belajar AI',
    nav_summarize: 'Ringkasan',
    nav_quiz: 'Latihan Soal',
    nav_tips: 'Tips Belajar',
    dash_title: 'Selamat datang, Mahasiswa! 👋',
    dash_sub: 'Apa yang ingin kamu pelajari hari ini?',
    dash_chat_desc: 'Tanyakan pertanyaan akademis apa pun dan dapatkan penjelasan yang jelas dan bertahap.',
    dash_chat_btn: 'Mulai Chat',
    dash_sum_desc: 'Tempelkan catatan atau teks buku teks dan dapatkan ringkasan poin penting.',
    dash_sum_btn: 'Ringkas Sekarang',
    dash_quiz_desc: 'Buat soal latihan khusus tentang topik apa pun untuk menguji pemahamanmu.',
    dash_quiz_btn: 'Buat Soal',
    dash_tips_desc: 'Temukan strategi belajar yang terbukti untuk meningkatkan prestasimu.',
    dash_tips_btn: 'Lihat Tips',
    chat_sub: 'Tanyakan apa saja tentang mata kuliah kamu.',
    chat_send: 'Kirim',
    chat_welcome: 'Halo! Saya asisten belajar AI kamu. Tanyakan apa saja — konsep, rumus, peristiwa sejarah, atau mata pelajaran apa pun yang sedang kamu pelajari. Saya siap membantu! 🎓',
    chat_placeholder: 'contoh: Jelaskan Hukum Newton kedua…',
    sum_sub: 'Tempelkan teks di bawah ini dan dapatkan poin penting secara instan.',
    sum_label: 'Teks Kamu',
    sum_placeholder: 'Tempelkan catatan kuliah, paragraf buku teks, atau materi belajar apa pun di sini…',
    sum_btn: 'Ringkas',
    sum_result_title: 'Poin Penting',
    quiz_sub: 'Pilih topik dan buat soal latihan untuk menguji dirimu.',
    quiz_topic_label: 'Topik',
    quiz_topic_placeholder: 'contoh: Fotosintesis, Perang Dunia II, Turunan Kalkulus…',
    quiz_subject_label: 'Bidang Studi',
    quiz_count_label: 'Jumlah Soal',
    quiz_btn: 'Buat Soal',
    quiz_result_title: 'Soal Latihan',
    quiz_show_answer: 'Lihat jawaban',
    subj_general: 'Umum', subj_science: 'Sains', subj_math: 'Matematika',
    subj_history: 'Sejarah', subj_lit: 'Sastra', subj_cs: 'Ilmu Komputer', subj_econ: 'Ekonomi',
    tips_sub: 'Strategi personal untuk belajar lebih cerdas, bukan lebih keras.',
    tips_challenge_label: 'Apa tantangan belajar terbesarmu?',
    tips_challenge_placeholder: 'contoh: Saya mudah lupa, sulit fokus lama, cemas saat ujian…',
    tips_style_label: 'Gaya belajar kamu',
    tips_btn: 'Dapatkan Tips Saya',
    tips_result_title: 'Tips Belajar Personal Kamu',
    style_visual: 'Visual (diagram, grafik)',
    style_auditory: 'Auditori (mendengar, diskusi)',
    style_rw: 'Membaca / Menulis',
    style_kines: 'Kinestetik (praktik langsung)',
    loading: 'Sedang memproses…',
    demo_mode: 'Mode Demo',
    live_mode: 'Mode Live 🟢',
    alert_paste: 'Silakan tempelkan teks yang ingin diringkas.',
    alert_topic: 'Silakan masukkan topik untuk membuat soal.',
    alert_error: 'Terjadi kesalahan. Silakan coba lagi.',
    chat_error: 'Maaf, terjadi kesalahan. Silakan coba lagi.',
  }
};

function t(key) { return (I18N[currentLang] || I18N.en)[key] || key; }

function setLang(lang) {
  currentLang = lang;
  localStorage.setItem('lang', lang);
  // Update active button states
  ['btnEN','btnEN_m'].forEach(id => { const el=document.getElementById(id); if(el) el.classList.toggle('active', lang==='en'); });
  ['btnID','btnID_m'].forEach(id => { const el=document.getElementById(id); if(el) el.classList.toggle('active', lang==='id'); });
  // Translate all data-i18n elements
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    el.textContent = t(key);
  });
  // Update placeholders
  const ci = document.getElementById('chatInput');
  if(ci) ci.placeholder = t('chat_placeholder');
  const si = document.getElementById('summarizeInput');
  if(si) si.placeholder = t('sum_placeholder');
  const qt = document.getElementById('quizTopic');
  if(qt) qt.placeholder = t('quiz_topic_placeholder');
  const tc = document.getElementById('tipsChallenge');
  if(tc) tc.placeholder = t('tips_challenge_placeholder');
  // Update loading text
  const lt = document.getElementById('loadingText');
  if(lt) lt.textContent = t('loading');
  // Update chat welcome message
  const cw = document.getElementById('chatWelcome');
  if(cw) cw.textContent = t('chat_welcome');
  // Update mode badge
  const mb = document.getElementById('modeBadge');
  if(mb) mb.textContent = isLiveMode ? t('live_mode') : t('demo_mode');
  const mbm = document.getElementById('modeBadgeMobile');
  if(mbm) mbm.textContent = isLiveMode ? '🟢' : (lang==='id' ? 'Demo' : 'Demo');
}

// ===== DEMO RESPONSES =====
const DEMO = {
  chat(question) {
    const q = question.toLowerCase();
    if (q.includes('newton') || q.includes('force') || q.includes('motion') || q.includes('hukum gerak'))
      return `**Hukum-Hukum Newton (Newton's Laws of Motion)**\n\nSir Isaac Newton merumuskan tiga hukum gerak yang menjadi dasar mekanika klasik.\n\n**Hukum I Newton (Inersia):**\nBenda diam akan tetap diam, dan benda bergerak akan tetap bergerak dengan kecepatan konstan, kecuali ada gaya luar yang bekerja.\n→ Contoh: penumpang terdorong maju saat bus mendadak berhenti.\n\n**Hukum II Newton:**\n**F = m × a** (Gaya = massa × percepatan)\n→ Contoh: bola 2 kg didorong 10 N → percepatan = 10/2 = **5 m/s²**\n\n**Hukum III Newton (Aksi-Reaksi):**\nSetiap aksi menghasilkan reaksi yang sama besar namun berlawanan arah.\n→ Contoh: roket meluncur ke atas karena gas menyembur ke bawah.\n\n**Tokoh:** Sir Isaac Newton (1643–1727)\n**Aplikasi:** kendaraan, roket, olahraga, konstruksi`;
    if (q.includes('photosynthesis') || q.includes('plant') || q.includes('chlorophyll') || q.includes('fotosintesis') || q.includes('tumbuhan'))
      return `**Fotosintesis (Photosynthesis)**\n\nFotosintesis adalah proses tumbuhan mengubah cahaya matahari menjadi energi (glukosa).\n\n**Reaksi Kimia:**\n6CO₂ + 6H₂O + cahaya → C₆H₁₂O₆ + 6O₂\n\n**Dua Tahap Utama:**\n• **Reaksi Terang (Light Reaction)** — terjadi di membran tilakoid, menggunakan cahaya untuk memecah air (H₂O) dan menghasilkan ATP + NADPH\n• **Reaksi Gelap / Siklus Calvin** — terjadi di stroma, menggunakan ATP untuk mengubah CO₂ menjadi glukosa\n\n**Faktor yang Mempengaruhi:**\n• Intensitas cahaya matahari\n• Konsentrasi CO₂\n• Suhu lingkungan\n• Ketersediaan air\n\n**Pigmen:** Klorofil a & b (hijau), Karoten (kuning-oranye), Xantofil\n\n**Lokasi:** Kloroplas — organel sel tumbuhan\n\n**Mengapa penting?** Fotosintesis adalah dasar dari hampir semua rantai makanan di Bumi.`;
    if (q.includes('calculus') || q.includes('derivative') || q.includes('integral') || q.includes('kalkulus') || q.includes('turunan'))
      return `**Kalkulus (Calculus)**\n\nKalkulus adalah cabang matematika yang mempelajari perubahan dan akumulasi. Ditemukan oleh Newton dan Leibniz.\n\n**Dua Cabang Utama:**\n\n**1. Turunan (Diferensial / Derivative)**\nMengukur laju perubahan suatu fungsi.\n• Rumus: f'(x) = lim[h→0] (f(x+h) - f(x)) / h\n• Contoh: f(x) = x³ → f'(x) = 3x²\n• Aturan Dasar: pangkat, perkalian, rantai\n• Aplikasi: kecepatan, percepatan, optimasi\n\n**2. Integral**\nMengukur akumulasi / luas di bawah kurva.\n• Integral tentu: ∫ₐᵇ f(x) dx = F(b) - F(a)\n• Integral tak tentu: ∫xⁿ dx = xⁿ⁺¹/(n+1) + C\n• Contoh: ∫x² dx = x³/3 + C\n• Aplikasi: luas, volume, pekerjaan fisika\n\n**Teorema Dasar Kalkulus:**\nTurunan dan Integral adalah operasi yang saling berkebalikan.\n\n**Tips:** Kuasai limit → turunan → integral secara berurutan.`;
    if (q.includes('world war') || q.includes('ww2') || q.includes('wwii') || q.includes('perang dunia'))
      return `**Perang Dunia II (World War II, 1939–1945)**\n\n**Penyebab:**\n• Kebangkitan Nazi Jerman di bawah Adolf Hitler\n• Invasi Jerman ke Polandia, 1 September 1939\n• Kebijakan appeasement yang gagal\n• Dampak ekonomi Perang Dunia I & Depresi Besar\n\n**Pihak yang Berperang:**\n• **Sekutu (Allies):** Amerika Serikat, Inggris, Uni Soviet, Prancis\n• **Poros (Axis):** Jerman, Italia, Jepang\n\n**Peristiwa Kunci:**\n• **Battle of Britain (1940)** — Jerman menyerang Inggris dari udara\n• **Operation Barbarossa (1941)** — Jerman menginvasi Uni Soviet\n• **Pearl Harbor (7 Des 1941)** — Jepang menyerang AS, AS masuk perang\n• **D-Day / Normandy (6 Juni 1944)** — Pendaratan Sekutu di Prancis\n• **Holocaust** — Pembantaian 6 juta orang Yahudi oleh Nazi\n• **Bom Atom Hiroshima & Nagasaki (1945)** — AS menjatuhkan bom atom\n\n**Akhir Perang:**\n• Jerman menyerah: 8 Mei 1945 (V-E Day)\n• Jepang menyerah: 2 September 1945 (V-J Day)\n\n**Dampak:** PBB didirikan, Perang Dingin dimulai, dekolonisasi Asia-Afrika`;
    if (q.includes('algorithm') || q.includes('programming') || q.includes('code') || q.includes('python') || q.includes('algoritma') || q.includes('pemrograman'))
      return `**Algoritma & Pemrograman (Algorithms & Programming)**\n\nAlgoritma adalah sekumpulan langkah terstruktur untuk menyelesaikan masalah.\n\n**Kriteria Algoritma yang Baik:**\n• Input yang jelas\n• Output yang terdefinisi\n• Langkah yang terbatas (finite)\n• Efektif dan efisien\n\n**Kompleksitas Waktu (Big O Notation):**\n• **O(1)** — Konstan: akses elemen array\n• **O(log n)** — Logaritmik: binary search\n• **O(n)** — Linear: loop satu putaran\n• **O(n log n)** — Merge sort, quick sort\n• **O(n²)** — Kuadratik: bubble sort, nested loop\n\n**Struktur Data Dasar:**\n• Array, Linked List, Stack, Queue\n• Tree, Graph, Hash Table\n\n**Algoritma Pencarian:**\n• Linear Search — cek satu per satu O(n)\n• Binary Search — bagi dua O(log n)\n\n**Algoritma Pengurutan:**\n• Bubble Sort O(n²) | Merge Sort O(n log n)\n\n**Bahasa Pemrograman Populer:**\nPython · JavaScript · Java · C++ · Go\n\n**Tips:** Latihan di LeetCode / HackerRank untuk mengasah kemampuan.`;
    if (q.includes('hubungan internasional') || q.includes('international relation') || q.includes('diplomasi') || q.includes('diplomacy'))
      return `**Hubungan Internasional (International Relations)**\n\nHubungan Internasional adalah studi tentang interaksi antar negara dan aktor-aktor global.\n\n**Teori Utama:**\n• **Realisme** — Negara adalah aktor utama, mengutamakan kepentingan nasional dan kekuasaan\n• **Liberalisme** — Kerjasama internasional melalui institusi seperti PBB dan WTO dapat menciptakan perdamaian\n• **Konstruktivisme** — Perilaku negara dibentuk oleh norma, identitas, dan budaya\n\n**Konsep Penting:**\n• Kedaulatan negara (State Sovereignty)\n• Balance of Power (Keseimbangan Kekuatan)\n• Diplomasi dan negosiasi internasional\n• Organisasi internasional: PBB, NATO, ASEAN\n\n**Isu Global Saat Ini:** perubahan iklim, terorisme, perdagangan bebas, hak asasi manusia.`;
    if (q.includes('ekonomi') || q.includes('economics') || q.includes('supply') || q.includes('demand') || q.includes('inflasi') || q.includes('inflation'))
      return `**Ekonomi (Economics)**\n\nEkonomi adalah ilmu yang mempelajari bagaimana individu, perusahaan, dan negara membuat keputusan tentang sumber daya yang terbatas.\n\n**Dua Cabang Utama:**\n• **Mikroekonomi** — Perilaku individu dan perusahaan (penawaran & permintaan, harga pasar)\n• **Makroekonomi** — Perekonomian secara keseluruhan (GDP, inflasi, pengangguran)\n\n**Konsep Dasar:**\n• **Hukum Permintaan:** Jika harga naik → permintaan turun\n• **Hukum Penawaran:** Jika harga naik → penawaran naik\n• **Inflasi:** Kenaikan harga secara umum dalam suatu periode\n• **GDP (Gross Domestic Product):** Total nilai barang & jasa yang diproduksi suatu negara`;
    if (q.includes('sosiologi') || q.includes('sociology') || q.includes('masyarakat') || q.includes('society') || q.includes('sosial'))
      return `**Sosiologi (Sociology)**\n\nSosiologi adalah ilmu yang mempelajari perilaku manusia dalam masyarakat, kelompok sosial, dan institusi.\n\n**Tokoh Penting:**\n• **Emile Durkheim** — Solidaritas sosial & konsep anomie\n• **Max Weber** — Tindakan sosial & birokrasi\n• **Karl Marx** — Konflik kelas dan struktur sosial\n\n**Konsep Utama:**\n• **Sosialisasi** — Proses seseorang belajar norma dan nilai dari masyarakat\n• **Stratifikasi Sosial** — Pembagian masyarakat berdasarkan kelas, status, dan kekuasaan\n• **Institusi Sosial** — Keluarga, pendidikan, agama, pemerintahan\n• **Perubahan Sosial** — Pergeseran nilai dan struktur dalam masyarakat`;
    if (q.includes('psikologi') || q.includes('psychology') || q.includes('perilaku') || q.includes('behavior') || q.includes('mental'))
      return `**Psikologi (Psychology)**\n\nPsikologi adalah ilmu yang mempelajari pikiran, perasaan, dan perilaku manusia.\n\n**Cabang Psikologi:**\n• **Psikologi Klinis** — Diagnosis dan terapi gangguan mental\n• **Psikologi Perkembangan** — Perubahan psikologis dari bayi hingga lansia\n• **Psikologi Sosial** — Pengaruh lingkungan sosial terhadap perilaku\n• **Psikologi Kognitif** — Proses berpikir, ingatan, dan pemecahan masalah\n\n**Teori Terkenal:**\n• **Teori Hierarki Kebutuhan Maslow** — Fisiologis → Keamanan → Sosial → Harga diri → Aktualisasi diri\n• **Teori Kognitif Piaget** — Tahap perkembangan intelektual anak\n• **Classical Conditioning (Pavlov)** — Belajar melalui asosiasi stimulus`;
    if (q.includes('biologi') || q.includes('biology') || q.includes('sel') || q.includes('cell') || q.includes('dna') || q.includes('genetika') || q.includes('genetics'))
      return `**Biologi (Biology)**\n\nBiologi adalah ilmu yang mempelajari kehidupan dan organisme hidup.\n\n**Tingkatan Organisasi Kehidupan:**\nSel → Jaringan → Organ → Sistem Organ → Organisme → Populasi → Ekosistem\n\n**Konsep Dasar:**\n• **DNA (Deoxyribonucleic Acid)** — Molekul pembawa informasi genetik\n• **Sel** — Unit dasar kehidupan; ada sel prokariotik (bakteri) dan eukariotik (hewan, tumbuhan)\n• **Mitosis** — Pembelahan sel untuk pertumbuhan dan perbaikan jaringan\n• **Meiosis** — Pembelahan sel untuk reproduksi seksual (menghasilkan gamet)\n• **Evolusi** — Perubahan karakteristik spesies dari generasi ke generasi (Charles Darwin)\n\n**Cabang Biologi:** Genetika, Ekologi, Anatomi, Mikrobiologi, Botani, Zoologi`;
    if (q.includes('sejarah') || q.includes('history') || q.includes('kemerdekaan') || q.includes('independence') || q.includes('revolusi') || q.includes('revolution'))
      return `**Sejarah (History)**\n\nSejarah adalah ilmu yang mempelajari peristiwa masa lalu untuk memahami perkembangan manusia dan peradaban.\n\n**Peristiwa Sejarah Penting:**\n• **Kemerdekaan Indonesia (17 Agustus 1945)** — Proklamasi oleh Soekarno & Hatta setelah penjajahan Belanda dan Jepang\n• **Revolusi Prancis (1789)** — Menggulingkan monarki, melahirkan ide kebebasan, persamaan, dan persaudaraan\n• **Revolusi Industri (abad 18-19)** — Peralihan dari produksi manual ke mesin, mengubah ekonomi dunia\n• **Perang Dingin (1947–1991)** — Ketegangan ideologi antara Amerika Serikat (kapitalisme) vs Uni Soviet (komunisme)\n\n**Metode Sejarah:** Heuristik (mencari sumber) → Verifikasi → Interpretasi → Historiografi (penulisan)`;
    if (q.includes('fisika') || q.includes('physics') || q.includes('gelombang') || q.includes('wave') || q.includes('termodinamika') || q.includes('thermodynamics'))
      return `**Fisika (Physics)**\n\nFisika adalah ilmu yang mempelajari materi, energi, dan interaksinya di alam semesta.\n\n**Cabang Fisika:**\n• **Mekanika** — Gerak dan gaya (Hukum Newton)\n• **Termodinamika** — Panas, suhu, dan energi\n• **Gelombang & Optika** — Cahaya, suara, gelombang elektromagnetik\n• **Listrik & Magnet** — Muatan listrik, medan magnet\n• **Fisika Modern** — Relativitas (Einstein), Mekanika Kuantum\n\n**Rumus Penting:**\n• F = ma (Hukum Newton II)\n• E = mc² (Relativitas Einstein)\n• v = λf (Gelombang: kecepatan = panjang gelombang × frekuensi)\n• Q = mcΔT (Kalor)\n\n**Tips Belajar Fisika:** Kuasai rumus dasar, lalu latihan soal — jangan hafal, tapi pahami konsepnya!`;
    if (q.includes('kimia') || q.includes('chemistry') || q.includes('atom') || q.includes('molekul') || q.includes('reaksi kimia') || q.includes('chemical'))
      return `**Kimia (Chemistry)**\n\nKimia adalah ilmu yang mempelajari komposisi, struktur, sifat, dan perubahan materi.\n\n**Cabang Kimia:**\n• **Kimia Organik** — Senyawa berbasis karbon (C)\n• **Kimia Anorganik** — Senyawa selain karbon\n• **Kimia Fisik** — Hubungan fisika dan kimia\n• **Biokimia** — Reaksi kimia dalam makhluk hidup\n\n**Konsep Dasar:**\n• **Atom** — Unit terkecil suatu unsur (proton, neutron, elektron)\n• **Ikatan Kimia** — Kovalen (berbagi elektron), Ionik (transfer elektron)\n• **Reaksi Kimia** — Reaktan → Produk (harus seimbang/balance)\n• **Tabel Periodik** — 118 unsur diurutkan berdasarkan nomor atom\n• **Mol** — Satuan jumlah partikel (1 mol = 6,022 × 10²³ partikel)\n\n**Contoh Reaksi:** 2H₂ + O₂ → 2H₂O (pembakaran hidrogen menghasilkan air)`;
    if (q.includes('statistika') || q.includes('statistics') || q.includes('statistik') || q.includes('probabilitas') || q.includes('probability') || q.includes('distribusi'))
      return `**Statistika (Statistics)**\n\nStatistika adalah ilmu mengumpulkan, menganalisis, dan menginterpretasikan data.\n\n**Dua Jenis:**\n• **Statistika Deskriptif** — Merangkum data (mean, median, modus, standar deviasi)\n• **Statistika Inferensial** — Menarik kesimpulan dari sampel ke populasi\n\n**Konsep Penting:**\n• **Mean (Rata-rata)** — Jumlah semua nilai ÷ banyak data\n• **Median** — Nilai tengah setelah data diurutkan\n• **Modus** — Nilai yang paling sering muncul\n• **Standar Deviasi** — Ukuran sebaran data dari rata-rata\n• **Probabilitas** — Kemungkinan suatu kejadian terjadi (0 sampai 1)\n• **Distribusi Normal** — Kurva lonceng (bell curve), simetris di sekitar mean\n• **Regresi Linier** — y = a + bx, hubungan antara dua variabel\n\n**Aplikasi:** penelitian, bisnis, kedokteran, ilmu sosial, machine learning`;
    if (q.includes('hukum') || q.includes('law') || q.includes('perdata') || q.includes('pidana') || q.includes('konstitusi') || q.includes('undang'))
      return `**Hukum (Law)**\n\nHukum adalah sistem aturan yang mengatur perilaku manusia dalam masyarakat dan ditegakkan oleh negara.\n\n**Pembagian Hukum:**\n• **Hukum Publik** — Mengatur hubungan negara dengan warga (Hukum Pidana, Hukum Tata Negara)\n• **Hukum Privat** — Mengatur hubungan antar individu (Hukum Perdata, Hukum Dagang)\n\n**Hukum di Indonesia:**\n• **Konstitusi** — UUD 1945 sebagai hukum tertinggi\n• **Hukum Pidana** — Mengatur kejahatan dan sanksinya (KUHP)\n• **Hukum Perdata** — Mengatur hak dan kewajiban individu (KUHPerdata)\n• **Hukum Tata Negara** — Mengatur struktur dan fungsi negara\n• **Hukum Internasional** — Mengatur hubungan antar negara\n\n**Sumber Hukum:** UU, Peraturan Pemerintah, Keputusan Presiden, Hukum Adat, Yurisprudensi`;
    if (q.includes('komunikasi') || q.includes('communication') || q.includes('media') || q.includes('jurnalistik') || q.includes('public relation') || q.includes('pr'))
      return `**Ilmu Komunikasi (Communication Studies)**\n\nIlmu yang mempelajari bagaimana pesan disampaikan, diterima, dan diinterpretasikan.\n\n**Model Komunikasi:**\n• **Model Lasswell** — Who says What in Which Channel to Whom with What Effect\n• **Model Shannon-Weaver** — Pengirim → Pesan → Saluran → Penerima (ada noise/gangguan)\n• **Model Transaksional** — Komunikasi dua arah, pengirim & penerima bergantian\n\n**Jenis Komunikasi:**\n• **Intrapersonal** — Komunikasi dengan diri sendiri\n• **Interpersonal** — Komunikasi dua orang\n• **Komunikasi Massa** — Melalui media (TV, radio, internet)\n• **Komunikasi Organisasi** — Di dalam institusi/perusahaan\n\n**Bidang Studi:** Jurnalistik, Public Relations, Periklanan, Penyiaran, New Media\n\n**Tokoh Penting:** Marshall McLuhan ("The medium is the message"), Noam Chomsky`;
    if (q.includes('manajemen') || q.includes('management') || q.includes('organisasi') || q.includes('kepemimpinan') || q.includes('leadership') || q.includes('bisnis') || q.includes('business'))
      return `**Manajemen (Management)**\n\nManajemen adalah proses merencanakan, mengorganisir, memimpin, dan mengendalikan sumber daya untuk mencapai tujuan organisasi.\n\n**Fungsi Manajemen (POAC):**\n• **Planning** — Menetapkan tujuan dan strategi\n• **Organizing** — Mengatur sumber daya dan struktur\n• **Actuating** — Memimpin dan memotivasi tim\n• **Controlling** — Memantau dan mengevaluasi hasil\n\n**Teori Manajemen:**\n• **Taylor** — Manajemen Ilmiah (efisiensi kerja)\n• **Fayol** — 14 Prinsip Manajemen\n• **Maslow** — Motivasi berdasarkan hierarki kebutuhan\n• **Porter** — 5 Forces (analisis persaingan bisnis)\n\n**Bidang Manajemen:** SDM, Keuangan, Pemasaran, Operasional, Strategi\n\n**Alat Analisis Bisnis:** SWOT (Strengths, Weaknesses, Opportunities, Threats)`;
    if (q.includes('ilmu politik') || q.includes('political science') || q.includes('politik') || q.includes('pemerintahan') || q.includes('demokrasi') || q.includes('democracy'))
      return `**Ilmu Politik (Political Science)**\n\nIlmu Politik adalah ilmu yang mempelajari kekuasaan, pemerintahan, negara, dan perilaku politik.\n\n**Cabang Ilmu Politik:**\n• **Teori Politik** — Ide-ide tentang keadilan, kebebasan, dan kekuasaan\n• **Politik Perbandingan** — Membandingkan sistem pemerintahan antar negara\n• **Hubungan Internasional** — Interaksi antar negara\n• **Administrasi Publik** — Pengelolaan kebijakan pemerintah\n\n**Konsep Utama:**\n• **Negara** — Organisasi politik dengan wilayah, rakyat, dan kedaulatan\n• **Demokrasi** — Pemerintahan dari rakyat, oleh rakyat, untuk rakyat\n• **Ideologi** — Pancasila, Liberalisme, Sosialisme, Konservatisme\n• **Pemilu** — Mekanisme demokratis memilih pemimpin\n• **Trias Politica** — Eksekutif, Legislatif, Yudikatif (Montesquieu)\n\n**Tokoh:** Aristoteles, Machiavelli, Locke, Rousseau, Marx`;
    if (q.includes('antropologi') || q.includes('anthropology') || q.includes('budaya') || q.includes('culture') || q.includes('adat') || q.includes('etnografi'))
      return `**Antropologi (Anthropology)**\n\nAntropologi adalah ilmu yang mempelajari manusia secara menyeluruh — biologis, budaya, bahasa, dan arkeologi.\n\n**Empat Cabang Utama:**\n• **Antropologi Budaya** — Mempelajari budaya, adat, dan cara hidup masyarakat\n• **Antropologi Fisik/Biologis** — Evolusi manusia dan variasi biologis\n• **Antropologi Linguistik** — Bahasa dan komunikasi dalam budaya\n• **Arkeologi** — Mempelajari peradaban masa lalu melalui artefak\n\n**Konsep Penting:**\n• **Kebudayaan** — Sistem nilai, norma, simbol yang dimiliki suatu kelompok\n• **Etnografi** — Metode penelitian dengan observasi langsung (fieldwork)\n• **Relativisme Budaya** — Setiap budaya dinilai berdasarkan konteksnya sendiri\n• **Etnosentrisme** — Menilai budaya lain berdasarkan standar budaya sendiri\n\n**Tokoh:** Franz Boas, Margaret Mead, Clifford Geertz, Bronisław Malinowski`;
    if (q.includes('geografi') || q.includes('geography') || q.includes('peta') || q.includes('map') || q.includes('wilayah') || q.includes('lingkungan hidup'))
      return `**Geografi (Geography)**\n\nGeografi adalah ilmu yang mempelajari permukaan bumi, lingkungan, dan hubungan manusia dengan ruang.\n\n**Dua Cabang Utama:**\n• **Geografi Fisik** — Mempelajari alam: iklim, tanah, air, vegetasi, geomorfologi\n• **Geografi Manusia** — Mempelajari aktivitas manusia: pemukiman, ekonomi, migrasi\n\n**Konsep Dasar:**\n• **Lokasi** — Absolut (koordinat) dan relatif (terhadap tempat lain)\n• **Tempat** — Karakteristik fisik dan manusia suatu daerah\n• **Wilayah** — Area dengan karakteristik yang sama\n• **Skala** — Lokal, regional, nasional, global\n• **Interaksi Manusia-Lingkungan** — Adaptasi, modifikasi, ketergantungan\n\n**Alat Geografi:** Peta, GPS, GIS (Geographic Information System), Pengindraan Jauh\n\n**Isu Global:** perubahan iklim, deforestasi, urbanisasi, bencana alam`;
    if (q.includes('filsafat') || q.includes('philosophy') || q.includes('etika') || q.includes('ethics') || q.includes('logika') || q.includes('logic') || q.includes('metafisika'))
      return `**Filsafat (Philosophy)**\n\nFilsafat adalah ilmu yang mengkaji pertanyaan-pertanyaan mendasar tentang keberadaan, pengetahuan, nilai, dan realitas.\n\n**Cabang Filsafat:**\n• **Metafisika** — Apa hakikat realitas? (Ada, waktu, ruang, sebab-akibat)\n• **Epistemologi** — Apa itu pengetahuan? Bagaimana kita tahu sesuatu?\n• **Etika** — Apa yang baik dan benar? Bagaimana seharusnya kita bertindak?\n• **Logika** — Aturan penalaran yang valid dan konsisten\n• **Estetika** — Apa itu keindahan dan seni?\n• **Filsafat Politik** — Keadilan, kebebasan, dan kekuasaan\n\n**Aliran Filsafat:**\n• **Rasionalisme** — Pengetahuan dari akal (Descartes, Spinoza)\n• **Empirisme** — Pengetahuan dari pengalaman (Locke, Hume)\n• **Eksistensialisme** — Manusia menciptakan makna sendiri (Sartre, Camus)\n• **Pragmatisme** — Kebenaran diukur dari kegunaannya (James, Dewey)\n\n**Tokoh:** Socrates, Plato, Aristoteles, Kant, Nietzsche, Descartes`;
    if (q.includes('pendidikan') || q.includes('education') || q.includes('pedagogi') || q.includes('kurikulum') || q.includes('curriculum') || q.includes('belajar mengajar'))
      return `**Ilmu Pendidikan (Education)**\n\nIlmu Pendidikan mempelajari proses belajar-mengajar, pengembangan kurikulum, dan kebijakan pendidikan.\n\n**Cabang Ilmu Pendidikan:**\n• **Pedagogik** — Ilmu dan seni mengajar\n• **Psikologi Pendidikan** — Bagaimana siswa belajar dan berkembang\n• **Kurikulum** — Perencanaan isi dan tujuan pembelajaran\n• **Teknologi Pendidikan** — Penggunaan media dan teknologi dalam pembelajaran\n• **Administrasi Pendidikan** — Pengelolaan institusi pendidikan\n\n**Teori Belajar:**\n• **Behaviorisme** — Belajar = perubahan perilaku (Skinner, Pavlov)\n• **Kognitivisme** — Belajar = proses mental (Piaget, Vygotsky)\n• **Konstruktivisme** — Siswa membangun pengetahuan sendiri (Dewey)\n• **Humanisme** — Belajar berpusat pada kebutuhan siswa (Maslow, Rogers)\n\n**Tokoh:** Ki Hajar Dewantara, John Dewey, Paulo Freire, Jean Piaget\n\n**Prinsip Ki Hajar Dewantara:** Ing Ngarso Sung Tulodo, Ing Madyo Mangun Karso, Tut Wuri Handayani`;
    if (q.includes('kesejahteraan sosial') || q.includes('social welfare') || q.includes('pekerjaan sosial') || q.includes('social work') || q.includes('pekerja sosial') || q.includes('kemiskinan') || q.includes('poverty') || q.includes('kebijakan sosial') || q.includes('social policy'))
      return `**Ilmu Kesejahteraan Sosial (Social Welfare / Social Work)**\n\nIlmu Kesejahteraan Sosial adalah disiplin ilmu yang mempelajari upaya terencana untuk meningkatkan kualitas hidup manusia, terutama kelompok yang rentan dan membutuhkan bantuan.\n\n**Definisi Penting:**\n• **Kesejahteraan Sosial** — Kondisi terpenuhinya kebutuhan material, spiritual, dan sosial warga negara agar dapat hidup layak dan berkembang (UU No. 11 Tahun 2009)\n• **Pekerjaan Sosial (Social Work)** — Profesi yang membantu individu, keluarga, dan komunitas meningkatkan kemampuan mereka dalam memecahkan masalah sosial\n\n**Fokus Utama Studi:**\n• Kemiskinan dan ketimpangan sosial\n• Perlindungan anak dan kekerasan dalam rumah tangga\n• Lansia dan disabilitas\n• Korban bencana alam dan pengungsi\n• Narkoba, HIV/AIDS, dan masalah kesehatan sosial\n• Pemberdayaan masyarakat (community development)\n\n**Metode Intervensi Pekerjaan Sosial:**\n• **Social Casework** — Penanganan individu/keluarga secara langsung\n• **Social Group Work** — Kerja melalui kelompok untuk perubahan perilaku\n• **Community Organization** — Pengorganisasian masyarakat untuk pemberdayaan kolektif\n• **Social Action** — Advokasi kebijakan dan perubahan struktural\n• **Social Research** — Penelitian masalah sosial sebagai dasar kebijakan\n\n**Nilai Dasar Pekerjaan Sosial:**\n• Martabat dan harga diri manusia (human dignity)\n• Keadilan sosial (social justice)\n• Kepentingan terbaik klien (client's best interest)\n• Kerahasiaan (confidentiality)\n• Pemberdayaan (empowerment), bukan ketergantungan\n\n**Teori yang Digunakan:**\n• **Teori Sistem** — Manusia dipahami dalam konteks keluarga, komunitas, dan masyarakat\n• **Teori Ekologi** — Interaksi antara individu dan lingkungannya (Bronfenbrenner)\n• **Teori Kekuatan (Strengths Perspective)** — Fokus pada potensi klien, bukan hanya masalahnya\n• **Teori Konflik** — Ketimpangan sosial sebagai akar masalah kemiskinan\n• **Teori Feminis** — Perspektif gender dalam ketidakadilan sosial\n\n**Program Kesejahteraan Sosial di Indonesia:**\n• **PKH (Program Keluarga Harapan)** — Bantuan tunai bersyarat untuk keluarga miskin\n• **BPJS Kesehatan & Ketenagakerjaan** — Jaminan sosial nasional\n• **Kartu Indonesia Pintar (KIP)** — Akses pendidikan untuk siswa kurang mampu\n• **Rumah Singgah & LKSA** — Perlindungan anak terlantar\n• **BDT (Basis Data Terpadu)** — Data penerima manfaat sosial\n\n**Institusi Terkait:**\n• Kementerian Sosial RI\n• Dinas Sosial (Dinsos) tingkat provinsi/kabupaten\n• BBPPKS (Balai Besar Pendidikan dan Pelatihan Kesejahteraan Sosial)\n• Lembaga Swadaya Masyarakat (LSM) / NGO\n• UNICEF, UNDP, ILO (internasional)\n\n**Profesi Lulusan:**\nPekerja Sosial (Peksos) · Konselor · Peneliti Sosial · Staf LSM/NGO · Pegawai Kemensos · Fasilitator Komunitas · Akademisi\n\n**Tokoh Penting:**\n• **Jane Addams** — Pelopor pekerjaan sosial modern, pendiri Hull House (Nobel Perdamaian 1931)\n• **Mary Richmond** — Penulis "Social Diagnosis", buku teks peksos pertama\n• **Muriel Pumphrey** — Pengembang kurikulum pekerjaan sosial\n• **Ife Jim** — Ahli community development dan hak asasi manusia\n\n**Kata Kunci untuk Chat:** kesejahteraan sosial, pekerjaan sosial, kemiskinan, pemberdayaan masyarakat, kebijakan sosial`;
    return `**Pertanyaan bagus!** 📖\n\nSaya sedang berjalan dalam Demo Mode. Untuk pertanyaan tentang: **"${question}"**\n\nTopik yang tersedia (21+ topik):\n• Kesejahteraan Sosial / Pekerjaan Sosial / Kemiskinan\n• Ilmu Politik / Demokrasi / Pemerintahan\n• Antropologi / Budaya / Etnografi\n• Geografi / Peta / Lingkungan\n• Filsafat / Etika / Logika\n• Pendidikan / Kurikulum / Pedagogi\n• Fisika / Kimia / Biologi\n• Matematika / Statistika / Kalkulus\n• Ekonomi / Manajemen / Bisnis\n• Hukum / Komunikasi / Sosiologi\n• Psikologi / Sejarah\n• Hubungan Internasional\n• Newton / Fotosintesis / DNA\n• Algoritma / Programming`;
  },

  summarize(text) {
    const sentences = text.split(/[.!?]+/).map(s => s.trim()).filter(s => s.length > 20);
    const count = Math.min(5, Math.ceil(sentences.length * 0.3) || 3);
    const points = sentences.slice(0, count).map(s => s.trim());
    if (points.length === 0) return ['Your text was too short to summarize — please paste at least a paragraph.'];
    return points;
  },

  quiz(topic, subject, count) {
    const templates = {
      science: [
        { q: `What is the basic unit of life in ${topic}?`, a: 'The cell is the basic unit of life.' },
        { q: `Explain the role of ${topic} in a living organism.`, a: 'It contributes to the organism\'s structure, function, and homeostasis.' },
        { q: `What process does ${topic} primarily rely on for energy?`, a: 'Cellular respiration (or photosynthesis in plants).' },
        { q: `How does ${topic} interact with the environment?`, a: 'Through exchanges of matter and energy with its surroundings.' },
        { q: `What would happen if ${topic} ceased to function?`, a: 'The organism would experience dysfunction or die.' },
        { q: `Name two properties of ${topic}.`, a: 'Varies by context — consider structure and function.' },
        { q: `Compare and contrast ${topic} with a related concept.`, a: 'Think of similarities in function and differences in structure.' },
        { q: `Why is ${topic} important in science?`, a: 'It helps explain natural phenomena and supports further research.' },
        { q: `What tools are used to study ${topic}?`, a: 'Microscopes, sensors, lab equipment depending on the field.' },
        { q: `Describe an experiment to test a hypothesis about ${topic}.`, a: 'Define variables, control group, and expected outcomes.' },
      ],
      math: [
        { q: `Define the main formula used in ${topic}.`, a: 'Varies — write out the formula from your textbook and practice applying it.' },
        { q: `Solve: If ${topic} has a value of 5, what is 3 times that value minus 7?`, a: '3 × 5 − 7 = 8' },
        { q: `What is the domain and range in the context of ${topic}?`, a: 'Domain: all valid inputs; Range: all possible outputs.' },
        { q: `Give an example of ${topic} in real life.`, a: 'Consider everyday situations like shopping, construction, or computing.' },
        { q: `What is the inverse operation of ${topic}?`, a: 'Think about which operation "undoes" the given one.' },
        { q: `How do you graph ${topic}?`, a: 'Plot key points, identify intercepts, and draw the curve or line.' },
        { q: `Prove that ${topic} follows the commutative property (if applicable).`, a: 'Show a + b = b + a or a × b = b × a with examples.' },
        { q: `When does ${topic} have no solution?`, a: 'When the equation leads to a contradiction (e.g., 0 = 1).' },
        { q: `Simplify an expression involving ${topic}.`, a: 'Combine like terms and apply order of operations.' },
        { q: `What are the common mistakes students make with ${topic}?`, a: 'Sign errors, forgetting to distribute, and skipping steps.' },
      ],
      general: [
        { q: `What is the main concept behind ${topic}?`, a: 'Think about the core definition from your course material.' },
        { q: `Why is ${topic} important in its field?`, a: 'Consider its applications and impact on the subject area.' },
        { q: `List three key characteristics of ${topic}.`, a: 'Identify the defining features from your notes.' },
        { q: `Compare ${topic} to a related concept you have studied.`, a: 'Look for similarities and differences in definition and application.' },
        { q: `Give a real-world example of ${topic} in action.`, a: 'Think about where this concept appears outside the classroom.' },
        { q: `What are the limitations or criticisms of ${topic}?`, a: 'Consider what the concept cannot explain or where it fails.' },
        { q: `How did ${topic} develop historically?`, a: 'Think about who first described it and how the idea evolved.' },
        { q: `How would you explain ${topic} to someone with no background in the subject?`, a: 'Use simple analogies and avoid jargon.' },
        { q: `What questions does ${topic} help us answer?`, a: 'Focus on the problems it was designed to solve.' },
        { q: `If ${topic} did not exist, what would be different?`, a: 'Consider its impact on the field and everyday life.' },
      ]
    };
    const pool = templates[subject] || templates.general;
    return pool.slice(0, Math.min(count, pool.length));
  },

  tips(challenge, style) {
    const baseTips = {
      visual: [
        'Create mind maps to connect ideas visually before reviewing notes.',
        'Use color-coding: assign one color per subject or topic.',
        'Draw diagrams and flowcharts to represent processes.',
        'Watch educational videos or animations to reinforce concepts.',
        'Use flashcards with images, charts, or diagrams instead of pure text.',
      ],
      auditory: [
        'Record yourself summarizing a topic and play it back while commuting.',
        'Study with a partner and explain concepts out loud to each other.',
        'Use text-to-speech tools to listen to your notes.',
        'Join or form a study group for discussion-based review.',
        'Create rhymes or songs to memorize key terms.',
      ],
      'reading/writing': [
        'Rewrite your notes in your own words after each lecture — this boosts retention.',
        'Write a one-page summary of every chapter you read.',
        'Make a glossary of key terms and definitions for each subject.',
        'Answer past exam questions in full written sentences.',
        'Keep a study journal to track what you learned each day.',
      ],
      kinesthetic: [
        'Practice problems and worked examples — do, don\'t just read.',
        'Build models or use physical objects to represent abstract ideas.',
        'Take short breaks every 25–30 minutes (Pomodoro Technique).',
        'Teach the concept to a friend or explain it as if you are the teacher.',
        'Use apps or simulations to interact with the material.',
      ],
    };
    const tips = [...(baseTips[style] || baseTips['reading/writing'])];
    if (challenge) {
      const c = challenge.toLowerCase();
      if (c.includes('forget') || c.includes('memory') || c.includes('remember'))
        tips.unshift('Use spaced repetition: review material after 1 day, 3 days, 1 week, then 1 month.');
      else if (c.includes('focus') || c.includes('distract') || c.includes('concent'))
        tips.unshift('Try the Pomodoro Technique: 25 minutes of focused study, then a 5-minute break.');
      else if (c.includes('exam') || c.includes('anxiety') || c.includes('stress') || c.includes('nerv'))
        tips.unshift('Practice under exam conditions: timed past papers in a quiet room, then review answers.');
      else if (c.includes('time') || c.includes('procrastin') || c.includes('plan'))
        tips.unshift('Break your study sessions into 25-minute blocks and schedule them in your calendar.');
    }
    return tips.slice(0, 5);
  }
};

// ===== ROUTER =====
function navigate(pageId) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(a => a.classList.remove('active'));
  const page = document.getElementById('page-' + pageId);
  if (page) page.classList.add('active');
  const navItem = document.querySelector(`.nav-item[data-page="${pageId}"]`);
  if (navItem) navItem.classList.add('active');
  // Close sidebar on mobile
  document.getElementById('sidebar').classList.remove('open');
  // Scroll to top
  window.scrollTo(0, 0);
}

// ===== LOADING HELPERS =====
function showLoading() { document.getElementById('loadingOverlay').classList.remove('hidden'); }
function hideLoading() { document.getElementById('loadingOverlay').classList.add('hidden'); }

// ===== API CALL HELPER =====
async function callAPI(endpoint, body) {
  const res = await fetch(API_BASE + endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  });
  if (!res.ok) throw new Error(`Server error ${res.status}`);
  return res.json();
}

// ===== MODE BADGE =====
async function checkMode() {
  try {
    const data = await callAPI('/health', {});
    isLiveMode = data.liveMode === true;
  } catch { isLiveMode = false; }
  const label = isLiveMode ? t('live_mode') : t('demo_mode');
  ['modeBadge', 'modeBadgeMobile'].forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    el.textContent = label;
    if (isLiveMode) el.classList.add('live-mode'); else el.classList.remove('live-mode');
  });
}

// ===== CHAT FEATURE =====
function appendMessage(text, role) {
  const container = document.getElementById('chatMessages');
  const wrap = document.createElement('div');
  wrap.className = `message ${role === 'user' ? 'user-message' : 'bot-message'}`;
  const bubble = document.createElement('div');
  bubble.className = 'message-bubble';
  // Simple markdown: **bold**, newlines
  bubble.innerHTML = text
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\n/g, '<br/>');
  wrap.appendChild(bubble);
  container.appendChild(wrap);
  container.scrollTop = container.scrollHeight;
}

async function sendChat() {
  const input = document.getElementById('chatInput');
  const question = input.value.trim();
  if (!question) return;
  input.value = '';
  appendMessage(question, 'user');
  chatHistory.push({ role: 'user', content: question });

  showLoading();
  try {
    let answer;
    if (isLiveMode) {
      const data = await callAPI('/chat', { messages: chatHistory });
      answer = data.answer;
    } else {
      await fakeDelay(600);
      answer = DEMO.chat(question);
    }
    chatHistory.push({ role: 'assistant', content: answer });
    appendMessage(answer, 'bot');
  } catch (err) {
    appendMessage(t('chat_error'), 'bot');
  } finally {
    hideLoading();
  }
}

// ===== SUMMARIZE FEATURE =====
async function runSummarize() {
  const text = document.getElementById('summarizeInput').value.trim();
  if (!text) { alert(t('alert_paste')); return; }

  showLoading();
  try {
    let points;
    if (isLiveMode) {
      const data = await callAPI('/summarize', { text });
      points = data.points;
    } else {
      await fakeDelay(700);
      points = DEMO.summarize(text);
    }
    const output = document.getElementById('summarizeOutput');
    output.innerHTML = '<ul>' + points.map(p => `<li>${p}</li>`).join('') + '</ul>';
    document.getElementById('summarizeResult').classList.remove('hidden');
  } catch (err) {
    alert(t('alert_error'));
  } finally {
    hideLoading();
  }
}

// ===== QUIZ FEATURE =====
async function runQuiz() {
  const topic   = document.getElementById('quizTopic').value.trim();
  const subject = document.getElementById('quizSubject').value;
  const count   = parseInt(document.getElementById('quizCount').value, 10);
  if (!topic) { alert(t('alert_topic')); return; }

  showLoading();
  try {
    let questions;
    if (isLiveMode) {
      const data = await callAPI('/quiz', { topic, subject, count });
      questions = data.questions;
    } else {
      await fakeDelay(800);
      questions = DEMO.quiz(topic, subject, count);
    }
    const output = document.getElementById('quizOutput');
    output.innerHTML = questions.map((q, i) => `
      <div class="quiz-item">
        <strong>Q${i + 1}. ${q.q}</strong>
        <details style="margin-top:8px;">
          <summary style="cursor:pointer;color:#2563EB;font-size:.85rem;">${t('quiz_show_answer')}</summary>
          <p style="margin-top:6px;color:#374151;">${q.a}</p>
        </details>
      </div>`).join('');
    document.getElementById('quizResult').classList.remove('hidden');
  } catch (err) {
    alert(t('alert_error'));
  } finally {
    hideLoading();
  }
}

// ===== TIPS FEATURE =====
async function runTips() {
  const challenge = document.getElementById('tipsChallenge').value.trim();
  const style     = document.getElementById('tipsStyle').value;

  showLoading();
  try {
    let tips;
    if (isLiveMode) {
      const data = await callAPI('/tips', { challenge, style });
      tips = data.tips;
    } else {
      await fakeDelay(600);
      tips = DEMO.tips(challenge, style);
    }
    const output = document.getElementById('tipsOutput');
    output.innerHTML = tips.map((tip, i) => `
      <div class="tip-item">
        <div class="tip-num">${i + 1}</div>
        <div>${tip}</div>
      </div>`).join('');
    document.getElementById('tipsResult').classList.remove('hidden');
  } catch (err) {
    alert(t('alert_error'));
  } finally {
    hideLoading();
  }
}

// ===== UTILITY =====
function fakeDelay(ms) { return new Promise(r => setTimeout(r, ms)); }

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {

  // Navigation
  document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', e => {
      e.preventDefault();
      navigate(item.dataset.page);
    });
  });

  // Dashboard cards
  document.querySelectorAll('.feature-card').forEach(card => {
    card.addEventListener('click', () => navigate(card.dataset.target));
  });

  // Hamburger
  document.getElementById('hamburger').addEventListener('click', () => {
    document.getElementById('sidebar').classList.toggle('open');
  });

  // Chat
  document.getElementById('chatSend').addEventListener('click', sendChat);
  document.getElementById('chatInput').addEventListener('keydown', e => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendChat(); }
  });

  // Summarize
  document.getElementById('summarizeBtn').addEventListener('click', runSummarize);

  // Quiz
  document.getElementById('quizBtn').addEventListener('click', runQuiz);

  // Tips
  document.getElementById('tipsBtn').addEventListener('click', runTips);

  // Health check (sets live/demo mode)
  checkMode();

  // Apply saved language on load
  setLang(currentLang);
});
