import { useEffect, useState } from 'react';
import { Globe2 } from 'lucide-react';

const biography = [
  'Mr. Jaykumar Patel serves as the Chief Executive Officer of Hi-Tech Infraspace, leading the company\'s day-to-day operations and supporting its long-term growth.',
  'He works with teams across engineering, project delivery, finance, and administration to maintain quality standards, meet project commitments, and support effective coordination.',
  'His focus includes strengthening execution, client relationships, safety, and operational practices as Hi-Tech Infraspace delivers infrastructure projects across its service regions.',
];

export default function Ceo({ setCurrentPage }) {
  const [shareMessage, setShareMessage] = useState('');

  useEffect(() => {
    const title = document.title;
    const description = document.querySelector('meta[name="description"]');
    const canonical = document.querySelector('link[rel="canonical"]');
    const openGraphTitle = document.querySelector('meta[property="og:title"]');
    const openGraphDescription = document.querySelector('meta[property="og:description"]');
    const openGraphUrl = document.querySelector('meta[property="og:url"]');
    const previousDescription = description?.content;
    const previousCanonical = canonical?.href;
    const previousOpenGraphTitle = openGraphTitle?.content;
    const previousOpenGraphDescription = openGraphDescription?.content;
    const previousOpenGraphUrl = openGraphUrl?.content;
    const profileUrl = 'https://hitechinfraspace.com/jaykumarpatel';
    const pageTitle = 'Mr. Jaykumar Patel | Chief Executive Officer of Hi-Tech Infraspace';
    const pageDescription = 'Meet Mr. Jaykumar Patel, Chief Executive Officer of Hi-Tech Infraspace. Learn about his leadership and work delivering infrastructure projects across Gujarat.';

    document.title = pageTitle;
    if (description) description.content = pageDescription;
    if (canonical) canonical.href = profileUrl;
    if (openGraphTitle) openGraphTitle.content = pageTitle;
    if (openGraphDescription) openGraphDescription.content = pageDescription;
    if (openGraphUrl) openGraphUrl.content = profileUrl;

    return () => {
      document.title = title;
      if (description && previousDescription !== undefined) description.content = previousDescription;
      if (canonical && previousCanonical !== undefined) canonical.href = previousCanonical;
      if (openGraphTitle && previousOpenGraphTitle !== undefined) openGraphTitle.content = previousOpenGraphTitle;
      if (openGraphDescription && previousOpenGraphDescription !== undefined) {
        openGraphDescription.content = previousOpenGraphDescription;
      }
      if (openGraphUrl && previousOpenGraphUrl !== undefined) openGraphUrl.content = previousOpenGraphUrl;
    };
  }, []);

  const shareProfile = async () => {
    const profileUrl = 'https://hitechinfraspace.com/jaykumarpatel';

    if (navigator.share) {
      await navigator.share({
        title: 'Mr. Jaykumar Patel - Hi-Tech Infraspace',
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

          <div className="flex min-h-[360px] flex-col-reverse items-start justify-between gap-6 pb-12 pt-4 sm:flex-row sm:items-end md:min-h-[420px]">
            <div className="max-w-3xl pb-2">
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.24em] text-teal-300">Leadership</p>
              <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-[38px] lg:text-[42px]">
                Mr. Jaykumar Patel
              </h1>
              <p className="mt-3 text-base text-white/90 sm:text-[18px]">
                Chief Executive Officer
              </p>
            </div>

            <div className="h-52 w-44 shrink-0 overflow-hidden rounded-t-full border-x border-t border-white/20 bg-white/5 sm:h-60 sm:w-48 md:h-[360px] md:w-[310px]">
              <img
                src="/ceo-jaykumar-patel.png"
                alt="Mr. Jaykumar Patel, Chief Executive Officer of Hi-Tech Infraspace"
                className="h-full w-full object-cover object-top"
              />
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
            <span className="font-medium text-[#0066B2]">Mr. Jaykumar Patel</span>
          </nav>

          <div className="flex items-center gap-3">
            {shareMessage && <span role="status" className="text-xs text-slate-600">{shareMessage}</span>}
            <button
              type="button"
              onClick={shareProfile}
              aria-label="Share CEO profile"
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
