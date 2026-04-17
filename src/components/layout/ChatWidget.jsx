import { useState, useEffect, useRef } from 'react';
import { MessageSquare, X, Send, Minimize2 } from 'lucide-react';
import { base44 } from '@/api/base44Client';

const QUICK_ACTIONS = ['Request Service', 'Get Free Estimate', 'Ask a Question'];

function generateSessionId() {
  return 'sess_' + Math.random().toString(36).substr(2, 9) + '_' + Date.now();
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { sender: 'admin', content: 'Hi 👋 Welcome to Roy Property Care! How can we help you today?', time: new Date() }
  ]);
  const [input, setInput] = useState('');
  const [sessionId] = useState(() => {
    const stored = sessionStorage.getItem('rpc_chat_session');
    if (stored) return stored;
    const id = generateSessionId();
    sessionStorage.setItem('rpc_chat_session', id);
    return id;
  });
  const [submitted, setSubmitted] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    const handler = () => setOpen(true);
    window.addEventListener('openChat', handler);
    return () => window.removeEventListener('openChat', handler);
  }, []);

  useEffect(() => {
    if (open && bottomRef.current) {
      bottomRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, open]);

  const sendMessage = async (text) => {
    if (!text.trim()) return;
    const msg = { sender: 'visitor', content: text, time: new Date() };
    setMessages(prev => [...prev, msg]);
    setInput('');
    setSubmitted(true);

    try {
      await base44.entities.ChatMessage.create({
        session_id: sessionId,
        sender: 'visitor',
        content: text,
        status: 'open',
        read: false,
      });

      await base44.integrations.Core.SendEmail({
        to: 'office@roypropertycare.com',
        subject: '💬 New Chat Message – Roy Property Care',
        body: `You have a new chat message from a website visitor.\n\nMessage:\n"${text}"\n\nSession ID: ${sessionId}\n\nLog in to the admin dashboard to respond.`,
      });
    } catch (e) {
      // silent
    }

    // Auto reply
    setTimeout(() => {
      setMessages(prev => [...prev, {
        sender: 'admin',
        content: "Thanks for reaching out! We're currently reviewing your message and will respond shortly. For urgent matters, call us at (518) 888-3007.",
        time: new Date()
      }]);
    }, 1200);
  };

  const handleQuick = (action) => {
    sendMessage(action);
  };

  const fmt = (date) => date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  return (
    <>
      {/* Floating button */}
      <button
        onClick={() => setOpen(true)}
        aria-label="Open live chat"
        className={`fixed bottom-6 right-6 z-50 w-14 h-14 bg-safety-orange text-white rounded-full shadow-2xl flex items-center justify-center hover:bg-orange-600 transition-all focus-orange animate-pulse-orange ${open ? 'hidden' : 'flex'}`}
      >
        <MessageSquare size={24} />
      </button>

      {/* Chat panel */}
      {open && (
        <div className="fixed bottom-6 right-6 z-50 w-80 sm:w-96 bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-gray-200" style={{ maxHeight: '520px' }}>
          {/* Header */}
          <div className="bg-ink-navy px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-safety-orange rounded-lg flex items-center justify-center">
                <MessageSquare size={16} className="text-white" />
              </div>
              <div>
                <div className="text-white font-bold text-sm">RPC Live Support</div>
                <div className="flex items-center gap-1">
                  <div className="w-1.5 h-1.5 bg-green-400 rounded-full"></div>
                  <span className="tech-label text-green-400">ONLINE</span>
                </div>
              </div>
            </div>
            <button onClick={() => setOpen(false)} className="text-white/70 hover:text-white focus-orange rounded p-1">
              <X size={18} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50" style={{ minHeight: 200, maxHeight: 300 }}>
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.sender === 'visitor' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] rounded-xl px-3 py-2 text-sm ${
                  msg.sender === 'visitor'
                    ? 'bg-safety-orange text-white'
                    : 'bg-ink-navy text-white'
                }`}>
                  <div>{msg.content}</div>
                  <div className="text-xs opacity-60 mt-1">{fmt(msg.time)}</div>
                </div>
              </div>
            ))}
            <div ref={bottomRef} />
          </div>

          {/* Quick actions */}
          {!submitted && (
            <div className="px-3 py-2 border-t border-gray-100 flex gap-1.5 flex-wrap bg-white">
              {QUICK_ACTIONS.map((a) => (
                <button
                  key={a}
                  onClick={() => handleQuick(a)}
                  className="text-xs bg-gray-100 hover:bg-safety-orange hover:text-white text-ink-navy font-semibold px-2.5 py-1.5 rounded-full transition-colors focus-orange"
                >
                  {a}
                </button>
              ))}
            </div>
          )}

          {/* Input */}
          <div className="px-3 py-3 border-t border-gray-100 bg-white flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && sendMessage(input)}
              placeholder="Type your message..."
              className="flex-1 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-safety-orange font-mono"
            />
            <button
              onClick={() => sendMessage(input)}
              className="bg-safety-orange text-white p-2 rounded-lg hover:bg-orange-600 transition-colors focus-orange"
              aria-label="Send message"
            >
              <Send size={16} />
            </button>
          </div>
        </div>
      )}
    </>
  );
}