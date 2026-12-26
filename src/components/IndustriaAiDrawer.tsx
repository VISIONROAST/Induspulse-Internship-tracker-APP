import React, { useState, useRef, useEffect } from 'react';
import {
  X,
  Send,
  Sparkles,
  Bot,
  User,
  ExternalLink,
  BookOpen,
  RotateCcw,
  Zap,
} from 'lucide-react';
import { ChatMessage, UserProfile, Opportunity } from '../types';
import { api } from '../api';
import indusPulseLogo from '../assets/images/induspulse_ai_logo_1795679632571.jpg';

interface IndustriaAiProps {
  isOpen: boolean;
  onClose: () => void;
  userProfile: UserProfile | null;
  onSelectOpportunity?: (opp: Opportunity) => void;
  isFloating?: boolean;
}

const DEFAULT_SUGGESTIONS = [
  'What is Industry 4.0?',
  'Find free certifications with verified badges',
  'Find internships matching my profile',
  'Explain PLC like I am a beginner',
  'What skills should I learn for smart manufacturing?',
  'Give me an Industry 4.0 project idea',
  'What opportunities are closing this week?',
  'Explain digital twins with factory examples',
];

export const IndustriaAiDrawer: React.FC<IndustriaAiProps> = ({
  isOpen,
  onClose,
  userProfile,
  onSelectOpportunity,
  isFloating = true,
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-welcome',
      sender: 'assistant',
      text: `Hello ${
        userProfile ? userProfile.name.split(' ')[0] : 'there'
      }! 👋 I'm **IndustriaAI**, your engineering career and industrial technology advisor.

I'm here to help you navigate:
• **Industrial Concepts**: PLCs, SCADA, Robotics, Digital Twins, and IoT protocols
• **Verified Opportunities**: Active internships, 100% free certifications, and hackathons
• **Career Advice**: Practical skill roadmaps for ${
        userProfile ? userProfile.branch : 'engineering'
      } students

What would you like to explore today?`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  const handleSend = async (queryText?: string) => {
    const textToSend = queryText || input.trim();
    if (!textToSend || loading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const history = messages.slice(-4).map((m) => ({
        sender: m.sender,
        text: m.text,
      }));

      const res = await api.askIndustriaAi(textToSend, history);

      const botMsg: ChatMessage = {
        id: `assistant-${Date.now()}`,
        sender: 'assistant',
        text: res.answer,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        citations: res.citations,
        matchedOpportunities: res.matchedOpportunities as any,
      };

      setMessages((prev) => [...prev, botMsg]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          sender: 'assistant',
          text: 'I apologize, but I encountered a momentary connection problem. Please try asking again.',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setMessages([
      {
        id: `msg-reset-${Date.now()}`,
        sender: 'assistant',
        text: 'Conversation refreshed! Feel free to ask any question about industrial engineering, internships, or skills.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ]);
  };

  if (!isOpen) return null;

  return (
    <div
      className={
        isFloating
          ? 'fixed inset-y-0 right-0 z-50 w-full sm:w-[480px] bg-slate-50 border-l border-slate-200 shadow-2xl flex flex-col'
          : 'w-full h-full bg-slate-50 border border-slate-200 rounded-2xl shadow-sm flex flex-col'
      }
    >
      {/* Drawer Header */}
      <div className="p-4 bg-white border-b border-slate-200 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl overflow-hidden border border-orange-200/80 bg-[#FFF3E0] flex items-center justify-center shadow-xs">
            <img
              src={indusPulseLogo}
              alt="IndustriaAI Logo"
              className="w-full h-full object-cover scale-125"
              referrerPolicy="no-referrer"
            />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-slate-900 text-sm">IndustriaAI Mentor</span>
              <span className="px-2 py-0.5 text-[10px] font-semibold bg-orange-50 text-orange-700 border border-orange-200 rounded-md">
                Online
              </span>
            </div>
            <p className="text-xs text-slate-500">Ask questions, explore concepts, find roles</p>
          </div>
        </div>

        <div className="flex items-center gap-1">
          <button
            onClick={handleReset}
            title="Reset conversation"
            className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
          {isFloating && (
            <button
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>

      {/* Suggested Quick Prompts */}
      <div className="p-2.5 bg-white border-b border-slate-200 overflow-x-auto scrollbar-none flex gap-1.5 text-xs">
        {DEFAULT_SUGGESTIONS.slice(0, 5).map((q, idx) => (
          <button
            key={idx}
            onClick={() => handleSend(q)}
            disabled={loading}
            className="px-3 py-1.5 whitespace-nowrap bg-slate-50 hover:bg-orange-50 text-slate-700 hover:text-orange-700 rounded-lg border border-slate-200 hover:border-orange-200 font-medium transition"
          >
            {q}
          </button>
        ))}
      </div>

      {/* Message Stream */}
      <div className="flex-1 p-4 overflow-y-auto space-y-4">
        {messages.map((m) => {
          const isUser = m.sender === 'user';
          return (
            <div
              key={m.id}
              className={`flex gap-3 text-sm leading-relaxed ${
                isUser ? 'flex-row-reverse' : 'flex-row'
              }`}
            >
              <div
                className={`w-8 h-8 rounded-xl shrink-0 flex items-center justify-center font-bold text-xs ${
                  isUser
                    ? 'bg-orange-500 text-white'
                    : 'bg-white text-orange-600 border border-slate-200 shadow-2xs'
                }`}
              >
                {isUser ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
              </div>

              <div
                className={`max-w-[85%] rounded-2xl p-4 space-y-2.5 ${
                  isUser
                    ? 'bg-orange-500 text-white shadow-xs'
                    : 'bg-white text-slate-900 border border-slate-200 shadow-xs'
                }`}
              >
                {/* Text Body */}
                <div className="whitespace-pre-wrap font-sans text-sm space-y-2">
                  {m.text}
                </div>

                {/* Grounding Web Citations */}
                {m.citations && m.citations.length > 0 && (
                  <div className="pt-2.5 border-t border-slate-100 text-xs">
                    <div className="text-slate-600 font-semibold mb-1.5 flex items-center gap-1">
                      <BookOpen className="w-3.5 h-3.5 text-orange-500" />
                      <span>Web Sources Cited:</span>
                    </div>
                    <div className="flex flex-col gap-1">
                      {m.citations.map((c, i) => (
                        <a
                          key={i}
                          href={c.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1 text-orange-600 hover:underline truncate"
                        >
                          <ExternalLink className="w-3 h-3 shrink-0" />
                          <span className="truncate">{c.title}</span>
                        </a>
                      ))}
                    </div>
                  </div>
                )}

                {/* Referenced Database Opportunities */}
                {m.matchedOpportunities && m.matchedOpportunities.length > 0 && (
                  <div className="pt-2.5 border-t border-slate-100 text-xs">
                    <div className="text-orange-900 font-semibold mb-1.5 flex items-center gap-1">
                      <Zap className="w-3.5 h-3.5 text-orange-500" />
                      <span>Related IndusPulse Opportunities:</span>
                    </div>
                    <div className="space-y-1.5">
                      {m.matchedOpportunities.map((opp, idx) => (
                        <div
                          key={idx}
                          onClick={() => onSelectOpportunity && onSelectOpportunity(opp as Opportunity)}
                          className="p-2.5 rounded-lg bg-orange-50/50 border border-orange-200 hover:bg-orange-50 cursor-pointer transition flex items-center justify-between gap-2"
                        >
                          <div className="truncate">
                            <div className="font-semibold text-slate-900 truncate">{opp.title}</div>
                            <div className="text-xs text-slate-500">{opp.organization} • {opp.category}</div>
                          </div>
                          <span className="text-xs font-semibold text-orange-600 shrink-0">View →</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div
                  className={`text-[10px] text-right font-medium ${
                    isUser ? 'text-orange-100' : 'text-slate-400'
                  }`}
                >
                  {m.timestamp}
                </div>
              </div>
            </div>
          );
        })}

        {loading && (
          <div className="flex items-center gap-2 text-xs text-slate-600 p-2 bg-white rounded-xl border border-slate-200 w-fit">
            <Sparkles className="w-4 h-4 text-orange-500 animate-spin" />
            <span>IndustriaAI is researching answer...</span>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Box */}
      <div className="p-3 bg-white border-t border-slate-200">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="flex items-center gap-2"
        >
          <input
            type="text"
            placeholder="Ask about Industry 4.0, PLCs, certifications, internships..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={loading}
            className="flex-1 px-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition"
          />
          <button
            type="submit"
            disabled={!input.trim() || loading}
            className="p-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 disabled:opacity-40 text-white flex items-center justify-center transition shadow-xs"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
