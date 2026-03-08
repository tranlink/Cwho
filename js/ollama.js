// ── Ollama AI Helper ──

const Ollama = {
  endpoint: 'http://localhost:11434/api/generate',
  model: 'llama3.2',
  available: null,

  init() {
    document.getElementById('chat-bubble').onclick = () => this.toggle();
    document.getElementById('chat-close').onclick  = () => this.close();
    document.getElementById('chat-send').onclick   = () => this.send();
    document.getElementById('chat-input').addEventListener('keydown', e => {
      if (e.key === 'Enter') this.send();
    });
    this.checkAvailability();
  },

  toggle() {
    const panel = document.getElementById('chat-panel');
    panel.classList.toggle('hidden');
    if (!panel.classList.contains('hidden') && document.getElementById('chat-messages').children.length === 0) {
      this.addMsg('ai', 'Hi! Ask me anything about DIT633 — bitpacking, interrupts, linked lists, Arduino, or any concept from WP1–WP7.');
    }
  },

  close() {
    document.getElementById('chat-panel').classList.add('hidden');
  },

  async checkAvailability() {
    try {
      const r = await fetch('http://localhost:11434/api/tags', { signal: AbortSignal.timeout(2000) });
      this.available = r.ok;
    } catch {
      this.available = false;
    }
    const status = document.getElementById('ai-status');
    if (status) status.textContent = this.available ? '● Online' : '● Offline';
  },

  async send() {
    const input = document.getElementById('chat-input');
    const msg = input.value.trim();
    if (!msg) return;
    input.value = '';
    this.addMsg('user', msg);

    if (!this.available) {
      this.addMsg('ai', 'AI helper is offline right now — Ollama isn\'t running. No worries! Everything you need is in the flashcards and quiz. Try "Study Flashcards" for the topic you\'re stuck on.');
      return;
    }

    this.addMsg('ai', '…');
    try {
      const body = {
        model: this.model,
        stream: false,
        prompt: this.buildPrompt(msg),
      };
      const r = await fetch(this.endpoint, { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(body) });
      const data = await r.json();
      const msgs = document.getElementById('chat-messages');
      const thinking = msgs.querySelector('.thinking');
      if (thinking) thinking.remove();
      this.addMsg('ai', data.response || 'No response. Try rephrasing your question.');
    } catch {
      const msgs = document.getElementById('chat-messages');
      const thinking = msgs.querySelector('.thinking');
      if (thinking) thinking.remove();
      this.addMsg('ai', 'Connection error. Make sure Ollama is running: open a terminal and run "ollama serve".');
    }
  },

  buildPrompt(question) {
    return `You are a helpful teaching assistant for the DIT633 (Development of Embedded and Real-Time Systems) course at a Swedish university.

The course covers:
- WP1-WP2: Standard C programming (I/O, arrays, files, bitpacking, strings, pointers, linked lists, binary files)
- WP3-WP6: Arduino/embedded programming (ADC, sensors, timer interrupts, servo, NeoPixel, SPI, UART, ultrasonic sensors)
- WP7: Advanced C (Fibonacci linked list)

Key topics include: bitwise operations, linked lists, file I/O, SM-2 spaced repetition, timer interrupts, ADC conversions, matrix keypad scanning, and sensor interfacing.

Be concise, friendly, and encouraging. Use simple examples when helpful. Focus on exam-relevant concepts.

Student question: ${question}`;
  },

  addMsg(role, text) {
    const msgs = document.getElementById('chat-messages');
    const div = document.createElement('div');
    div.className = `chat-msg ${role}${text === '…' ? ' thinking' : ''}`;
    div.textContent = text;
    msgs.appendChild(div);
    msgs.scrollTop = msgs.scrollHeight;
  }
};

document.addEventListener('DOMContentLoaded', () => Ollama.init());
