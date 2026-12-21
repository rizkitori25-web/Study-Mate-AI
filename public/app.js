'use strict';
const API_BASE='/api';
let isLiveMode=false,chatHistory=[],currentLang=localStorage.getItem('lang')||'en';
const I18N={
  en:{nav_dashboard:'Dashboard',nav_chat:'AI Study Chat',nav_summarize:'Summarizer',nav_quiz:'Practice Questions',nav_tips:'Study Tips',dash_title:'Welcome back, Student! 👋',dash_sub:'What would you like to study today?',dash_chat_desc:'Ask any academic question and get a clear, step-by-step explanation instantly.',dash_chat_btn:'Start Chatting',dash_sum_desc:'Paste your notes or textbook text and get a concise summary of key points.',dash_sum_btn:'Summarize Now',dash_quiz_desc:'Generate custom practice questions on any topic to test your understanding.',dash_quiz_btn:'Generate Quiz',dash_tips_desc:'Discover proven study strategies and techniques to boost your performance.',dash_tips_btn:'Get Tips',chat_sub:'Ask anything about your academic subjects.',chat_send:'Send',chat_welcome:"Hello! I'm your AI study assistant. Ask me anything — a concept, a formula, a historical event, or any subject you're studying. I'm here to help! 🎓",chat_placeholder:"e.g. Explain Newton's second law of motion…",sum_sub:'Paste your text below and get the key points instantly.',sum_label:'Your Text',sum_placeholder:'Paste your lecture notes, textbook paragraph, or any learning material here…',sum_btn:'Summarize',sum_result_title:'Key Points',quiz_sub:'Pick a topic and generate practice questions to test yourself.',quiz_topic_label:'Topic',quiz_topic_placeholder:'e.g. Photosynthesis, World War II, Calculus derivatives…',quiz_subject_label:'Subject Area',quiz_count_label:'Number of Questions',quiz_btn:'Generate Questions',quiz_result_title:'Practice Questions',quiz_show_answer:'Show suggested answer',subj_general:'General',subj_science:'Science',subj_math:'Mathematics',subj_history:'History',subj_lit:'Literature',subj_cs:'Computer Science',subj_econ:'Economics',tips_sub:'Personalized strategies to help you study smarter, not harder.',tips_challenge_label:"What's your biggest study challenge?",tips_challenge_placeholder:"e.g. I keep forgetting what I study, I can't focus for long, exam anxiety…",tips_style_label:'Your learning style',tips_btn:'Get My Tips',tips_result_title:'Your Personalized Study Tips',style_visual:'Visual (diagrams, charts)',style_auditory:'Auditory (listening, discussion)',style_rw:'Reading / Writing',style_kines:'Kinesthetic (hands-on practice)',loading:'Thinking…',demo_mode:'Demo Mode',live_mode:'Live Mode 🟢',alert_paste:'Please paste some text to summarize.',alert_topic:'Please enter a topic to generate questions.',alert_error:'Something went wrong. Please try again.',chat_error:'Sorry, something went wrong. Please try again.'},
  id:{nav_dashboard:'Dasbor',nav_chat:'Chat Belajar AI',nav_summarize:'Ringkasan',nav_quiz:'Latihan Soal',nav_tips:'Tips Belajar',dash_title:'Selamat datang, Mahasiswa! 👋',dash_sub:'Apa yang ingin kamu pelajari hari ini?',dash_chat_desc:'Tanyakan pertanyaan akademis apa pun dan dapatkan penjelasan yang jelas dan bertahap.',dash_chat_btn:'Mulai Chat',dash_sum_desc:'Tempelkan catatan atau teks buku teks dan dapatkan ringkasan poin penting.',dash_sum_btn:'Ringkas Sekarang',dash_quiz_desc:'Buat soal latihan khusus tentang topik apa pun untuk menguji pemahamanmu.',dash_quiz_btn:'Buat Soal',dash_tips_desc:'Temukan strategi belajar yang terbukti untuk meningkatkan prestasimu.',dash_tips_btn:'Lihat Tips',chat_sub:'Tanyakan apa saja tentang mata kuliah kamu.',chat_send:'Kirim',chat_welcome:'Halo! Saya asisten belajar AI kamu. Tanyakan apa saja — konsep, rumus, peristiwa sejarah, atau mata pelajaran apa pun. Saya siap membantu! 🎓',chat_placeholder:'contoh: Jelaskan Hukum Newton kedua…',sum_sub:'Tempelkan teks di bawah ini dan dapatkan poin penting secara instan.',sum_label:'Teks Kamu',sum_placeholder:'Tempelkan catatan kuliah, paragraf buku teks, atau materi belajar apa pun di sini…',sum_btn:'Ringkas',sum_result_title:'Poin Penting',quiz_sub:'Pilih topik dan buat soal latihan untuk menguji dirimu.',quiz_topic_label:'Topik',quiz_topic_placeholder:'contoh: Fotosintesis, Perang Dunia II, Turunan Kalkulus…',quiz_subject_label:'Bidang Studi',quiz_count_label:'Jumlah Soal',quiz_btn:'Buat Soal',quiz_result_title:'Soal Latihan',quiz_show_answer:'Lihat jawaban',subj_general:'Umum',subj_science:'Sains',subj_math:'Matematika',subj_history:'Sejarah',subj_lit:'Sastra',subj_cs:'Ilmu Komputer',subj_econ:'Ekonomi',tips_sub:'Strategi personal untuk belajar lebih cerdas, bukan lebih keras.',tips_challenge_label:'Apa tantangan belajar terbesarmu?',tips_challenge_placeholder:'contoh: Saya mudah lupa, sulit fokus lama, cemas saat ujian…',tips_style_label:'Gaya belajar kamu',tips_btn:'Dapatkan Tips Saya',tips_result_title:'Tips Belajar Personal Kamu',style_visual:'Visual (diagram, grafik)',style_auditory:'Auditori (mendengar, diskusi)',style_rw:'Membaca / Menulis',style_kines:'Kinestetik (praktik langsung)',loading:'Sedang memproses…',demo_mode:'Mode Demo',live_mode:'Mode Live 🟢',alert_paste:'Silakan tempelkan teks yang ingin diringkas.',alert_topic:'Silakan masukkan topik untuk membuat soal.',alert_error:'Terjadi kesalahan. Silakan coba lagi.',chat_error:'Maaf, terjadi kesalahan. Silakan coba lagi.'}
};
function t(k){return(I18N[currentLang]||I18N.en)[k]||k;}
function setLang(lang){
  currentLang=lang;localStorage.setItem('lang',lang);
  ['btnEN','btnEN_m'].forEach(id=>{const el=document.getElementById(id);if(el)el.classList.toggle('active',lang==='en');});
  ['btnID','btnID_m'].forEach(id=>{const el=document.getElementById(id);if(el)el.classList.toggle('active',lang==='id');});
  document.querySelectorAll('[data-i18n]').forEach(el=>{el.textContent=t(el.getAttribute('data-i18n'));});
  const ci=document.getElementById('chatInput');if(ci)ci.placeholder=t('chat_placeholder');
  const si=document.getElementById('summarizeInput');if(si)si.placeholder=t('sum_placeholder');
  const qt=document.getElementById('quizTopic');if(qt)qt.placeholder=t('quiz_topic_placeholder');
  const tc=document.getElementById('tipsChallenge');if(tc)tc.placeholder=t('tips_challenge_placeholder');
  const lt=document.getElementById('loadingText');if(lt)lt.textContent=t('loading');
  const cw=document.getElementById('chatWelcome');if(cw)cw.textContent=t('chat_welcome');
  const mb=document.getElementById('modeBadge');if(mb)mb.textContent=isLiveMode?t('live_mode'):t('demo_mode');
  const mbm=document.getElementById('modeBadgeMobile');if(mbm)mbm.textContent=isLiveMode?'🟢':'Demo';
}
const DEMO={
  chat(question){
    const q=question.toLowerCase();
    if(q.includes('newton')||q.includes('force')||q.includes('motion'))return`**Newton's Second Law**\n\n**F = ma** (Force = mass × acceleration)\n\n• Heavier object + same force = less acceleration\n• More force + same object = more acceleration\n\n**Example:** 2 kg ball × 10 N = 5 m/s²`;
    if(q.includes('photosynthesis')||q.includes('plant')||q.includes('chlorophyll'))return`**Photosynthesis**\n\n6CO₂ + 6H₂O + light → C₆H₁₂O₆ + 6O₂\n\n• In the **chloroplasts**\n• Makes **glucose** + **oxygen**\n• Needs: CO₂, water, sunlight`;
    if(q.includes('calculus')||q.includes('derivative')||q.includes('integral'))return`**Calculus**\n\n**Derivatives** = rate of change → f(x)=x² → f'(x)=2x\n**Integrals** = area under curve → ∫x²dx = x³/3 + C`;
    if(q.includes('world war')||q.includes('ww2')||q.includes('wwii'))return`**World War II (1939–1945)**\n\n• Allies: USA, UK, Soviet Union\n• Axis: Germany, Italy, Japan\n• Started: German invasion of Poland\n• Ended: Germany May 8 · Japan Sep 2, 1945`;
    if(q.includes('algorithm')||q.includes('programming')||q.includes('code')||q.includes('python'))return`**Algorithms**\n\nStep-by-step instructions to solve a problem.\n\n**Big O:** O(1) → O(log n) → O(n) → O(n²)`;
    if(q.includes('hubungan internasional')||q.includes('international relation')||q.includes('diplomasi')||q.includes('diplomacy'))return`**Hubungan Internasional**\n\n• Realisme — kepentingan nasional\n• Liberalisme — kerjasama PBB/WTO\n• Konstruktivisme — norma & identitas\n\nOrganisasi: PBB, NATO, ASEAN`;
    if(q.includes('ekonomi')||q.includes('economics')||q.includes('supply')||q.includes('demand')||q.includes('inflasi'))return`**Ekonomi**\n\n• Mikro — perilaku individu & perusahaan\n• Makro — GDP, inflasi, pengangguran\n• Harga naik → permintaan turun\n• Harga naik → penawaran naik`;
    if(q.includes('sosiologi')||q.includes('sociology')||q.includes('masyarakat')||q.includes('sosial'))return`**Sosiologi**\n\nTokoh: Durkheim · Weber · Marx\n\n• Sosialisasi — belajar norma\n• Stratifikasi — kelas sosial\n• Institusi — keluarga, pendidikan, agama`;
    if(q.includes('psikologi')||q.includes('psychology')||q.includes('perilaku')||q.includes('mental'))return`**Psikologi**\n\n• Maslow — Hierarki Kebutuhan\n• Piaget — Perkembangan Kognitif\n• Pavlov — Classical Conditioning\n• Freud — Psikoanalisis`;
    if(q.includes('biologi')||q.includes('biology')||q.includes('sel')||q.includes('dna')||q.includes('genetika'))return`**Biologi**\n\nSel → Jaringan → Organ → Sistem → Organisme\n\n• DNA — informasi genetik\n• Mitosis — pertumbuhan sel\n• Meiosis — reproduksi seksual\n• Evolusi (Darwin)`;
    if(q.includes('sejarah')||q.includes('history')||q.includes('kemerdekaan')||q.includes('revolusi'))return`**Sejarah**\n\n• Kemerdekaan Indonesia: 17 Agustus 1945\n• Revolusi Prancis: 1789\n• Revolusi Industri: abad 18–19\n• Perang Dingin: 1947–1991`;
    if(q.includes('fisika')||q.includes('physics')||q.includes('gelombang')||q.includes('termodinamika'))return`**Fisika**\n\nCabang: Mekanika · Termodinamika · Gelombang · Listrik · Fisika Modern\n\nRumus: F=ma · E=mc² · v=λf · Q=mcΔT`;
    if(q.includes('kimia')||q.includes('chemistry')||q.includes('atom')||q.includes('molekul')||q.includes('reaksi'))return`**Kimia**\n\nCabang: Organik · Anorganik · Fisik · Biokimia\n\n• Atom: proton, neutron, elektron\n• Ikatan Kovalen & Ionik\n• 1 mol = 6,022 × 10²³ partikel\n• 2H₂ + O₂ → 2H₂O`;
    if(q.includes('statistika')||q.includes('statistics')||q.includes('statistik')||q.includes('probabilitas')||q.includes('distribusi'))return`**Statistika**\n\n• Mean = Σx/n\n• Median = nilai tengah\n• Probabilitas: 0–1\n• Regresi Linier: y = a + bx\n• Distribusi Normal = kurva lonceng`;
    if(q.includes('hukum')||q.includes('law')||q.includes('perdata')||q.includes('pidana')||q.includes('konstitusi')||q.includes('undang'))return`**Hukum**\n\n• Publik: Pidana, Tata Negara\n• Privat: Perdata, Dagang\n\nIndonesia: UUD 1945 · KUHP · KUHPerdata\nSumber: UU · PP · Perpres · Hukum Adat`;
    if(q.includes('komunikasi')||q.includes('communication')||q.includes('media')||q.includes('jurnalistik')||q.includes('public relation'))return`**Ilmu Komunikasi**\n\nLasswell: Who → What → Channel → Whom → Effect\n\nJenis: Intrapersonal · Interpersonal · Massa · Organisasi\nBidang: Jurnalistik · PR · Periklanan\nMcLuhan: "The medium is the message"`;
    if(q.includes('manajemen')||q.includes('management')||q.includes('kepemimpinan')||q.includes('bisnis')||q.includes('business'))return`**Manajemen**\n\nFungsi POAC: Planning · Organizing · Actuating · Controlling\n\nTeori: Taylor · Fayol · Maslow · Porter\nAlat: SWOT — Strengths, Weaknesses, Opportunities, Threats`;
    if(q.includes('ilmu politik')||q.includes('political')||q.includes('politik')||q.includes('pemerintahan')||q.includes('demokrasi'))return`**Ilmu Politik**\n\n• Negara — wilayah, rakyat, kedaulatan\n• Demokrasi — dari rakyat, oleh rakyat, untuk rakyat\n• Trias Politica — Eksekutif · Legislatif · Yudikatif\n• Ideologi: Pancasila · Liberalisme · Sosialisme\n\nTokoh: Aristoteles · Machiavelli · Locke · Rousseau`;
    if(q.includes('antropologi')||q.includes('anthropology')||q.includes('budaya')||q.includes('adat')||q.includes('etnografi'))return`**Antropologi**\n\nCabang: Budaya · Fisik/Biologis · Linguistik · Arkeologi\n\n• Kebudayaan — nilai, norma, simbol\n• Etnografi — observasi langsung (fieldwork)\n• Relativisme Budaya — nilai setiap budaya berbeda\n\nTokoh: Boas · Margaret Mead · Clifford Geertz`;
    if(q.includes('geografi')||q.includes('geography')||q.includes('peta')||q.includes('wilayah')||q.includes('lingkungan hidup'))return`**Geografi**\n\n• Fisik — iklim, tanah, air, vegetasi\n• Manusia — pemukiman, ekonomi, migrasi\n\nKonsep: Lokasi · Tempat · Wilayah · Skala\nAlat: Peta · GPS · GIS · Pengindraan Jauh\nIsu: perubahan iklim · urbanisasi · bencana alam`;
    if(q.includes('filsafat')||q.includes('philosophy')||q.includes('etika')||q.includes('ethics')||q.includes('logika')||q.includes('metafisika'))return`**Filsafat**\n\nCabang: Metafisika · Epistemologi · Etika · Logika · Estetika\n\nAliran:\n• Rasionalisme — pengetahuan dari akal (Descartes)\n• Empirisme — dari pengalaman (Locke, Hume)\n• Eksistensialisme — manusia ciptakan makna (Sartre)\n\nTokoh: Socrates · Plato · Aristoteles · Kant · Nietzsche`;
    if(q.includes('pendidikan')||q.includes('education')||q.includes('pedagogi')||q.includes('kurikulum')||q.includes('belajar mengajar'))return`**Ilmu Pendidikan**\n\nTeori Belajar:\n• Behaviorisme — perubahan perilaku (Skinner)\n• Kognitivisme — proses mental (Piaget, Vygotsky)\n• Konstruktivisme — bangun pengetahuan sendiri (Dewey)\n• Humanisme — kebutuhan siswa (Maslow, Rogers)\n\nTokoh: Ki Hajar Dewantara · Paulo Freire · Jean Piaget\nPrinsip: Ing Ngarso Sung Tulodo · Ing Madyo Mangun Karso · Tut Wuri Handayani`;
    return`**Pertanyaan bagus!** 📖\n\nDemo Mode aktif. Topik tersedia (20+):\n• Ilmu Politik · Antropologi · Geografi\n• Filsafat · Pendidikan\n• Fisika · Kimia · Biologi\n• Matematika · Statistika · Kalkulus\n• Ekonomi · Manajemen · Bisnis\n• Hukum · Komunikasi · Sosiologi\n• Psikologi · Sejarah\n• Hubungan Internasional\n• Newton · Fotosintesis · DNA`;
  },
  summarize(text){
    const s=text.split(/[.!?]+/).map(x=>x.trim()).filter(x=>x.length>20);
    const n=Math.min(5,Math.ceil(s.length*0.3)||3);
    if(s.length===0)return[currentLang==='id'?'Teks terlalu pendek — mohon tempelkan minimal satu paragraf.':'Text too short — please paste at least a paragraph.'];
    return s.slice(0,n);
  },
  quiz(topic,subject,count){
    const id=currentLang==='id';
    const g=id?[
      {q:`Apa konsep utama dari ${topic}?`,a:'Pikirkan definisi utama dari materi perkuliahan kamu.'},
      {q:`Mengapa ${topic} penting dalam bidangnya?`,a:'Pertimbangkan aplikasi dan dampaknya.'},
      {q:`Sebutkan tiga karakteristik utama ${topic}.`,a:'Identifikasi ciri-ciri utama dari catatanmu.'},
      {q:`Berikan contoh nyata dari ${topic}.`,a:'Pikirkan di mana konsep ini muncul di luar kelas.'},
      {q:`Apa keterbatasan dari ${topic}?`,a:'Pertimbangkan apa yang tidak bisa dijelaskan.'},
      {q:`Bagaimana ${topic} berkembang secara historis?`,a:'Pikirkan siapa yang pertama mendeskripsikannya.'},
      {q:`Bagaimana menjelaskan ${topic} kepada pemula?`,a:'Gunakan analogi sederhana.'},
      {q:`Bandingkan ${topic} dengan konsep yang berkaitan.`,a:'Cari persamaan dan perbedaannya.'},
      {q:`Pertanyaan apa yang dapat dijawab ${topic}?`,a:'Fokus pada masalah yang diselesaikannya.'},
      {q:`Jika ${topic} tidak ada, apa yang berubah?`,a:'Pertimbangkan dampaknya pada bidang tersebut.'},
    ]:[
      {q:`What is the main concept behind ${topic}?`,a:'Think about the core definition from your course material.'},
      {q:`Why is ${topic} important in its field?`,a:'Consider its applications and impact.'},
      {q:`List three key characteristics of ${topic}.`,a:'Identify the defining features from your notes.'},
      {q:`Give a real-world example of ${topic}.`,a:'Think about where this appears outside the classroom.'},
      {q:`What are the limitations of ${topic}?`,a:'Consider what it cannot explain.'},
      {q:`How did ${topic} develop historically?`,a:'Think about who first described it.'},
      {q:`How would you explain ${topic} to a beginner?`,a:'Use simple analogies.'},
      {q:`Compare ${topic} to a related concept.`,a:'Look for similarities and differences.'},
      {q:`What questions does ${topic} help answer?`,a:'Focus on the problems it solves.'},
      {q:`If ${topic} did not exist, what would change?`,a:'Consider its impact on the field.'},
    ];
    return g.slice(0,Math.min(count,g.length));
  },
  tips(challenge,style){
    const id=currentLang==='id';
    const base=id?{
      visual:['Buat mind map untuk menghubungkan ide secara visual.','Gunakan kode warna untuk setiap mata kuliah.','Gambar diagram dan flowchart.','Tonton video edukasi.','Gunakan flashcard dengan gambar.'],
      auditory:['Rekam dirimu merangkum materi dan dengarkan kembali.','Belajar bersama teman dan jelaskan dengan lantang.','Gunakan text-to-speech untuk catatanmu.','Ikuti kelompok diskusi.','Buat lagu untuk mengingat istilah penting.'],
      'reading/writing':['Tulis ulang catatan dengan kata-katamu sendiri.','Tulis ringkasan satu halaman per bab.','Buat glosarium istilah per mata kuliah.','Jawab soal ujian lama dalam kalimat lengkap.','Buat jurnal belajar harian.'],
      kinesthetic:['Kerjakan soal latihan — lakukan, bukan hanya baca.','Buat model fisik untuk ide abstrak.','Istirahat setiap 25 menit (Pomodoro).','Ajarkan konsep kepada teman.','Gunakan aplikasi dan simulasi interaktif.'],
    }:{
      visual:['Create mind maps to connect ideas visually.','Use color-coding per subject.','Draw diagrams and flowcharts.','Watch educational videos.','Use flashcards with images.'],
      auditory:['Record yourself and play it back.','Study with a partner out loud.','Use text-to-speech tools.','Join a study group.','Create rhymes for key terms.'],
      'reading/writing':['Rewrite notes in your own words.','Write a one-page chapter summary.','Make a glossary of key terms.','Answer past exam questions in writing.','Keep a daily study journal.'],
      kinesthetic:['Practice problems — do, not just read.','Build models for abstract ideas.','Take breaks every 25 min (Pomodoro).','Teach concepts to a friend.','Use simulations and apps.'],
    };
    const tips=[...(base[style]||base['reading/writing'])];
    if(challenge){
      const c=challenge.toLowerCase();
      if(c.includes('lupa')||c.includes('ingat')||c.includes('forget')||c.includes('memory'))
        tips.unshift(id?'Gunakan spaced repetition: ulang setelah 1 hari, 3 hari, 1 minggu, 1 bulan.':'Use spaced repetition: review after 1 day, 3 days, 1 week, 1 month.');
      else if(c.includes('fokus')||c.includes('distrak')||c.includes('focus'))
        tips.unshift(id?'Coba Teknik Pomodoro: 25 menit fokus + 5 menit istirahat.':'Try Pomodoro: 25 min focused study + 5 min break.');
      else if(c.includes('ujian')||c.includes('cemas')||c.includes('stres')||c.includes('exam')||c.includes('anxiety'))
        tips.unshift(id?'Latihan dalam kondisi ujian: kerjakan soal lama dengan waktu terbatas.':'Practice under exam conditions with timed past papers.');
      else if(c.includes('waktu')||c.includes('prokrastin')||c.includes('time')||c.includes('plan'))
        tips.unshift(id?'Bagi sesi belajar menjadi blok 25 menit dan jadwalkan di kalender.':'Break study into 25-min blocks and schedule them in your calendar.');
    }
    return tips.slice(0,5);
  }
};
function navigate(id){
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(a=>a.classList.remove('active'));
  const pg=document.getElementById('page-'+id);if(pg)pg.classList.add('active');
  const nav=document.querySelector(`.nav-item[data-page="${id}"]`);if(nav)nav.classList.add('active');
  document.getElementById('sidebar').classList.remove('open');window.scrollTo(0,0);
}
function showLoading(){document.getElementById('loadingOverlay').classList.remove('hidden');}
function hideLoading(){document.getElementById('loadingOverlay').classList.add('hidden');}
async function callAPI(ep,body){
  const r=await fetch(API_BASE+ep,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
  if(!r.ok)throw new Error('Server error '+r.status);return r.json();
}
async function checkMode(){
  try{const d=await callAPI('/health',{});isLiveMode=d.liveMode===true;}catch{isLiveMode=false;}
  const label=isLiveMode?t('live_mode'):t('demo_mode');
  ['modeBadge','modeBadgeMobile'].forEach(id=>{const el=document.getElementById(id);if(!el)return;el.textContent=label;isLiveMode?el.classList.add('live-mode'):el.classList.remove('live-mode');});
}
function appendMessage(text,role){
  const c=document.getElementById('chatMessages');
  const w=document.createElement('div');w.className=`message ${role==='user'?'user-message':'bot-message'}`;
  const b=document.createElement('div');b.className='message-bubble';
  b.innerHTML=text.replace(/\*\*(.*?)\*\*/g,'<strong>$1</strong>').replace(/\n/g,'<br/>');
  w.appendChild(b);c.appendChild(w);c.scrollTop=c.scrollHeight;
}
async function sendChat(){
  const inp=document.getElementById('chatInput');const q=inp.value.trim();if(!q)return;
  inp.value='';appendMessage(q,'user');chatHistory.push({role:'user',content:q});showLoading();
  try{let ans;if(isLiveMode){const d=await callAPI('/chat',{messages:chatHistory});ans=d.answer;}else{await new Promise(r=>setTimeout(r,600));ans=DEMO.chat(q);}
  chatHistory.push({role:'assistant',content:ans});appendMessage(ans,'bot');}
  catch{appendMessage(t('chat_error'),'bot');}finally{hideLoading();}
}
async function runSummarize(){
  const text=document.getElementById('summarizeInput').value.trim();if(!text){alert(t('alert_paste'));return;}
  showLoading();try{let pts;if(isLiveMode){const d=await callAPI('/summarize',{text});pts=d.points;}else{await new Promise(r=>setTimeout(r,700));pts=DEMO.summarize(text);}
  document.getElementById('summarizeOutput').innerHTML='<ul>'+pts.map(p=>`<li>${p}</li>`).join('')+'</ul>';
  document.getElementById('summarizeResult').classList.remove('hidden');}catch{alert(t('alert_error'));}finally{hideLoading();}
}
async function runQuiz(){
  const topic=document.getElementById('quizTopic').value.trim();const subject=document.getElementById('quizSubject').value;const count=parseInt(document.getElementById('quizCount').value,10);
  if(!topic){alert(t('alert_topic'));return;}showLoading();
  try{let qs;if(isLiveMode){const d=await callAPI('/quiz',{topic,subject,count});qs=d.questions;}else{await new Promise(r=>setTimeout(r,800));qs=DEMO.quiz(topic,subject,count);}
  document.getElementById('quizOutput').innerHTML=qs.map((q,i)=>`<div class="quiz-item"><strong>Q${i+1}. ${q.q}</strong><details style="margin-top:8px;"><summary style="cursor:pointer;color:#2563EB;font-size:.85rem;">${t('quiz_show_answer')}</summary><p style="margin-top:6px;color:#374151;">${q.a}</p></details></div>`).join('');
  document.getElementById('quizResult').classList.remove('hidden');}catch{alert(t('alert_error'));}finally{hideLoading();}
}
async function runTips(){
  const challenge=document.getElementById('tipsChallenge').value.trim();const style=document.getElementById('tipsStyle').value;showLoading();
  try{let tips;if(isLiveMode){const d=await callAPI('/tips',{challenge,style});tips=d.tips;}else{await new Promise(r=>setTimeout(r,600));tips=DEMO.tips(challenge,style);}
  document.getElementById('tipsOutput').innerHTML=tips.map((tip,i)=>`<div class="tip-item"><div class="tip-num">${i+1}</div><div>${tip}</div></div>`).join('');
  document.getElementById('tipsResult').classList.remove('hidden');}catch{alert(t('alert_error'));}finally{hideLoading();}
}
function fakeDelay(ms){return new Promise(r=>setTimeout(r,ms));}
document.addEventListener('DOMContentLoaded',()=>{
  document.querySelectorAll('.nav-item').forEach(item=>{item.addEventListener('click',e=>{e.preventDefault();navigate(item.dataset.page);});});
  document.querySelectorAll('.feature-card').forEach(card=>{card.addEventListener('click',()=>navigate(card.dataset.target));});
  document.getElementById('hamburger').addEventListener('click',()=>{document.getElementById('sidebar').classList.toggle('open');});
  document.getElementById('chatSend').addEventListener('click',sendChat);
  document.getElementById('chatInput').addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();sendChat();}});
  document.getElementById('summarizeBtn').addEventListener('click',runSummarize);
  document.getElementById('quizBtn').addEventListener('click',runQuiz);
  document.getElementById('tipsBtn').addEventListener('click',runTips);
  checkMode();setLang(currentLang);
});
