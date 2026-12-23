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
    nav_chat: 'Study Chat',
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
    chat_welcome: "Hello! I'm your study assistant. Ask me anything — a concept, a formula, a historical event, or any subject you're studying. I'm here to help! 🎓",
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
    nav_chat: 'Chat Belajar',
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
    chat_welcome: 'Halo! Saya asisten belajar kamu. Tanyakan apa saja — konsep, rumus, peristiwa sejarah, atau mata pelajaran apa pun yang sedang kamu pelajari. Saya siap membantu! 🎓',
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

// ===== LANGUAGE DETECTION (demo mode) =====
// True when the UI is set to Indonesian, or when the typed text looks Indonesian.
const ID_HINTS = /\b(saya|aku|yang|dan|tidak|susah|sulit|mudah|lupa|fokus|ujian|cemas|waktu|menunda|malas|belajar|kuliah|tugas|materi|sering|selalu|agar|supaya|bagaimana|kenapa|mengapa|gimana|bisa|ingin|kurang|capek|bosan|stres|takut|fotosintesis|sejarah|ekonomi|sosiologi|psikologi|hukum|perang|kalkulus|turunan|integral|biologi|kimia|fisika|matematika|statistika|algoritma|akuntansi|manajemen|politik|budaya|geografi|filsafat|pendidikan|sastra|ilmu|dunia|kemerdekaan|demokrasi|pancasila|negara|masyarakat|kesejahteraan|hubungan|komunikasi|antropologi|pemrograman|persamaan|bilangan|dasar)\b/;
function useIndonesian(text) {
  return currentLang === 'id' || ID_HINTS.test((text || '').toLowerCase());
}

// ===== DEMO RESPONSES =====
const DEMO = {
  chat(question) {
    const q = question.toLowerCase();
    // Checked before Sociology, because "sosial" is a broader keyword that would otherwise catch these questions.
    const isWelfare = ['kesejahteraan sosial', 'social welfare', 'pekerjaan sosial', 'social work', 'pekerja sosial', 'kemiskinan', 'poverty', 'kebijakan sosial', 'social policy'].some(k => q.includes(k));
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
      return `**Hubungan Internasional (International Relations)**\n\nHubungan Internasional adalah studi tentang interaksi antar negara dan aktor-aktor global.\n\n**Teori Utama HI:**\n• **Realisme** — Negara adalah aktor utama; mengutamakan kepentingan nasional, kekuasaan, dan keamanan (Morgenthau, Waltz)\n• **Liberalisme** — Kerjasama melalui institusi internasional (PBB, WTO) menciptakan perdamaian (Kant, Keohane)\n• **Konstruktivisme** — Perilaku negara dibentuk oleh norma, identitas, dan budaya, bukan hanya kekuatan (Wendt)\n• **Marxisme/Dependensi** — Sistem internasional dikendalikan oleh kepentingan ekonomi negara-negara maju\n\n**Konsep Kunci:**\n• **Kedaulatan (Sovereignty)** — Hak negara mengatur urusan dalam negerinya tanpa intervensi luar\n• **Balance of Power** — Keseimbangan kekuatan agar tidak ada satu negara yang mendominasi\n• **Diplomasi** — Seni bernegosiasi antar negara untuk mencapai kepentingan nasional\n• **Hard Power vs Soft Power** — Kekuatan militer/ekonomi vs pengaruh budaya/nilai\n• **Hegemoni** — Dominasi satu negara atas tatanan internasional (misal: AS pasca Perang Dingin)\n• **Interdependensi** — Ketergantungan saling menguntungkan antar negara\n\n**Organisasi Internasional Penting:**\n• **PBB (United Nations)** — Menjaga perdamaian dan keamanan global (1945)\n• **NATO** — Aliansi militer negara-negara Barat\n• **ASEAN** — Kerjasama regional Asia Tenggara (Indonesia, Thailand, Malaysia, dll)\n• **WTO** — Mengatur perdagangan internasional\n• **IMF & World Bank** — Stabilitas keuangan dan pembangunan global\n\n**Isu Global Kontemporer:**\n• Perubahan iklim dan perjanjian Paris\n• Terorisme dan keamanan global\n• Kebangkitan China sebagai kekuatan dunia\n• Konflik Rusia-Ukraina\n• Hak asasi manusia dan pengungsi internasional\n• Perdagangan bebas vs proteksionisme\n\n**Profesi Lulusan HI:** Diplomat · Staf Kementerian Luar Negeri · Analis Politik Luar Negeri · Staf NGO Internasional · Jurnalis Luar Negeri · Konsultan Kebijakan\n\n**Tokoh:** Hans Morgenthau, Kenneth Waltz, Robert Keohane, Joseph Nye, Alexander Wendt`;
    if (q.includes('ekonomi') || q.includes('economics') || q.includes('supply') || q.includes('demand') || q.includes('inflasi') || q.includes('inflation'))
      return `**Ekonomi (Economics)**\n\nEkonomi adalah ilmu yang mempelajari bagaimana individu, perusahaan, dan negara membuat keputusan tentang alokasi sumber daya yang terbatas (scarcity).\n\n**Dua Cabang Utama:**\n• **Mikroekonomi** — Perilaku individu dan perusahaan; penawaran & permintaan, harga pasar, perilaku konsumen\n• **Makroekonomi** — Perekonomian secara keseluruhan: GDP, inflasi, pengangguran, kebijakan fiskal & moneter\n\n**Hukum Permintaan & Penawaran:**\n• **Hukum Permintaan:** Jika harga naik → permintaan turun (ceteris paribus)\n• **Hukum Penawaran:** Jika harga naik → penawaran naik\n• **Keseimbangan Pasar (Ekuilibrium):** Titik pertemuan kurva permintaan dan penawaran\n• **Elastisitas:** Seberapa besar perubahan permintaan/penawaran akibat perubahan harga\n\n**Konsep Makroekonomi Penting:**\n• **GDP (Gross Domestic Product)** — Total nilai barang & jasa yang diproduksi suatu negara dalam setahun\n• **Inflasi** — Kenaikan harga secara umum; diukur dengan CPI (Consumer Price Index)\n• **Pengangguran** — Friksional, struktural, siklikal, musiman\n• **Kebijakan Fiskal** — Pemerintah mengatur pengeluaran & pajak untuk stabilisasi ekonomi\n• **Kebijakan Moneter** — Bank Sentral mengatur suku bunga & jumlah uang beredar\n\n**Sistem Ekonomi:**\n• **Kapitalisme** — Pasar bebas, kepemilikan swasta (AS, Eropa)\n• **Sosialisme** — Pemerintah mengatur distribusi sumber daya\n• **Ekonomi Campuran** — Kombinasi pasar bebas dan intervensi pemerintah (Indonesia)\n\n**Teori Ekonomi Terkenal:**\n• **Adam Smith** — "The Wealth of Nations", bapak ekonomi modern, teori invisible hand\n• **John Maynard Keynes** — Intervensi pemerintah saat resesi (Keynesian economics)\n• **Milton Friedman** — Monetarisme; pengendalian inflasi melalui jumlah uang beredar\n\n**Aplikasi Nyata:** penetapan harga, kebijakan upah minimum, pajak, subsidi, perdagangan internasional`;
    if (!isWelfare && (q.includes('sosiologi') || q.includes('sociology') || q.includes('masyarakat') || q.includes('society') || q.includes('sosial')))
      return `**Sosiologi (Sociology)**\n\nSosiologi adalah ilmu yang mempelajari perilaku manusia dalam masyarakat, kelompok sosial, dan institusi sosial.\n\n**Tokoh Pendiri (Founding Fathers):**\n• **Auguste Comte** — Bapak sosiologi; memperkenalkan istilah "sosiologi"\n• **Emile Durkheim** — Solidaritas sosial (mekanik & organik), konsep anomie, fakta sosial\n• **Max Weber** — Tindakan sosial, birokrasi, etika Protestan & kapitalisme\n• **Karl Marx** — Konflik kelas, materialisme historis, alienasi kerja\n• **Georg Simmel** — Interaksi sosial mikro, uang dan modernitas\n\n**Konsep Utama Sosiologi:**\n• **Sosialisasi** — Proses seseorang belajar norma, nilai, dan budaya dari masyarakat (primer: keluarga; sekunder: sekolah, media)\n• **Stratifikasi Sosial** — Pembagian masyarakat berdasarkan kelas, status, dan kekuasaan\n• **Mobilitas Sosial** — Perpindahan posisi individu dalam stratifikasi (vertikal naik/turun, horizontal)\n• **Institusi Sosial** — Keluarga, pendidikan, agama, ekonomi, pemerintahan\n• **Kelompok Sosial** — In-group vs out-group; kelompok primer vs sekunder\n• **Deviansi** — Perilaku yang menyimpang dari norma masyarakat\n• **Kontrol Sosial** — Mekanisme masyarakat menjaga keteraturan (hukum, sanksi, norma)\n• **Perubahan Sosial** — Pergeseran nilai, norma, dan struktur dalam masyarakat\n\n**Perspektif Sosiologi:**\n• **Fungsionalisme** — Masyarakat sebagai sistem yang setiap bagiannya berfungsi (Parsons, Durkheim)\n• **Konflik** — Masyarakat selalu dalam ketegangan karena perebutan kekuasaan (Marx, Dahrendorf)\n• **Interaksionisme Simbolik** — Makna dibentuk melalui interaksi sosial (Mead, Goffman)\n\n**Metode Penelitian:** survei, wawancara mendalam, observasi partisipan, etnografi, analisis dokumen`;
    if (q.includes('psikologi') || q.includes('psychology') || q.includes('perilaku') || q.includes('behavior') || q.includes('mental'))
      return `**Psikologi (Psychology)**\n\nPsikologi adalah ilmu yang mempelajari pikiran, perasaan, dan perilaku manusia secara ilmiah.\n\n**Cabang-Cabang Psikologi:**\n• **Psikologi Klinis** — Diagnosis, asesmen, dan terapi gangguan mental\n• **Psikologi Perkembangan** — Perubahan psikologis dari bayi hingga lansia\n• **Psikologi Sosial** — Pengaruh lingkungan dan orang lain terhadap perilaku\n• **Psikologi Kognitif** — Proses berpikir, ingatan, perhatian, dan pemecahan masalah\n• **Psikologi Industri & Organisasi** — Perilaku manusia di tempat kerja\n• **Psikologi Pendidikan** — Bagaimana orang belajar dan berkembang\n• **Neuropsikologi** — Hubungan antara otak dan perilaku\n\n**Teori & Aliran Utama:**\n• **Psikoanalisis (Freud)** — Perilaku dipengaruhi alam bawah sadar; Id, Ego, Superego; mekanisme pertahanan diri\n• **Behaviorisme (Watson, Skinner)** — Perilaku dibentuk oleh stimulus-respons dan penguatan (reinforcement)\n• **Humanisme (Maslow, Rogers)** — Manusia memiliki potensi untuk tumbuh; hierarki kebutuhan Maslow\n• **Kognitif (Piaget, Vygotsky)** — Perkembangan mental melalui tahap-tahap; ZPD (Zone of Proximal Development)\n• **Teori Attachment (Bowlby)** — Ikatan emosional awal memengaruhi perkembangan sepanjang hidup\n\n**Hierarki Kebutuhan Maslow (dari bawah ke atas):**\n1. Fisiologis (makan, tidur, udara)\n2. Keamanan (rasa aman, stabilitas)\n3. Sosial (cinta, rasa memiliki)\n4. Harga Diri (pengakuan, prestasi)\n5. Aktualisasi Diri (potensi penuh)\n\n**Gangguan Mental Umum:** Depresi, Kecemasan (Anxiety), OCD, PTSD, Skizofrenia, Bipolar\n\n**Metode Penelitian:** eksperimen, studi kasus, observasi, kuesioner, wawancara klinis\n\n**Tokoh:** Sigmund Freud, Carl Jung, B.F. Skinner, Abraham Maslow, Jean Piaget, Albert Bandura`;
    if (q.includes('biologi') || q.includes('biology') || /\bsel\b/.test(q) || q.includes('cell') || q.includes('dna') || q.includes('genetika') || q.includes('genetics'))
      return `**Biologi (Biology)**\n\nBiologi adalah ilmu yang mempelajari kehidupan dan semua organisme hidup, mulai dari molekul hingga ekosistem.\n\n**Tingkatan Organisasi Kehidupan (dari kecil ke besar):**\nAtom → Molekul → Sel → Jaringan → Organ → Sistem Organ → Organisme → Populasi → Komunitas → Ekosistem → Biosfer\n\n**Sel — Unit Dasar Kehidupan:**\n• **Sel Prokariotik** — Tidak punya membran inti; contoh: bakteri\n• **Sel Eukariotik** — Punya membran inti; contoh: sel hewan, tumbuhan, jamur\n• **Organel Sel Penting:** Nukleus (pengendali sel), Mitokondria (energi/ATP), Ribosom (sintesis protein), Kloroplas (fotosintesis, hanya tumbuhan)\n\n**DNA & Genetika:**\n• **DNA** — Molekul double helix pembawa informasi genetik (basa: A, T, G, C)\n• **Gen** — Segmen DNA yang mengkode satu protein/sifat\n• **Kromosom** — Manusia punya 46 kromosom (23 pasang)\n• **Hukum Mendel I** — Segregasi: setiap individu punya 2 alel, dipisah saat pembentukan gamet\n• **Hukum Mendel II** — Asortasi bebas: gen berbeda diwariskan secara independen\n\n**Pembelahan Sel:**\n• **Mitosis** — Menghasilkan 2 sel anak identik; untuk pertumbuhan & perbaikan jaringan\n• **Meiosis** — Menghasilkan 4 sel gamet (sperma/ovum) dengan setengah kromosom\n\n**Evolusi (Charles Darwin):**\n• Seleksi alam — organisme yang beradaptasi lebih baik akan bertahan dan bereproduksi\n• Variasi genetik adalah bahan baku evolusi\n• Bukti: fosil, anatomi komparatif, DNA\n\n**Ekologi:**\n• **Rantai Makanan:** Produsen → Konsumen I → Konsumen II → Dekomposer\n• **Siklus Biogeokimia:** siklus karbon, nitrogen, air\n• **Simbiosis:** Mutualisme (+/+), Komensalisme (+/0), Parasitisme (+/-)\n\n**Cabang Biologi:** Genetika, Ekologi, Anatomi & Fisiologi, Mikrobiologi, Botani, Zoologi, Bioteknologi, Biokimia`;
    if (q.includes('sejarah') || q.includes('history') || q.includes('kemerdekaan') || q.includes('independence') || q.includes('revolusi') || q.includes('revolution'))
      return `**Sejarah (History)**\n\nSejarah adalah ilmu yang mempelajari peristiwa masa lalu secara sistematis untuk memahami perkembangan manusia, bangsa, dan peradaban.\n\n**Metode Penelitian Sejarah (4 Tahap):**\n1. **Heuristik** — Mencari dan mengumpulkan sumber sejarah (primer & sekunder)\n2. **Verifikasi (Kritik)** — Menguji keaslian dan kebenaran sumber (kritik intern & ekstern)\n3. **Interpretasi** — Menafsirkan fakta-fakta sejarah secara kritis\n4. **Historiografi** — Penulisan sejarah secara sistematis dan ilmiah\n\n**Peristiwa Sejarah Indonesia:**\n• **Kerajaan Nusantara** — Sriwijaya (bahari), Majapahit (terluas), Mataram Islam\n• **Kolonialisme Belanda (VOC, 1602–1942)** — Penjajahan 350 tahun, tanam paksa (cultuurstelsel)\n• **Pendudukan Jepang (1942–1945)** — Romusha, PETA, janji kemerdekaan\n• **Proklamasi Kemerdekaan (17 Agustus 1945)** — Soekarno & Hatta memproklamirkan kemerdekaan RI\n• **Pemberontakan PKI (1965)** — G30S/PKI, pergantian kekuasaan ke Orde Baru\n• **Reformasi 1998** — Mundurnya Soeharto setelah 32 tahun, era demokrasi baru\n\n**Peristiwa Sejarah Dunia:**\n• **Revolusi Prancis (1789)** — Liberté, Égalité, Fraternité; lahirnya demokrasi modern\n• **Revolusi Industri (abad 18-19)** — Mesin uap, pabrik, kapitalisme modern\n• **Perang Dunia I (1914–1918)** — Pembunuhan Franz Ferdinand; Blok Sekutu vs Blok Sentral\n• **Perang Dunia II (1939–1945)** — Nazi Jerman, Holocaust, bom atom Hiroshima-Nagasaki\n• **Perang Dingin (1947–1991)** — AS (kapitalisme) vs USSR (komunisme); perlombaan senjata & luar angkasa\n• **Runtuhnya Uni Soviet (1991)** — Akhir Perang Dingin, unipolaritas AS\n\n**Konsep Sejarah:** Kronologi, Kausalitas, Kontinyuitas & Perubahan, Perspektif, Signifikansi`;
    if (q.includes('fisika') || q.includes('physics') || q.includes('gelombang') || q.includes('wave') || q.includes('termodinamika') || q.includes('thermodynamics'))
      return `**Fisika (Physics)**\n\nFisika adalah ilmu yang mempelajari materi, energi, dan interaksinya di alam semesta.\n\n**Cabang Fisika:**\n• **Mekanika** — Gerak dan gaya (Hukum Newton)\n• **Termodinamika** — Panas, suhu, dan energi\n• **Gelombang & Optika** — Cahaya, suara, gelombang elektromagnetik\n• **Listrik & Magnet** — Muatan listrik, medan magnet\n• **Fisika Modern** — Relativitas (Einstein), Mekanika Kuantum\n\n**Rumus Penting:**\n• F = ma (Hukum Newton II)\n• E = mc² (Relativitas Einstein)\n• v = λf (Gelombang: kecepatan = panjang gelombang × frekuensi)\n• Q = mcΔT (Kalor)\n\n**Tips Belajar Fisika:** Kuasai rumus dasar, lalu latihan soal — jangan hafal, tapi pahami konsepnya!`;
    if (q.includes('kimia') || q.includes('chemistry') || q.includes('atom') || q.includes('molekul') || q.includes('reaksi kimia') || q.includes('chemical'))
      return `**Kimia (Chemistry)**\n\nKimia adalah ilmu yang mempelajari komposisi, struktur, sifat, dan perubahan materi.\n\n**Cabang Kimia:**\n• **Kimia Organik** — Senyawa berbasis karbon (C)\n• **Kimia Anorganik** — Senyawa selain karbon\n• **Kimia Fisik** — Hubungan fisika dan kimia\n• **Biokimia** — Reaksi kimia dalam makhluk hidup\n\n**Konsep Dasar:**\n• **Atom** — Unit terkecil suatu unsur (proton, neutron, elektron)\n• **Ikatan Kimia** — Kovalen (berbagi elektron), Ionik (transfer elektron)\n• **Reaksi Kimia** — Reaktan → Produk (harus seimbang/balance)\n• **Tabel Periodik** — 118 unsur diurutkan berdasarkan nomor atom\n• **Mol** — Satuan jumlah partikel (1 mol = 6,022 × 10²³ partikel)\n\n**Contoh Reaksi:** 2H₂ + O₂ → 2H₂O (pembakaran hidrogen menghasilkan air)`;
    if (q.includes('statistika') || q.includes('statistics') || q.includes('statistik') || q.includes('probabilitas') || q.includes('probability') || q.includes('distribusi'))
      return `**Statistika (Statistics)**\n\nStatistika adalah ilmu mengumpulkan, menganalisis, dan menginterpretasikan data.\n\n**Dua Jenis:**\n• **Statistika Deskriptif** — Merangkum data (mean, median, modus, standar deviasi)\n• **Statistika Inferensial** — Menarik kesimpulan dari sampel ke populasi\n\n**Konsep Penting:**\n• **Mean (Rata-rata)** — Jumlah semua nilai ÷ banyak data\n• **Median** — Nilai tengah setelah data diurutkan\n• **Modus** — Nilai yang paling sering muncul\n• **Standar Deviasi** — Ukuran sebaran data dari rata-rata\n• **Probabilitas** — Kemungkinan suatu kejadian terjadi (0 sampai 1)\n• **Distribusi Normal** — Kurva lonceng (bell curve), simetris di sekitar mean\n• **Regresi Linier** — y = a + bx, hubungan antara dua variabel\n\n**Aplikasi:** penelitian, bisnis, kedokteran, ilmu sosial, machine learning`;
    if (q.includes('hukum') || q.includes('law') || q.includes('perdata') || q.includes('pidana') || q.includes('konstitusi') || q.includes('undang'))
      return `**Hukum (Law)**\n\nHukum adalah sistem norma dan aturan yang mengatur perilaku manusia dalam masyarakat, bersifat memaksa, dan ditegakkan oleh negara.\n\n**Pembagian Hukum:**\n• **Hukum Publik** — Mengatur hubungan negara dengan warga negara\n  → Hukum Pidana, Hukum Tata Negara, Hukum Administrasi Negara\n• **Hukum Privat** — Mengatur hubungan antar individu/badan hukum\n  → Hukum Perdata, Hukum Dagang, Hukum Keluarga\n\n**Hierarki Peraturan di Indonesia (UU No. 12/2011):**\n1. UUD 1945 (hukum tertinggi)\n2. Ketetapan MPR\n3. Undang-Undang / Peraturan Pemerintah Pengganti UU\n4. Peraturan Pemerintah (PP)\n5. Peraturan Presiden (Perpres)\n6. Peraturan Daerah Provinsi\n7. Peraturan Daerah Kabupaten/Kota\n\n**Hukum Pidana:**\n• Mengatur perbuatan yang dilarang negara dan sanksinya\n• Asas Legalitas: "Tiada pidana tanpa undang-undang" (nullum crimen sine lege)\n• Unsur tindak pidana: perbuatan, melawan hukum, kesalahan, pelaku\n• Jenis sanksi: pidana penjara, denda, kurungan, mati\n\n**Hukum Perdata:**\n• Mengatur hak dan kewajiban antar individu\n• Bidang: hukum keluarga, harta benda, perikatan, waris\n• Gugatan diajukan oleh pihak yang dirugikan (bukan negara)\n\n**Lembaga Hukum di Indonesia:**\n• **Mahkamah Agung (MA)** — Puncak peradilan umum\n• **Mahkamah Konstitusi (MK)** — Menguji UU terhadap UUD 1945\n• **Komisi Yudisial (KY)** — Mengawasi perilaku hakim\n• **KPK** — Pemberantasan korupsi\n\n**Sumber Hukum:** UU, PP, Perpres, Hukum Adat, Yurisprudensi (putusan hakim), Doktrin\n\n**Profesi Hukum:** Hakim · Jaksa · Advokat/Pengacara · Notaris · Konsultan Hukum`;
    if (q.includes('komunikasi') || q.includes('communication') || q.includes('media') || q.includes('jurnalistik') || q.includes('public relation') || /\bpr\b/.test(q))
      return `**Ilmu Komunikasi (Communication Studies)**\n\nIlmu Komunikasi mempelajari bagaimana pesan dibentuk, disampaikan, diterima, dan diinterpretasikan oleh individu maupun kelompok.\n\n**Model-Model Komunikasi:**\n• **Model Lasswell** — Who → Says What → In Which Channel → To Whom → With What Effect\n• **Model Shannon-Weaver** — Sumber → Encoder → Saluran → Decoder → Penerima (ada noise/gangguan)\n• **Model Transaksional** — Komunikasi dua arah serentak; pengirim & penerima bergantian peran\n• **Model SMCR (Berlo)** — Source, Message, Channel, Receiver; menekankan kemampuan komunikator\n\n**Jenis-Jenis Komunikasi:**\n• **Intrapersonal** — Komunikasi dengan diri sendiri (berpikir, merenung)\n• **Interpersonal** — Komunikasi dua orang, tatap muka, paling efektif\n• **Komunikasi Kelompok** — Diskusi, rapat, seminar\n• **Komunikasi Massa** — Melalui media massa (TV, radio, surat kabar, internet) kepada khalayak luas\n• **Komunikasi Organisasi** — Aliran informasi dalam institusi/perusahaan (formal & informal)\n• **Komunikasi Antarbudaya** — Interaksi antar individu dari budaya berbeda\n\n**Elemen Komunikasi:** Komunikator → Pesan → Encoding → Saluran → Decoding → Komunikan → Feedback → Noise\n\n**Bidang Konsentrasi:**\n• **Jurnalistik** — Peliputan, penulisan, penyiaran berita; prinsip 5W+1H\n• **Public Relations (PR)** — Membangun dan menjaga citra organisasi\n• **Periklanan (Advertising)** — Strategi persuasi komersial\n• **Penyiaran (Broadcasting)** — TV, radio, media streaming\n• **New Media / Digital** — Media sosial, jurnalisme online, konten digital\n\n**Teori Komunikasi Massa:**\n• **Agenda Setting** — Media menentukan isu mana yang penting di benak publik\n• **Teori Kultivasi** — Paparan TV jangka panjang membentuk persepsi realitas\n• **Uses & Gratifications** — Khalayak aktif memilih media untuk memenuhi kebutuhan tertentu\n• **Spiral of Silence** — Orang takut menyuarakan pendapat minoritas\n\n**Tokoh:** Marshall McLuhan, Harold Lasswell, Noam Chomsky, Walter Lippmann, Jürgen Habermas`;
    if (q.includes('manajemen') || q.includes('management') || q.includes('organisasi') || q.includes('kepemimpinan') || q.includes('leadership') || q.includes('bisnis') || q.includes('business'))
      return `**Manajemen (Management)**\n\nManajemen adalah proses merencanakan, mengorganisir, memimpin, dan mengendalikan sumber daya (manusia, finansial, fisik, informasi) untuk mencapai tujuan organisasi secara efektif dan efisien.\n\n**Fungsi Manajemen (POAC):**\n• **Planning (Perencanaan)** — Menetapkan visi, misi, tujuan, strategi, dan langkah-langkah pencapaian\n• **Organizing (Pengorganisasian)** — Menyusun struktur organisasi, membagi tugas & wewenang\n• **Actuating (Pelaksanaan/Leading)** — Memimpin, memotivasi, dan mengarahkan tim\n• **Controlling (Pengendalian)** — Memantau kinerja, evaluasi, dan tindakan korektif\n\n**Teori & Aliran Manajemen:**\n• **Frederick Taylor** — Scientific Management: efisiensi kerja melalui standarisasi\n• **Henri Fayol** — 14 Prinsip Manajemen (unity of command, division of work, dll)\n• **Elton Mayo** — Human Relations: motivasi kerja dipengaruhi hubungan sosial\n• **Douglas McGregor** — Teori X (karyawan malas) vs Teori Y (karyawan mandiri)\n• **Peter Drucker** — "Management by Objectives" (MBO)\n\n**Bidang-Bidang Manajemen:**\n• **Manajemen SDM** — Rekrutmen, pelatihan, kompensasi, pengembangan karyawan\n• **Manajemen Keuangan** — Pengelolaan modal, arus kas, investasi, laporan keuangan\n• **Manajemen Pemasaran** — STP (Segmenting, Targeting, Positioning), 4P (Product, Price, Place, Promotion)\n• **Manajemen Operasional** — Proses produksi, rantai pasok (supply chain), kualitas\n• **Manajemen Strategi** — Analisis lingkungan, formulasi & implementasi strategi jangka panjang\n\n**Alat Analisis Bisnis:**\n• **SWOT** — Strengths, Weaknesses, Opportunities, Threats\n• **Porter's 5 Forces** — Persaingan industri, pemasok, pembeli, pendatang baru, produk substitusi\n• **BCG Matrix** — Portofolio produk: Stars, Cash Cow, Question Mark, Dogs\n• **Balanced Scorecard** — Mengukur kinerja dari 4 perspektif: finansial, pelanggan, proses, pembelajaran\n\n**Kepemimpinan (Leadership Styles):** Demokratis · Otokratis · Laissez-faire · Transformasional · Transaksional`;
    if (q.includes('ilmu politik') || q.includes('political science') || q.includes('politik') || q.includes('pemerintahan') || q.includes('demokrasi') || q.includes('democracy'))
      return `**Ilmu Politik (Political Science)**\n\nIlmu Politik adalah ilmu yang mempelajari kekuasaan, pemerintahan, negara, kebijakan publik, dan perilaku politik.\n\n**Cabang Ilmu Politik:**\n• **Teori Politik** — Ide-ide tentang keadilan, kebebasan, kekuasaan (Plato, Aristoteles, Rawls)\n• **Politik Perbandingan** — Membandingkan sistem pemerintahan dan kebijakan antar negara\n• **Hubungan Internasional** — Interaksi antar negara, diplomasi, konflik global\n• **Administrasi Publik** — Pengelolaan kebijakan dan birokrasi pemerintah\n• **Kebijakan Publik** — Proses pembuatan dan evaluasi kebijakan negara\n\n**Konsep Utama:**\n• **Negara** — Organisasi politik berdaulat dengan wilayah, rakyat, dan pemerintahan\n• **Kekuasaan (Power)** — Kemampuan mempengaruhi perilaku pihak lain\n• **Legitimasi** — Pengakuan rakyat atas hak pemerintah berkuasa\n• **Demokrasi** — Pemerintahan dari, oleh, dan untuk rakyat; pemilu bebas & jujur\n• **Trias Politica (Montesquieu)** — Eksekutif, Legislatif, Yudikatif (saling mengawasi/check and balance)\n• **Ideologi Politik** — Pancasila, Liberalisme, Sosialisme, Konservatisme, Fasisme\n\n**Sistem Pemerintahan:**\n• **Presidensial** — Presiden sebagai kepala negara & pemerintahan (Indonesia, AS)\n• **Parlementer** — Perdana Menteri bertanggung jawab ke parlemen (Inggris, Australia)\n• **Monarki Konstitusional** — Raja/Ratu terbatas oleh konstitusi (Swedia, Jepang)\n\n**Sistem Pemilu di Indonesia:**\n• Pemilu Legislatif (DPR, DPD, DPRD) — sistem proporsional terbuka\n• Pilpres — dua putaran jika tidak ada yang meraih >50%\n• Pilkada — pemilihan gubernur, bupati, walikota\n\n**Lembaga Negara RI:** MPR · DPR · DPD · Presiden · MA · MK · BPK · KPU\n\n**Tokoh:** Aristoteles, Machiavelli, John Locke, Rousseau, Marx, Max Weber, Robert Dahl`;
    if (q.includes('antropologi') || q.includes('anthropology') || q.includes('budaya') || q.includes('culture') || q.includes('adat') || q.includes('etnografi'))
      return `**Antropologi (Anthropology)**\n\nAntropologi adalah ilmu yang mempelajari manusia secara holistik — meliputi asal-usul, perkembangan, perilaku, budaya, bahasa, dan masyarakat dari masa lalu hingga kini.\n\n**Empat Cabang Utama:**\n• **Antropologi Budaya (Cultural Anthropology)** — Mempelajari budaya, adat istiadat, sistem kepercayaan, dan cara hidup berbagai masyarakat\n• **Antropologi Fisik/Biologis** — Evolusi manusia (Homo sapiens), primatologi, variasi biologis antar populasi\n• **Antropologi Linguistik** — Hubungan antara bahasa, budaya, dan kognisi manusia\n• **Arkeologi** — Mempelajari peradaban masa lalu melalui artefak, situs, dan sisa material\n\n**Konsep Penting:**\n• **Kebudayaan** — Sistem pengetahuan, nilai, norma, simbol yang dipelajari dan diwariskan dalam suatu kelompok\n• **Etnografi** — Metode penelitian mendalam dengan tinggal bersama komunitas (fieldwork/observasi partisipan)\n• **Relativisme Budaya** — Memahami budaya berdasarkan konteks dan logika internalnya sendiri, bukan menghakimi\n• **Etnosentrisme** — Kesalahan menilai budaya lain dengan standar budaya sendiri\n• **Difusi Budaya** — Penyebaran unsur budaya dari satu masyarakat ke masyarakat lain\n• **Akulturasi** — Perpaduan dua budaya berbeda tanpa menghilangkan identitas aslinya\n• **Asimilasi** — Peleburan total suatu budaya ke dalam budaya lain\n\n**Budaya di Indonesia:**\n• 1.300+ suku bangsa dengan bahasa dan adat masing-masing\n• Bhinneka Tunggal Ika — keragaman dalam kesatuan\n• Contoh: upacara Ngaben (Bali), Rambu Solo (Toraja), Seren Taun (Sunda)\n\n**Metode Penelitian:** Fieldwork, observasi partisipan, wawancara mendalam, analisis artefak\n\n**Tokoh:** Franz Boas (bapak antropologi modern), Bronisław Malinowski, Margaret Mead, Clifford Geertz, E.B. Tylor`;
    if (q.includes('geografi') || q.includes('geography') || q.includes('peta') || q.includes('map') || q.includes('wilayah') || q.includes('lingkungan hidup'))
      return `**Geografi (Geography)**\n\nGeografi adalah ilmu yang mempelajari permukaan bumi, fenomena alam, persebaran makhluk hidup, dan hubungan timbal balik antara manusia dengan lingkungannya.\n\n**Cabang-Cabang Geografi:**\n• **Geografi Fisik** — Mempelajari unsur alam: geomorfologi (bentuk muka bumi), klimatologi (iklim), hidrologi (air), biogeografi (flora-fauna)\n• **Geografi Manusia** — Aktivitas manusia: geografi penduduk, ekonomi, budaya, politik, kota\n• **Geografi Regional** — Studi terpadu suatu wilayah tertentu (misal: Geografi Asia Tenggara)\n• **Kartografi** — Ilmu pembuatan dan interpretasi peta\n• **SIG/GIS** — Sistem Informasi Geografis untuk analisis data spasial\n\n**10 Konsep Dasar Geografi:**\n1. **Lokasi** — Absolut (koordinat lintang/bujur) dan Relatif (terhadap tempat lain)\n2. **Jarak** — Mutlak (km) dan Relatif (waktu, biaya)\n3. **Keterjangkauan (Aksesibilitas)** — Kemudahan mencapai suatu wilayah\n4. **Pola** — Susunan fenomena di permukaan bumi\n5. **Morfologi** — Bentuk muka bumi dan proses pembentukannya\n6. **Aglomerasi** — Pengelompokan fenomena di suatu wilayah\n7. **Nilai Kegunaan** — Manfaat suatu wilayah bagi manusia\n8. **Interaksi & Interdependensi** — Ketergantungan antar wilayah\n9. **Diferensiasi Area** — Setiap wilayah memiliki karakteristik unik\n10. **Keterkaitan Ruang** — Hubungan sebab-akibat antar fenomena geografis\n\n**Indonesia secara Geografis:**\n• Letak: 6°LU–11°LS, 95°BT–141°BT\n• Luas: ±5,2 juta km² (darat + laut)\n• Jumlah pulau: ±17.000; suku bangsa: ±1.300\n• Ring of Fire: 127 gunung berapi aktif\n• Iklim: tropis, dipengaruhi angin muson\n\n**Alat & Teknologi Geografi:** Peta Topografi · GPS · GIS · Penginderaan Jauh (Remote Sensing) · Citra Satelit\n\n**Isu Geografis Global:** Perubahan iklim · Deforestasi · Urbanisasi · Abrasi pantai · Bencana alam · Kelangkaan air bersih`;
    if (q.includes('filsafat') || q.includes('philosophy') || q.includes('etika') || q.includes('ethics') || q.includes('logika') || q.includes('logic') || q.includes('metafisika'))
      return `**Filsafat (Philosophy)**\n\nFilsafat adalah induk semua ilmu pengetahuan. Filsafat mengkaji pertanyaan-pertanyaan mendasar tentang keberadaan, pengetahuan, nilai, moralitas, dan realitas yang tidak bisa dijawab hanya dengan eksperimen.\n\n**Cabang-Cabang Filsafat:**\n• **Metafisika** — Apa hakikat realitas? Apakah Tuhan ada? Apa itu waktu dan ruang?\n• **Epistemologi** — Apa itu pengetahuan? Bagaimana kita tahu sesuatu itu benar?\n• **Etika (Moral Philosophy)** — Apa yang baik dan benar? Bagaimana seharusnya kita bertindak?\n• **Logika** — Aturan penalaran yang valid; deduktif vs induktif; silogisme\n• **Estetika** — Apa itu keindahan, seni, dan pengalaman estetik?\n• **Filsafat Politik** — Keadilan, kebebasan, hak, kekuasaan, negara\n• **Filsafat Ilmu** — Apa itu sains? Bagaimana pengetahuan ilmiah dibangun?\n\n**Aliran Filsafat Barat:**\n• **Rasionalisme** — Sumber pengetahuan adalah akal budi (Descartes, Spinoza, Leibniz)\n• **Empirisme** — Sumber pengetahuan adalah pengalaman indera (Locke, Hume, Berkeley)\n• **Idealisme** — Realitas pada dasarnya bersifat mental (Hegel, Kant)\n• **Materialisme** — Realitas hanya terdiri dari materi fisik (Marx, Engels)\n• **Eksistensialisme** — Manusia bebas dan bertanggung jawab menciptakan makna hidupnya (Sartre, Camus, Kierkegaard)\n• **Pragmatisme** — Kebenaran diukur dari kegunaannya secara praktis (James, Dewey, Peirce)\n• **Positivisme** — Hanya pengetahuan yang dapat diverifikasi secara empiris yang valid (Comte, Wittgenstein)\n\n**Teori Etika Utama:**\n• **Utilitarianisme** — Tindakan baik yang memaksimalkan kebahagiaan terbanyak (Bentham, Mill)\n• **Deontologi (Kant)** — Tindakan baik berdasarkan kewajiban moral (categorical imperative)\n• **Virtue Ethics (Aristoteles)** — Karakter dan kebajikan sebagai inti moralitas\n\n**Filsafat Timur:**\n• **Konfusianisme** — Harmoni sosial, hormat kepada orang tua, kesetiaan (Konfusius)\n• **Taoisme** — Mengikuti aliran alam (Lao Tzu)\n• **Buddhisme** — Jalan Delapan, mengatasi penderitaan melalui pencerahan\n• **Filsafat Islam** — Al-Farabi, Ibnu Sina (Avicenna), Al-Ghazali\n\n**Tokoh Barat:** Socrates · Plato · Aristoteles · Descartes · Kant · Hegel · Nietzsche · Sartre · Wittgenstein`;
    if (q.includes('pendidikan') || q.includes('education') || q.includes('pedagogi') || q.includes('kurikulum') || q.includes('curriculum') || q.includes('belajar mengajar'))
      return `**Ilmu Pendidikan (Education)**\n\nIlmu Pendidikan mempelajari proses belajar-mengajar, pengembangan manusia, kurikulum, dan kebijakan pendidikan secara ilmiah.\n\n**Cabang Ilmu Pendidikan:**\n• **Pedagogik** — Ilmu dan seni mendidik anak\n• **Andragogi** — Ilmu mendidik orang dewasa (Malcolm Knowles)\n• **Psikologi Pendidikan** — Bagaimana siswa belajar, motivasi, perkembangan kognitif\n• **Kurikulum & Pembelajaran** — Desain, implementasi, dan evaluasi kurikulum\n• **Teknologi Pendidikan** — Media pembelajaran, e-learning, platform digital\n• **Administrasi & Manajemen Pendidikan** — Pengelolaan sekolah dan sistem pendidikan\n• **Bimbingan & Konseling** — Membantu siswa dalam perkembangan pribadi dan karir\n\n**Teori Belajar:**\n• **Behaviorisme** — Belajar = perubahan perilaku melalui stimulus-respons (Pavlov, Watson, Skinner)\n• **Kognitivisme** — Belajar = proses mental internal; skema, asimilasi, akomodasi (Piaget)\n• **Konstruktivisme** — Siswa membangun pengetahuan aktif dari pengalaman (Vygotsky, Dewey)\n• **Humanisme** — Belajar berpusat pada kebutuhan dan potensi siswa (Maslow, Rogers)\n• **Konektivisme** — Belajar melalui jaringan dan koneksi digital (Siemens) — cocok untuk era digital\n\n**Kurikulum di Indonesia:**\n• Kurikulum 1947 → 1968 → 1975 → 1984 → 1994 → KBK 2004 → KTSP 2006 → K13 → **Kurikulum Merdeka (2022)**\n• **Kurikulum Merdeka** — Profil Pelajar Pancasila, Projek P5, pembelajaran berdiferensiasi\n\n**Prinsip Ki Hajar Dewantara:**\n• **Ing Ngarso Sung Tulodo** — Di depan memberi teladan\n• **Ing Madyo Mangun Karso** — Di tengah memberi semangat\n• **Tut Wuri Handayani** — Di belakang memberi dorongan\n\n**Jenjang Pendidikan Indonesia:** PAUD → SD → SMP → SMA/SMK → Diploma → S1 → S2 → S3\n\n**Tokoh:** Ki Hajar Dewantara, John Dewey, Paulo Freire, Jean Piaget, Lev Vygotsky, Benjamin Bloom (Taksonomi Bloom)`;
    if (q.includes('kesejahteraan sosial') || q.includes('social welfare') || q.includes('pekerjaan sosial') || q.includes('social work') || q.includes('pekerja sosial') || q.includes('kemiskinan') || q.includes('poverty') || q.includes('kebijakan sosial') || q.includes('social policy'))
      return `**Ilmu Kesejahteraan Sosial (Social Welfare / Social Work)**\n\nIlmu Kesejahteraan Sosial adalah disiplin ilmu yang mempelajari upaya terencana untuk meningkatkan kualitas hidup manusia, terutama kelompok yang rentan dan membutuhkan bantuan.\n\n**Definisi Penting:**\n• **Kesejahteraan Sosial** — Kondisi terpenuhinya kebutuhan material, spiritual, dan sosial warga negara agar dapat hidup layak dan berkembang (UU No. 11 Tahun 2009)\n• **Pekerjaan Sosial (Social Work)** — Profesi yang membantu individu, keluarga, dan komunitas meningkatkan kemampuan mereka dalam memecahkan masalah sosial\n\n**Fokus Utama Studi:**\n• Kemiskinan dan ketimpangan sosial\n• Perlindungan anak dan kekerasan dalam rumah tangga\n• Lansia dan disabilitas\n• Korban bencana alam dan pengungsi\n• Narkoba, HIV/AIDS, dan masalah kesehatan sosial\n• Pemberdayaan masyarakat (community development)\n\n**Metode Intervensi Pekerjaan Sosial:**\n• **Social Casework** — Penanganan individu/keluarga secara langsung\n• **Social Group Work** — Kerja melalui kelompok untuk perubahan perilaku\n• **Community Organization** — Pengorganisasian masyarakat untuk pemberdayaan kolektif\n• **Social Action** — Advokasi kebijakan dan perubahan struktural\n• **Social Research** — Penelitian masalah sosial sebagai dasar kebijakan\n\n**Nilai Dasar Pekerjaan Sosial:**\n• Martabat dan harga diri manusia (human dignity)\n• Keadilan sosial (social justice)\n• Kepentingan terbaik klien (client's best interest)\n• Kerahasiaan (confidentiality)\n• Pemberdayaan (empowerment), bukan ketergantungan\n\n**Teori yang Digunakan:**\n• **Teori Sistem** — Manusia dipahami dalam konteks keluarga, komunitas, dan masyarakat\n• **Teori Ekologi** — Interaksi antara individu dan lingkungannya (Bronfenbrenner)\n• **Teori Kekuatan (Strengths Perspective)** — Fokus pada potensi klien, bukan hanya masalahnya\n• **Teori Konflik** — Ketimpangan sosial sebagai akar masalah kemiskinan\n• **Teori Feminis** — Perspektif gender dalam ketidakadilan sosial\n\n**Program Kesejahteraan Sosial di Indonesia:**\n• **PKH (Program Keluarga Harapan)** — Bantuan tunai bersyarat untuk keluarga miskin\n• **BPJS Kesehatan & Ketenagakerjaan** — Jaminan sosial nasional\n• **Kartu Indonesia Pintar (KIP)** — Akses pendidikan untuk siswa kurang mampu\n• **Rumah Singgah & LKSA** — Perlindungan anak terlantar\n• **BDT (Basis Data Terpadu)** — Data penerima manfaat sosial\n\n**Institusi Terkait:**\n• Kementerian Sosial RI\n• Dinas Sosial (Dinsos) tingkat provinsi/kabupaten\n• BBPPKS (Balai Besar Pendidikan dan Pelatihan Kesejahteraan Sosial)\n• Lembaga Swadaya Masyarakat (LSM) / NGO\n• UNICEF, UNDP, ILO (internasional)\n\n**Profesi Lulusan:**\nPekerja Sosial (Peksos) · Konselor · Peneliti Sosial · Staf LSM/NGO · Pegawai Kemensos · Fasilitator Komunitas · Akademisi\n\n**Tokoh Penting:**\n• **Jane Addams** — Pelopor pekerjaan sosial modern, pendiri Hull House (Nobel Perdamaian 1931)\n• **Mary Richmond** — Penulis "Social Diagnosis", buku teks peksos pertama\n• **Muriel Pumphrey** — Pengembang kurikulum pekerjaan sosial\n• **Ife Jim** — Ahli community development dan hak asasi manusia\n\n**Kata Kunci untuk Chat:** kesejahteraan sosial, pekerjaan sosial, kemiskinan, pemberdayaan masyarakat, kebijakan sosial`;
    return `**Pertanyaan bagus!** 📖\n\nSaya sedang berjalan dalam Demo Mode. Untuk pertanyaan tentang: **"${question}"**\n\nTopik yang tersedia (21+ topik) — coba ketik salah satu kata kunci berikut:\n\n📌 **Ilmu Sosial & Humaniora:**\n• Kesejahteraan Sosial / Pekerjaan Sosial / Kemiskinan\n• Sosiologi / Masyarakat / Stratifikasi Sosial\n• Psikologi / Perilaku / Mental\n• Ilmu Politik / Demokrasi / Pemerintahan\n• Hubungan Internasional / Diplomasi\n• Hukum / Pidana / Konstitusi / Undang-undang\n• Komunikasi / Media / Jurnalistik / Public Relation\n• Manajemen / Kepemimpinan / Bisnis\n• Ekonomi / Inflasi / Supply Demand\n• Antropologi / Budaya / Etnografi\n• Filsafat / Etika / Logika / Metafisika\n• Sejarah / Kemerdekaan / Revolusi\n• Geografi / Peta / Wilayah\n• Pendidikan / Kurikulum / Pedagogi\n\n🔬 **Ilmu Sains & Teknologi:**\n• Newton / Hukum Gerak / Force\n• Fisika / Gelombang / Termodinamika\n• Kimia / Atom / Reaksi Kimia\n• Biologi / DNA / Sel / Genetika\n• Fotosintesis / Tumbuhan\n• Kalkulus / Turunan / Integral\n• Statistika / Probabilitas / Distribusi\n• Algoritma / Pemrograman / Python`;
  },

  summarize(text) {
    const sentences = text.split(/[.!?]+/).map(s => s.trim()).filter(s => s.length > 20);
    const count = Math.min(5, Math.ceil(sentences.length * 0.3) || 3);
    const points = sentences.slice(0, count).map(s => s.trim());
    if (points.length === 0) return ['Your text was too short to summarize — please paste at least a paragraph.'];
    return points;
  },

  quiz(topic, subject, count) {
    if (useIndonesian(topic)) return DEMO.quizId(topic, subject, count);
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

  quizId(topic, subject, count) {
    const templates = {
      science: [
        { q: `Apa unit dasar kehidupan yang berkaitan dengan ${topic}?`, a: 'Sel adalah unit dasar kehidupan.' },
        { q: `Jelaskan peran ${topic} dalam makhluk hidup.`, a: 'Berperan dalam struktur, fungsi, dan keseimbangan (homeostasis) organisme.' },
        { q: `Proses apa yang menjadi sumber energi utama bagi ${topic}?`, a: 'Respirasi seluler (atau fotosintesis pada tumbuhan).' },
        { q: `Bagaimana ${topic} berinteraksi dengan lingkungannya?`, a: 'Melalui pertukaran materi dan energi dengan lingkungan sekitar.' },
        { q: `Apa yang terjadi jika ${topic} berhenti berfungsi?`, a: 'Organisme akan mengalami gangguan fungsi atau mati.' },
        { q: `Sebutkan dua sifat atau ciri dari ${topic}.`, a: 'Bervariasi menurut konteks. Pertimbangkan struktur dan fungsinya.' },
        { q: `Bandingkan ${topic} dengan konsep lain yang berkaitan.`, a: 'Lihat persamaan dalam fungsi dan perbedaan dalam struktur.' },
        { q: `Mengapa ${topic} penting dalam ilmu pengetahuan?`, a: 'Membantu menjelaskan fenomena alam dan mendukung penelitian lebih lanjut.' },
        { q: `Alat apa yang digunakan untuk mempelajari ${topic}?`, a: 'Mikroskop, sensor, dan peralatan laboratorium, tergantung bidangnya.' },
        { q: `Rancang sebuah percobaan untuk menguji hipotesis tentang ${topic}.`, a: 'Tentukan variabel, kelompok kontrol, dan hasil yang diharapkan.' },
      ],
      math: [
        { q: `Sebutkan rumus utama yang digunakan dalam ${topic}.`, a: 'Bervariasi. Tuliskan rumus dari buku teks, lalu latih penerapannya.' },
        { q: `Hitung: jika ${topic} bernilai 5, berapa 3 kali nilai itu dikurangi 7?`, a: '3 × 5 − 7 = 8' },
        { q: `Apa domain dan range dalam konteks ${topic}?`, a: 'Domain: semua masukan yang valid. Range: semua keluaran yang mungkin.' },
        { q: `Berikan contoh ${topic} dalam kehidupan sehari-hari.`, a: 'Pikirkan situasi seperti berbelanja, membangun, atau komputasi.' },
        { q: `Apa operasi kebalikan (invers) dari ${topic}?`, a: 'Cari operasi yang "membatalkan" operasi yang diberikan.' },
        { q: `Bagaimana cara menggambar grafik ${topic}?`, a: 'Tentukan titik-titik penting dan titik potong, lalu gambar garis atau kurvanya.' },
        { q: `Buktikan bahwa ${topic} memenuhi sifat komutatif (jika berlaku).`, a: 'Tunjukkan a + b = b + a atau a × b = b × a dengan contoh.' },
        { q: `Kapan ${topic} tidak memiliki penyelesaian?`, a: 'Saat persamaan menghasilkan kontradiksi (misalnya 0 = 1).' },
        { q: `Sederhanakan sebuah bentuk yang melibatkan ${topic}.`, a: 'Gabungkan suku sejenis dan terapkan urutan operasi.' },
        { q: `Apa kesalahan yang sering dilakukan mahasiswa pada ${topic}?`, a: 'Kesalahan tanda, lupa mendistribusikan, dan melewatkan langkah.' },
      ],
      general: [
        { q: `Apa konsep utama di balik ${topic}?`, a: 'Lihat definisi inti dari materi kuliahmu.' },
        { q: `Mengapa ${topic} penting dalam bidangnya?`, a: 'Pertimbangkan penerapan dan dampaknya pada bidang tersebut.' },
        { q: `Sebutkan tiga ciri utama ${topic}.`, a: 'Identifikasi ciri khasnya dari catatanmu.' },
        { q: `Bandingkan ${topic} dengan konsep lain yang pernah kamu pelajari.`, a: 'Cari persamaan dan perbedaan dalam definisi dan penerapannya.' },
        { q: `Berikan contoh nyata ${topic} dalam kehidupan.`, a: 'Pikirkan di mana konsep ini muncul di luar ruang kuliah.' },
        { q: `Apa keterbatasan atau kritik terhadap ${topic}?`, a: 'Pertimbangkan hal yang tidak dapat dijelaskan oleh konsep ini.' },
        { q: `Bagaimana ${topic} berkembang dalam sejarah?`, a: 'Pikirkan siapa yang pertama menjelaskannya dan bagaimana gagasannya berkembang.' },
        { q: `Bagaimana kamu menjelaskan ${topic} kepada orang yang belum mengenal bidang ini?`, a: 'Gunakan analogi sederhana dan hindari istilah teknis.' },
        { q: `Pertanyaan apa yang dapat dijawab oleh ${topic}?`, a: 'Fokus pada masalah yang ingin dipecahkan oleh konsep ini.' },
        { q: `Jika ${topic} tidak ada, apa yang akan berbeda?`, a: 'Pertimbangkan dampaknya pada bidang ilmu dan kehidupan sehari-hari.' },
      ]
    };
    const pool = templates[subject] || templates.general;
    return pool.slice(0, Math.min(count, pool.length));
  },

  tips(challenge, style) {
    const c = (challenge || '').toLowerCase();
    if (useIndonesian(c)) return DEMO.tipsId(c, style);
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
  },

  tipsId(c, style) {
    const baseTips = {
      visual: [
        'Buat peta konsep (mind map) untuk menghubungkan ide sebelum mengulang catatan.',
        'Gunakan kode warna: satu warna untuk setiap mata kuliah atau topik.',
        'Gambar diagram dan alur (flowchart) untuk menjelaskan sebuah proses.',
        'Tonton video atau animasi pembelajaran untuk memperkuat pemahaman konsep.',
        'Buat kartu belajar (flashcard) dengan gambar, grafik, atau diagram, bukan hanya teks.',
      ],
      auditory: [
        'Rekam dirimu menjelaskan sebuah topik, lalu putar ulang saat di perjalanan.',
        'Belajar bersama teman dan saling menjelaskan konsep dengan suara keras.',
        'Gunakan aplikasi text-to-speech untuk mendengarkan catatanmu.',
        'Ikut atau buat kelompok belajar untuk mengulang materi lewat diskusi.',
        'Buat rima atau lagu singkat untuk menghafal istilah penting.',
      ],
      'reading/writing': [
        'Tulis ulang catatanmu dengan kata-katamu sendiri setelah kuliah. Cara ini membantu daya ingat.',
        'Tulis ringkasan satu halaman untuk setiap bab yang kamu baca.',
        'Buat daftar istilah penting beserta artinya untuk setiap mata kuliah.',
        'Jawab soal-soal ujian tahun lalu dengan kalimat lengkap.',
        'Buat jurnal belajar untuk mencatat apa yang kamu pelajari setiap hari.',
      ],
      kinesthetic: [
        'Kerjakan banyak soal dan contoh. Praktik langsung lebih efektif daripada hanya membaca.',
        'Buat model atau gunakan benda nyata untuk mewakili ide yang abstrak.',
        'Istirahat singkat setiap 25–30 menit (Teknik Pomodoro).',
        'Ajarkan konsep itu kepada teman, seolah-olah kamu adalah dosennya.',
        'Gunakan aplikasi atau simulasi agar kamu bisa berinteraksi langsung dengan materi.',
      ],
    };
    const tips = [...(baseTips[style] || baseTips['reading/writing'])];
    if (c) {
      if (/lupa|ingat|hafal|memori/.test(c))
        tips.unshift('Gunakan pengulangan berjarak (spaced repetition): ulangi materi setelah 1 hari, 3 hari, 1 minggu, lalu 1 bulan.');
      else if (/fokus|konsentrasi|terganggu|distraksi|ngantuk|bosan/.test(c))
        tips.unshift('Coba Teknik Pomodoro: belajar fokus 25 menit, lalu istirahat 5 menit. Taruh ponsel di ruangan lain.');
      else if (/ujian|cemas|gugup|stres|takut|panik|nervous/.test(c))
        tips.unshift('Latihan seperti kondisi ujian: kerjakan soal lama dengan batas waktu di tempat tenang, lalu periksa jawabanmu.');
      else if (/waktu|menunda|malas|jadwal|rencana|deadline|tugas/.test(c))
        tips.unshift('Bagi waktu belajar menjadi blok 25 menit dan masukkan ke jadwal atau kalender kamu.');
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
