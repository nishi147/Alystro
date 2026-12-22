import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Briefcase,
  Calendar,
  Code2,
  GraduationCap,
  Layers,
  School,
  Sparkles,
  TrendingUp,
  Users,
  Video,
} from 'lucide-react';

// ── Hero classroom photo — replace this path to swap the image easily ──────────
const HERO_CLASSROOM_IMAGE = '/images/indian_classroom_workshop.jpg';

interface SkillTrack {
  id: string;
  label: string;
  icon: React.FC<{ className?: string }>;
  badge: string;
  project: string;
  meta: string;
  accent: string;
  activePill: string;
}

const SKILL_TRACKS: SkillTrack[] = [
  {
    id: 'coding',
    label: 'Coding',
    icon: Code2,
    badge: 'Builder Track',
    project: 'Interactive Solar System Web App & Python Games',
    meta: 'HTML • CSS • JavaScript • Python',
    accent: 'from-emerald-500/25 to-teal-500/10 border-emerald-400/35 text-emerald-300',
    activePill: 'bg-emerald-500/20 border-emerald-400/60 text-emerald-200 shadow-emerald-500/20',
  },
  {
    id: 'video',
    label: 'Video Editing',
    icon: Video,
    badge: 'Creator Track',
    project: 'Cinematic School Reels & Beat-Synced Aftermovies',
    meta: 'CapCut • Premiere Pro • DaVinci',
    accent: 'from-rose-500/25 to-pink-500/10 border-rose-400/35 text-rose-300',
    activePill: 'bg-rose-500/20 border-rose-400/60 text-rose-200 shadow-rose-500/20',
  },
  {
    id: 'ai',
    label: 'AI & Creativity',
    icon: Sparkles,
    badge: 'Future Track',
    project: 'Smart Study Prompt Assistant & AI Visual Stories',
    meta: 'Prompting • AI Tools • Safety',
    accent: 'from-brand-500/30 to-sky-500/10 border-brand-400/40 text-brand-200',
    activePill: 'bg-brand-500/25 border-brand-400/70 text-sky-100 shadow-brand-500/25',
  },
  {
    id: 'freelancing',
    label: 'Freelancing',
    icon: Briefcase,
    badge: 'Career Track',
    project: 'Client-Ready Branding Kit & Digital Portfolio',
    meta: 'Figma • Pitching • Portfolio',
    accent: 'from-amber-500/25 to-orange-500/10 border-amber-400/35 text-amber-300',
    activePill: 'bg-amber-500/20 border-amber-400/60 text-amber-200 shadow-amber-500/20',
  },
];

const HERO_FEATURES = [
  { icon: Users, label: 'Live Classes', sub: 'Daily mentor-led' },
  { icon: Layers, label: 'Hands-on Projects', sub: 'Portfolio-ready work' },
  { icon: Award, label: 'Recognized Certificates', sub: 'QR verifiable' },
  { icon: TrendingUp, label: 'Future-Ready Skills', sub: 'Classes 6 to 12' },
];

interface HeroSectionProps {
  onOpenDemoModal: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenDemoModal }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const activeSkill = SKILL_TRACKS[activeIndex];
  const ActiveIcon = activeSkill.icon;

  // Gently cycle through skill highlights unless user interacts/hovers
  useEffect(() => {
    if (isPaused) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SKILL_TRACKS.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const handleSelectSkill = (idx: number) => {
    setActiveIndex(idx);
    setIsPaused(true);
  };

  return (
    <section className="relative bg-hero-dark text-white overflow-hidden">
      {/* Subtle grid texture + ambient radial glows */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              'radial-gradient(rgba(148,163,184,0.8) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />
        <div className="absolute -top-24 -left-24 w-[520px] h-[520px] rounded-full bg-brand-500/10 blur-3xl" />
        <div className="absolute top-1/4 right-0 w-[580px] h-[520px] rounded-full bg-sky-500/15 blur-3xl" />
      </div>

      {/* Main Two-Column Grid */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 lg:pt-16 pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* ── LEFT COLUMN: Headline, Interactive Skill Switcher, CTAs ── */}
          <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
            {/* Pill badge */}
            <div className="anim-fade-up inline-flex justify-center lg:justify-start">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-brand-400/35 bg-brand-500/10 text-xs sm:text-sm font-semibold text-brand-100 backdrop-blur-sm">
                <GraduationCap className="w-4 h-4 text-amber-300 shrink-0" />
                Future-Ready Skills for Classes 6–12
              </span>
            </div>

            {/* Single-line Headline on Desktop */}
            <div className="anim-fade-up-d1">
              <h1 className="font-extrabold font-display tracking-tight leading-[1.08]">
                <span className="block text-[2rem] sm:text-5xl lg:text-[2.9rem] xl:text-[3.35rem] text-white sm:whitespace-nowrap">
                  Learn • Create • Build
                </span>
                <span className="block text-[2.1rem] sm:text-5xl lg:text-[3rem] xl:text-[3.45rem] text-hero-gradient mt-1.5">
                  Real Digital Skills
                </span>
              </h1>
              {/* Subtle blue accent bar */}
              <div className="mt-4 flex justify-center lg:justify-start">
                <div className="h-1 w-24 rounded-full bg-gradient-to-r from-brand-500 via-sky-400 to-transparent" />
              </div>
            </div>

            {/* Interactive Skill Selector Pills */}
            <div
              className="anim-fade-up-d2"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
            >
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2.5">
                Tap a skill to preview what students build:
              </p>
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2">
                {SKILL_TRACKS.map((skill, idx) => {
                  const Icon = skill.icon;
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={skill.id}
                      type="button"
                      onClick={() => handleSelectSkill(idx)}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 ${
                        isActive
                          ? `${skill.activePill} shadow-lg -translate-y-0.5`
                          : 'bg-white/[0.05] border-white/15 text-slate-300 hover:bg-white/[0.1] hover:text-white'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5 shrink-0" />
                      {skill.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Short Description */}
            <p className="anim-fade-up-d3 text-sm sm:text-base text-slate-300 max-w-lg mx-auto lg:mx-0 leading-relaxed">
              A practical 3-month skills program that helps students explore technology, build real projects and grow with confidence — in just 45 minutes a day.
            </p>

            {/* CTA Buttons */}
            <div className="anim-fade-up-d4 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-1">
              <button
                type="button"
                onClick={onOpenDemoModal}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-brand-500 hover:bg-brand-400 text-white font-bold text-sm sm:text-base shadow-lg shadow-brand-500/40 hover:shadow-brand-400/50 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-400"
              >
                <Calendar className="w-4 h-4 shrink-0" />
                Book Free 3-Day Demo
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>

              <Link to="/for-schools" className="w-full sm:w-auto">
                <button
                  type="button"
                  className="w-full inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl border border-white/25 bg-white/[0.07] hover:bg-white/[0.14] hover:border-white/40 text-white font-bold text-sm sm:text-base backdrop-blur-sm hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
                >
                  <School className="w-4 h-4 shrink-0" />
                  Partner With Your School
                </button>
              </Link>
            </div>
          </div>

          {/* ── RIGHT COLUMN: Authentic Classroom Photo + Live Skill Spotlight ── */}
          <div
            className="anim-fade-right lg:col-span-6 relative flex items-center justify-center lg:justify-end"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            {/* Ambient glow behind frame */}
            <div
              className="absolute inset-4 rounded-[2.5rem] blur-3xl opacity-30 pointer-events-none"
              style={{
                background:
                  'radial-gradient(ellipse at center, #168BFF 0%, #45B6FF 55%, transparent 80%)',
              }}
              aria-hidden="true"
            />

            <div className="relative w-full max-w-[560px]">
              {/* Photo Frame */}
              <div className="relative rounded-[2rem] overflow-hidden border-2 border-white/15 shadow-2xl shadow-brand-950/70 group bg-navy-900">
                <img
                  src={HERO_CLASSROOM_IMAGE}
                  alt="School students learning together on laptops with their teacher during an ALYSTRO session"
                  className="w-full h-72 sm:h-[380px] lg:h-[430px] object-cover object-center group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                  loading="eager"
                  decoding="async"
                />
                {/* Soft bottom scrim */}
                <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#06152F]/95 via-[#06152F]/45 to-transparent pointer-events-none" />

                {/* Top-right compact trust pill */}
                <div className="absolute top-4 right-4 flex items-center gap-2 px-3 py-1.5 rounded-full bg-navy-950/75 backdrop-blur-md border border-white/15 text-[11px] font-semibold text-white shadow-lg">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  5,000+ Students • 25+ Schools
                </div>

                {/* Interactive Skill Spotlight Bar synced with left pills */}
                <div className="absolute bottom-4 left-4 right-4">
                  <div
                    key={activeSkill.id}
                    className={`anim-fade-up rounded-2xl p-3.5 sm:p-4 backdrop-blur-md bg-[#06152F]/80 border bg-gradient-to-r ${activeSkill.accent} shadow-xl`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <div className="flex items-center gap-2">
                        <ActiveIcon className="w-4 h-4 shrink-0" />
                        <span className="text-[11px] font-extrabold uppercase tracking-wider">
                          {activeSkill.badge} • {activeSkill.label}
                        </span>
                      </div>
                      <div className="flex items-center gap-1" aria-hidden="true">
                        {SKILL_TRACKS.map((s, i) => (
                          <button
                            key={s.id}
                            type="button"
                            onClick={() => handleSelectSkill(i)}
                            className={`h-1.5 rounded-full transition-all cursor-pointer ${
                              i === activeIndex
                                ? 'w-5 bg-white'
                                : 'w-1.5 bg-white/35 hover:bg-white/60'
                            }`}
                            aria-label={`Preview ${s.label}`}
                          />
                        ))}
                      </div>
                    </div>
                    <p className="text-xs sm:text-sm font-bold text-white leading-snug">
                      {activeSkill.project}
                    </p>
                    <p className="text-[11px] text-slate-300 mt-0.5 font-medium">
                      {activeSkill.meta}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── BOTTOM 4 FEATURE HIGHLIGHTS ── */}
        <div className="anim-fade-in-d5 mt-12 lg:mt-14 grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/10 rounded-2xl overflow-hidden border border-white/10">
          {HERO_FEATURES.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <div
                key={feat.label}
                className={`group flex items-center gap-3.5 py-4 px-4 sm:px-5 bg-white/[0.04] hover:bg-white/[0.09] transition-colors ${
                  idx < HERO_FEATURES.length - 1 ? 'lg:border-r lg:border-white/10' : ''
                } ${idx < 2 ? 'border-b border-white/10 lg:border-b-0' : ''}`}
              >
                <div className="w-10 h-10 rounded-xl bg-brand-500/20 border border-brand-400/25 flex items-center justify-center shrink-0 group-hover:bg-brand-500 group-hover:border-brand-400 transition-colors">
                  <Icon className="w-5 h-5 text-brand-300 group-hover:text-white transition-colors" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs sm:text-sm font-bold text-white leading-tight truncate">
                    {feat.label}
                  </p>
                  <p className="text-[11px] text-slate-400 truncate mt-0.5">
                    {feat.sub}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Subtle bottom curve */}
      <div className="hero-wave" aria-hidden="true">
        <svg viewBox="0 0 1440 42" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" height="42">
          <path d="M0,22 C280,42 520,2 780,22 C1040,42 1260,6 1440,22 L1440,42 L0,42 Z" fill="#f8fafc" />
        </svg>
      </div>
    </section>
  );
};
