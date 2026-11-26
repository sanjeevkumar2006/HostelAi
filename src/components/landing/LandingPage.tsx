import React, { useState } from 'react';
import {
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Bot,
  BedDouble,
  UtensilsCrossed,
  LifeBuoy,
  CreditCard,
  ClipboardCheck,
  ChevronDown,
  Building,
  CheckCircle2,
  Users,
  Clock,
  Phone,
  Mail,
  MapPin,
  Star
} from 'lucide-react';
import { UserRole } from '../../types';

interface LandingPageProps {
  onOpenAuth: () => void;
  onSelectDemoRole: (role: UserRole) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  onOpenAuth,
  onSelectDemoRole,
}) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqs = [
    {
      q: 'What is HostelAI and who is it designed for?',
      a: 'HostelAI is a unified, smart hostel management and student assistance platform designed for collegiate hostels, university campuses, and residential halls. It bridges students, wardens, and administrators into one modern system.'
    },
    {
      q: 'How does the AI Hostel Assistant work?',
      a: 'The HostelAI Assistant connects directly with live hostel records. It provides students with instant answers to their assigned room numbers, today’s live mess menu, maintenance complaint status, curfew hours, and warden contact details—safely without hallucinating.'
    },
    {
      q: 'How does HostelAI prevent double room or bed allocation?',
      a: 'Our room management engine enforces atomic checks across all hostel rooms and beds. If a student is already assigned or if a bed is occupied or marked for maintenance, the system strictly blocks duplicate allocations.'
    },
    {
      q: 'Can students track their complaint resolution progress in real time?',
      a: 'Yes! Every maintenance or facility complaint generates a unique reference ID. Students can monitor status progression from "Submitted" to "Assigned", "In Progress", and "Resolved", complete with technician notes and updates.'
    },
    {
      q: 'Is any credit card or banking information collected during demo payments?',
      a: 'No. The initial demo includes a simulated payment gateway that demonstrates receipt generation, ledger updates, and balance reconciliation without collecting any sensitive banking credentials.'
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-20 lg:pt-20 lg:pb-28">
        {/* Decorative background glows */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-blue-600/20 via-indigo-500/20 to-cyan-400/20 blur-3xl rounded-full pointer-events-none" />
        <div className="absolute top-12 left-10 w-72 h-72 bg-purple-500/10 rounded-full blur-2xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          {/* Tag pill */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-100/80 dark:bg-blue-950/80 border border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300 text-xs font-bold mb-6 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 animate-spin" />
            <span>AI-Powered Next-Gen Campus Living</span>
          </div>

          {/* Hero Heading */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-slate-900 dark:text-white max-w-4xl mx-auto leading-[1.15]">
            Your Hostel.{' '}
            <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 bg-clip-text text-transparent">
              Smarter.
            </span>{' '}
            <span className="bg-gradient-to-r from-cyan-500 via-teal-500 to-emerald-500 bg-clip-text text-transparent">
              Simpler.
            </span>
          </h1>

          {/* Subtitle */}
          <p className="mt-6 text-lg sm:text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto font-normal leading-relaxed">
            A comprehensive, modern platform empowering students, wardens, and administrators with AI-assisted room allocation, paperless complaints, dynamic mess menus, attendance tracking, and instant assistance.
          </p>

          {/* Call to action buttons */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              type="button"
              onClick={onOpenAuth}
              className="w-full sm:w-auto px-8 py-3.5 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-bold text-sm shadow-xl shadow-blue-500/25 transition-all hover:scale-105 flex items-center justify-center gap-2"
            >
              <span>Get Started Now</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <a
              href="#features"
              className="w-full sm:w-auto px-7 py-3.5 rounded-2xl glass-card text-slate-700 dark:text-slate-200 hover:bg-white dark:hover:bg-slate-800 font-bold text-sm border border-slate-300 dark:border-slate-700 transition-all flex items-center justify-center gap-2"
            >
              <span>Explore Features</span>
            </a>
          </div>

          {/* One-Click Instant Role Demo Launchers */}
          <div className="mt-12 max-w-xl mx-auto p-4 rounded-2xl glass-card border border-slate-200/80 dark:border-slate-800 shadow-soft">
            <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-3">
              ⚡ Test Live Demo Instantly As:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <button
                type="button"
                onClick={() => onSelectDemoRole('student')}
                className="p-3 rounded-xl bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-950/40 dark:hover:bg-emerald-900/60 border border-emerald-200 dark:border-emerald-800 text-left transition-all hover:scale-[1.02]"
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-extrabold text-emerald-800 dark:text-emerald-300">Student</span>
                  <span className="text-[10px] bg-emerald-200/80 dark:bg-emerald-900 text-emerald-800 dark:text-emerald-200 font-bold px-1.5 py-0.5 rounded">Demo</span>
                </div>
                <p className="text-[11px] text-slate-600 dark:text-slate-400">Aarav Sharma (B-204)</p>
              </button>

              <button
                type="button"
                onClick={() => onSelectDemoRole('warden')}
                className="p-3 rounded-xl bg-indigo-50 hover:bg-indigo-100 dark:bg-indigo-950/40 dark:hover:bg-indigo-900/60 border border-indigo-200 dark:border-indigo-800 text-left transition-all hover:scale-[1.02]"
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-extrabold text-indigo-800 dark:text-indigo-300">Warden</span>
                  <span className="text-[10px] bg-indigo-200/80 dark:bg-indigo-900 text-indigo-800 dark:text-indigo-200 font-bold px-1.5 py-0.5 rounded">Demo</span>
                </div>
                <p className="text-[11px] text-slate-600 dark:text-slate-400">Dr. Rajesh Verma</p>
              </button>

              <button
                type="button"
                onClick={() => onSelectDemoRole('admin')}
                className="p-3 rounded-xl bg-purple-50 hover:bg-purple-100 dark:bg-purple-950/40 dark:hover:bg-purple-900/60 border border-purple-200 dark:border-purple-800 text-left transition-all hover:scale-[1.02]"
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-extrabold text-purple-800 dark:text-purple-300">Admin</span>
                  <span className="text-[10px] bg-purple-200/80 dark:bg-purple-900 text-purple-800 dark:text-purple-200 font-bold px-1.5 py-0.5 rounded">Demo</span>
                </div>
                <p className="text-[11px] text-slate-600 dark:text-slate-400">Chief Proctor Sen</p>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Pillars: Student Benefits & Management Superpowers */}
      <section id="features" className="py-16 bg-white dark:bg-slate-900/60 border-y border-slate-200/80 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <h2 className="text-xs font-bold text-brand-600 dark:text-brand-400 uppercase tracking-widest mb-2">
              Everything in One Place
            </h2>
            <h3 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Built for Campus Harmony & Operational Excellence
            </h3>
            <p className="mt-3 text-slate-600 dark:text-slate-400 text-sm">
              Empowering students with smart self-service, while equipping wardens and administrators with live occupancy, safety compliance, and automated reporting.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Feature 1 */}
            <div className="p-6 rounded-3xl glass-card hover:shadow-soft-lg transition-all border border-slate-200 dark:border-slate-800 group">
              <div className="w-12 h-12 rounded-2xl bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Bot className="w-6 h-6" />
              </div>
              <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                HostelAI Smart Assistant
              </h4>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Context-aware conversational assistant that knows your room allocation, warden details, curfew timings, fee dues, and today’s live mess schedule.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="p-6 rounded-3xl glass-card hover:shadow-soft-lg transition-all border border-slate-200 dark:border-slate-800 group">
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <BedDouble className="w-6 h-6" />
              </div>
              <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                Visual Room Allocation Grid
              </h4>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Floor-by-floor interactive room matrix with live color coding (Available, Occupied, Partial, Maintenance) and double-allocation prevention.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="p-6 rounded-3xl glass-card hover:shadow-soft-lg transition-all border border-slate-200 dark:border-slate-800 group">
              <div className="w-12 h-12 rounded-2xl bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <LifeBuoy className="w-6 h-6" />
              </div>
              <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                Paperless Complaints & Maintenance
              </h4>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                File Wi-Fi, electricity, or plumbing tickets in seconds. Wardens can assign engineers, append resolution notes, and track turnaround time.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="p-6 rounded-3xl glass-card hover:shadow-soft-lg transition-all border border-slate-200 dark:border-slate-800 group">
              <div className="w-12 h-12 rounded-2xl bg-amber-100 dark:bg-amber-950 text-amber-600 dark:text-amber-400 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <UtensilsCrossed className="w-6 h-6" />
              </div>
              <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                Mess Management & Food Feedback
              </h4>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Full 7-day breakfast, lunch, snacks, and dinner schedules. Students can rate daily dishes, report quality concerns, and highlight food preferences.
              </p>
            </div>

            {/* Feature 5 */}
            <div className="p-6 rounded-3xl glass-card hover:shadow-soft-lg transition-all border border-slate-200 dark:border-slate-800 group">
              <div className="w-12 h-12 rounded-2xl bg-teal-100 dark:bg-teal-950 text-teal-600 dark:text-teal-400 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <ClipboardCheck className="w-6 h-6" />
              </div>
              <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                Digital Attendance & Gate Passes
              </h4>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Simulated biometric check-ins, late night entry registers, warden authorization slips, and monthly attendance percentage trends.
              </p>
            </div>

            {/* Feature 6 */}
            <div className="p-6 rounded-3xl glass-card hover:shadow-soft-lg transition-all border border-slate-200 dark:border-slate-800 group">
              <div className="w-12 h-12 rounded-2xl bg-purple-100 dark:bg-purple-950 text-purple-600 dark:text-purple-400 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <CreditCard className="w-6 h-6" />
              </div>
              <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                Fee Ledgers & Instant Receipts
              </h4>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Transparent itemized fee breakdowns (rent, mess, security, utilities), simulated instant payment settlement, and printable PDF receipts.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="text-xs font-bold text-brand-600 dark:text-brand-400 uppercase tracking-widest mb-2">
              Simple 4-Step Flow
            </h2>
            <h3 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              How HostelAI Transforms Campus Life
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="relative p-6 rounded-3xl glass-card border border-slate-200 dark:border-slate-800">
              <span className="text-3xl font-extrabold text-blue-600/30 dark:text-blue-400/20 mb-3 block">01</span>
              <h4 className="text-base font-bold text-slate-900 dark:text-white mb-1">Instant Onboarding</h4>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Log in via verified university email. Your profile, department, and assigned hostel are synced instantly.
              </p>
            </div>

            <div className="relative p-6 rounded-3xl glass-card border border-slate-200 dark:border-slate-800">
              <span className="text-3xl font-extrabold text-indigo-600/30 dark:text-indigo-400/20 mb-3 block">02</span>
              <h4 className="text-base font-bold text-slate-900 dark:text-white mb-1">Room Allocation</h4>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Wardens allocate available beds visually. Double allocation is mechanically blocked by our constraint engine.
              </p>
            </div>

            <div className="relative p-6 rounded-3xl glass-card border border-slate-200 dark:border-slate-800">
              <span className="text-3xl font-extrabold text-teal-600/30 dark:text-teal-400/20 mb-3 block">03</span>
              <h4 className="text-base font-bold text-slate-900 dark:text-white mb-1">Smart Assistance</h4>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Ask HostelAI about tonight’s dinner, curfew hours, or warden details, and get live answers immediately.
              </p>
            </div>

            <div className="relative p-6 rounded-3xl glass-card border border-slate-200 dark:border-slate-800">
              <span className="text-3xl font-extrabold text-purple-600/30 dark:text-purple-400/20 mb-3 block">04</span>
              <h4 className="text-base font-bold text-slate-900 dark:text-white mb-1">Full Visibility</h4>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Track complaints, register for campus tournaments, pay fees, and export compliance reports as PDF/CSV.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-slate-100/60 dark:bg-slate-900/40 border-t border-slate-200 dark:border-slate-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <h2 className="text-xs font-bold text-brand-600 dark:text-brand-400 uppercase tracking-widest mb-2">
              Got Questions?
            </h2>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              Frequently Asked Questions
            </h3>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="rounded-2xl glass-card border border-slate-200 dark:border-slate-800 overflow-hidden transition-all"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full p-4 sm:p-5 text-left font-bold text-sm text-slate-900 dark:text-white flex items-center justify-between gap-4"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-400 transition-transform ${
                      openFaq === idx ? 'rotate-180 text-brand-600' : ''
                    }`}
                  />
                </button>
                {openFaq === idx && (
                  <div className="px-4 pb-4 sm:px-5 sm:pb-5 text-xs text-slate-600 dark:text-slate-400 leading-relaxed border-t border-slate-100 dark:border-slate-800/80 pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact & Support Section */}
      <section className="py-16 bg-white dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-blue-700 via-indigo-700 to-cyan-600 text-white shadow-2xl relative overflow-hidden">
            <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-white/20 text-white">
                  Campus Support Helpdesk
                </span>
                <h3 className="text-2xl sm:text-4xl font-extrabold mt-3 tracking-tight">
                  Need assistance or campus deployment?
                </h3>
                <p className="mt-2 text-blue-100 text-sm max-w-md">
                  Reach out to the University Central Warden Secretariat or IT Support Team for access approvals and hostel integration.
                </p>
                <div className="mt-6 flex flex-wrap gap-4 text-xs font-semibold">
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-cyan-300" />
                    <span>+91 98765 43210 / 43211</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-cyan-300" />
                    <span>support@hostelai.edu</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 md:justify-end">
                <button
                  type="button"
                  onClick={onOpenAuth}
                  className="px-6 py-3.5 rounded-xl bg-white text-blue-700 font-extrabold text-xs shadow-lg hover:bg-blue-50 transition-all hover:scale-105"
                >
                  Enter Portal / Demo
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 text-xs text-slate-500 dark:text-slate-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-lg bg-blue-600 flex items-center justify-center text-white font-bold text-xs">
              H
            </div>
            <span className="font-bold text-slate-800 dark:text-slate-200">
              HostelAI – Smart Hostel Assistant
            </span>
          </div>
          <p className="text-center sm:text-right">
            © {new Date().getFullYear()} HostelAI Campus Systems. Your Hostel. Smarter. Simpler.
          </p>
        </div>
      </footer>
    </div>
  );
};
