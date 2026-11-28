import React, { useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Bot, MessageSquare, Send, Sparkles, X } from 'lucide-react';
import {
  CERTIFICATIONS,
  EXPERIENCE,
  PROFILE,
  PROJECTS,
  RESEARCH_TOPICS,
  SKILL_NODES,
} from '../data/portfolio';
import { LUX_EASE } from './MotionPrimitives';

interface ChatMsg {
  sender: 'bot' | 'user';
  text: string;
}

const PRESETS = [
  'What is your biggest technical achievement?',
  'Does Reshma fit an AI Engineer role?',
  'Tell me about her internships',
  'What ML & C++ projects has she built?',
];

function answerFromResume(query: string): string {
  const q = query.toLowerCase().trim();

  if (q.includes('achievement') || q.includes('biggest') || q.includes('proud')) {
    return `At iStudio Technologies (AI Trainee Intern), Reshma engineered a Voice-Enabled Agentic AI Platform for SEO Performance Analysis integrating SerpAPI and local Ollama (Phi-3) LLM inference with Flask & Pandas—alongside maintaining an ${PROFILE.cgpa} CGPA at ${PROFILE.shortCollege} and building 11 technical projects + 2 research works.`;
  }

  if (q.includes('intern') || q.includes('experience') || q.includes('work')) {
    return EXPERIENCE.map(
      (e) =>
        `• ${e.role} at ${e.company} (${e.period}, ${e.location}): ${e.projectTitle} — ${e.highlights[0]}`
    ).join('\n\n');
  }

  if (q.includes('research') || q.includes('paper') || q.includes('deepfake') || q.includes('epidemic')) {
    return RESEARCH_TOPICS.map(
      (r) => `• ${r.code}: ${r.title} (${r.status}${r.year ? `, ${r.year}` : ''}) — ${r.abstract}`
    ).join('\n\n');
  }

  if (q.includes('cert') || q.includes('education') || q.includes('cgpa') || q.includes('college') || q.includes('sret')) {
    return `Reshma T is a ${PROFILE.yearLabel} studying ${PROFILE.degree} at ${PROFILE.college} (${PROFILE.shortCollege}) with ${PROFILE.cgpa}/${PROFILE.cgpaScale} CGPA (${PROFILE.duration}). Certifications: ${CERTIFICATIONS.map((c) => `${c.title} (${c.issuer}, ${c.year})`).join('; ')}.`;
  }

  if (q.includes('c++') || q.includes('cpp') || q.includes('project')) {
    const ml = PROJECTS.filter((p) => p.categories.includes('Artificial Intelligence & Machine Learning')).map((p) => `${String(p.id).padStart(2, '0')} ${p.shortTitle}`);
    const cpp = PROJECTS.filter((p) => p.categories.includes('C++ Development') || p.categories.includes('Advanced C++')).map((p) => `${String(p.id).padStart(2, '0')} ${p.title}`);
    return `Reshma has 11 projects total:\n• AI/ML builds: ${ml.join(', ')}\n• C++ / Advanced C++ builds: ${cpp.join(', ')}\n• Plus Web (AgriConnect), Networks (NetScope), and Data Analytics (Digital Burnout Analyzer).`;
  }

  // Job description / custom skill match check against verified portfolio data
  const allTechTerms = Array.from(
    new Set([
      ...SKILL_NODES.map((s) => s.name.toLowerCase()),
      ...PROJECTS.flatMap((p) => p.tech.map((t) => t.toLowerCase())),
      'python', 'pytorch', 'tensorflow', 'scikit-learn', 'pandas', 'numpy', 'nlp',
      'flask', 'node', 'express', 'mysql', 'mongodb', 'c++', 'javascript', 'ollama', 'ai', 'ml', 'data',
    ])
  );
  const matched = allTechTerms.filter((term) => term.length > 1 && q.includes(term));
  if (matched.length > 0 || q.includes('fit') || q.includes('job') || q.includes('role') || q.includes('match')) {
    const uniqueMatched = Array.from(new Set(matched)).slice(0, 8);
    return `${uniqueMatched.length > 0 ? `Matched verified skills from your query: ${uniqueMatched.join(', ')}.\n\n` : ''}Role Fit Summary: Reshma brings hands-on Agentic AI & LLM experience (Ollama Phi-3, Flask, SerpAPI), ML & Data Analytics (Python, PyTorch, TensorFlow, Scikit-learn, Pandas, PCA/K-Means/Apriori), Full-Stack web APIs (Express.js, MySQL), and C++ foundations backed by an ${PROFILE.cgpa} CGPA at ${PROFILE.shortCollege}.`;
  }

  return `I can answer questions about Reshma T's resume: her 2 internships (iStudio Technologies & Corgnetrix), 11 projects, 2 research topics, SRET coursework (${PROFILE.cgpa} CGPA), or paste a job description to check skill match!`;
}

export const ResumeChatbot: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMsg[]>([
    {
      sender: 'bot',
      text: `Hi! I'm Reshma's Resume Assistant. Ask a question or paste a job description to check skill match against her verified projects & internships.`,
    },
  ]);
  const listRef = useRef<HTMLDivElement>(null);

  const sendQuery = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const reply = answerFromResume(trimmed);
    setMessages((prev) => [
      ...prev,
      { sender: 'user', text: trimmed },
      { sender: 'bot', text: reply },
    ]);
    setTimeout(() => {
      if (listRef.current) listRef.current.scrollTop = listRef.current.scrollHeight;
    }, 30);
  };

  const quickPresets = useMemo(() => PRESETS, []);

  return (
    <div className="fixed bottom-5 right-5 z-[85]">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.24, ease: LUX_EASE }}
            className="mb-3 w-[min(370px,calc(100vw-2.5rem))] rounded-3xl bg-[#0D1020]/95 backdrop-blur-2xl border border-[#54D9E8]/35 shadow-[0_24px_70px_rgba(0,0,0,0.75)] overflow-hidden"
            role="dialog"
            aria-label="Ask My Resume AI Assistant"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3.5 bg-[#101226] border-b border-[#F5F5FA]/10">
              <div className="flex items-center gap-2.5">
                <span className="grid place-items-center w-8 h-8 rounded-full bg-[#8055E8]/25 border border-[#54D9E8]/40 text-[#54D9E8]">
                  <Bot className="w-4 h-4" />
                </span>
                <div>
                  <div className="text-xs font-semibold text-[#F5F5FA]">Ask My Resume</div>
                  <div className="font-mono-code text-[10px] text-[#54D9E8]">
                    Verified Resume &amp; Projects Q&amp;A
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="grid place-items-center w-7 h-7 rounded-full bg-[#080810] border border-[#F5F5FA]/12 text-[#F5F5FA]/80 hover:text-[#54D9E8] cursor-pointer"
                aria-label="Close resume assistant"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Preset Questions */}
            <div className="px-3.5 py-2.5 border-b border-[#F5F5FA]/[0.07] flex flex-wrap gap-1.5 bg-[#080810]/60">
              {quickPresets.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => sendQuery(q)}
                  className="text-[11px] px-2.5 py-1 rounded-full bg-[#101226] border border-[#F5F5FA]/12 text-[#F5F5FA]/80 hover:border-[#54D9E8] hover:text-[#54D9E8] transition-colors cursor-pointer text-left"
                >
                  {q}
                </button>
              ))}
            </div>

            {/* Messages */}
            <div ref={listRef} className="h-64 overflow-y-auto p-3.5 space-y-3 text-xs leading-relaxed">
              {messages.map((m, idx) => (
                <div
                  key={idx}
                  className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 whitespace-pre-line ${
                      m.sender === 'user'
                        ? 'bg-gradient-to-r from-[#8055E8] to-[#4A8DFF] text-[#F5F5FA]'
                        : 'bg-[#101226] border border-[#F5F5FA]/10 text-[#F5F5FA]/85'
                    }`}
                  >
                    {m.text}
                  </div>
                </div>
              ))}
            </div>

            {/* Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendQuery(input);
                setInput('');
              }}
              className="flex items-center gap-2 p-3 border-t border-[#F5F5FA]/10 bg-[#080810]"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask a question or paste a JD…"
                aria-label="Ask a question about Reshma's resume"
                className="flex-1 bg-transparent text-xs text-[#F5F5FA] placeholder:text-[#F5F5FA]/45 focus:outline-none px-1.5"
              />
              <button
                type="submit"
                aria-label="Send question"
                className="grid place-items-center w-8 h-8 rounded-full bg-[#54D9E8] text-[#080810] hover:bg-[#F5F5FA] transition-colors cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Toggle Button */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="ml-auto inline-flex items-center gap-2 px-4 py-3 rounded-full text-xs sm:text-sm font-semibold text-[#F5F5FA] bg-gradient-to-r from-[#8055E8] to-[#4A8DFF] border border-[#54D9E8]/40 shadow-[0_14px_38px_rgba(128,85,232,0.45)] hover:shadow-[0_18px_46px_rgba(84,217,232,0.4)] transition-shadow cursor-pointer"
      >
        {open ? <X className="w-4 h-4" /> : <MessageSquare className="w-4 h-4 text-[#54D9E8]" />}
        <span>Ask My Resume</span>
        {!open && <Sparkles className="w-3.5 h-3.5 text-[#54D9E8]" />}
      </button>
    </div>
  );
};

