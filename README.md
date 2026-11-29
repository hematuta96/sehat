# SehatSathi – Your Voice-First Healthcare Companion

SehatSathi is a mobile-first, accessible web application designed to help rural residents, elderly people, and people with limited digital literacy access basic healthcare guidance, explore sample health facilities, save demo appointment requests, and manage medicine reminders in **English**, **Telugu (`తెలుగు`)**, and **Hindi (`हिन्दी`)**.

## Key Features

- **Welcome Screen**: Clear language selection (English, Telugu, Hindi), large-text accessibility controls, and a prominent Start button.
- **Voice & Text Assistant**:
  - Uses browser Web Speech API (`SpeechRecognition`) for voice input in `en-IN`, `te-IN`, and `hi-IN` where supported, with a clear fallback message if unsupported.
  - Displays recognized speech in an editable text box before sending.
  - Uses browser `speechSynthesis` to read responses aloud with a **Replay Response** button.
  - Includes a rules-based multilingual healthcare guide that works **with zero API keys**, plus optional server-side Gemini support (`gemini-4-hydrogen`) when `GEMINI_API_KEY` is configured.
- **Emergency Safety**: Always-visible warning for severe symptoms (chest pain, serious breathing difficulty, unconsciousness, signs of stroke) directing users in India to call **112** immediately without asking delaying follow-up questions.
- **Sample Healthcare Facilities**: Clearly labelled sample/demo facility directory with area filtering and permission-prompted browser geolocation.
- **Demo Appointment Requests**: Simple local booking request form saved in `localStorage`, clearly marked as a demo request and not a confirmed hospital booking.
- **Medicine Reminders**: Add, edit, delete, mark taken today, and listen to reminders stored in `localStorage`, with a clear notice that browser reminders may not fire when the app is closed.
- **Accessibility & Privacy**: Large-text controls (`Standard`, `Large`, `Extra Large`), explicit permission prompts before microphone or location access, and a privacy notice with local data clearing.

## Running Locally

### Prerequisites
- Node.js 20 or newer

### 1. Install dependencies
```bash
npm install
```

### 2. Run the application (works without any API key)
```bash
npm run dev
```
Open `http://localhost:3000` in your browser. The application loads and runs completely using the built-in rules-based healthcare companion and browser storage—no `.env` file or API key is required.

### 3. Optional: Run frontend-only without Express
If you want to run only the Vite frontend (purely static client mode):
```bash
npx vite --port=3000
```

### 4. Optional: Enable Gemini AI responses
If you want the assistant to use Gemini when online, create a `.env` file in the project root:
```env
GEMINI_API_KEY="your_gemini_api_key_here"
```
Then restart `npm run dev`. Never place API keys in client-side code; `server.ts` reads `GEMINI_API_KEY` on the server only.

### 5. Build for production
```bash
npm run build
```
