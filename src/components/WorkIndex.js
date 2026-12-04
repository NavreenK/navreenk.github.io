import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import caseStudies from '../data/caseStudies';
import MediaSlot from './MediaSlot';

// The on-site "full portfolio" page - a grid of every case study. This is where
// the hero and Work-section "Full portfolio" links now point (no more Notion).
function WorkIndex() {
  return (
    <div className="min-h-screen">
      <nav className="fixed top-0 w-full z-50 bg-white/90 backdrop-blur-md border-b border-[var(--border)]">
        <div className="max-w-[1200px] mx-auto px-6 md:px-10 flex justify-between items-center h-16">
          <Link
            to="/"
            className="group inline-flex items-center gap-2 text-[13px] text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors duration-300"
          >
            <ArrowLeft size={15} className="transition-transform duration-300 group-hover:-translate-x-1" />
            Home
          </Link>
          <Link to="/" className="text-[14px] font-medium tracking-[-0.01em] text-[var(--text)]">
            Navreen Kaur
          </Link>
        </div>
      </nav>

      <main className="max-w-[1200px] mx-auto px-6 md:px-10 pt-28 md:pt-36 pb-24">
        <header className="max-w-2xl mb-14 md:mb-20">
          <p className="text-[12px] uppercase tracking-[0.2em] text-[var(--text-muted)] mb-5">Full Portfolio</p>
          <h1 className="font-helvetica text-[clamp(2.5rem,6vw,4.5rem)] font-medium leading-[0.95] tracking-[-0.03em] text-[var(--text)]">
            Selected Work
          </h1>
          <p className="mt-6 text-[var(--text-secondary)] text-[17px] leading-relaxed">
            Projects spanning visual design, frontend engineering, and product - from a design system at national scale to interactive 3D data visualization.
          </p>
        </header>

        <div className="grid sm:grid-cols-2 gap-x-8 gap-y-12 md:gap-y-16">
          {caseStudies.map((study) => (
            <Link key={study.slug} to={`/work/${study.slug}`} className="group block">
              <div className="overflow-hidden rounded-md transition-transform duration-300 group-hover:-translate-y-1">
                <MediaSlot slot={{ ...study.hero, caption: null, aspect: '16/9' }} />
              </div>
              <div className="mt-5 flex items-start justify-between gap-4">
                <div>
                  <h2 className="text-xl md:text-2xl font-medium tracking-[-0.02em] text-[var(--text)] group-hover:text-[var(--accent)] transition-colors duration-300">
                    {study.title}
                  </h2>
                  <p className="mt-1 text-[12px] uppercase tracking-[0.15em] text-[var(--text-muted)]">
                    {study.category}
                  </p>
                </div>
                <ArrowUpRight
                  size={20}
                  className="mt-1 shrink-0 text-[var(--text-muted)] opacity-0 group-hover:opacity-100 group-hover:text-[var(--accent)] transition-all duration-300"
                />
              </div>
              <p className="mt-3 text-[14px] leading-relaxed text-[var(--text-secondary)]">
                {study.description}
              </p>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}

export default WorkIndex;
