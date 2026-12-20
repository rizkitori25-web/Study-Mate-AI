// ============================================================
//  StudyMate AI — server.js
//  Express backend: serves static files + proxies OpenAI calls
//  API key is NEVER sent to the browser — it stays here only.
// ============================================================

'use strict';

const express = require('express');
const path    = require('path');
require('dotenv').config();

const app  = express();
const PORT = process.env.PORT || 3000;

// ── Middleware ──────────────────────────────────────────────
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// ── Detect live mode ────────────────────────────────────────
const OPENAI_KEY = process.env.OPENAI_API_KEY || '';
const LIVE_MODE  = OPENAI_KEY.startsWith('sk-');

console.log(`\n🎓 StudyMate AI starting…`);
console.log(`   Mode : ${LIVE_MODE ? '🟢 Live (OpenAI connected)' : '🟡 Demo (no API key found)'}`);
console.log(`   Port : ${PORT}\n`);

// ── Health check (frontend reads this to show mode badge) ───
app.post('/api/health', (_req, res) => {
  res.json({ ok: true, liveMode: LIVE_MODE });
});

// ── OpenAI helper ───────────────────────────────────────────
async function openAIChat(messages, systemPrompt) {
  const { default: fetch } = await import('node-fetch');
  const payload = {
    model: 'gpt-4o-mini',
    messages: [{ role: 'system', content: systemPrompt }, ...messages],
    max_tokens: 600,
    temperature: 0.7,
  };
  const res = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${OPENAI_KEY}`,
    },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const err = await res.text();
    throw new Error(`OpenAI error ${res.status}: ${err}`);
  }
  const data = await res.json();
  return data.choices[0].message.content.trim();
}

// ── Route: AI Study Chat ─────────────────────────────────────
app.post('/api/chat', async (req, res) => {
  if (!LIVE_MODE) return res.status(503).json({ error: 'Demo mode — no API key configured.' });
  try {
    const { messages } = req.body;
    const system = `You are StudyMate AI, a friendly and knowledgeable academic assistant for university students.
Explain concepts clearly and step-by-step. Use simple language. When helpful, use bullet points or numbered lists.
Keep answers focused and under 400 words unless more detail is genuinely needed.`;
    const answer = await openAIChat(messages, system);
    res.json({ answer });
  } catch (err) {
    console.error('Chat error:', err.message);
    res.status(500).json({ error: 'Failed to get response from AI.' });
  }
});

// ── Route: Summarizer ────────────────────────────────────────
app.post('/api/summarize', async (req, res) => {
  if (!LIVE_MODE) return res.status(503).json({ error: 'Demo mode.' });
  try {
    const { text } = req.body;
    const system = `You are a study assistant. Summarize the given text into 5 concise bullet-point key points that a student can quickly review. 
Return ONLY a JSON array of strings, e.g. ["Point 1", "Point 2", ...]`;
    const raw = await openAIChat([{ role: 'user', content: text }], system);
    // Parse JSON safely
    const match = raw.match(/\[[\s\S]*\]/);
    const points = match ? JSON.parse(match[0]) : [raw];
    res.json({ points });
  } catch (err) {
    console.error('Summarize error:', err.message);
    res.status(500).json({ error: 'Failed to summarize.' });
  }
});

// ── Route: Practice Questions ────────────────────────────────
app.post('/api/quiz', async (req, res) => {
  if (!LIVE_MODE) return res.status(503).json({ error: 'Demo mode.' });
  try {
    const { topic, subject, count } = req.body;
    const system = `You are a university exam writer. Generate exactly ${count} practice questions about "${topic}" in the subject area "${subject}".
Return ONLY a JSON array of objects with "q" (question) and "a" (suggested answer), e.g. [{"q":"...","a":"..."}, ...]`;
    const raw = await openAIChat([{ role: 'user', content: `Topic: ${topic}, Subject: ${subject}` }], system);
    const match = raw.match(/\[[\s\S]*\]/);
    const questions = match ? JSON.parse(match[0]) : [{ q: raw, a: 'See your textbook for details.' }];
    res.json({ questions });
  } catch (err) {
    console.error('Quiz error:', err.message);
    res.status(500).json({ error: 'Failed to generate questions.' });
  }
});

// ── Route: Study Tips ────────────────────────────────────────
app.post('/api/tips', async (req, res) => {
  if (!LIVE_MODE) return res.status(503).json({ error: 'Demo mode.' });
  try {
    const { challenge, style } = req.body;
    const system = `You are a study coach for university students. 
Given the student's challenge: "${challenge || 'general studying'}" and their learning style: "${style}", provide exactly 5 practical, specific study tips.
Return ONLY a JSON array of 5 strings, e.g. ["Tip 1", "Tip 2", ...]`;
    const raw = await openAIChat([{ role: 'user', content: `Challenge: ${challenge}, Style: ${style}` }], system);
    const match = raw.match(/\[[\s\S]*\]/);
    const tips = match ? JSON.parse(match[0]) : [raw];
    res.json({ tips });
  } catch (err) {
    console.error('Tips error:', err.message);
    res.status(500).json({ error: 'Failed to generate tips.' });
  }
});

// ── Start ────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`✅ Server running → http://localhost:${PORT}`);
  console.log(`   Open your browser and go to: http://localhost:${PORT}\n`);
});
