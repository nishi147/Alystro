import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  FileText,
  ShieldCheck,
  Mail,
  Phone,
  MapPin,
  ArrowLeft,
  Calendar,
  BookOpen,
  Lock,
  Users,
  Award,
  AlertCircle,
  CheckCircle2,
  Eye,
  Database,
  UserCheck,
} from 'lucide-react';
import { Badge } from '../../components/ui/Badge';

interface LegalPageProps {
  defaultTab?: 'terms' | 'privacy';
}

interface PolicySection {
  id: string;
  title: string;
  icon: React.ReactNode;
  content: React.ReactNode;
}

const LAST_UPDATED = 'December 2026';

export const LegalPage: React.FC<LegalPageProps> = ({ defaultTab = 'terms' }) => {
  const location = useLocation();
  const [activeTab, setActiveTab] = useState<'terms' | 'privacy'>(
    location.pathname === '/privacy' ? 'privacy' : defaultTab
  );

  useEffect(() => {
    if (location.pathname === '/privacy') {
      setActiveTab('privacy');
    } else if (location.pathname === '/terms') {
      setActiveTab('terms');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location.pathname]);

  const termsSections: PolicySection[] = [
    {
      id: 'acceptance',
      title: '1. Acceptance of Terms',
      icon: <CheckCircle2 className="w-5 h-5 text-brand-600" />,
      content: (
        <div className="space-y-3 text-sm text-slate-600 leading-relaxed">
          <p>
            Welcome to <strong>ALYSTRO</strong> ("we", "our", or "us"). By accessing our website, enrolling in our 3-month Future Skills Program, registering for a 3-day free demo, or using the ALYSTRO Student, Teacher, School Admin, or Admin portals, you agree to be bound by these Terms of Service.
          </p>
          <p>
            If you are a student under 18 years of age, your parent, legal guardian, or partnering school must review and consent to these Terms on your behalf before you use the platform.
          </p>
        </div>
      ),
    },
    {
      id: 'programs',
      title: '2. Programs & Enrollment',
      icon: <BookOpen className="w-5 h-5 text-brand-600" />,
      content: (
        <div className="space-y-3 text-sm text-slate-600 leading-relaxed">
          <p>
            ALYSTRO provides live, interactive online skill-development programs covering <strong>Artificial Intelligence, Coding, Video Editing, Digital Creativity, and Freelancing</strong> for students in Classes 6 to 12.
          </p>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>Standard cohorts run for 3 months, Monday to Friday, with 45-minute daily live sessions unless otherwise communicated to the school or batch.</li>
            <li>The 3-Day Free Demo Program is offered at no cost for evaluation purposes and does not obligate a student or school to enroll.</li>
            <li>Course schedules, mentors, batch assignments, and curriculum modules may be updated periodically to keep content accurate and industry-relevant.</li>
            <li>Students may access classes and resources through approved links, including official Google Classroom links assigned to their batch.</li>
          </ul>
        </div>
      ),
    },
    {
      id: 'accounts',
      title: '3. User Accounts & Security',
      icon: <Lock className="w-5 h-5 text-brand-600" />,
      content: (
        <div className="space-y-3 text-sm text-slate-600 leading-relaxed">
          <p>
            Access to dashboards is granted based on verified roles (Student, Teacher, School Admin, or Admin). When creating or using an account:
          </p>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>You must provide accurate, complete, and current registration details.</li>
            <li>You are responsible for safeguarding your login credentials and must not share your account with others.</li>
            <li>Accounts requiring verification remain in a pending state until approved by an authorized administrator.</li>
            <li>Notify ALYSTRO immediately at <a href="mailto:Alystro64@gmail.com" className="text-brand-600 font-medium hover:underline">Alystro64@gmail.com</a> if you suspect unauthorized access to your account.</li>
          </ul>
        </div>
      ),
    },
    {
      id: 'conduct',
      title: '4. Acceptable Use & Classroom Conduct',
      icon: <Users className="w-5 h-5 text-brand-600" />,
      content: (
        <div className="space-y-3 text-sm text-slate-600 leading-relaxed">
          <p>
            We are committed to maintaining a safe, respectful, and productive digital learning environment for every student. Users agree not to:
          </p>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>Engage in harassment, bullying, disruptive behavior, or inappropriate language during live sessions or in submitted work.</li>
            <li>Upload, share, or generate harmful, unlawful, plagiarized, or offensive content using AI or digital tools taught in the program.</li>
            <li>Attempt to bypass portal access controls, copy proprietary course systems, or interfere with platform security and availability.</li>
            <li>Record or redistribute live class content or mentor materials without written permission from ALYSTRO.</li>
          </ul>
          <p>
            Violation of these guidelines may result in temporary suspension or removal from a batch, with notification to the student's parent or partnering school.
          </p>
        </div>
      ),
    },
    {
      id: 'certificates',
      title: '5. Projects, Intellectual Property & Certificates',
      icon: <Award className="w-5 h-5 text-brand-600" />,
      content: (
        <div className="space-y-3 text-sm text-slate-600 leading-relaxed">
          <ul className="list-disc pl-5 space-y-1.5">
            <li><strong>ALYSTRO Content:</strong> All course structures, branding, website design, learning materials, and platform code remain the intellectual property of ALYSTRO.</li>
            <li><strong>Student Work:</strong> Students retain ownership of original projects they create. With prior student/parent/school approval, ALYSTRO may showcase exemplary projects on the Student Work gallery or promotional materials.</li>
            <li><strong>Verifiable Certificates:</strong> Certificates of Completion are issued to students who fulfill batch participation and assessment criteria. Each certificate carries a unique verification ID accessible via our public verification page.</li>
          </ul>
        </div>
      ),
    },
    {
      id: 'schools-fees',
      title: '6. School Partnerships & Payments',
      icon: <FileText className="w-5 h-5 text-brand-600" />,
      content: (
        <div className="space-y-3 text-sm text-slate-600 leading-relaxed">
          <p>
            Commercial terms, student batch pricing, milestone benefits (including any school tech packages), and billing schedules for partnering schools are governed by the respective School Partnership Agreement or invoice issued by ALYSTRO.
          </p>
          <p>
            Any refund or rescheduling request will be evaluated according to the specific enrollment agreement agreed upon prior to batch commencement.
          </p>
        </div>
      ),
    },
    {
      id: 'liability',
      title: '7. Disclaimers & Changes to Terms',
      icon: <AlertCircle className="w-5 h-5 text-brand-600" />,
      content: (
        <div className="space-y-3 text-sm text-slate-600 leading-relaxed">
          <p>
            While we strive to keep the platform reliable and educational content accurate, ALYSTRO is not liable for indirect interruptions caused by third-party services (such as internet providers, Google Classroom, or video-conferencing tools).
          </p>
          <p>
            We may update these Terms of Service from time to time. Continued use of the website or portals after updates are posted constitutes acceptance of the revised terms. These terms are governed by the laws of India, with jurisdiction in Jaipur, Rajasthan.
          </p>
        </div>
      ),
    },
  ];

  const privacySections: PolicySection[] = [
    {
      id: 'info-collected',
      title: '1. Information We Collect',
      icon: <Database className="w-5 h-5 text-emerald-600" />,
      content: (
        <div className="space-y-3 text-sm text-slate-600 leading-relaxed">
          <p>
            To deliver live classes, manage school partnerships, and issue verifiable certificates, we collect only the information necessary for educational and administrative purposes:
          </p>
          <ul className="list-disc pl-5 space-y-1.5">
            <li><strong>Account & Profile Details:</strong> Name, email address, phone number, role (student/teacher/school admin), class/grade level, and associated school.</li>
            <li><strong>School Inquiry & Demo Data:</strong> School name, city, contact person name, designation, official email, phone number, and preferred demo dates submitted via forms.</li>
            <li><strong>Academic Records:</strong> Batch assignments, attendance records, assignment submissions, quiz scores, teacher remarks, project links, and certificate records.</li>
            <li><strong>Technical Data:</strong> Basic browser and session details required to keep logins secure and troubleshoot technical issues.</li>
          </ul>
        </div>
      ),
    },
    {
      id: 'how-used',
      title: '2. How We Use Your Information',
      icon: <Eye className="w-5 h-5 text-emerald-600" />,
      content: (
        <div className="space-y-3 text-sm text-slate-600 leading-relaxed">
          <p>We use collected information strictly to:</p>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>Schedule and conduct live online classes, workshops, and 3-day free demos.</li>
            <li>Manage school partnerships, batch enrollments, and Google Classroom link assignments.</li>
            <li>Track genuine student attendance, learning progress, and share progress reports with parents and school management.</li>
            <li>Issue and publicly verify authentic ALYSTRO Certificates of Completion using certificate IDs.</li>
            <li>Respond to inquiries, provide academic support, and communicate important schedule or platform updates.</li>
          </ul>
        </div>
      ),
    },
    {
      id: 'children-privacy',
      title: '3. Student & Children’s Privacy',
      icon: <UserCheck className="w-5 h-5 text-emerald-600" />,
      content: (
        <div className="space-y-3 text-sm text-slate-600 leading-relaxed">
          <p>
            Because ALYSTRO serves students in Classes 6 to 12, protecting minor students' data is a top priority:
          </p>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>We never sell, rent, or trade student personal information to third-party advertisers.</li>
            <li>Student accounts are accessed only by the student, their assigned mentors, authorized school administrators, and ALYSTRO administrators.</li>
            <li>We do not display targeted advertisements on our learning portals.</li>
            <li>Parents or schools may request review, correction, or deletion of a student's personal records at any time.</li>
          </ul>
        </div>
      ),
    },
    {
      id: 'sharing',
      title: '4. Data Sharing & Third-Party Services',
      icon: <Users className="w-5 h-5 text-emerald-600" />,
      content: (
        <div className="space-y-3 text-sm text-slate-600 leading-relaxed">
          <p>We may share limited, relevant information only in the following cases:</p>
          <ul className="list-disc pl-5 space-y-1.5">
            <li><strong>With Partnering Schools:</strong> Attendance, progress, and performance data of enrolled students are shared with their respective school administration.</li>
            <li><strong>Public Certificate Verification:</strong> Entering a valid certificate ID on our verification page displays basic verification details (student name, program, issue date, and certificate status).</li>
            <li><strong>Essential Service Providers:</strong> Hosting, database, and educational tools (such as Google Classroom) used to operate the program under appropriate safeguards.</li>
            <li><strong>Legal Compliance:</strong> When required by applicable law, regulation, or lawful government request.</li>
          </ul>
        </div>
      ),
    },
    {
      id: 'security',
      title: '5. Data Security & Retention',
      icon: <Lock className="w-5 h-5 text-emerald-600" />,
      content: (
        <div className="space-y-3 text-sm text-slate-600 leading-relaxed">
          <p>
            We implement reasonable technical and organizational safeguards to protect user data, including hashed passwords, role-based access control, secure HTTPS connections, and restricted administrative access.
          </p>
          <p>
            We retain student and school records only as long as necessary to provide the program, maintain certificate verification integrity, and comply with legal or institutional record-keeping requirements.
          </p>
        </div>
      ),
    },
    {
      id: 'rights',
      title: '6. Your Choices & Rights',
      icon: <ShieldCheck className="w-5 h-5 text-emerald-600" />,
      content: (
        <div className="space-y-3 text-sm text-slate-600 leading-relaxed">
          <p>You (or a student's parent/guardian or school administrator) have the right to:</p>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>Request access to the personal information we hold about you or your student.</li>
            <li>Request correction of inaccurate or outdated profile details.</li>
            <li>Request deletion of your account or personal data, subject to necessary certificate/audit retention rules.</li>
            <li>Opt out of non-essential promotional communications at any time.</li>
          </ul>
          <p>
            To exercise any of these rights, contact our team using the contact details below. We will respond within a reasonable timeframe.
          </p>
        </div>
      ),
    },
  ];

  const activeSections = activeTab === 'terms' ? termsSections : privacySections;

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Dark Navy Hero Header */}
      <section className="relative bg-hero-dark text-white pt-12 pb-16 overflow-hidden border-b border-navy-800">
        <div
          className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_70%_20%,rgba(22,139,255,0.16),transparent_60%)]"
          aria-hidden="true"
        />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-brand-300 hover:text-white transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <Badge variant="navy" className="mb-3">
                Legal &amp; Trust Center
              </Badge>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-display tracking-tight">
                {activeTab === 'terms' ? 'Terms of Service' : 'Privacy Policy'}
              </h1>
              <p className="text-slate-300 text-sm sm:text-base mt-2 max-w-2xl leading-relaxed">
                {activeTab === 'terms'
                  ? 'Clear guidelines governing the use of ALYSTRO’s website, live programs, portals, and verifiable certificates.'
                  : 'How ALYSTRO collects, protects, and responsibly handles student, parent, teacher, and school information.'}
              </p>
            </div>
            <div className="inline-flex items-center gap-2 text-xs text-slate-300 bg-white/10 border border-white/15 px-3.5 py-2 rounded-xl shrink-0">
              <Calendar className="w-4 h-4 text-brand-300" />
              Last updated: <span className="font-semibold text-white">{LAST_UPDATED}</span>
            </div>
          </div>

          {/* Tab Switcher for BOTH Terms of Service & Privacy Policy */}
          <div className="mt-8 inline-flex p-1.5 rounded-2xl bg-navy-900/90 border border-white/15 gap-1.5">
            <Link
              to="/terms"
              onClick={() => setActiveTab('terms')}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-all ${
                activeTab === 'terms'
                  ? 'bg-brand-500 text-white shadow-lg shadow-brand-500/30'
                  : 'text-slate-300 hover:text-white hover:bg-white/5'
              }`}
            >
              <FileText className="w-4 h-4" />
              Terms of Service
            </Link>
            <Link
              to="/privacy"
              onClick={() => setActiveTab('privacy')}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-all ${
                activeTab === 'privacy'
                  ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/30'
                  : 'text-slate-300 hover:text-white hover:bg-white/5'
              }`}
            >
              <ShieldCheck className="w-4 h-4" />
              Privacy Policy
            </Link>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Quick Jump Sidebar */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24">
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-soft">
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                On This Page
              </h2>
              <nav className="space-y-1">
                {activeSections.map((sec) => (
                  <a
                    key={sec.id}
                    href={`#${sec.id}`}
                    className="block px-3 py-2 rounded-lg text-xs sm:text-sm font-medium text-slate-600 hover:text-brand-600 hover:bg-brand-50/70 transition-colors"
                  >
                    {sec.title}
                  </a>
                ))}
              </nav>

              <div className="mt-5 pt-5 border-t border-slate-100">
                <p className="text-xs font-semibold text-slate-500 mb-2">
                  Looking for the other document?
                </p>
                {activeTab === 'terms' ? (
                  <Link
                    to="/privacy"
                    onClick={() => setActiveTab('privacy')}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 hover:text-emerald-700"
                  >
                    <ShieldCheck className="w-4 h-4" />
                    View Privacy Policy →
                  </Link>
                ) : (
                  <Link
                    to="/terms"
                    onClick={() => setActiveTab('terms')}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-600 hover:text-brand-700"
                  >
                    <FileText className="w-4 h-4" />
                    View Terms of Service →
                  </Link>
                )}
              </div>
            </div>
          </aside>

          {/* Policy Cards */}
          <div className="lg:col-span-8 space-y-5">
            {activeSections.map((sec) => (
              <article
                key={sec.id}
                id={sec.id}
                className="scroll-mt-28 bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 shadow-soft"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                      activeTab === 'terms'
                        ? 'bg-brand-50 border border-brand-100'
                        : 'bg-emerald-50 border border-emerald-100'
                    }`}
                  >
                    {sec.icon}
                  </div>
                  <h2 className="text-lg sm:text-xl font-bold text-navy-950 font-display">
                    {sec.title}
                  </h2>
                </div>
                {sec.content}
              </article>
            ))}

            {/* Contact Card */}
            <div className="bg-navy-950 text-white rounded-2xl p-6 sm:p-8 border border-navy-800">
              <h3 className="text-lg font-bold font-display mb-1">
                Questions about our {activeTab === 'terms' ? 'Terms' : 'Privacy Policy'}?
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 mb-5">
                Reach out to the ALYSTRO team anytime for clarifications, school agreements, or data requests.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-slate-300">
                <a
                  href="mailto:Alystro64@gmail.com"
                  className="flex items-center gap-2.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl p-3 transition-colors"
                >
                  <Mail className="w-4 h-4 text-brand-400 shrink-0" />
                  <span className="truncate">Alystro64@gmail.com</span>
                </a>
                <a
                  href="tel:+919352906921"
                  className="flex items-center gap-2.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl p-3 transition-colors"
                >
                  <Phone className="w-4 h-4 text-brand-400 shrink-0" />
                  <span>+91 93529 06921</span>
                </a>
                <div className="flex items-center gap-2.5 bg-white/5 border border-white/10 rounded-xl p-3">
                  <MapPin className="w-4 h-4 text-brand-400 shrink-0" />
                  <span className="truncate">Pratap Nagar, Jaipur</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
