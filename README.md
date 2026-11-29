# Vani

Vani is a dependency-free, mobile-first browser prototype for a multilingual, voice-first personal assistant. It demonstrates conversation, reminders, message drafts, a sample timetable workflow, and local security warning checks.

## Run locally

From the repository directory, start a static web server:

```sh
python3 -m http.server 8000
```

Open [http://localhost:8000](http://localhost:8000). No package installation or build step is required.

## Prototype boundaries

- Speech recognition and text-to-speech use browser capabilities when available. Tap the microphone to start; the browser may send audio to its own recognition provider. Vani does not save raw audio.
- Conversation text, reminder lists, activity, and message drafts are stored in this browser's local storage. Optional browser notifications work only while the page is open.
- Calendar/timetable and message actions use sample data. Approving the timetable workflow saves a local reminder and an unsent message draft; no external app is connected.
- Automation routines are local templates that you manually review and run; they do not execute in the background.
- Security checks use simple local warning-sign heuristics and cannot guarantee that a message is safe.
- Authentication, a protected backend/database, Sarvam AI, and Wispr Flow are not connected in this prototype. Do not enter sensitive personal information.

This prototype demonstrates interaction flows only and is not suitable for production use.
