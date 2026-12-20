'use strict';
const API_BASE='/api';
let isLiveMode=false;
let chatHistory=[];
const DEMO={
  chat(question){
    const q=question.toLowerCase();
    if(q.includes('newton')||q.includes('force')||q.includes('motion'))
      return `**Newton's Second Law of Motion**\n\nThe law states: **F = ma**\n\n• Heavier object + same force = less acceleration\n• More force + same object = more acceleration\n\n**Example:** A 2 kg ball pushed with 10 N accelerates at 5 m/s².`;
    if(q.includes('photosynthesis')||q.includes('plant')||q.includes('chlorophyll'))
      return `**Photosynthesis**\n\n6CO₂ + 6H₂O + light → C₆H₁₂O₆ + 6O₂\n\n• Occurs in the **chloroplasts**\n• Produces **glucose** and **oxygen**\n• Needs: CO₂, water, sunlight`;
    if(q.includes('calculus')||q.includes('derivative')||q.includes('integral'))
      return `**Calculus**\n\n**Derivatives** = rate of change\n• f(x) = x² → f'(x) = 2x\n\n**Integrals** = area under curve\n• ∫x² dx = x³/3 + C`;
    if(q.includes('world war')||q.includes('ww2')||q.includes('wwii'))
      return `**World War II (1939–1945)**\n\n• Started: German invasion of Poland\n• Allies: USA, UK, Soviet Union\n• Axis: Germany, Italy, Japan\n• Ended: Germany May 8, Japan Sep 2, 1945`;
    if(q.includes('algorithm')||q.includes('programming')||q.includes('code')||q.includes('python'))
      return `**Algorithms**\n\nStep-by-step instructions to solve a problem.\n\n**Big O:** O(1) → O(log n) → O(n) → O(n²)`;
    if(q.includes('hubungan internasional')||q.includes('international relation')||q.includes('diplomasi')||q.includes('diplomacy'))
      return `**Hubungan Internasional**\n\n**Teori Utama:**\n• Realisme — kepentingan nasional\n• Liberalisme — kerjasama via PBB/WTO\n• Konstruktivisme — norma & identitas\n\n**Organisasi:** PBB, NATO, ASEAN`;
    if(q.includes('ekonomi')||q.includes('economics')||q.includes('supply')||q.includes('demand')||q.includes('inflasi'))
      return `**Ekonomi**\n\n• Mikro — perilaku individu & perusahaan\n• Makro — GDP, inflasi, pengangguran\n\n• Harga naik → permintaan turun\n• Harga naik → penawaran naik`;
    if(q.includes('sosiologi')||q.includes('sociology')||q.includes('masyarakat')||q.includes('sosial'))
      return `**Sosiologi**\n\n**Tokoh:** Durkheim, Weber, Marx\n\n• Sosialisasi — belajar norma\n• Stratifikasi — kelas sosial\n• Institusi — keluarga, pendidikan, agama`;
    if(q.includes('psikologi')||q.includes('psychology')||q.includes('perilaku')||q.includes('mental'))
      return `**Psikologi**\n\n• Maslow — Hierarki Kebutuhan\n• Piaget — Perkembangan Kognitif\n• Pavlov — Classical Conditioning`;
    if(q.includes('biologi')||q.includes('biology')||q.includes('sel')||q.includes('dna')||q.includes('genetika'))
      return `**Biologi**\n\nSel → Jaringan → Organ → Sistem → Organisme\n\n• DNA — informasi genetik\n• Mitosis — pertumbuhan sel\n• Meiosis — reproduksi\n• Evolusi — perubahan spesies (Darwin)`;
    if(q.includes('sejarah')||q.includes('history')||q.includes('kemerdekaan')||q.includes('revolusi'))
      return `**Sejarah**\n\n• Kemerdekaan Indonesia: 17 Agustus 1945\n• Revolusi Prancis: 1789\n• Revolusi Industri: abad 18-19\n• Perang Dingin: 1947–1991`;
    return `**Pertanyaan bagus!** 📖\n\nDemo Mode aktif. Coba tanyakan:\n• Newton / Fisika\n• Fotosynthesis / Biologi\n• Kalkulus / Matematika\n• Perang Dunia\n• Hubungan Internasional\n• Ekonomi\n• Sosiologi\n• Psikologi\n• Kemerdekaan Indonesia`;
  },
  summarize(text){
    const s=text.split(/[.!?]+/).map(x=>x.trim()).filter(x=>x.length>20);
    const n=Math.min(5,Math.ceil(s.length*0.3)||3);
    if(s.length===0)return['Text too short — please paste at least a paragraph.'];
    return s.slice(0,n);
  },
  quiz(topic,subject,count){
    const g=[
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
    const base={
      visual:['Create mind maps to connect ideas.','Use color-coding per subject.','Draw diagrams and flowcharts.','Watch educational videos.','Use flashcards with images.'],
      auditory:['Record yourself and play it back.','Study with a partner out loud.','Use text-to-speech tools.','Join a study group.','Create rhymes for key terms.'],
      'reading/writing':['Rewrite notes in your own words.','Write a one-page chapter summary.','Make a glossary of key terms.','Answer past exam questions in writing.','Keep a daily study journal.'],
      kinesthetic:['Practice problems — do, not just read.','Build models for abstract ideas.','Take breaks every 25 min (Pomodoro).','Teach concepts to a friend.','Use simulations and apps.'],
    };
    const tips=[...(base[style]||base['reading/writing'])];
    if(challenge){
      const c=challenge.toLowerCase();
      if(c.includes('forget')||c.includes('memory'))tips.unshift('Use spaced repetition: review after 1 day, 3 days, 1 week, 1 month.');
      else if(c.includes('focus')||c.includes('distract'))tips.unshift('Try Pomodoro: 25 min focused study + 5 min break.');
      else if(c.includes('exam')||c.includes('anxiety')||c.includes('stress'))tips.unshift('Practice under exam conditions with timed past papers.');
      else if(c.includes('time')||c.includes('procrastin'))tips.unshift('Break study into 25-min blocks and schedule them in your calendar.');
    }
    return tips.slice(0,5);
  }
};
function navigate(id){
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(a=>a.classList.remove('active'));
  const pg=document.getElementById('page-'+id);
  if(pg)pg.classList.add('active');
  const nav=document.querySelector(`.nav-item[data-page="${id}"]`);
  if(nav)nav.classList.add('active');
  document.getElementById('sidebar').classList.remove('open');
  window.scrollTo(0,0);
}
function showLoading(){document.getElementById('loadingOverlay').classList.remove('hidden')}
function hideLoading(){document.getElementById('loadingOverlay').classList.add('hidden')}
async function callAPI(ep,body){
  const r=await fetch(API_BASE+ep,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
  if(!r.ok)throw new Error('Server error '+r.status);
  return r.json();
}
async function checkMode(){
  try{const d=await callAPI('/health',{});isLiveMode=d.liveMode===true;}catch{isLiveMode=false;}
  const label=isLiveMode?'Live Mode 🟢':'Demo Mode';
  ['modeBadge','modeBadgeMobile'].forEach(id=>{
    const el=document.getElementById(id);
    if(!el)return;
    el.textContent=label;
    isLiveMode?el.classList.add('live-mode'):el.classList.remove('live-mode');
  });
}
function appendMessage(text,role){
  const c=document.getElementById('chatMessages');
  const w=document.createElement('div');
  w.className=`message ${role==='user'?'user-message':'bot-message'}`;
  const b=document.createElement('div');
  b.className='message-bubble';
  b.innerHTML=text.replace(/\*\*(.*?)\*\*/g,'<strong>$1</strong>').replace(/\n/g,'<br/>');
  w.appendChild(b);c.appendChild(w);c.scrollTop=c.scrollHeight;
}
async function sendChat(){
  const inp=document.getElementById('chatInput');
  const q=inp.value.trim();if(!q)return;
  inp.value='';appendMessage(q,'user');chatHistory.push({role:'user',content:q});
  showLoading();
  try{
    let ans;
    if(isLiveMode){const d=await callAPI('/chat',{messages:chatHistory});ans=d.answer;}
    else{await new Promise(r=>setTimeout(r,600));ans=DEMO.chat(q);}
    chatHistory.push({role:'assistant',content:ans});appendMessage(ans,'bot');
  }catch{appendMessage('Sorry, something went wrong.','bot');}
  finally{hideLoading();}
}
async function runSummarize(){
  const t=document.getElementById('summarizeInput').value.trim();
  if(!t){alert('Please paste some text.');return;}
  showLoading();
  try{
    let pts;
    if(isLiveMode){const d=await callAPI('/summarize',{text:t});pts=d.points;}
    else{await new Promise(r=>setTimeout(r,700));pts=DEMO.summarize(t);}
    document.getElementById('summarizeOutput').innerHTML='<ul>'+pts.map(p=>`<li>${p}</li>`).join('')+'</ul>';
    document.getElementById('summarizeResult').classList.remove('hidden');
  }catch{alert('Something went wrong.');}
  finally{hideLoading();}
}
async function runQuiz(){
  const topic=document.getElementById('quizTopic').value.trim();
  const subject=document.getElementById('quizSubject').value;
  const count=parseInt(document.getElementById('quizCount').value,10);
  if(!topic){alert('Please enter a topic.');return;}
  showLoading();
  try{
    let qs;
    if(isLiveMode){const d=await callAPI('/quiz',{topic,subject,count});qs=d.questions;}
    else{await new Promise(r=>setTimeout(r,800));qs=DEMO.quiz(topic,subject,count);}
    document.getElementById('quizOutput').innerHTML=qs.map((q,i)=>`
      <div class="quiz-item"><strong>Q${i+1}. ${q.q}</strong>
      <details style="margin-top:8px;"><summary style="cursor:pointer;color:#2563EB;font-size:.85rem;">Show answer</summary>
      <p style="margin-top:6px;color:#374151;">${q.a}</p></details></div>`).join('');
    document.getElementById('quizResult').classList.remove('hidden');
  }catch{alert('Something went wrong.');}
  finally{hideLoading();}
}
async function runTips(){
  const challenge=document.getElementById('tipsChallenge').value.trim();
  const style=document.getElementById('tipsStyle').value;
  showLoading();
  try{
    let tips;
    if(isLiveMode){const d=await callAPI('/tips',{challenge,style});tips=d.tips;}
    else{await new Promise(r=>setTimeout(r,600));tips=DEMO.tips(challenge,style);}
    document.getElementById('tipsOutput').innerHTML=tips.map((t,i)=>`
      <div class="tip-item"><div class="tip-num">${i+1}</div><div>${t}</div></div>`).join('');
    document.getElementById('tipsResult').classList.remove('hidden');
  }catch{alert('Something went wrong.');}
  finally{hideLoading();}
}
document.addEventListener('DOMContentLoaded',()=>{
  document.querySelectorAll('.nav-item').forEach(item=>{
    item.addEventListener('click',e=>{e.preventDefault();navigate(item.dataset.page);});
  });
  document.querySelectorAll('.feature-card').forEach(card=>{
    card.addEventListener('click',()=>navigate(card.dataset.target));
  });
  document.getElementById('hamburger').addEventListener('click',()=>{
    document.getElementById('sidebar').classList.toggle('open');
  });
  document.getElementById('chatSend').addEventListener('click',sendChat);
  document.getElementById('chatInput').addEventListener('keydown',e=>{
    if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();sendChat();}
  });
  document.getElementById('summarizeBtn').addEventListener('click',runSummarize);
  document.getElementById('quizBtn').addEventListener('click',runQuiz);
  document.getElementById('tipsBtn').addEventListener('click',runTips);
  checkMode();
});
