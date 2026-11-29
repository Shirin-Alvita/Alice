(() => {
  'use strict';

  const STORAGE_KEY = 'vani-demo-state-v1';
  const languages = {
    'en-IN': 'English',
    'te-IN': 'తెలుగు',
    'hi-IN': 'हिन्दी',
    'ta-IN': 'தமிழ்',
    'kn-IN': 'ಕನ್ನಡ',
    'bn-IN': 'বাংলা'
  };
  const replies = {
    'en-IN': { askTime: 'What time should I remind you?', saved: 'All set — I saved your reminder on this device.', updated: 'All set — I updated that reminder on this device.', unclear: 'I’m not quite sure what you’d like me to do yet. Try setting a reminder, drafting a message, or checking a suspicious note.', switched: 'Of course — I’ll use English for voice input now. You can switch again whenever you like.', proposed: (title, date, time) => `I can remind you to ${title} ${date} at ${time}. Please check the details before I save it.`, move: (title, time) => `I can move “${title}” to ${time}. Please check the change before I save it.` },
    'te-IN': { askTime: 'ఏ సమయంలో గుర్తు చేయాలి?', saved: 'సరే — మీ రిమైండర్‌ను ఈ పరికరంలో సేవ్ చేశాను.', updated: 'సరే — మీ రిమైండర్‌ను ఈ పరికరంలో అప్‌డేట్ చేశాను.', unclear: 'మీరు ఏమి చేయమంటున్నారో నాకు స్పష్టంగా అర్థం కాలేదు. రిమైండర్ సెట్ చేయడం లేదా సందేశం డ్రాఫ్ట్ చేయడం ప్రయత్నించండి.', switched: 'సరే — ఇప్పుడు వాయిస్ ఇన్‌పుట్ కోసం తెలుగును ఉపయోగిస్తాను. ఎప్పుడైనా భాషను మార్చవచ్చు.', proposed: (title, date, time) => `${date} ${time}కి “${title}” గుర్తు చేయగలను. సేవ్ చేసే ముందు వివరాలు చూడండి.`, move: (title, time) => `“${title}” రిమైండర్‌ను ${time}కి మార్చగలను. సేవ్ చేసే ముందు మార్పును చూడండి.` },
    'hi-IN': { askTime: 'मैं आपको किस समय याद दिलाऊँ?', saved: 'हो गया — आपका रिमाइंडर इस डिवाइस पर सेव कर दिया है।', updated: 'हो गया — आपका रिमाइंडर इस डिवाइस पर अपडेट कर दिया है।', unclear: 'मुझे ठीक से समझ नहीं आया कि आप क्या करना चाहते हैं। रिमाइंडर सेट करने या संदेश का ड्राफ़्ट बनाने की कोशिश करें।', switched: 'ज़रूर — अब मैं वॉइस इनपुट के लिए हिंदी इस्तेमाल करूँगी। आप कभी भी भाषा बदल सकते हैं।', proposed: (title, date, time) => `मैं ${date} ${time} बजे “${title}” के लिए याद दिला सकती हूँ। सेव करने से पहले विवरण देख लें।`, move: (title, time) => `मैं “${title}” का रिमाइंडर ${time} बजे कर सकती हूँ। सेव करने से पहले बदलाव देख लें।` },
    'ta-IN': { askTime: 'எந்த நேரத்தில் நினைவூட்ட வேண்டும்?', saved: 'சரி — உங்கள் நினைவூட்டலை இந்தச் சாதனத்தில் சேமித்துவிட்டேன்.', updated: 'சரி — உங்கள் நினைவூட்டலை இந்தச் சாதனத்தில் புதுப்பித்துவிட்டேன்.', unclear: 'நீங்கள் என்ன செய்ய விரும்புகிறீர்கள் என்பது தெளிவாகப் புரியவில்லை. நினைவூட்டல் அமைக்கவும் அல்லது செய்தி வரைவை உருவாக்கவும் முயற்சிக்கவும்.', switched: 'சரி — இனி குரல் உள்ளீட்டிற்கு தமிழைப் பயன்படுத்துவேன். எப்போது வேண்டுமானாலும் மொழியை மாற்றலாம்.', proposed: (title, date, time) => `${date} ${time} மணிக்கு “${title}” என்பதை நினைவூட்டலாம். சேமிப்பதற்கு முன் விவரங்களைச் சரிபார்க்கவும்.`, move: (title, time) => `“${title}” நினைவூட்டலை ${time} மணிக்கு மாற்றலாம். சேமிப்பதற்கு முன் மாற்றத்தைச் சரிபார்க்கவும்.` },
    'kn-IN': { askTime: 'ಯಾವ ಸಮಯಕ್ಕೆ ನಿಮಗೆ ನೆನಪಿಸಲಿ?', saved: 'ಆಯಿತು — ನಿಮ್ಮ ಜ್ಞಾಪನೆಯನ್ನು ಈ ಸಾಧನದಲ್ಲಿ ಉಳಿಸಿದ್ದೇನೆ.', updated: 'ಆಯಿತು — ನಿಮ್ಮ ಜ್ಞಾಪನೆಯನ್ನು ಈ ಸಾಧನದಲ್ಲಿ ನವೀಕರಿಸಿದ್ದೇನೆ.', unclear: 'ನೀವು ಏನು ಮಾಡಬೇಕೆಂದು ಬಯಸುತ್ತೀರಿ ಎಂಬುದು ಸ್ಪಷ್ಟವಾಗಿಲ್ಲ. ಜ್ಞಾಪನೆ ಹೊಂದಿಸಲು ಅಥವಾ ಸಂದೇಶದ ಕರಡು ರಚಿಸಲು ಪ್ರಯತ್ನಿಸಿ.', switched: 'ಸರಿ — ಈಗ ಧ್ವನಿ ಇನ್‌ಪುಟ್‌ಗೆ ಕನ್ನಡ ಬಳಸುತ್ತೇನೆ. ನೀವು ಯಾವಾಗ ಬೇಕಾದರೂ ಭಾಷೆ ಬದಲಾಯಿಸಬಹುದು.', proposed: (title, date, time) => `${date} ${time}ಕ್ಕೆ “${title}” ಎಂದು ನೆನಪಿಸಬಹುದು. ಉಳಿಸುವ ಮೊದಲು ವಿವರಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.`, move: (title, time) => `“${title}” ಜ್ಞಾಪನೆಯನ್ನು ${time}ಕ್ಕೆ ಬದಲಾಯಿಸಬಹುದು. ಉಳಿಸುವ ಮೊದಲು ಬದಲಾವಣೆಯನ್ನು ಪರಿಶೀಲಿಸಿ.` },
    'bn-IN': { askTime: 'কোন সময় আপনাকে মনে করিয়ে দেব?', saved: 'হয়ে গেছে — আপনার রিমাইন্ডার এই ডিভাইসে সেভ করেছি।', updated: 'হয়ে গেছে — আপনার রিমাইন্ডার এই ডিভাইসে আপডেট করেছি।', unclear: 'আপনি কী করতে চান তা ঠিক বুঝতে পারিনি। রিমাইন্ডার সেট করা বা মেসেজের খসড়া তৈরি করে দেখুন।', switched: 'অবশ্যই — এখন ভয়েস ইনপুটে বাংলা ব্যবহার করব। আপনি যেকোনো সময় ভাষা বদলাতে পারেন।', proposed: (title, date, time) => `${date} ${time} “${title}” মনে করিয়ে দিতে পারি। সেভ করার আগে বিস্তারিত দেখে নিন।`, move: (title, time) => `“${title}” রিমাইন্ডারটি ${time}-এ সরাতে পারি। সেভ করার আগে পরিবর্তন দেখে নিন।` }
  };
  const reply = (key, ...args) => {
    const message = (replies[state.language] || replies['en-IN'])[key];
    return typeof message === 'function' ? message(...args) : message;
  };
  const today = new Date();
  const dateOffset = (days) => {
    const date = new Date();
    date.setDate(date.getDate() + days);
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
  };
  const sampleState = () => ({
    reminders: [
      { id: 'sample-1', title: 'Review project notes', date: dateOffset(0), time: '10:30', repeat: 'Never' },
      { id: 'sample-2', title: 'Call Amma', date: dateOffset(1), time: '18:00', repeat: 'Never' }
    ],
    drafts: [],
    messages: [],
    automations: [],
    activity: [
      { text: 'Vani is ready to help', details: 'Demo session started' },
      { text: 'Sample timetable loaded', details: 'No calendar connected' }
    ],
    language: 'en-IN',
    personality: 'Calm',
    safeMode: true,
    reducedMotion: false,
    lastReminderId: null
  });
  const loadState = () => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (saved && Array.isArray(saved.reminders) && Array.isArray(saved.drafts) && Array.isArray(saved.activity)) {
        return { ...sampleState(), ...saved };
      }
    } catch (error) {
      console.warn('Vani demo data could not be loaded.', error);
    }
    return sampleState();
  };

  let state = loadState();
  let pendingAction = null;
  let pendingReminder = null;
  let deletedReminder = null;
  let toastTimer;
  let recognition = null;
  let listening = false;
  let editingDraftId = null;
  let editingReminderId = null;
  const notificationTimers = new Map();

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[character]);
  const persist = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (error) {
      showToast('I couldn’t save this on your device. Check your browser storage settings.');
    }
  };
  const addActivity = (text, details) => {
    state.activity.unshift({ text, details: details || new Date().toLocaleString() });
    state.activity = state.activity.slice(0, 50);
    persist();
    renderActivity();
  };
  const showToast = (message) => {
    const toast = $('#toast');
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 3300);
  };
  const formatDate = (date) => {
    const parsed = new Date(`${date}T12:00:00`);
    if (date === dateOffset(0)) return 'Today';
    if (date === dateOffset(1)) return 'Tomorrow';
    return parsed.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' });
  };
  const localizedDate = (date) => {
    const labels = {
      'te-IN': ['ఈరోజు', 'రేపు'],
      'hi-IN': ['आज', 'कल'],
      'ta-IN': ['இன்று', 'நாளை'],
      'kn-IN': ['ಇಂದು', 'ನಾಳೆ'],
      'bn-IN': ['আজ', 'আগামীকাল']
    };
    if (date === dateOffset(0)) return labels[state.language]?.[0] || 'today';
    if (date === dateOffset(1)) return labels[state.language]?.[1] || 'tomorrow';
    return formatDate(date);
  };
  const formatTime = (time) => {
    const [hour, minute] = time.split(':').map(Number);
    return new Date(2000, 0, 1, hour, minute).toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' });
  };

  function navigate(viewName) {
    const view = $(`#view-${viewName}`);
    if (!view) return;
    $$('.view').forEach((section) => section.classList.toggle('active', section === view));
    $$('.nav-item[data-view]').forEach((button) => button.classList.toggle('active', button.dataset.view === viewName));
    window.scrollTo({ top: 0, behavior: state.reducedMotion ? 'auto' : 'smooth' });
  }

  function renderReminders() {
    const reminders = [...state.reminders].sort((a, b) => `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`));
    $('#reminder-count').textContent = String(reminders.length);
    const markup = (reminder, index) => `<div class="reminder-row">
      <span class="reminder-clock" aria-hidden="true">${index === 0 ? '◷' : '◴'}</span>
      <span><strong>${escapeHtml(reminder.title)}</strong><small>${formatDate(reminder.date)} · ${formatTime(reminder.time)}${reminder.repeat !== 'Never' ? ` · ${escapeHtml(reminder.repeat)}` : ''}</small></span>
    </div>`;
    $('#home-reminders').innerHTML = reminders.slice(0, 3).map(markup).join('') || '<p class="empty-state">No reminders yet. Add one whenever you like.</p>';
    $('#reminders-list').innerHTML = reminders.map((reminder) => `<article class="reminder-card">
      <span class="reminder-clock" aria-hidden="true">◷</span>
      <div class="reminder-info"><strong>${escapeHtml(reminder.title)}</strong><small>${formatDate(reminder.date)} · ${formatTime(reminder.time)}${reminder.repeat !== 'Never' ? ` · ${escapeHtml(reminder.repeat)}` : ''}</small></div>
      <div class="reminder-menu"><button class="small-action" data-edit-reminder="${escapeHtml(reminder.id)}">Edit</button><button class="small-action destructive" data-delete-reminder="${escapeHtml(reminder.id)}">Delete</button></div>
    </article>`).join('') || '<div class="panel empty-state">Nothing planned just yet. Add a reminder to get started.</div>';
  }

  function renderActivity() {
    const container = $('#activity-list');
    if (!container) return;
    container.innerHTML = state.activity.map((item) => `<div class="activity-row"><span class="activity-bullet" aria-hidden="true"></span><div><strong>${escapeHtml(item.text)}</strong><small>${escapeHtml(item.details)}</small></div></div>`).join('') || '<p class="empty-state">No activity yet.</p>';
  }

  function renderDrafts() {
    const container = $('#saved-drafts');
    if (!state.drafts.length) {
      container.innerHTML = '<p class="empty-state">Your saved drafts will appear here.</p>';
      return;
    }
    container.innerHTML = state.drafts.map((draft) => `<article class="saved-draft"><strong>To: ${escapeHtml(draft.recipient || 'Not specified')} · ${escapeHtml(draft.tone)}</strong><p>${escapeHtml(draft.text)}</p></article>`).join('');
  }

  function renderAutomations() {
    const container = $('#saved-automations');
    if (!container) return;
    if (!state.automations?.length) {
      container.innerHTML = '<p class="empty-state">Save a plan as a routine to run it again.</p>';
      return;
    }
    container.innerHTML = state.automations.map((automation) => `<article class="saved-automation"><div><strong>${escapeHtml(automation.title)}</strong><small>${escapeHtml(automation.summary)}</small></div><button class="small-action" data-run-automation="${escapeHtml(automation.id)}">Review plan</button></article>`).join('');
  }

  function renderConversationHistory() {
    const container = $('#conversation-history');
    if (!container) return;
    container.innerHTML = '';
    const messages = (state.messages || []).slice(-40);
    if (!messages.length) {
      container.innerHTML = '<p class="empty-state">Your conversation will appear here.</p>';
      return;
    }
    messages.forEach((entry) => {
      const message = document.createElement('div');
      message.className = `chat-message ${entry.sender}`;
      if (entry.sender === 'assistant') {
        const content = document.createElement('span');
        content.className = 'chat-content';
        content.textContent = entry.text;
        message.append(content);
      } else {
        message.textContent = entry.text;
      }
      const meta = document.createElement('span');
      meta.className = 'chat-meta';
      meta.textContent = entry.sender === 'user' ? 'You' : 'Vani';
      message.append(meta);
      container.append(message);
    });
  }

  function renderConversationThread() {
    const container = $('#conversation-thread');
    container.replaceChildren();
    (state.messages || []).slice(-40).forEach((entry) => {
      const message = document.createElement('div');
      message.className = `chat-message ${entry.sender}`;
      if (entry.sender === 'assistant') {
        const content = document.createElement('span');
        content.className = 'chat-content';
        content.textContent = entry.text;
        message.append(content);
      } else {
        message.textContent = entry.text;
      }
      container.append(message);
    });
  }

  function addChatMessage(text, sender, meta = '') {
    state.messages = state.messages || [];
    state.messages.push({ text, sender });
    state.messages = state.messages.slice(-100);
    persist();
    renderConversationHistory();
    const message = document.createElement('div');
    message.className = `chat-message ${sender}`;
    if (sender === 'assistant') {
      const content = document.createElement('span');
      content.className = 'chat-content';
      content.textContent = text;
      message.append(content);
    } else {
      message.textContent = text;
    }
    if (meta) {
      const details = document.createElement('span');
      details.className = 'chat-meta';
      details.textContent = meta;
      message.append(details);
    }
    $('#conversation-thread').append(message);
    message.scrollIntoView({ block: 'nearest', behavior: state.reducedMotion ? 'auto' : 'smooth' });
    if (sender === 'assistant') speak(text, message);
  }

  function speak(text, message) {
    if (!('speechSynthesis' in window) || !window.SpeechSynthesisUtterance) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = state.language;
    const styles = { Calm: 0.9, Friendly: 1.03, Professional: 0.94, Energetic: 1.12 };
    utterance.rate = styles[state.personality] || 1;
    utterance.onstart = () => {
      $('#voice-status').textContent = 'Speaking';
      $('#voice-status').classList.remove('error');
    };
    utterance.onboundary = (event) => {
      if (event.name !== 'word' || !message) return;
      const content = $('.chat-content', message);
      if (!content) return;
      const source = content.textContent;
      const start = event.charIndex;
      let wordStart = start;
      while (wordStart < source.length && /\s/.test(source[wordStart])) wordStart += 1;
      let wordEnd = wordStart;
      while (wordEnd < source.length && !/\s/.test(source[wordEnd])) wordEnd += 1;
      const fragment = document.createDocumentFragment();
      fragment.append(document.createTextNode(source.slice(0, wordStart)));
      const highlighted = document.createElement('span');
      highlighted.className = 'word-active';
      highlighted.textContent = source.slice(wordStart, wordEnd);
      fragment.append(highlighted, document.createTextNode(source.slice(wordEnd)));
      content.replaceChildren(fragment);
    };
    utterance.onend = () => { if (!listening) $('#voice-status').textContent = 'Tap to speak'; };
    utterance.onerror = () => { if (!listening) $('#voice-status').textContent = 'Tap to speak'; };
    window.speechSynthesis.speak(utterance);
  }

  function setLanguage(language) {
    if (!languages[language]) return;
    state.language = language;
    persist();
    $('#current-language-label').textContent = languages[language];
    $('#settings-language').value = language;
    $$('.language-option').forEach((button) => button.classList.toggle('selected', button.dataset.language === language));
    if (recognition && listening) recognition.lang = language;
  }

  function setPersonality(personality) {
    state.personality = personality;
    persist();
    $('#settings-personality').value = personality;
    $$('.personality-option').forEach((button) => button.classList.toggle('selected', button.dataset.personality === personality));
    showToast(`${personality} voice selected.`);
  }

  function detectLanguage(text) {
    if (/[\u0c00-\u0c7f]/.test(text)) return 'te-IN';
    if (/[\u0900-\u097f]/.test(text)) return 'hi-IN';
    if (/[\u0b80-\u0bff]/.test(text)) return 'ta-IN';
    if (/[\u0c80-\u0cff]/.test(text)) return 'kn-IN';
    if (/[\u0980-\u09ff]/.test(text)) return 'bn-IN';
    return null;
  }

  function cancelReminderNotification(id) {
    const timer = notificationTimers.get(id);
    if (timer) clearTimeout(timer);
    notificationTimers.delete(id);
  }

  function scheduleReminderNotification(reminder) {
    cancelReminderNotification(reminder.id);
    if (!reminder.notify || !('Notification' in window) || Notification.permission !== 'granted') return;
    const due = new Date(`${reminder.date}T${reminder.time}:00`).getTime();
    const delay = due - Date.now();
    if (!Number.isFinite(due) || delay <= 0) return;
    const timer = setTimeout(() => {
      if (Date.now() < due) {
        scheduleReminderNotification(reminder);
        return;
      }
      new Notification('Vani reminder', { body: reminder.title, tag: reminder.id });
      if (reminder.repeat === 'Daily' || reminder.repeat === 'Weekly') {
        const next = new Date(`${reminder.date}T12:00:00`);
        next.setDate(next.getDate() + (reminder.repeat === 'Daily' ? 1 : 7));
        reminder.date = `${next.getFullYear()}-${String(next.getMonth() + 1).padStart(2, '0')}-${String(next.getDate()).padStart(2, '0')}`;
        persist();
        renderReminders();
        scheduleReminderNotification(reminder);
      } else {
        reminder.notify = false;
        persist();
      }
    }, Math.min(delay, 2147483647));
    notificationTimers.set(reminder.id, timer);
  }

  function parseTime(text) {
    const match = text.match(/\b(?:at\s*)?(\d{1,2})(?::(\d{2}))?\s*(a\.?m\.?|p\.?m\.?)?\b/i);
    if (!match) return null;
    if (!match[2] && !match[3] && !/\bat\b|o'clock/i.test(text) && !pendingReminder) return null;
    let hour = Number(match[1]);
    const minute = Number(match[2] || 0);
    const suffix = (match[3] || '').toLowerCase().replace(/\./g, '');
    if (minute > 59 || hour > 23 || hour === 0 && suffix || hour > 12 && suffix) return null;
    if (suffix === 'pm' && hour < 12) hour += 12;
    if (suffix === 'am' && hour === 12) hour = 0;
    return `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`;
  }

  function parseDate(text) {
    const normalized = text.toLowerCase();
    const days = normalized.match(/\b(in|after)\s+(\d{1,2})\s+days?\b/);
    if (/\btomorrow\b/.test(normalized) || /రేపు|कल|நாளை|ನಾಳೆ|আগামীকাল/.test(text)) return dateOffset(1);
    if (/\btoday\b/.test(normalized) || /ఈరోజు|आज|இன்று|ಇಂದು|আজ/.test(text)) return dateOffset(0);
    if (days) return dateOffset(Number(days[2]));
    const numeric = normalized.match(/\b(20\d{2}-\d{2}-\d{2})\b/);
    if (numeric && !Number.isNaN(Date.parse(numeric[1]))) return numeric[1];
    const time = parseTime(text);
    if (time) {
      const requestedTime = new Date(`${dateOffset(0)}T${time}:00`);
      if (requestedTime.getTime() >= Date.now()) return dateOffset(0);
    }
    return dateOffset(1);
  }

  function normalizedIntent(text) {
    const lower = text.toLowerCase();
    if (/\b(switch|change)\s+to\s+(hindi|telugu|tamil|kannada|bengali|english)\b/.test(lower)) {
      const requested = lower.match(/\b(hindi|telugu|tamil|kannada|bengali|english)\b/)[1];
      const codes = { hindi: 'hi-IN', telugu: 'te-IN', tamil: 'ta-IN', kannada: 'kn-IN', bengali: 'bn-IN', english: 'en-IN' };
      return { kind: 'language', language: codes[requested] };
    }
    if (/\b(timetable|first class|group|tell my group|class tomorrow)\b/.test(lower)) return { kind: 'workflow' };
    if (/\b(check|is this|analy[sz]e|verify|safe)\b/.test(lower) && /\b(link|message|upi|payment|courier|job|offer|parcel|scam)\b/.test(lower)) return { kind: 'security' };
    if (/\b(draft|message|text|whatsapp|tell .+)\b/.test(lower) && !/\b(remind|reminder)\b/.test(lower)) return { kind: 'message' };
    if (/\b(earlier|later|minutes? before|minutes? earlier|change that|make that)\b/.test(lower) && state.lastReminderId) return { kind: 'adjustment' };
    if (/\b(remind|reminder|alarm|notify me)\b|గుర్తు చేయి|గుర్తు|याद दिलाओ|याद दिलाना|நினைவூட்டு|நினைவூட்ட|ನೆನಪಿಸು|ನೆನಪಿಸಿ|মনে করিয়ে দিও|মনে করিয়ে দাও/.test(lower) || pendingReminder) return { kind: 'reminder' };
    return { kind: 'general' };
  }

  function proposeReminder(text, existing = null) {
    const isUpdate = Boolean(existing && state.reminders.some((reminder) => reminder.id === existing.id));
    const time = parseTime(text);
    const title = existing?.title || text
      .replace(/\b(remind me to|remind me|set (?:a )?reminder to|reminder to|please remind me to|at\s+\d{1,2}(?::\d{2})?\s*(?:a\.?m\.?|p\.?m\.?)?)|గుర్తు చేయి|నాకు గుర్తు చేయి|గుర్తు చేయండి|याद दिलाओ|मुझे याद दिलाना|याद दिलाना|நினைவூட்டு|நினைவூட்டுங்கள்|ನೆನಪಿಸು|ನನಗೆ ನೆನಪಿಸಿ|ಮರೆತೇನಾದರೂ ನೆನಪಿಸು|মনে করিয়ে দিও|মনে করিয়ে দাও|मुझे|कल|आज|के लिए|నాకు|రేపు|ఈరోజు|కోసం|నாளை|எனக்கு|இன்று|க்காக|ನನಗೆ|ನಾಳೆ|ಇಂದು|জন্য|আমাকে|আগামীকাল|আজ/ig, '')
      .replace(/\b(tomorrow|today|daily|weekly|every day|every week)\b/ig, '')
      .replace(/\s+/g, ' ').trim() || 'Reminder';
    pendingAction = { kind: 'reminder', item: { id: existing?.id || `reminder-${Date.now()}`, title, date: existing?.date || parseDate(text), time: time || existing?.time || '09:00', repeat: existing?.repeat || 'Never' } };
    pendingReminder = pendingAction.item;
    $('#intent-badge').textContent = isUpdate ? 'Update reminder' : 'Reminder';
    renderInterpretation();
    if (!time && !existing) {
      addChatMessage(reply('askTime'), 'assistant');
      pendingReminder = pendingAction.item;
    } else {
      addChatMessage(isUpdate ? reply('move', existing.title, formatTime(pendingAction.item.time)) : reply('proposed', title, localizedDate(pendingAction.item.date), formatTime(pendingAction.item.time)), 'assistant');
    }
  }

  function renderInterpretation() {
    const card = $('#interpretation-card');
    const details = $('#interpretation-details');
    if (!pendingAction) { card.classList.add('hidden'); return; }
    card.classList.remove('hidden');
    if (pendingAction.kind === 'reminder') {
      const item = pendingAction.item;
      details.innerHTML = `<label>Reminder<input id="proposed-title" value="${escapeHtml(item.title)}" maxlength="120"></label>
        <div class="reminder-fields"><label>Date<input id="proposed-date" type="date" value="${escapeHtml(item.date)}"></label><label>Time<input id="proposed-time" type="time" value="${escapeHtml(item.time)}"></label></div>
        <p>Repeat: <strong>${escapeHtml(item.repeat)}</strong> · Saved on this device only</p>`;
    } else if (pendingAction.kind === 'workflow') {
      details.innerHTML = '<p><strong>1.</strong> Look up your first class in the sample timetable (9:00 AM).</p><p><strong>2.</strong> Save a reminder for 8:30 AM tomorrow.</p><p><strong>3.</strong> Create a message draft for your group. It will not be sent.</p>';
    } else if (pendingAction.kind === 'message') {
      details.innerHTML = `<p><strong>Message draft:</strong> ${escapeHtml(pendingAction.text)}</p><p>Nothing will be sent. Review this draft on the Messages page.</p>`;
    }
  }

  function saveProposedReminder() {
    const item = pendingAction.item;
    item.title = $('#proposed-title').value.trim();
    item.date = $('#proposed-date').value;
    item.time = $('#proposed-time').value;
    if (!item.title || !item.date || !item.time) {
      showToast('Please add a title, date, and time before confirming.');
      return;
    }
    const index = state.reminders.findIndex((reminder) => reminder.id === item.id);
    if (index >= 0) state.reminders[index] = item;
    else state.reminders.push(item);
    state.lastReminderId = item.id;
    pendingAction = null;
    pendingReminder = null;
    renderInterpretation();
    renderReminders();
    persist();
    addActivity(index >= 0 ? 'Reminder updated' : 'Reminder saved', `${item.title} · ${formatDate(item.date)} at ${formatTime(item.time)} · local demo`);
    addChatMessage(reply(index >= 0 ? 'updated' : 'saved'), 'assistant');
  }

  function createWorkflowPlan() {
    pendingAction = { kind: 'workflow', date: dateOffset(1), reminderTime: '08:30', message: 'I may be a little late to class tomorrow. See you soon!' };
    $('#intent-badge').textContent = 'Multi-step plan';
    renderInterpretation();
    addChatMessage('I found a 9:00 AM class in the sample timetable. I can set a reminder for 8:30 AM and prepare a message draft for your group. The timetable is sample data and the message won’t be sent. Please review the plan.', 'assistant');
  }

  function completeWorkflow() {
    const reminder = { id: `reminder-${Date.now()}`, title: 'Leave for first class', date: dateOffset(1), time: '08:30', repeat: 'Never' };
    state.reminders.push(reminder);
    state.lastReminderId = reminder.id;
    state.drafts.unshift({ id: `draft-${Date.now()}`, recipient: 'Class group', tone: 'Friendly', text: 'I may be a little late to class tomorrow. See you soon!' });
    pendingAction = null;
    renderInterpretation();
    renderReminders();
    renderDrafts();
    addActivity('Sample timetable checked', 'First class at 9:00 AM · demo data only');
    addActivity('Reminder saved and message draft created', 'Reminder is local · message was not sent');
    showToast('Reminder saved and message draft created. Nothing was sent.');
    addChatMessage('Done. The reminder is saved on this device and your message is in Drafts. I didn’t send anything.', 'assistant');
  }

  function saveWorkflowAutomation() {
    state.automations = state.automations || [];
    if (state.automations.some((automation) => automation.title === 'Before my first class')) {
      showToast('This routine is already saved.');
      return;
    }
    state.automations.push({
      id: `automation-${Date.now()}`,
      title: 'Before my first class',
      summary: 'Sample timetable · reminder · group message draft'
    });
    persist();
    renderAutomations();
    addActivity('Automation routine saved', 'Before my first class · manual run · local demo');
    showToast('Routine saved. Choose Review plan when you want to run it.');
  }

  function openMessagePage(text = '') {
    navigate('messages');
    if (text) {
      $('#message-request').value = text;
      const recipient = text.match(/\bto\s+([A-Z][\w'-]+)/);
      if (recipient) $('#message-recipient').value = recipient[1];
      makeDraft();
    }
  }

  function makeDraft() {
    const request = $('#message-request').value.trim();
    if (!request) { showToast('Tell me what you would like the message to say.'); $('#message-request').focus(); return; }
    const recipient = $('#message-recipient').value.trim() || 'Not specified';
    const tone = $('#message-tone').value;
    let text = request.replace(/^(please\s+)?(draft|write|compose|send)\s+(a\s+)?(polite\s+|friendly\s+|professional\s+)?(message|text)\s+(to\s+[^,]+?\s+)?(saying|that)\s+/i, '');
    text = text.replace(/^(saying|that)\s+/i, '');
    if (!/[.!?]$/.test(text)) text += '.';
    const greetings = { Friendly: 'Hi', Polite: 'Hello', Professional: 'Hello', Casual: 'Hey' };
    const endings = { Friendly: 'Thanks!', Polite: 'Thank you for understanding.', Professional: 'Thank you for your understanding.', Casual: 'Thanks!' };
    const hasGreeting = /^(hi|hello|hey)\b/i.test(text);
    const greeting = recipient === 'Not specified' ? '' : `${greetings[tone]} ${recipient}, `;
    const draftText = `${hasGreeting ? '' : greeting}${text}${tone === 'Casual' || /[.!?]$/.test(text) ? '' : ` ${endings[tone]}`}`.trim();
    $('#draft-text').value = draftText;
    $('#draft-preview').classList.remove('hidden');
    editingDraftId = null;
    showToast('Draft ready. Please review it before saving.');
  }

  function saveDraft() {
    const text = $('#draft-text').value.trim();
    if (!text) { showToast('A draft can’t be empty.'); return; }
    const draft = { id: editingDraftId || `draft-${Date.now()}`, recipient: $('#message-recipient').value.trim() || 'Not specified', tone: $('#message-tone').value, text };
    if (editingDraftId) {
      const index = state.drafts.findIndex((entry) => entry.id === editingDraftId);
      if (index >= 0) state.drafts[index] = draft;
    } else state.drafts.unshift(draft);
    persist();
    renderDrafts();
    addActivity('Message draft saved', `To: ${draft.recipient} · not sent`);
    $('#draft-preview').classList.add('hidden');
    showToast('Draft saved on this device. It was not sent.');
  }

  function handleSecurityAnalysis(text = $('#security-input').value) {
    const content = text.trim();
    if (!content) { showToast('Paste a message or link to check first.'); $('#security-input').focus(); return; }
    const findings = [];
    if (/bit\.ly|tinyurl|t\.co|goo\.gl|cutt\.ly|shorturl/i.test(content)) findings.push('A shortened link hides its final destination. Avoid opening it until you verify the source.');
    if (/urgent|immediately|within \d+ (?:minutes?|hours?)|account.{0,25}(?:blocked|suspend|expire)|last warning/i.test(content)) findings.push('Urgency or threats may be used to pressure you into acting without checking.');
    if (/upi|pin|qr code|scan.{0,20}pay|payment.{0,25}(?:receive|refund)|collect request/i.test(content)) findings.push('Be careful with payment requests. Never share your UPI PIN or enter it to receive money.');
    if (/otp|one.time.password|password|cvv|card number/i.test(content)) findings.push('This message mentions sensitive credentials. Never share OTPs, passwords, or card security codes.');
    if (/job|hiring|work from home|salary|offer letter/i.test(content) && /fee|pay|deposit|registration charge|processing fee/i.test(content)) findings.push('An upfront fee tied to a job offer is a warning sign. Verify the employer through its official website.');
    if (/parcel|courier|delivery|customs|shipment/i.test(content) && /pay|fee|held|address|reschedule/i.test(content)) findings.push('Unexpected courier fees or delivery links can be used to impersonate delivery companies. Check the carrier’s official app.');
    const result = $('#security-result');
    const isHighRisk = findings.some((finding) => /PIN|credentials|shortened link|upfront fee/i.test(finding));
    result.className = `security-result ${findings.length ? (isHighRisk ? '' : 'caution') : 'neutral'}`;
    const headline = findings.length ? 'Warning signs found — pause and verify' : 'No obvious warning signs found';
    result.innerHTML = `<strong>${headline}</strong><p>This quick local check can miss things and cannot guarantee safety.</p>${findings.length ? `<ul>${findings.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul>` : '<p>That does not mean the message is safe. Confirm with the sender through a contact method you already trust.</p>'}`;
    result.classList.remove('hidden');
    addActivity('Message warning-sign check completed', findings.length ? `${findings.length} possible warning sign(s) · local demo only` : 'No obvious signals · not a safety guarantee');
  }

  function processInput(rawText) {
    const text = rawText.trim();
    if (!text) return;
    $('#user-input').value = '';
    const detectedLanguage = detectLanguage(text);
    if (detectedLanguage) setLanguage(detectedLanguage);
    addChatMessage(text, 'user');
    const intent = normalizedIntent(text);
    if (intent.kind === 'language') {
      setLanguage(intent.language);
      addChatMessage(reply('switched'), 'assistant');
      return;
    }
    if (intent.kind === 'adjustment') {
      const original = state.reminders.find((item) => item.id === state.lastReminderId);
      const parsed = text.match(/(\d{1,3})\s*minutes?\s*(earlier|later|before)/i);
      if (!original || !parsed) {
        addChatMessage('Which reminder would you like to change, and by how many minutes?', 'assistant');
        return;
      }
      const [hour, minute] = original.time.split(':').map(Number);
      const adjusted = new Date(2000, 0, 1, hour, minute + Number(parsed[1]) * (parsed[2].toLowerCase() === 'later' ? 1 : -1));
      if (adjusted.getDate() !== 1) {
        addChatMessage('That change would move the reminder to another day. Please edit the date and time together in Reminders.', 'assistant');
        return;
      }
      const proposedTime = `${String(adjusted.getHours()).padStart(2, '0')}:${String(adjusted.getMinutes()).padStart(2, '0')}`;
      const proposed = { ...original, time: proposedTime };
      proposeReminder('', proposed);
      return;
    }
    if (pendingReminder && intent.kind === 'reminder') {
      const time = parseTime(text);
      if (time) {
        proposeReminder(text, { ...pendingReminder, time });
      } else {
        addChatMessage(reply('askTime'), 'assistant');
      }
      return;
    }
    if (intent.kind === 'workflow') {
      createWorkflowPlan();
      return;
    }
    if (intent.kind === 'security') {
      const supplied = text.includes(':') ? text.slice(text.indexOf(':') + 1).trim() : '';
      navigate('security');
      if (supplied) {
        $('#security-input').value = supplied;
        handleSecurityAnalysis(supplied);
      } else {
        addChatMessage('Paste the message or link into Security Center and I’ll look for common warning signs. I can’t guarantee a message is safe.', 'assistant');
      }
      return;
    }
    if (intent.kind === 'message') {
      pendingAction = { kind: 'message', text };
      $('#intent-badge').textContent = 'Message draft';
      renderInterpretation();
      addChatMessage('I can help prepare a draft. I will not send it. Please check the request, then open Messages to review the wording.', 'assistant');
      return;
    }
    if (intent.kind === 'reminder') {
      proposeReminder(text);
      return;
    }
    addChatMessage(`${reply('unclear')} You can also say “What can I say?”`, 'assistant');
  }

  function startListening() {
    const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!Recognition) {
      $('#voice-status').textContent = 'Voice input is not supported in this browser. You can type instead.';
      $('#voice-status').classList.add('error');
      return;
    }
    if (listening && recognition) {
      recognition.stop();
      return;
    }
    recognition = new Recognition();
    recognition.lang = state.language;
    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.maxAlternatives = 1;
    let finalText = '';
    recognition.onstart = () => {
      listening = true;
      $('#mic-button').classList.add('listening');
      $('#mic-button').setAttribute('aria-label', 'Stop voice input');
      $('#voice-status').textContent = 'Listening…';
      $('#voice-status').classList.remove('error');
    };
    recognition.onresult = (event) => {
      let interim = '';
      for (let index = event.resultIndex; index < event.results.length; index += 1) {
        const transcript = event.results[index][0].transcript;
        if (event.results[index].isFinal) finalText += transcript;
        else interim += transcript;
      }
      $('#user-input').value = finalText || interim;
      $('#voice-status').textContent = finalText ? 'Recognized — tap send to continue' : 'Understanding…';
    };
    recognition.onerror = (event) => {
      listening = false;
      $('#mic-button').classList.remove('listening');
      $('#mic-button').setAttribute('aria-label', 'Start voice input');
      const messages = {
        'not-allowed': 'Microphone access was denied. Allow it in your browser settings, or type instead.',
        'service-not-allowed': 'Your browser blocked voice recognition. You can type instead.',
        'network': 'Voice recognition needs a network connection. Your text is safe; please try again or type.',
        'no-speech': 'I didn’t hear anything clearly. Please try again or type your request.',
        'audio-capture': 'I couldn’t find a microphone. Check your device or type instead.'
      };
      $('#voice-status').textContent = messages[event.error] || 'I couldn’t understand that. Please try again or type instead.';
      $('#voice-status').classList.add('error');
    };
    recognition.onend = () => {
      listening = false;
      $('#mic-button').classList.remove('listening');
      $('#mic-button').setAttribute('aria-label', 'Start voice input');
      const detectedLanguage = detectLanguage(finalText);
      if (detectedLanguage) setLanguage(detectedLanguage);
      if (finalText.trim()) $('#voice-status').textContent = 'Recognized — review your words, then tap send';
      else if ($('#voice-status').textContent === 'Listening…' || $('#voice-status').textContent === 'Understanding…') $('#voice-status').textContent = 'Tap to speak';
    };
    try {
      recognition.start();
    } catch (error) {
      $('#voice-status').textContent = 'I couldn’t start voice input. Please try again or type instead.';
      $('#voice-status').classList.add('error');
    }
  }

  function showReminderDialog(reminder = null) {
    editingReminderId = reminder?.id || null;
    $('#reminder-dialog-title').textContent = reminder ? 'Edit reminder' : 'New reminder';
    $('#reminder-title-input').value = reminder?.title || '';
    $('#reminder-date').value = reminder?.date || dateOffset(0);
    $('#reminder-time').value = reminder?.time || '09:00';
    $('#reminder-repeat').value = reminder?.repeat || 'Never';
    $('#reminder-notify').checked = Boolean(reminder?.notify);
    $('#reminder-dialog').showModal();
    $('#reminder-title-input').focus();
  }

  async function saveReminderFromDialog(event) {
    event.preventDefault();
    const form = $('#reminder-form');
    if (!form.reportValidity()) return;
    const item = { id: editingReminderId || `reminder-${Date.now()}`, title: $('#reminder-title-input').value.trim(), date: $('#reminder-date').value, time: $('#reminder-time').value, repeat: $('#reminder-repeat').value, notify: $('#reminder-notify').checked };
    if (!item.title) return;
    if (item.notify) {
      if (!('Notification' in window)) {
        item.notify = false;
        showToast('This browser does not support notifications. The reminder will still be saved.');
      } else if (Notification.permission === 'default') {
        try {
          item.notify = await Notification.requestPermission() === 'granted';
        } catch {
          item.notify = false;
        }
      } else if (Notification.permission !== 'granted') {
        item.notify = false;
      }
      if (!item.notify) showToast('Notifications were not allowed. The reminder will still be saved.');
    }
    const index = state.reminders.findIndex((reminder) => reminder.id === editingReminderId);
    if (index < 0) state.reminders.push(item);
    else state.reminders[index] = item;
    state.lastReminderId = item.id;
    if (pendingAction?.kind === 'reminder' && pendingAction.item.id === item.id) {
      pendingAction = null;
      pendingReminder = null;
      renderInterpretation();
    }
    persist();
    renderReminders();
    scheduleReminderNotification(item);
    addActivity(index < 0 ? 'Reminder saved' : 'Reminder updated', `${item.title} · ${formatDate(item.date)} at ${formatTime(item.time)} · local demo`);
    $('#reminder-dialog').close();
    showToast('Reminder saved on this device.');
  }

  function init() {
    $('#date-pill span').textContent = today.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' });
    $('#date-pill').setAttribute('aria-label', `Today, ${today.toLocaleDateString()}`);
    $('#settings-language').value = state.language;
    $('#settings-personality').value = state.personality;
    $('#safe-mode').checked = Boolean(state.safeMode);
    $('#reduced-motion').checked = Boolean(state.reducedMotion);
    document.documentElement.classList.toggle('reduced-motion', Boolean(state.reducedMotion));
    setLanguage(state.language);
    $$('.personality-option').forEach((button) => button.classList.toggle('selected', button.dataset.personality === state.personality));
    renderReminders();
    renderActivity();
    renderDrafts();
    renderAutomations();
    renderConversationHistory();
    renderConversationThread();
    state.reminders.forEach(scheduleReminderNotification);

    $$('.nav-item[data-view], [data-view]:not(.nav-item)').forEach((button) => button.addEventListener('click', () => navigate(button.dataset.view)));
    $$('.shortcut-card, .example-line').forEach((button) => button.addEventListener('click', () => {
      navigate('home');
      $('#user-input').value = button.dataset.example;
      $('#user-input').focus();
    }));
    $('#composer-form').addEventListener('submit', (event) => {
      event.preventDefault();
      const value = $('#user-input').value.trim();
      if (value) processInput(value);
    });
    $('#mic-button').addEventListener('click', startListening);
    $$('.language-option').forEach((button) => button.addEventListener('click', () => setLanguage(button.dataset.language)));
    $$('.personality-option').forEach((button) => button.addEventListener('click', () => setPersonality(button.dataset.personality)));
    $('#settings-language').addEventListener('change', (event) => setLanguage(event.target.value));
    $('#settings-personality').addEventListener('change', (event) => setPersonality(event.target.value));
    $('#safe-mode').addEventListener('change', (event) => { state.safeMode = event.target.checked; persist(); showToast(event.target.checked ? 'Safe Mode is on.' : 'Safe Mode is off. You will still review proposed actions.'); });
    $('#reduced-motion').addEventListener('change', (event) => {
      state.reducedMotion = event.target.checked;
      document.documentElement.classList.toggle('reduced-motion', state.reducedMotion);
      persist();
      showToast(event.target.checked ? 'Reduced motion is on.' : 'Reduced motion is off.');
    });
    $('#confirm-plan').addEventListener('click', () => {
      if (!pendingAction) return;
      if (pendingAction.kind === 'reminder') saveProposedReminder();
      else if (pendingAction.kind === 'workflow') completeWorkflow();
      else if (pendingAction.kind === 'message') openMessagePage(pendingAction.text);
    });
    $('#edit-plan').addEventListener('click', () => {
      if (pendingAction?.kind === 'reminder') showReminderDialog(pendingAction.item);
      else if (pendingAction?.kind === 'workflow') { navigate('automations'); showToast('Review the sample steps and edit the plan before approval.'); }
      else if (pendingAction?.kind === 'message') openMessagePage(pendingAction.text);
    });
    $('#add-reminder-button').addEventListener('click', () => showReminderDialog());
    $('#reminder-form').addEventListener('submit', saveReminderFromDialog);
    $('#reminders-list').addEventListener('click', (event) => {
      const edit = event.target.closest('[data-edit-reminder]');
      const remove = event.target.closest('[data-delete-reminder]');
      if (edit) showReminderDialog(state.reminders.find((item) => item.id === edit.dataset.editReminder));
      if (remove) {
        deletedReminder = state.reminders.find((item) => item.id === remove.dataset.deleteReminder);
        cancelReminderNotification(remove.dataset.deleteReminder);
        state.reminders = state.reminders.filter((item) => item.id !== remove.dataset.deleteReminder);
        if (state.lastReminderId === remove.dataset.deleteReminder) state.lastReminderId = null;
        persist();
        renderReminders();
        $('#undo-bar').classList.remove('hidden');
        clearTimeout(window.undoTimer);
        window.undoTimer = setTimeout(() => $('#undo-bar').classList.add('hidden'), 6000);
        addActivity('Reminder deleted', `${deletedReminder.title} · undo available for a few seconds`);
      }
    });
    $('#undo-delete').addEventListener('click', () => {
      if (deletedReminder) {
        state.reminders.push(deletedReminder);
        state.lastReminderId = deletedReminder.id;
        scheduleReminderNotification(deletedReminder);
        deletedReminder = null;
        persist();
        renderReminders();
        addActivity('Reminder restored', 'Undo used');
      }
      $('#undo-bar').classList.add('hidden');
    });
    $('#workflow-approve').addEventListener('click', completeWorkflow);
    $('#workflow-save-automation').addEventListener('click', saveWorkflowAutomation);
    $('#saved-automations').addEventListener('click', (event) => {
      if (!event.target.closest('[data-run-automation]')) return;
      navigate('home');
      processInput('Check my timetable tomorrow, remind me 30 minutes before my first class, and draft a message to my group');
    });
    $('#workflow-edit').addEventListener('click', () => { navigate('home'); processInput('Check my timetable tomorrow, remind me 30 minutes before my first class, and draft a message to my group'); });
    $('#make-draft').addEventListener('click', makeDraft);
    $('#save-draft').addEventListener('click', saveDraft);
    $('#edit-draft').addEventListener('click', () => { $('#draft-text').focus(); showToast('Edit your wording above, then save the draft.'); });
    $('#analyze-message').addEventListener('click', () => handleSecurityAnalysis());
    $('#clear-activity').addEventListener('click', () => {
      state.activity = [];
      persist();
      renderActivity();
      showToast('Activity history cleared.');
    });
    $('#clear-conversation').addEventListener('click', () => {
      state.messages = [];
      persist();
      renderConversationHistory();
      renderConversationThread();
      showToast('Conversation history cleared.');
    });
    $('#reset-demo').addEventListener('click', () => {
      notificationTimers.forEach((timer) => clearTimeout(timer));
      notificationTimers.clear();
      state = sampleState();
      pendingAction = null;
      pendingReminder = null;
      persist();
      setLanguage(state.language);
      $('#settings-personality').value = state.personality;
      $('#safe-mode').checked = true;
      $('#reduced-motion').checked = false;
      renderReminders();
      renderActivity();
      renderDrafts();
      renderAutomations();
      renderConversationHistory();
      renderConversationThread();
      renderInterpretation();
      showToast('Sample data restored.');
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && listening && recognition) recognition.stop();
    });
  }

  init();
})();
