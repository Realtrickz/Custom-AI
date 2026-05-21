'use client';
import { useState } from 'react';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!input.trim() || loading) return;

    const userMessage: Message = { role: 'user', content: input };
    const updatedMessages = [...messages, userMessage];

    setMessages(updatedMessages);
    setInput('');
    setLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: updatedMessages }),
      });

      const data = await response.json();

      if (data.text) {
        setMessages([
          ...updatedMessages,
          { role: 'assistant', content: data.text },
        ]);
      } else {
        setMessages([
          ...updatedMessages,
          { role: 'assistant', content: `System Error: ${data.error}` },
        ]);
      }
    } catch (err) {
      console.error('UI Fetch Error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex flex-col items-center justify-between min-h-screen bg-slate-950 text-white p-4 font-sans">
      {/* Brand Header */}
      <div className="w-full max-w-4xl border-b border-slate-800 py-4 mb-4 flex justify-between items-center">
        <h1 className="text-xl font-bold tracking-wider text-cyan-400 font-mono">
          WAYDE // AI INTERFACE v1.0
        </h1>
        <span className="text-xs text-emerald-400 font-mono flex items-center gap-1">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>{' '}
          INFERENCE NODE ACTIVE
        </span>
      </div>

      {/* Chat Display Box */}
      <div className="flex-1 w-full max-w-4xl bg-slate-900 border border-slate-800 rounded-lg p-4 overflow-y-auto space-y-4 mb-4 max-h-[70vh]">
        {messages.length === 0 && (
          <div className="text-center text-slate-500 py-20 font-mono">
            <p className="text-sm">
              System initialized cleanly. Cloud node online.
            </p>
            <p className="text-xs text-slate-600 mt-2">
              Send a query to verify remote physical GPU calculation
              throughput...
            </p>
          </div>
        )}
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`flex ${
              msg.role === 'user' ? 'justify-end' : 'justify-start'
            }`}
          >
            <div
              className={`max-w-[75%] p-3 rounded-lg text-sm ${
                msg.role === 'user'
                  ? 'bg-cyan-600 text-white'
                  : 'bg-slate-800 text-slate-100 border border-slate-700'
              }`}
            >
              <p className="font-bold text-xs uppercase mb-1 opacity-50 font-mono">
                {msg.role}
              </p>
              <p className="whitespace-pre-line leading-relaxed">
                {msg.content}
              </p>
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-slate-800 border border-slate-700 text-cyan-400 text-xs px-3 py-2 rounded-md animate-pulse font-mono">
              COMPUTING INFRASTRUCTURE INFERENCE MATRIX...
            </div>
          </div>
        )}
      </div>

      {/* Input Frame */}
      <div className="w-full max-w-4xl flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
          placeholder="Inject system instruction or user prompt query here..."
          className="flex-1 bg-slate-900 border border-slate-800 rounded px-4 py-3 text-sm focus:outline-none focus:border-cyan-500 transition-colors placeholder:text-slate-600"
        />
        <button
          onClick={sendMessage}
          className="bg-cyan-600 hover:bg-cyan-500 text-white text-sm px-6 py-3 rounded font-bold transition-colors shadow-lg shadow-cyan-900/20 font-mono"
        >
          EXECUTE
        </button>
      </div>
    </main>
  );
}
