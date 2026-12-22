import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Award,
  BatteryFull,
  CalendarCheck,
  CheckCheck,
  MessageCircle,
  Phone,
  RefreshCw,
  Rocket,
  Send,
  Sparkles,
  Users,
  Video,
  Wifi,
} from 'lucide-react';

interface ChatMessage {
  id: number;
  sender: 'bot' | 'user';
  text: string;
  time: string;
  step?: number;
}

interface InteractiveChatGuideProps {
  onOpenDemoModal: () => void;
}

const getTimeLabel = () =>
  new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

const SCRIPTED_SEQUENCE: Array<{
  sender: 'bot' | 'user';
  text: string;
  delay: number;
  typingMs?: number;
  step: number;
}> = [
  {
    sender: 'bot',
    text: 'Hi! Welcome to ALYSTRO 👋 Ready to turn screen time into real future skills?',
    delay: 450,
    typingMs: 700,
    step: 1,
  },
  {
    sender: 'user',
    text: 'Yes! How does ALYSTRO work for Classes 6–12?',
    delay: 900,
    step: 1,
  },
  {
    sender: 'bot',
    text: 'Start with our 3-Day FREE Demo — live interactive classes in AI, Coding, Video Editing & Freelancing. Zero cost!',
    delay: 500,
    typingMs: 950,
    step: 1,
  },
  {
    sender: 'user',
    text: 'Nice! What are the class timings?',
    delay: 1000,
    step: 2,
  },
  {
    sender: 'bot',
    text: 'Just 45 mins daily, Monday to Friday (weekends off!). 100% live online via the ALYSTRO App — grouped by Class 6–7, 8–10 & 11–12.',
    delay: 500,
    typingMs: 950,
    step: 2,
  },
  {
    sender: 'user',
    text: 'And what do students get at the end?',
    delay: 1000,
    step: 3,
  },
  {
    sender: 'bot',
    text: 'Real hands-on projects for their portfolio, progress reports for parents & schools, and a QR-verifiable ALYSTRO Certificate! 🎓',
    delay: 500,
    typingMs: 950,
    step: 3,
  },
];

const STEPS = [
  {
    number: 1,
    label: 'STEP 1',
    title: 'Book Your Free 3-Day Demo',
    desc: 'Try live classes in AI, Coding, Video Editing & Freelancing with zero cost or commitment.',
    icon: CalendarCheck,
    accent: 'bg-brand-50 text-brand-600 border-brand-200/80',
    labelColor: 'text-brand-600',
    prompt: 'Tell me about the Free 3-Day Demo',
  },
  {
    number: 2,
    label: 'STEP 2',
    title: 'Join Your Grade-Level Batch',
    desc: '45-minute live sessions Mon–Fri tailored for Classes 6–7, 8–10 & 11–12 with mentors.',
    icon: Users,
    accent: 'bg-sky-50 text-sky-600 border-sky-200/80',
    labelColor: 'text-sky-600',
    prompt: 'What are the class timings & schedule?',
  },
  {
    number: 3,
    label: 'STEP 3',
    title: 'Build Projects & Get Certified',
    desc: 'Create real portfolio projects and earn a verifiable ALYSTRO Certificate of Completion.',
    icon: Award,
    accent: 'bg-emerald-50 text-emerald-600 border-emerald-200/80',
    labelColor: 'text-emerald-600',
    prompt: 'Do students get a certificate?',
  },
];

const QUICK_REPLIES = [
  'What do you teach?',
  'Free Demo?',
  'Certificates?',
  'For Schools?',
  'Contact Info',
];

function getSmartReply(input: string): { text: string; step: number } {
  const q = input.toLowerCase();

  if (q.includes('demo') || q.includes('free') || q.includes('trial') || q.includes('try')) {
    return {
      text: 'Our 3-Day FREE Demo lets students experience live classes in AI, Coding & Video Editing at ₹0 cost. Tap "Book Free 3-Day Demo" on the left to reserve a slot! 📅',
      step: 1,
    };
  }
  if (
    q.includes('teach') ||
    q.includes('subject') ||
    q.includes('course') ||
    q.includes('ai') ||
    q.includes('coding') ||
    q.includes('video') ||
    q.includes('freelanc')
  ) {
    return {
      text: 'We teach 4 practical pillars:\n• Artificial Intelligence (tools & smart prompting)\n• Coding (web & Python mini projects)\n• Video Editing (reels, cuts & audio)\n• Freelancing (portfolios & client skills) 🚀',
      step: 1,
    };
  }
  if (
    q.includes('time') ||
    q.includes('timing') ||
    q.includes('schedule') ||
    q.includes('duration') ||
    q.includes('day') ||
    q.includes('week') ||
    q.includes('online')
  ) {
    return {
      text: 'The program runs for 3 months, Monday to Friday, 45 minutes daily — 100% live online via the ALYSTRO App. Saturdays & Sundays are off so regular school stays balanced!',
      step: 2,
    };
  }
  if (q.includes('class') || q.includes('grade') || q.includes('age') || q.includes('level') || q.includes('batch')) {
    return {
      text: 'We group students into 3 tailored tracks:\n• Classes 6–7: Foundation Level\n• Classes 8–10: Skill Development (Most Popular)\n• Classes 11–12: Advanced & Career Ready',
      step: 2,
    };
  }
  if (q.includes('cert') || q.includes('verify') || q.includes('badge') || q.includes('report')) {
    return {
      text: 'Yes! Every student who completes the program earns an official ALYSTRO Certificate with a unique ID that anyone can verify instantly at /verify. Parents & schools also get progress reports. 🎓',
      step: 3,
    };
  }
  if (q.includes('school') || q.includes('partner') || q.includes('principal') || q.includes('fee') || q.includes('price') || q.includes('cost')) {
    return {
      text: 'Partnering schools get turnkey live delivery, student dashboards, progress reports & custom batch pricing! Check "For Schools" or call +91 93529 06921 to discuss your school.',
      step: 3,
    };
  }
  if (q.includes('contact') || q.includes('phone') || q.includes('email') || q.includes('call') || q.includes('jaipur') || q.includes('address')) {
    return {
      text: 'Reach the ALYSTRO team anytime:\n📞 +91 93529 06921\n✉️ Alystro64@gmail.com\n📍 Pratap Nagar, Sector 10, Jaipur',
      step: 3,
    };
  }
  if (q.includes('hi') || q.includes('hello') || q.includes('hey')) {
    return {
      text: 'Hey there! 👋 Ask me anything about our subjects, timings, 3-day free demo, certificates, or school partnerships!',
      step: 1,
    };
  }

  return {
    text: 'Great question! Try asking about our subjects, timings, free 3-day demo, certificates, or school partnerships — or reach us at +91 93529 06921. 😊',
    step: 2,
  };
}

export const InteractiveChatGuide: React.FC<InteractiveChatGuideProps> = ({
  onOpenDemoModal,
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [activeStep, setActiveStep] = useState<number>(1);
  const [inputValue, setInputValue] = useState('');
  const [replayKey, setReplayKey] = useState(0);
  const [hasEntered, setHasEntered] = useState(false);

  const sectionRef = useRef<HTMLElement | null>(null);
  const chatScrollRef = useRef<HTMLDivElement | null>(null);
  const timersRef = useRef<number[]>([]);
  const msgIdRef = useRef(1);
  const userInteractedRef = useRef(false);

  const clearTimers = () => {
    timersRef.current.forEach((t) => window.clearTimeout(t));
    timersRef.current = [];
  };

  // Start animation when section scrolls into view
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setHasEntered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Auto-play scripted conversation
  useEffect(() => {
    if (!hasEntered) return;

    clearTimers();
    userInteractedRef.current = false;
    setMessages([]);
    setIsTyping(false);
    setActiveStep(1);

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setMessages(
        SCRIPTED_SEQUENCE.map((item, idx) => ({
          id: idx + 1,
          sender: item.sender,
          text: item.text,
          time: getTimeLabel(),
          step: item.step,
        }))
      );
      msgIdRef.current = SCRIPTED_SEQUENCE.length + 1;
      setActiveStep(3);
      return;
    }

    let elapsed = 0;

    SCRIPTED_SEQUENCE.forEach((item) => {
      elapsed += item.delay;

      if (item.sender === 'bot' && item.typingMs) {
        const startTypingAt = elapsed;
        timersRef.current.push(
          window.setTimeout(() => {
            if (userInteractedRef.current) return;
            setIsTyping(true);
            setActiveStep(item.step);
          }, startTypingAt)
        );
        elapsed += item.typingMs;
      }

      const showMsgAt = elapsed;
      timersRef.current.push(
        window.setTimeout(() => {
          if (userInteractedRef.current) return;
          setIsTyping(false);
          setActiveStep(item.step);
          setMessages((prev) => [
            ...prev,
            {
              id: msgIdRef.current++,
              sender: item.sender,
              text: item.text,
              time: getTimeLabel(),
              step: item.step,
            },
          ]);
        }, showMsgAt)
      );
    });

    return () => clearTimers();
  }, [hasEntered, replayKey]);

  // Keep only the inner chat container scrolled to the bottom
  useEffect(() => {
    const box = chatScrollRef.current;
    if (!box) return;
    box.scrollTo({ top: box.scrollHeight, behavior: 'smooth' });
  }, [messages, isTyping]);

  const sendUserQuestion = (rawText: string) => {
    const text = rawText.trim();
    if (!text) return;

    userInteractedRef.current = true;
    clearTimers();
    setInputValue('');

    const userMsg: ChatMessage = {
      id: msgIdRef.current++,
      sender: 'user',
      text,
      time: getTimeLabel(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setIsTyping(true);

    const reply = getSmartReply(text);
    const t = window.setTimeout(() => {
      setIsTyping(false);
      setActiveStep(reply.step);
      setMessages((prev) => [
        ...prev,
        {
          id: msgIdRef.current++,
          sender: 'bot',
          text: reply.text,
          time: getTimeLabel(),
          step: reply.step,
        },
      ]);
    }, 650);
    timersRef.current.push(t);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendUserQuestion(inputValue);
  };

  const handleReplay = () => {
    setHasEntered(true);
    setReplayKey((k) => k + 1);
  };

  return (
    <section
      ref={sectionRef}
      className="py-16 sm:py-24 bg-white border-y border-slate-200/70 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* ── LEFT COLUMN: Interactive 3-Step Guide ── */}
          <div className="lg:col-span-6 text-center lg:text-left">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-brand-50 border border-brand-200/70 text-[11px] font-bold uppercase tracking-wider text-brand-700 mb-4">
              <Sparkles className="w-3.5 h-3.5 text-brand-500" />
              Interactive Guide
            </span>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-display tracking-tight leading-[1.1] text-navy-950">
              How to Start Your{' '}
              <span className="text-hero-gradient block sm:inline">
                ALYSTRO Journey
              </span>
            </h2>

            <p className="text-slate-600 text-sm sm:text-base mt-3 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              See how ALYSTRO works in under a minute. Follow the 3 simple steps — or chat live with the assistant inside the phone!
            </p>

            {/* Step Cards */}
            <div className="mt-7 space-y-3.5 text-left">
              {STEPS.map((step) => {
                const Icon = step.icon;
                const isActive = activeStep === step.number;
                return (
                  <button
                    key={step.number}
                    type="button"
                    onClick={() => sendUserQuestion(step.prompt)}
                    className={`w-full flex items-start gap-4 p-4 sm:p-5 rounded-2xl border transition-all duration-200 text-left cursor-pointer group ${
                      isActive
                        ? 'bg-brand-50/50 border-brand-300 shadow-card ring-1 ring-brand-500/20 translate-x-0 lg:translate-x-1'
                        : 'bg-slate-50/70 border-slate-200/80 hover:bg-white hover:border-slate-300 hover:shadow-soft'
                    }`}
                  >
                    <div
                      className={`w-11 h-11 rounded-xl border flex items-center justify-center shrink-0 transition-transform group-hover:scale-105 ${step.accent}`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <span className={`text-[10px] font-extrabold uppercase tracking-widest ${step.labelColor}`}>
                          {step.label}
                        </span>
                        <span className="text-[11px] font-semibold text-slate-400 group-hover:text-brand-600 transition-colors flex items-center gap-0.5">
                          Ask <ArrowRight className="w-3 h-3" />
                        </span>
                      </div>
                      <h3 className="text-sm sm:text-base font-extrabold text-navy-950 font-display mt-0.5">
                        {step.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-500 leading-relaxed mt-0.5">
                        {step.desc}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* CTA Buttons */}
            <div className="mt-7 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3">
              <button
                type="button"
                onClick={onOpenDemoModal}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-brand-500 hover:bg-brand-600 text-white font-bold text-sm shadow-lg shadow-brand-500/30 hover:-translate-y-0.5 transition-all"
              >
                <Rocket className="w-4 h-4" />
                Book Free 3-Day Demo
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={handleReplay}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white hover:bg-slate-50 text-navy-950 border border-slate-200 font-bold text-sm shadow-soft transition-all"
              >
                <RefreshCw className="w-4 h-4 text-brand-500" />
                Replay Conversation
              </button>
            </div>
          </div>

          {/* ── RIGHT COLUMN: Interactive Smartphone Chat Mockup ── */}
          <div className="lg:col-span-6 flex items-center justify-center relative">
            {/* Soft blue glow behind phone */}
            <div
              className="absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full blur-3xl opacity-25 pointer-events-none"
              style={{
                background:
                  'radial-gradient(circle, #168BFF 0%, #38BDF8 50%, transparent 75%)',
              }}
              aria-hidden="true"
            />

            {/* Phone Frame */}
            <div className="relative w-full max-w-[360px] rounded-[2.75rem] p-2.5 bg-slate-900 shadow-2xl shadow-navy-950/35 ring-1 ring-slate-700/80">
              <div className="rounded-[2.2rem] overflow-hidden bg-[#06152F] flex flex-col h-[560px] sm:h-[600px] border border-white/10">
                {/* Status Bar */}
                <div className="px-6 pt-3 pb-2 flex items-center justify-between text-[11px] font-semibold text-slate-200 bg-[#081B3A]">
                  <span>{getTimeLabel()}</span>
                  <div className="w-16 h-4 rounded-full bg-black/70" aria-hidden="true" />
                  <div className="flex items-center gap-1.5">
                    <Wifi className="w-3.5 h-3.5" />
                    <BatteryFull className="w-4 h-4 text-emerald-400" />
                  </div>
                </div>

                {/* Chat Header */}
                <div className="px-4 py-3 bg-[#0B2248] border-b border-white/10 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-brand-600 to-sky-400 flex items-center justify-center text-white font-extrabold text-sm shadow-md">
                        A
                      </div>
                      <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-emerald-400 border-2 border-[#0B2248]" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-white leading-tight">
                        ALYSTRO Assistant
                      </p>
                      <p className="text-[11px] font-medium text-emerald-400">
                        {isTyping ? 'typing...' : 'Online • Replies instantly'}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 text-slate-300">
                    <Phone className="w-4 h-4" />
                    <Video className="w-4 h-4" />
                  </div>
                </div>

                {/* Messages Area */}
                <div
                  ref={chatScrollRef}
                  className="flex-1 overflow-y-auto px-3.5 py-4 space-y-3 bg-[radial-gradient(circle_at_top_right,rgba(22,139,255,0.12),transparent_60%)] no-scrollbar"
                >
                  <div className="flex justify-center">
                    <span className="px-3 py-0.5 rounded-full bg-white/10 border border-white/10 text-[10px] font-bold tracking-wider text-slate-300 uppercase">
                      Today
                    </span>
                  </div>

                  {messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex flex-col anim-fade-up ${
                        msg.sender === 'user' ? 'items-end' : 'items-start'
                      }`}
                    >
                      <div
                        className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-[12.5px] leading-relaxed whitespace-pre-line shadow-sm ${
                          msg.sender === 'bot'
                            ? 'bg-gradient-to-br from-brand-600 to-brand-500 text-white rounded-tl-md border border-brand-400/30'
                            : 'bg-slate-800/95 text-slate-100 rounded-tr-md border border-white/10'
                        }`}
                      >
                        {msg.text}
                      </div>
                      <span className="mt-1 px-1 text-[10px] text-slate-400 inline-flex items-center gap-1">
                        {msg.time}
                        {msg.sender === 'user' && (
                          <CheckCheck className="w-3 h-3 text-sky-400" />
                        )}
                      </span>
                    </div>
                  ))}

                  {/* Typing Dots */}
                  {isTyping && (
                    <div className="flex items-start">
                      <div className="bg-brand-600/80 border border-brand-400/30 rounded-2xl rounded-tl-md px-4 py-3 flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-white animate-bounce [animation-delay:-0.3s]" />
                        <span className="w-1.5 h-1.5 rounded-full bg-white animate-bounce [animation-delay:-0.15s]" />
                        <span className="w-1.5 h-1.5 rounded-full bg-white animate-bounce" />
                      </div>
                    </div>
                  )}
                </div>

                {/* Quick Reply Chips */}
                <div className="px-3 py-2 bg-[#081B3A] border-t border-white/10 flex gap-1.5 overflow-x-auto no-scrollbar">
                  {QUICK_REPLIES.map((chip) => (
                    <button
                      key={chip}
                      type="button"
                      onClick={() => sendUserQuestion(chip)}
                      className="shrink-0 px-2.5 py-1 rounded-full bg-white/8 hover:bg-brand-500/30 border border-white/15 hover:border-brand-400/60 text-[11px] font-medium text-sky-200 transition-colors cursor-pointer"
                    >
                      {chip}
                    </button>
                  ))}
                </div>

                {/* Live Chat Input */}
                <form
                  onSubmit={handleSubmit}
                  className="p-3 bg-[#0B2248] border-t border-white/10 flex items-center gap-2"
                >
                  <div className="flex-1 flex items-center gap-2 bg-slate-900/80 border border-white/10 rounded-full px-3.5 py-2">
                    <MessageCircle className="w-4 h-4 text-slate-400 shrink-0" />
                    <input
                      type="text"
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      placeholder="Ask about ALYSTRO..."
                      className="w-full bg-transparent text-xs text-white placeholder-slate-400 focus:outline-none"
                      aria-label="Ask ALYSTRO Assistant a question"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-9 h-9 rounded-full bg-brand-500 hover:bg-brand-400 text-white flex items-center justify-center shadow-md shadow-brand-500/30 transition-all shrink-0 cursor-pointer"
                    aria-label="Send message"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
