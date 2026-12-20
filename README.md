# StudyMate AI — Personal Study Assistant

A modern, responsive web application that helps university students study more effectively using AI-powered tools.

## Features

| Feature | Description |
|---|---|
| 💬 **AI Study Chat** | Ask academic questions and get clear explanations |
| 📝 **Summarizer** | Paste lecture notes and extract key bullet points |
| ❓ **Practice Questions** | Generate custom quiz questions for any topic |
| 💡 **Study Tips** | Get personalized study strategies based on your learning style |

---

## Quick Start (Windows 11)

### Step 1 — Install Node.js

1. Go to **https://nodejs.org**
2. Download the **LTS (Long Term Support)** version
3. Run the installer and follow the prompts (keep all defaults)
4. Open a **new** PowerShell window and verify:
   ```
   node --version    # should print v18 or higher
   npm --version     # should print 9 or higher
   ```

### Step 2 — Open the project folder

Open PowerShell and navigate to where the project is saved:

```powershell
cd "C:\Users\Rizkitori\.bob\studymate-ai"
```

### Step 3 — Install dependencies

```powershell
npm install
```

This downloads Express and other packages into a `node_modules` folder.

### Step 4 — Set up environment (optional — for Live Mode)

The app works out-of-the-box in **Demo Mode** with no API key needed.

To use **real AI responses** (Live Mode):

1. Copy the template file and rename it:
   ```powershell
   Copy-Item env.example .env
   ```
2. Open `.env` in Notepad:
   ```powershell
   notepad .env
   ```
3. Replace the empty value with your OpenAI API key:
   ```
   OPENAI_API_KEY=sk-your-key-here
   ```
4. Save and close Notepad.

> Get a free API key at **https://platform.openai.com/api-keys**

### Step 5 — Run the application

```powershell
npm start
```

You should see:
```
🎓 StudyMate AI starting…
   Mode : 🟡 Demo (no API key found)
   Port : 3000

✅ Server running → http://localhost:3000
```

### Step 6 — Open in your browser

Go to: **http://localhost:3000**

---

## Demo Mode vs Live Mode

| | Demo Mode | Live Mode |
|---|---|---|
| **Setup** | No configuration needed | Requires OpenAI API key |
| **Responses** | Pre-written example answers | Real AI-generated responses |
| **Badge** | 🟡 "Demo Mode" shown in sidebar | 🟢 "Live Mode" shown in sidebar |
| **Cost** | Free | Charged per API request |

---

## Project Structure

```
studymate-ai/
├── server.js          # Backend server (Express)
├── package.json       # Project metadata & dependencies
├── env.example        # Template for the .env file
└── public/
    ├── index.html     # App shell with all 4 feature sections
    ├── style.css      # Responsive blue/white design
    └── app.js         # Frontend logic, navigation, API calls
```

### How the security model works

```
Browser (app.js)  →  Your Server (server.js)  →  OpenAI API
                        ↑
                   API key lives here ONLY
                   Never sent to the browser
```

---

## Development Mode (auto-restart on file save)

```powershell
npm run dev
```

This uses `nodemon` to automatically restart the server whenever you edit `server.js`.

---

## Stopping the server

Press `Ctrl + C` in the PowerShell window.

---

## Troubleshooting

| Problem | Solution |
|---|---|
| `npm is not recognized` | Node.js is not installed — go to Step 1 |
| Port 3000 already in use | Change `PORT=3001` in your `.env` file |
| Blank page in browser | Make sure the server is running, check PowerShell for errors |
| API calls fail in Live Mode | Double-check your API key in `.env` starts with `sk-` |

---

## Technology Stack

- **Node.js + Express** — backend server and API proxy
- **HTML5 + CSS3 + Vanilla JS** — no framework, easy to read and modify
- **OpenAI API (gpt-4o-mini)** — optional, for real AI responses
- **dotenv** — loads `.env` variables safely on the server
- **node-fetch** — makes HTTP requests from Node.js to OpenAI
