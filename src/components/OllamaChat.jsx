import { useState, useRef, useEffect } from 'react';
import { getPracticalResults } from '../hooks/usePractical';
import { getStore } from '../hooks/useStorage';
import { EXERCISES_BY_WP, WP_LIST } from '../data/exercises';

function buildContext() {
  const prac = getPracticalResults();
  const progress = getStore('progress') || {};
  const history = getStore('quizHistory') || [];

  let ctx = '';

  // Practical results summary
  if (prac.exercises.length > 0) {
    const byWP = {};
    prac.exercises.forEach(e => {
      if (!byWP[e.wp]) byWP[e.wp] = { passed: 0, total: 0 };
      byWP[e.wp].passed += e.passed;
      byWP[e.wp].total += e.total;
    });
    const lines = Object.entries(byWP).map(([wp, s]) =>
      `${wp}: ${s.passed}/${s.total} tests pass${s.passed === s.total ? ' (ALL PASS)' : ''}`
    );
    ctx += `\nPractical code test results:\n${lines.join('\n')}\n`;
  } else {
    ctx += '\nNo practical code tests have been run yet.\n';
  }

  // Exercise titles per WP
  const exLines = WP_LIST.map(wp => {
    const exs = EXERCISES_BY_WP[wp] || [];
    return `${wp}: ${exs.map(e => e.title).join(', ')}`;
  });
  ctx += `\nExercises available:\n${exLines.join('\n')}\n`;

  // Recent quiz accuracy
  const recent = history.slice(-5);
  if (recent.length > 0) {
    const correct = recent.reduce((s, h) => s + (h.score || 0), 0);
    const total = recent.reduce((s, h) => s + (h.total || 0), 0);
    ctx += `Recent quiz accuracy: ${correct}/${total} (${total > 0 ? Math.round(correct / total * 100) : 0}%)\n`;
  }

  return ctx;
}

export default function OllamaChat() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [available, setAvailable] = useState(null);
  const msgsRef = useRef(null);

  useEffect(() => {
    fetch('http://localhost:11434/api/tags', { signal: AbortSignal.timeout(2000) })
      .then(r => setAvailable(r.ok))
      .catch(() => setAvailable(false));
  }, []);

  useEffect(() => {
    if (msgsRef.current) msgsRef.current.scrollTop = msgsRef.current.scrollHeight;
  }, [messages]);

  const toggle = () => {
    if (!open && messages.length === 0) {
      setMessages([{ role: 'ai', text: 'Hi! Ask me anything about DIT633 — bitpacking, interrupts, linked lists, Arduino, or any concept from WP1–WP7.' }]);
    }
    setOpen(!open);
  };

  const send = async () => {
    const msg = input.trim();
    if (!msg) return;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: msg }]);

    if (!available) {
      setMessages(prev => [...prev, { role: 'ai', text: "AI helper is offline — Ollama isn't running. No worries! Everything you need is in the flashcards and quiz." }]);
      return;
    }

    setMessages(prev => [...prev, { role: 'ai', text: '…', thinking: true }]);
    try {
      const ctx = buildContext();
      const prompt = `You are a helpful teaching assistant for the DIT633 (Development of Embedded and Real-Time Systems) course. Be concise, friendly, and encouraging.

STUDENT PROGRESS:
${ctx}
RULES:
- If a work package shows ALL practical tests passing, the student has proven they can write the code. Congratulate them and skip basic theory for that WP — focus on deeper understanding or edge cases only.
- If practical tests are failing for a WP, help them understand the concepts needed to fix their code. Suggest they look at the exercise instructions.
- If no practical tests exist yet, encourage them to try the coding exercises alongside theory study.
- Always connect theory questions back to practical application when possible.

Student question: ${msg}`;
      const r = await fetch('http://localhost:11434/api/generate', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ model: 'llama3.2', stream: false, prompt })
      });
      const data = await r.json();
      setMessages(prev => [...prev.filter(m => !m.thinking), { role: 'ai', text: data.response || 'No response.' }]);
    } catch {
      setMessages(prev => [...prev.filter(m => !m.thinking), { role: 'ai', text: 'Connection error. Make sure Ollama is running.' }]);
    }
  };

  return (
    <>
      <button
        onClick={toggle}
        className="fixed bottom-6 right-6 w-12 h-12 rounded-full bg-accent-green/90 text-[#0f1117] text-xl font-bold flex items-center justify-center shadow-lg hover:scale-110 transition-transform z-50"
      >?</button>

      {open && (
        <div className="fixed bottom-20 right-6 w-80 max-h-[460px] bg-[#1a1d27] rounded-xl shadow-2xl z-50 flex flex-col border border-white/10">
          <div className="flex items-center justify-between px-4 py-3 border-b border-white/10">
            <span className="font-semibold text-sm">AI Helper</span>
            <div className="flex items-center gap-2">
              <span className={`text-xs ${available ? 'text-accent-green' : 'text-slate-500'}`}>● {available ? 'Online' : 'Offline'}</span>
              <button onClick={() => setOpen(false)} className="text-slate-400 hover:text-white">✕</button>
            </div>
          </div>
          <div ref={msgsRef} className="flex-1 overflow-y-auto p-3 flex flex-col gap-2 max-h-[300px]">
            {messages.map((m, i) => (
              <div key={i} className={`px-3 py-2 rounded-lg text-sm max-w-[85%] ${
                m.role === 'user' ? 'bg-accent-green/20 self-end text-slate-100' : 'bg-[#232730] self-start text-slate-300'
              }`}>{m.text}</div>
            ))}
          </div>
          <div className="flex gap-2 p-3 border-t border-white/10">
            <input
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && send()}
              placeholder="Ask about DIT633…"
              className="flex-1 px-3 py-2 rounded-lg bg-[#0f1117] text-sm text-slate-200 border border-white/10 outline-none focus:border-accent-green/50"
            />
            <button onClick={send} className="px-3 py-2 rounded-lg bg-accent-green/90 text-[#0f1117] text-sm font-medium">Send</button>
          </div>
        </div>
      )}
    </>
  );
}
