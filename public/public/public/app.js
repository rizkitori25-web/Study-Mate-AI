/* ============================================================
   StudyMate AI — app.js
   Handles: routing, API calls, demo mode fallbacks
   ============================================================ */

'use strict';

// ===== CONFIG =====
const API_BASE = '/api';

// ===== STATE =====
let isLiveMode = false;
let chatHistory = [];

// ===== DEMO RESPONSES =====
const DEMO = {
  chat(question) {
    const q = question.toLowerCase();
    if (q.includes('newton') || q.includes('force') || q.includes('motion'))
      return `**Newton's Second Law of Motion**\n\nThe law states: **F = ma** (Force = mass × acceleration).\n\n• If you push a heavier object with the same force, it accelerates less.\n• If you apply more force to the same object, it accelerates more.\n\n**Example:** A 2 kg ball pushed with 10 N of force will accelerate at 5 m/s².`;
    if (q.includes('photosynthesis') || q.includes('plant') || q.includes('chlorophyll'))
      return `**Photosynthesis**\n\nPhotosynthesis is the process by which plants convert sunlight into food.\n\n**Formula:** 6CO₂ + 6H₂O + light energy → C₆H₁₂O₆ + 6O₂\n\n• Takes place in the **chloroplasts**\n• Produces **glucose** and **oxygen**\n• Requires: carbon dioxide, water, and sunlight`;
    if (q.includes('calculus') || q.includes('derivative') || q.includes('integral'))
      return `**Calculus Overview**\n\n**Derivatives** measure the rate of change of a function.\n• If f(x) = x², then f'(x) = 2x\n\n**Integrals** measure the area under a curve.\n• ∫x² dx = x³/3 + C\n\nTip: Think of derivatives as "how fast something is changing" and integrals as "how much has accumulated."`;
    if (q.includes('world war') || q.includes('ww2') || q.includes('wwii'))
      return `**World War II (1939–1945)**\n\n• **Cause:** German invasion of Poland, September 1, 1939\n• **Allied Powers:** USA, UK, Soviet Union, France\n• **Axis Powers:** Germany, Italy, Japan\n• **Key Events:** D-Day (June 6, 1944), Holocaust, atomic bombs on Japan\n• **End:** Germany surrendered May 8, 1945; Japan September 2, 1945`;
    if (q.includes('algorithm') || q.includes('programming') || q.includes('code') || q.includes('python'))
      return `**Algorithms in Computer Science**\n\nAn algorithm is a step-by-step set of instructions to solve a problem.\n\n**Big O Notation:**\n• O(1) – Constant time\n• O(log n) – Logarithmic\n• O(n) – Linear\n• O(n²) – Quadratic\n\nTip: Always ask — "Can I solve this in fewer steps?"`;
    if (q.includes('hubungan internasional') || q.includes('international relation') || q.includes('diplomasi') || q.includes('diplomacy'))
      return `**Hubungan Internasional (International Relations)**\n\nStudi tentang interaksi antar negara dan aktor-aktor global.\n\n**Teori Utama:**\n• **Realisme** — Negara mengutamakan kepentingan nasional dan kekuasaan\n• **Liberalisme** — Kerjasama melalui institusi seperti PBB dan WTO\n• **Konstruktivisme** — Perilaku negara dibentuk oleh norma dan identitas\n\n**Konsep Penting:**\n• Kedaulatan negara, Balance of Power\n• Organisasi internasional: PBB, NATO, ASEAN\n\n**Isu Global:** perubahan iklim, terorisme, perdagangan bebas`;
    if (q.includes('ekonomi') || q.includes('economics') || q.includes('supply') || q.includes('demand') || q.includes('inflasi') || q.includes('inflation'))
      return `**Ekonomi (Economics)**\n\nIlmu yang mempelajari pengambilan keputusan tentang sumber daya yang terbatas.\n\n**Dua Cabang Utama:**\n• **Mikroekonomi** — Perilaku individu dan perusahaan\n• **Makroekonomi** — Perekonomian secara keseluruhan\n\n**Konsep Dasar:**\n• **Hukum Permintaan:** Harga naik → permintaan turun\n• **Hukum Penawaran:** Harga naik → penawaran naik\n• **Inflasi:** Kenaikan harga secara umum\n• **GDP:** Total nilai barang & jasa yang diproduksi suatu negara`;
    if (q.includes('sosiologi') || q.includes('sociology') || q.includes('masyarakat') || q.includes('society') || q.includes('sosial'))
      return `**Sosiologi (Sociology)**\n\nIlmu yang mempelajari perilaku manusia dalam masyarakat.\n\n**Tokoh Penting:**\n• **Emile Durkheim** — Solidaritas sosial & anomie\n• **Max Weber** — Tindakan sosial & birokrasi\n• **Karl Marx** — Konflik kelas\n\n**Konsep Utama:**\n• **Sosialisasi** — Belajar norma dari masyarakat\n• **Stratifikasi Sosial** — Pembagian kelas, status, kekuasaan\n• **Institusi Sosial** — Keluarga, pendidikan, agama, pemerintahan`;
    if (q.includes('psikologi') || q.includes('psychology') || q.includes('perilaku') || q.includes('behavior') || q.includes('mental'))
      return `**Psikologi (Psychology)**\n\nIlmu yang mempelajari pikiran, perasaan, dan perilaku manusia.\n\n**Cabang Psikologi:**\n• Klinis, Perkembangan, Sosial, Kognitif\n\n**Teori Terkenal:**\n• **Maslow** — Hierarki Kebutuhan: Fisiologis → Keamanan → Sosial → Harga diri → Aktualisasi diri\n• **Piaget** — Tahap perkembangan intelektual anak\n• **Pavlov** — Classical Conditioning`;
    if (q.includes('biologi') || q.includes('biology') || q.includes('sel') || q.includes('cell') || q.includes('dna') || q.includes('genetika') || q.includes('genetics'))
      return `**Biologi (Biology)**\n\nIlmu yang mempelajari kehidupan dan organisme hidup.\n\n**Tingkatan Kehidupan:**\nSel → Jaringan → Organ → Sistem Organ → Organisme → Populasi → Ekosistem\n\n**Konsep Dasar:**\n• **DNA** — Molekul pembawa informasi genetik\n• **Mitosis** — Pembelahan sel untuk pertumbuhan\n• **Meiosis** — Pembelahan sel untuk reproduksi\n• **Evolusi** — Perubahan spesies dari generasi ke generasi (Darwin)`;
    if (q.includes('sejarah') || q.includes('history') || q.includes('kemerdekaan') || q.includes('independence') || q.includes('revolusi') || q.includes('revolution'))
      return `**Sejarah (History)**\n\nIlmu yang mempelajari peristiwa masa lalu.\n\n**Peristiwa Penting:**\n• **Kemerdekaan Indonesia (17 Agustus 1945)** — Proklamasi Soekarno & Hatta\n• **Revolusi Prancis (1789)** — Melahirkan ide kebebasan dan persamaan\n• **Revolusi Industri (abad 18-19)** — Peralihan ke produksi mesin\n• **Perang Dingin (1947–1991)** — USA (kapitalisme) vs Uni Soviet (komunisme)\n\n**Metode Sejarah:** Heuristik → Verifikasi → Interpretasi → Historiografi`;
    return `**Pertanyaan bagus!** 📖\n\nSaya sedang berjalan dalam Demo Mode. Untuk pertanyaan tentang: **"${question}"**\n\nCoba tanyakan topik berikut:\n• Newton / Fisika\n• Fotosintesis / Biologi\n• Kalkulus / Matematika\n• Perang Dunia / Sejarah\n• Algoritma / Programming\n• Hubungan Internasional\n• Ekonomi / Supply & Demand\n• Sosiologi / Masyarakat\n• Psikologi / Perilaku\n• Kemerdekaan Indonesia`;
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
  document.getElementById('sidebar').classList.remove('open');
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
  const label = isLiveMode ? 'Live Mode 🟢' : 'Demo Mode';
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
    appendMessage('Sorry, something went wrong. Please try again.', 'bot');
  } finally {
    hideLoading();
  }
}

// ===== SUMMARIZE FEATURE =====
async function runSummarize() {
  const text = document.getElementById('summarizeInput').value.trim();
  if (!text) { alert('Please paste some text to summarize.'); return; }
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
    alert('Something went wrong. Please try again.');
  } finally {
    hideLoading();
  }
}

// ===== QUIZ FEATURE =====
async function runQuiz() {
  const topic   = document.getElementById('quizTopic').value.trim();
  const subject = document.getElementById('quizSubject').value;
  const count   = parseInt(document.getElementById('quizCount').value, 10);
  if (!topic) { alert('Please enter a topic to generate questions.'); return; }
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
          <summary style="cursor:pointer;color:#2563EB;font-size:.85rem;">Show suggested answer</summary>
          <p style="margin-top:6px;color:#374151;">${q.a}</p>
        </details>
      </div>`).join('');
    document.getElementById('quizResult').classList.remove('hidden');
  } catch (err) {
    alert('Something went wrong. Please try again.');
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
    alert('Something went wrong. Please try again.');
  } finally {
    hideLoading();
  }
}

// ===== UTILITY =====
function fakeDelay(ms) { return new Promise(r => setTimeout(r, ms)); }

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', e => {
      e.preventDefault();
      navigate(item.dataset.page);
    });
  });
  document.querySelectorAll('.feature-card').forEach(card => {
    card.addEventListener('click', () => navigate(card.dataset.target));
  });
  document.getElementById('hamburger').addEventListener('click', () => {
    document.getElementById('sidebar').classList.toggle('open');
  });
  document.getElementById('chatSend').addEventListener('click', sendChat);
  document.getElementById('chatInput').addEventListener('keydown', e => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendChat(); }
  });
  document.getElementById('summarizeBtn').addEventListener('click', runSummarize);
  document.getElementById('quizBtn').addEventListener('click', runQuiz);
  document.getElementById('tipsBtn').addEventListener('click', runTips);
  checkMode();
});
