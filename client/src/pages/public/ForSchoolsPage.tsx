import React, { useState } from 'react';
import {
  Award,
  BarChart3,
  BookOpen,
  CalendarCheck,
  CheckCircle2,
  ChevronDown,
  Download,
  Gift,
  Globe,
  Layers,
  Rocket,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Sprout,
  Star,
  TrendingUp,
  Users,
  Zap,
  ArrowRight,
  School,
} from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { BookDemoModal } from '../../components/modals/BookDemoModal';

export const ForSchoolsPage: React.FC = () => {
  const [demoModalOpen, setDemoModalOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(0);

  const heroStats = [
    { value: '25+', label: 'Partner Schools' },
    { value: '5,000+', label: 'Students Trained' },
    { value: '₹0', label: 'Lab Upgrade Cost' },
    { value: '3 Days', label: 'Free School Demo' },
  ];

  const partnershipBenefits = [
    {
      title: 'Structured Curriculum',
      desc: 'Pre-planned 3-month lesson plans, assignments, and rubrics tailored to school calendars.',
      icon: BookOpen,
      color: 'bg-brand-50 text-brand-600 border-brand-100',
    },
    {
      title: 'Live Expert Mentors',
      desc: 'Experienced educators conduct interactive workshops and handle all technical training.',
      icon: Users,
      color: 'bg-sky-50 text-sky-600 border-sky-100',
    },
    {
      title: '80% Practical Learning',
      desc: 'Hands-on activities in every class so students leave with tangible creative outputs.',
      icon: Layers,
      color: 'bg-emerald-50 text-emerald-600 border-emerald-100',
    },
    {
      title: 'Student Portfolios',
      desc: 'Every student builds real projects across AI, Coding, Video Editing & Freelancing.',
      icon: Sparkles,
      color: 'bg-indigo-50 text-indigo-600 border-indigo-100',
    },
    {
      title: 'Verifiable Certificates',
      desc: 'Official ALYSTRO digital certificates with unique IDs verifiable online anytime.',
      icon: Award,
      color: 'bg-amber-50 text-amber-600 border-amber-100',
    },
    {
      title: 'Dedicated Coordination',
      desc: 'A personal academic manager works alongside your computer faculty and leadership.',
      icon: ShieldCheck,
      color: 'bg-rose-50 text-rose-600 border-rose-100',
    },
  ];

  const steps = [
    {
      number: '01',
      title: 'School Connect',
      desc: 'Quick 15-minute discovery call with your principal or academic coordinator.',
      icon: School,
    },
    {
      number: '02',
      title: 'Free 3-Day Demo',
      desc: 'Live interactive demo sessions conducted for your students and faculty.',
      icon: CalendarCheck,
    },
    {
      number: '03',
      title: 'Program Setup',
      desc: 'Map timetable, finalize grade batches, and provision portal access.',
      icon: Layers,
    },
    {
      number: '04',
      title: 'Classes Launch',
      desc: 'Live daily 45-minute sessions kick off with full mentor & reporting support.',
      icon: Rocket,
    },
  ];

  const partnershipPrograms = [
    {
      level: 'Classes 6–7',
      name: 'Foundation Level',
      desc: 'AI basics, creative video making, digital safety, and curiosity building in young learners.',
      session: '45 Min • Flexible Timetable',
      icon: Sprout,
      iconWrap: 'bg-emerald-50 border-emerald-200/70 text-emerald-600',
      badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200/70',
      topBar: 'from-emerald-500 to-teal-400',
      ctaClass: 'bg-slate-50 text-navy-950 border border-slate-200 hover:bg-emerald-600 hover:text-white hover:border-emerald-600',
      features: [
        'Introduction to AI & Prompting',
        'Basic Video Editing',
        'Safe Internet Habits',
        'Mini Creative Projects',
      ],
      featured: false,
    },
    {
      level: 'Classes 8–10',
      name: 'Skill Development Level',
      desc: 'Practical coding, content creation, research productivity, and digital portfolio foundations.',
      session: '45 Min • Weekly Hands-on Lab',
      icon: Zap,
      iconWrap: 'bg-brand-50 border-brand-200/80 text-brand-600',
      badgeClass: 'bg-brand-50 text-brand-700 border-brand-200/80',
      topBar: 'from-brand-500 to-sky-400',
      ctaClass: 'bg-brand-500 text-white shadow-lg shadow-brand-500/25 hover:bg-brand-600',
      features: [
        'Generative AI Workflows',
        'Multi-Track Video Editing',
        'Coding Fundamentals',
        'Freelance & Career Concepts',
      ],
      featured: true,
    },
    {
      level: 'Classes 11–12',
      name: 'Advanced & Career Ready',
      desc: 'Applied AI, commercial media production, tech entrepreneurship, and career-focused portfolios.',
      session: '45 Min • Capstone Project Lab',
      icon: Rocket,
      iconWrap: 'bg-indigo-50 border-indigo-200/70 text-indigo-600',
      badgeClass: 'bg-indigo-50 text-indigo-700 border-indigo-200/70',
      topBar: 'from-indigo-500 to-violet-500',
      ctaClass: 'bg-slate-50 text-navy-950 border border-slate-200 hover:bg-indigo-600 hover:text-white hover:border-indigo-600',
      features: [
        'Applied AI Architecture',
        'Professional Media Production',
        'College-Ready Portfolio',
        'Industry Mentor Review',
      ],
      featured: false,
    },
  ];

  const additionalSupport = [
    'Projector & Classroom Technology Support',
    'School onboarding & staff orientation',
    'Student & teacher access management',
    'Progress reporting & digital promotion guidance',
  ];

  const faqs = [
    {
      q: 'Does the school need to invest in new computers or expensive software?',
      a: 'No. All ALYSTRO tools are cloud-based and run smoothly on your existing school computers and modern web browsers. No costly GPU workstations are necessary.',
    },
    {
      q: 'How does ALYSTRO coordinate with our existing computer teachers?',
      a: 'We work alongside your faculty! Your computer teachers receive free observer credentials, teaching materials, and co-host live sessions.',
    },
    {
      q: 'How are parents informed about student progress?',
      a: 'Parents receive project links, milestone completion alerts, and digital certificates via our school portal. Regular progress reports are shared with parents and school management.',
    },
    {
      q: 'Can our school get a customized timetable?',
      a: 'Yes, batches are scheduled around your zero-period, SUPW/hobby clubs, or regular computer period slots. Sessions run Monday to Friday, 45 minutes daily.',
    },
    {
      q: 'What if the school does not reach the 300-student enrollment milestone?',
      a: 'No problem at all. The school still receives institutional revenue sharing on eligible enrollments, plus continued technical support, student enrollment guidance, promotion support, and full partnership assistance.',
    },
    {
      q: 'What is the value of technology benefits under the partnership?',
      a: 'Upon achieving the 300-student enrollment milestone, ALYSTRO provides a free Professional School Website and a free School Mobile App — complete digital technology benefits provided under school partnership terms at no additional cost.',
    },
  ];

  const handleDownloadBrochure = () => {
    alert('ALYSTRO School Partnership Curriculum Brochure (2026-27 Edition) has started downloading.');
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* ═══════════════════════════════════════════════════
          1. FULL-WIDTH DARK NAVY HERO
         ═══════════════════════════════════════════════════ */}
      <section className="relative bg-hero-dark text-white overflow-hidden border-b border-navy-800">
        <div
          className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_75%_35%,rgba(22,139,255,0.18),transparent_60%)]"
          aria-hidden="true"
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            <div className="lg:col-span-7 text-center lg:text-left space-y-5">
              <div className="inline-flex justify-center lg:justify-start">
                <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-brand-400/35 bg-brand-500/15 text-xs font-bold uppercase tracking-wider text-brand-200">
                  <School className="w-3.5 h-3.5 text-brand-300" />
                  Institutional Partnership
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-extrabold font-display tracking-tight leading-[1.08]">
                Bring Future Skills{' '}
                <span className="text-hero-gradient block sm:inline">
                  Into Your School
                </span>
              </h1>

              <p className="text-slate-300 text-sm sm:text-base max-w-xl mx-auto lg:mx-0 leading-relaxed">
                Partner with ALYSTRO to deliver practical <strong>AI, Coding, Video Editing &amp; Freelancing</strong> skills to Classes 6–12 — with live mentors, verifiable certificates, and zero lab upgrade cost.
              </p>

              <p className="text-xs sm:text-sm text-brand-200/90 italic font-medium max-w-lg mx-auto lg:mx-0 border-l-2 border-brand-400 pl-3 text-left">
                "We Grow Together — your students gain future skills, your school gets modern technology support."
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-2">
                <Button
                  variant="primary"
                  size="lg"
                  onClick={() => setDemoModalOpen(true)}
                  className="w-full sm:w-auto px-8 shadow-lg shadow-brand-500/35"
                  rightIcon={<ArrowRight className="w-4 h-4" />}
                >
                  Book a School Demo
                </Button>
                <button
                  type="button"
                  onClick={handleDownloadBrochure}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl border border-white/25 bg-white/8 hover:bg-white/15 text-white font-bold text-sm transition-all"
                  style={{ background: 'rgba(255,255,255,0.07)' }}
                >
                  <Download className="w-4 h-4" />
                  Download Brochure
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative rounded-[2rem] overflow-hidden border-2 border-white/15 shadow-2xl shadow-brand-900/50 group">
                <img
                  src="/images/indian_school_campus.jpg"
                  alt="Modern Indian school campus partnering with ALYSTRO"
                  className="w-full h-72 sm:h-[360px] object-cover group-hover:scale-[1.03] transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#06152F]/85 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3 bg-navy-950/75 backdrop-blur-md border border-white/15 rounded-2xl p-3.5">
                  <div>
                    <p className="text-[10px] uppercase tracking-wider font-bold text-brand-300">
                      Turnkey EdTech Partner
                    </p>
                    <p className="text-xs sm:text-sm font-bold text-white">
                      Mon–Fri • 45 Min Daily • Live Online
                    </p>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-[10px] font-bold text-emerald-300 shrink-0">
                    No Setup Fee
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Stats Strip */}
          <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/10 rounded-2xl overflow-hidden border border-white/10">
            {heroStats.map((stat) => (
              <div
                key={stat.label}
                className="bg-white/[0.04] py-4 px-5 text-center hover:bg-white/[0.08] transition-colors"
              >
                <p className="text-2xl sm:text-3xl font-extrabold font-display text-white">
                  {stat.value}
                </p>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-300 mt-0.5">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ═══════════════════════════════════════════════════
            2. WHY PARTNER WITH ALYSTRO (6 Benefits Grid)
           ═══════════════════════════════════════════════════ */}
        <section className="py-16 sm:py-20">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <Badge variant="primary" className="mb-3">Why Schools Choose Us</Badge>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-navy-950 font-display tracking-tight">
              Why Partner With ALYSTRO?
            </h2>
            <p className="text-xs sm:text-base text-slate-600 mt-2">
              Everything your school needs to launch future-skills education — without hiring extra faculty or buying expensive hardware.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {partnershipBenefits.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-soft hover:shadow-card hover:border-brand-200 hover:-translate-y-1 transition-all duration-200 group"
                >
                  <div
                    className={`w-12 h-12 rounded-2xl border flex items-center justify-center mb-4 transition-transform group-hover:scale-105 ${item.color}`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-navy-950 font-display mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════
            3. HOW IT WORKS (4-Step Onboarding Timeline)
           ═══════════════════════════════════════════════════ */}
        <section className="py-12 sm:py-16">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-soft p-6 sm:p-10 lg:p-12">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <Badge variant="primary" className="mb-2.5">Simple Onboarding</Badge>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-navy-950 font-display tracking-tight">
                How It Works
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-1.5">
                Go from introductory call to live classes in 4 frictionless steps.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {steps.map((st, idx) => {
                const Icon = st.icon;
                return (
                  <div
                    key={st.number}
                    className="relative bg-slate-50/90 hover:bg-white rounded-2xl p-6 border border-slate-200 hover:border-brand-300 hover:shadow-soft transition-all group"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-11 h-11 rounded-xl bg-navy-950 text-brand-300 flex items-center justify-center shadow-sm group-hover:bg-brand-500 group-hover:text-white transition-colors">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-2xl font-extrabold text-slate-200 group-hover:text-brand-200 font-display transition-colors">
                        {st.number}
                      </span>
                    </div>
                    <h4 className="text-base font-bold text-navy-950 font-display mb-1.5">
                      {st.title}
                    </h4>
                    <p className="text-xs text-slate-500 leading-relaxed">{st.desc}</p>
                    {idx < steps.length - 1 && (
                      <ArrowRight
                        className="hidden lg:block w-4 h-4 text-slate-300 absolute -right-3.5 top-1/2 -translate-y-1/2 z-10"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════
            4. PARTNERSHIP PROGRAM FRAMEWORK (3 Tiers)
           ═══════════════════════════════════════════════════ */}
        <section className="py-12 sm:py-16">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <Badge variant="primary" className="mb-2.5">Curriculum &amp; Delivery Structure</Badge>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-navy-950 font-display tracking-tight">
              Partnership Program Framework
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-2">
              Three progressive tracks mapped cleanly to your school’s classes and computer lab schedule.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {partnershipPrograms.map((prog) => {
              const Icon = prog.icon;
              return (
                <div
                  key={prog.level}
                  className={`relative bg-white rounded-3xl overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 ${
                    prog.featured
                      ? 'border-2 border-brand-500 shadow-elevated md:-mt-2 md:mb-2'
                      : 'border border-slate-200 shadow-soft hover:shadow-card'
                  }`}
                >
                  <div className={`h-2 w-full bg-gradient-to-r ${prog.topBar}`} />
                  <div className="p-6 sm:p-7 flex flex-col flex-1">
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <div className="flex items-center gap-2">
                        <span className={`text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border ${prog.badgeClass}`}>
                          {prog.level}
                        </span>
                        {prog.featured && (
                          <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-brand-500 text-white">
                            Popular
                          </span>
                        )}
                      </div>
                      <div className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 ${prog.iconWrap}`}>
                        <Icon className="w-4 h-4" />
                      </div>
                    </div>

                    <h3 className="text-lg sm:text-xl font-extrabold text-navy-950 font-display mb-1">
                      {prog.name}
                    </h3>
                    <p className="text-[11px] font-semibold text-slate-400 mb-3">{prog.session}</p>
                    <p className="text-xs sm:text-sm text-slate-500 leading-relaxed mb-5">
                      {prog.desc}
                    </p>

                    <ul className="space-y-2.5 mb-6 pt-4 border-t border-slate-100 flex-1">
                      {prog.features.map((feat) => (
                        <li key={feat} className="text-xs sm:text-sm text-slate-700 flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>

                    <button
                      type="button"
                      onClick={() => setDemoModalOpen(true)}
                      className={`w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all group ${prog.ctaClass}`}
                    >
                      Request Syllabus &amp; Demo
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
          <p className="text-center text-xs text-slate-400 mt-6">
            Commercial terms and partnership proposals are customized during institutional onboarding.
          </p>
        </section>

        {/* ═══════════════════════════════════════════════════
            5. 300-STUDENT PARTNERSHIP MILESTONE
           ═══════════════════════════════════════════════════ */}
        <section className="py-6 sm:py-10">
          <div className="relative bg-hero-dark rounded-3xl overflow-hidden border border-navy-800 shadow-2xl p-6 sm:p-10 lg:p-12">
            <div
              className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_top_center,rgba(251,191,36,0.12),transparent_55%)]"
              aria-hidden="true"
            />
            <div className="relative z-10">
              <div className="text-center mb-10">
                <div className="inline-flex items-center gap-2 bg-amber-400/15 text-amber-300 border border-amber-400/30 rounded-full px-4 py-1.5 mb-4">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  <span className="text-xs font-bold uppercase tracking-wider">
                    Partnership Milestone
                  </span>
                </div>
                <h2 className="text-2xl sm:text-4xl font-extrabold text-white font-display mb-3">
                  300-Student Partnership Milestone
                </h2>
                <p className="text-slate-300 text-sm max-w-2xl mx-auto leading-relaxed">
                  Reach the 300-student enrollment milestone and unlock{' '}
                  <span className="text-amber-300 font-bold">
                    full school technology infrastructure benefits
                  </span>{' '}
                  — included at no additional cost under partnership terms.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div className="bg-white/[0.05] hover:bg-white/[0.08] rounded-2xl p-6 border border-white/10 hover:border-brand-400/40 transition-all">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-brand-500/20 border border-brand-400/25 flex items-center justify-center">
                      <Globe className="w-6 h-6 text-brand-300" />
                    </div>
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-brand-300">
                        Included Benefit
                      </span>
                      <h3 className="text-lg font-bold text-white font-display">
                        Professional School Website
                      </h3>
                    </div>
                  </div>
                  <p className="text-sm text-slate-300 mb-4 leading-relaxed">
                    Modern, mobile-responsive school website with admissions, gallery, announcements, and online inquiry systems.
                  </p>
                  <div className="flex items-center justify-between pt-3 border-t border-white/10">
                    <span className="text-xs text-slate-400">Partnership Inclusion</span>
                    <span className="text-xs font-extrabold text-emerald-400 uppercase tracking-wider">
                      Included for School
                    </span>
                  </div>
                </div>

                <div className="bg-white/[0.05] hover:bg-white/[0.08] rounded-2xl p-6 border border-white/10 hover:border-indigo-400/40 transition-all">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-indigo-500/20 border border-indigo-400/25 flex items-center justify-center">
                      <Smartphone className="w-6 h-6 text-indigo-300" />
                    </div>
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-300">
                        Included Benefit
                      </span>
                      <h3 className="text-lg font-bold text-white font-display">
                        School Mobile App
                      </h3>
                    </div>
                  </div>
                  <p className="text-sm text-slate-300 mb-4 leading-relaxed">
                    Dedicated student, teacher &amp; parent access with attendance, progress tracking, dashboards, and instant reporting.
                  </p>
                  <div className="flex items-center justify-between pt-3 border-t border-white/10">
                    <span className="text-xs text-slate-400">Partnership Inclusion</span>
                    <span className="text-xs font-extrabold text-emerald-400 uppercase tracking-wider">
                      Included for School
                    </span>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-brand-500/20 via-indigo-500/20 to-emerald-500/20 border border-white/15 rounded-2xl p-5 sm:p-6 text-center mb-8">
                <p className="text-[11px] font-bold uppercase tracking-widest text-amber-300 mb-1">
                  Integrated Technology Package
                </p>
                <p className="text-xl sm:text-3xl font-extrabold text-white font-display">
                  School Website + Mobile App + LMS
                </p>
                <p className="text-xs sm:text-sm text-slate-300 mt-1">
                  Provided at no additional cost under approved partnership milestone terms
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
                {additionalSupport.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-2.5 bg-white/[0.04] border border-white/10 rounded-xl p-3.5 text-slate-200 text-xs"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="text-center">
                <Button
                  variant="primary"
                  size="lg"
                  onClick={() => setDemoModalOpen(true)}
                  className="px-10 shadow-lg shadow-brand-500/35"
                  rightIcon={<ArrowRight className="w-4 h-4" />}
                >
                  Partner With ALYSTRO Today
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════
            6. INSTITUTIONAL COMMERCIALS
           ═══════════════════════════════════════════════════ */}
        <section className="py-12 sm:py-16">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-soft p-6 sm:p-10">
            <div className="text-center mb-8 max-w-xl mx-auto">
              <Badge variant="primary" className="mb-2">Institutional Commercials</Badge>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-navy-950 font-display">
                Mutual Growth &amp; Partnership Value
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-2">
                Transparent commercials structured to modernize school education with zero capital investment.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200 hover:border-brand-200 transition-colors">
                <div className="w-11 h-11 rounded-xl bg-brand-100 text-brand-600 flex items-center justify-center mb-4">
                  <TrendingUp className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-navy-950 mb-1.5">Institutional Revenue Share</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Schools receive attractive institutional margins on enrolled students, agreed mutually during formal onboarding.
                </p>
              </div>

              <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200 hover:border-indigo-200 transition-colors">
                <div className="w-11 h-11 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center mb-4">
                  <Globe className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-navy-950 mb-1.5">Zero Infrastructure Burden</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  All ALYSTRO tools run smoothly on standard web browsers — no expensive server hardware or GPU labs needed.
                </p>
              </div>

              <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200 hover:border-emerald-200 transition-colors">
                <div className="w-11 h-11 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center mb-4">
                  <BarChart3 className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-navy-950 mb-1.5">Dedicated Academic Support</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Includes faculty observer access, classroom orientation, parent progress reports, and student certifications.
                </p>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="text-xs text-slate-500 text-center sm:text-left">
                * Official partner fees, applicable GST, enrollment terms, and technology packages are detailed in your institution agreement.
              </p>
              <Button variant="primary" size="sm" onClick={() => setDemoModalOpen(true)} className="shrink-0">
                Request Commercial Proposal
              </Button>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════
            7. FREE 3-DAY DEMO SPLIT BANNER
           ═══════════════════════════════════════════════════ */}
        <section className="py-4 sm:py-6">
          <div className="bg-hero-dark rounded-3xl overflow-hidden border border-navy-800 shadow-2xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
              <div className="lg:col-span-6 h-64 lg:h-[340px] relative overflow-hidden">
                <img
                  src="/images/indian_classroom_workshop.jpg"
                  alt="Indian teacher conducting live ALYSTRO workshop"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#06152F]/60 hidden lg:block" />
              </div>
              <div className="lg:col-span-6 p-7 sm:p-12 text-white">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-emerald-300 bg-emerald-500/15 border border-emerald-400/30 px-3 py-1 rounded-full">
                  <Gift className="w-3.5 h-3.5" />
                  Zero Risk Experience
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold font-display mt-3 mb-3">
                  Free 3-Day Demo Session
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-6">
                  Let your students and teachers experience our live program with no commitment. See their creativity and engagement firsthand — completely free of cost.
                </p>
                <Button
                  variant="primary"
                  size="lg"
                  onClick={() => setDemoModalOpen(true)}
                  rightIcon={<ArrowRight className="w-4 h-4" />}
                >
                  Book Your Free Demo
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════
            8. FAQs ACCORDION
           ═══════════════════════════════════════════════════ */}
        <section className="max-w-4xl mx-auto py-16 sm:py-20">
          <div className="text-center mb-10">
            <Badge variant="primary" className="mb-2">Have Questions?</Badge>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-navy-950 font-display">
              Frequently Asked Questions
            </h3>
          </div>
          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = activeFaq === idx;
              return (
                <div
                  key={faq.q}
                  className={`rounded-2xl border bg-white overflow-hidden transition-all ${
                    isOpen ? 'border-brand-300 shadow-soft' : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setActiveFaq(isOpen ? null : idx)}
                    className="w-full p-5 text-left font-bold text-slate-900 flex items-center justify-between gap-4 hover:bg-slate-50/70 transition-colors"
                  >
                    <span className="text-sm sm:text-base">{faq.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 shrink-0 transition-transform ${
                        isOpen ? 'rotate-180 text-brand-500' : 'text-slate-400'
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 pt-3 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 bg-slate-50/40">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </div>

      <BookDemoModal isOpen={demoModalOpen} onClose={() => setDemoModalOpen(false)} />
    </div>
  );
};
