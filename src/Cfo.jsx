import { useState } from 'react';
import { Globe2 } from 'lucide-react';

const biography = [
  'Mr. Mitesh Patel serves as the Chief Financial Officer of Hi-Tech Infraspace, guiding the financial planning and stewardship that support the company\'s infrastructure projects and long-term growth.',
  'The Finance and Accounts function oversees project budgets, financial reporting, cash flow planning, statutory compliance, and audit coordination. These responsibilities help ensure resources are allocated carefully throughout project delivery.',
  'Working with leadership and project teams, the CFO supports sound commercial decisions, financial controls, and transparent reporting while helping the company meet its commitments to clients, partners, and employees.',
];

export default function Cfo({ setCurrentPage }) {
  const [shareMessage, setShareMessage] = useState('');

  const shareProfile = async () => {
    const profileUrl = window.location.href;

    if (navigator.share) {
      await navigator.share({
        title: 'Mr. Mitesh Patel - Hi-Tech Infraspace',
        url: profileUrl,
      });
      return;
    }

    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(profileUrl);
      setShareMessage('Profile link copied');
      return;
    }

    setShareMessage('Copy the profile URL from your browser address bar');
  };

  return (
    <div className="min-h-screen animate-in bg-white text-slate-700 duration-500 slide-in-from-bottom-4">
      <header className="relative overflow-hidden bg-slate-900 text-white">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-35"
          style={{ backgroundImage: "url('/Building.jpg')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900/95 to-slate-800/70" />

        <div className="relative mx-auto max-w-[1260px] px-5 sm:px-8 lg:px-10">
          <div className="flex items-center justify-end gap-3 py-3 text-[11.5px] font-medium text-white/90">
            <button
              type="button"
              onClick={() => setCurrentPage('projects')}
              className="border-0 bg-transparent p-0 text-white hover:text-white"
              style={{ backgroundColor: 'transparent', color: '#fff', padding: 0 }}
            >
              Projects
            </button>
            <span className="text-white/40">|</span>
            <button
              type="button"
              onClick={() => setCurrentPage('contact')}
              className="border-0 bg-transparent p-0 text-white hover:text-white"
              style={{ backgroundColor: 'transparent', color: '#fff', padding: 0 }}
            >
              Contact Us
            </button>
            <Globe2 className="ml-1 h-4 w-4" aria-hidden="true" />
          </div>

          <div className="flex min-h-[360px] items-end justify-between gap-8 pb-12 pt-4 md:min-h-[420px]">
            <div className="max-w-3xl pb-2">
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.24em] text-teal-300">Leadership</p>
              <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-[38px] lg:text-[42px]">
                Mr. Mitesh Patel
              </h1>
              <p className="mt-3 text-base text-white/90 sm:text-[18px]">
                Chief Financial Officer
              </p>
            </div>

            <div className="hidden h-[300px] w-[310px] items-end justify-center rounded-t-full border-x border-t border-white/10 bg-white/5 pb-10 md:flex">
              <div className="text-center">
                <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full border-2 border-white/70 text-3xl font-bold">
                  MP
                </div>
                <p className="mt-4 text-xs font-bold uppercase tracking-[0.2em] text-white/70">CFO</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-[1260px] items-center justify-between px-5 py-5 sm:px-8 lg:px-10">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-[12.5px] sm:text-[13px]">
            <button
              type="button"
              onClick={() => setCurrentPage('about')}
              className="border-0 bg-transparent p-0 text-slate-500 hover:text-[#0066B2]"
              style={{ backgroundColor: 'transparent', padding: 0 }}
            >
              Corporate
            </button>
            <span className="text-slate-400">&gt;</span>
            <span className="text-slate-500">Leadership</span>
            <span className="text-slate-400">&gt;</span>
            <span className="font-medium text-[#0066B2]">Mr. Mitesh Patel</span>
          </nav>

          <div className="flex items-center gap-3">
            {shareMessage && <span role="status" className="text-xs text-slate-600">{shareMessage}</span>}
            <button
              type="button"
              onClick={shareProfile}
              aria-label="Share CFO profile"
              title="Share profile"
              className="flex h-10 w-10 items-center justify-center rounded-md bg-[#6684B2] text-white shadow-sm transition-colors hover:bg-[#53719E]"
              style={{ backgroundColor: '#6684B2', color: '#fff', padding: 0 }}
            >
              <svg
                aria-hidden="true"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="18" cy="5" r="3" />
                <circle cx="6" cy="12" r="3" />
                <circle cx="18" cy="19" r="3" />
                <path d="m8.7 10.7 6.6-4.4M8.7 13.3l6.6 4.4" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      <main className="bg-white pb-20 pt-8 md:pb-24 md:pt-10">
        <article className="mx-auto max-w-[1180px] px-5 sm:px-8 lg:px-10">
          <div className="space-y-6 text-[15.5px] leading-[1.78] text-[#333333] sm:text-[16px]">
            {biography.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </article>
      </main>

      <footer className="border-t border-slate-200 bg-[#FAFAFA] text-xs text-slate-500">
        <div className="mx-auto flex max-w-[1260px] flex-col items-center justify-between gap-4 px-5 py-5 sm:flex-row sm:px-8 lg:px-10">
          <p>&copy; 2026 Hi-Tech Infraspace. All rights reserved.</p>
          <button
            type="button"
            onClick={() => setCurrentPage('contact')}
            className="border-0 bg-transparent p-0 hover:text-slate-800"
            style={{ backgroundColor: 'transparent', padding: 0 }}
          >
            Contact Us
          </button>
        </div>
      </footer>
    </div>
  );
}
