import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import caseStudies from '../data/caseStudies';
import MediaSlot from './MediaSlot';

function MetaItem({ label, value }) {
  if (!value) return null;
  return (
    <div>
      <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--text-muted)] mb-2">{label}</p>
      <p className="text-[14px] text-[var(--text)]">{value}</p>
    </div>
  );
}

// A list item is either a plain string or { lead, text } for a bold-led bullet.
function Bullet({ item }) {
  if (typeof item === 'string') return item;
  return (
    <>
      <strong className="font-semibold text-[var(--text)]">{item.lead}</strong> {item.text}
    </>
  );
}

// A section renders either a simple `body` (string or string[]) or a rich
// `blocks` array where each block is {p}, {h} (sub-heading), or {ul} (list).
function SectionBody({ section }) {
  const paraClass = 'text-[var(--text-secondary)] text-[16px] md:text-[17px] leading-[1.8]';
  const listClass =
    'list-disc pl-5 mt-3 space-y-2 text-[var(--text-secondary)] text-[15px] md:text-[16px] leading-[1.7]';

  if (section.blocks) {
    return (
      <div className="space-y-4">
        {section.blocks.map((b, i) => {
          if (b.h)
            return (
              <h3 key={i} className="text-[14px] font-semibold text-[var(--text)] pt-2">
                {b.h}
              </h3>
            );
          if (b.ul)
            return (
              <ul key={i} className={listClass}>
                {b.ul.map((it, j) => (
                  <li key={j}>
                    <Bullet item={it} />
                  </li>
                ))}
              </ul>
            );
          if (b.img)
            return (
              <div key={i} className="pt-2">
                <MediaSlot slot={b.img} />
              </div>
            );
          return (
            <p key={i} className={paraClass}>
              {b.p}
            </p>
          );
        })}
      </div>
    );
  }

  const paras = Array.isArray(section.body) ? section.body : section.body ? [section.body] : [];
  return (
    <div className="space-y-4">
      {paras.map((p, i) => (
        <p key={i} className={paraClass}>
          {p}
        </p>
      ))}
    </div>
  );
}

function CaseStudyPage() {
  const { slug } = useParams();
  const index = caseStudies.findIndex((c) => c.slug === slug);

  // Unknown slug -> send them home rather than show a blank page.
  if (index === -1) return <Navigate to="/" replace />;

  const study = caseStudies[index];
  const next = caseStudies[(index + 1) % caseStudies.length];
  const { links = {} } = study;

  return (
    <div className="min-h-screen">
      {/* ─── Minimal nav: just get back to the work ─── */}
      <nav className="fixed top-0 w-full z-50 bg-white/90 backdrop-blur-md border-b border-[var(--border)]">
        <div className="max-w-[1100px] mx-auto px-6 md:px-10 flex justify-between items-center h-16">
          <Link
            to="/#work"
            className="group inline-flex items-center gap-2 text-[13px] text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors duration-300"
          >
            <ArrowLeft size={15} className="transition-transform duration-300 group-hover:-translate-x-1" />
            All work
          </Link>
          <Link to="/" className="text-[14px] font-medium tracking-[-0.01em] text-[var(--text)]">
            Navreen Kaur
          </Link>
        </div>
      </nav>

      <article className="max-w-[1100px] mx-auto px-6 md:px-10 pt-28 md:pt-36 pb-24">
        {/* ─── Title block ─── */}
        <header className="max-w-3xl">
          <p className="text-[12px] uppercase tracking-[0.2em] text-[var(--text-muted)] mb-5">
            {study.category}
          </p>
          <h1 className="font-helvetica text-[clamp(2.5rem,6vw,4.5rem)] font-medium leading-[0.95] tracking-[-0.03em] text-[var(--text)]">
            {study.title}
          </h1>
          {study.summary && (
            <p className="mt-8 text-[var(--text-secondary)] text-[18px] md:text-[20px] leading-[1.6] max-w-2xl">
              {study.summary}
            </p>
          )}
        </header>

        {/* ─── Meta row ─── */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-8 border-y border-[var(--border)] py-8">
          <MetaItem label="Role" value={study.role} />
          <MetaItem label="Context" value={study.timeline} />
          <MetaItem label="Year" value={study.year} />
          <MetaItem label="Stack" value={study.tech?.join(' · ')} />
        </div>

        {/* ─── Hero image ─── */}
        {study.hero && (
          <div className="mt-12">
            <MediaSlot slot={study.hero} priority />
          </div>
        )}

        {/* ─── Narrative + interleaved gallery ─── */}
        <div className="mt-16 grid md:grid-cols-12 gap-x-16 gap-y-12">
          <div className="md:col-span-7 space-y-12">
            {study.sections?.map((section, i) => (
              <section key={i}>
                <h2 className="text-[13px] uppercase tracking-[0.2em] text-[var(--text-muted)] mb-4">
                  {section.heading}
                </h2>
                <SectionBody section={section} />
              </section>
            ))}
          </div>

          {/* Sidebar: tags + links */}
          <aside className="md:col-span-5 md:sticky md:top-28 self-start space-y-10">
            {study.tags?.length > 0 && (
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--text-muted)] mb-4">Focus</p>
                <div className="flex flex-wrap gap-2">
                  {study.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-[var(--border)] px-3 py-1 text-[12px] text-[var(--text-secondary)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {(links.live || links.repo) && (
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--text-muted)] mb-4">Links</p>
                <div className="flex flex-col gap-3 text-[14px]">
                  {links.live && (
                    <a href={links.live} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-2 text-[var(--text)] hover:text-[var(--accent)] transition-colors duration-300">
                      Live demo <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </a>
                  )}
                  {links.repo && (
                    <a href={links.repo} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-2 text-[var(--text)] hover:text-[var(--accent)] transition-colors duration-300">
                      GitHub <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </a>
                  )}
                </div>
              </div>
            )}
          </aside>
        </div>

        {/* ─── Gallery grid ─── */}
        {study.gallery?.length > 0 && (
          <div className="mt-20">
            <p className="text-[12px] uppercase tracking-[0.2em] text-[var(--text-muted)] mb-8">Visuals</p>
            <div className="grid sm:grid-cols-2 gap-6 md:gap-8">
              {study.gallery.map((slot, i) => (
                <MediaSlot key={i} slot={slot} />
              ))}
            </div>
          </div>
        )}

        {/* ─── Next project ─── */}
        <div className="mt-24 border-t border-[var(--border)] pt-10">
          <Link to={`/work/${next.slug}`} className="group block">
            <p className="text-[12px] uppercase tracking-[0.2em] text-[var(--text-muted)] mb-3">Next project</p>
            <div className="flex items-center justify-between">
              <span className="font-helvetica text-[clamp(1.75rem,4vw,3rem)] font-medium tracking-[-0.02em] text-[var(--text)] group-hover:text-[var(--accent)] transition-colors duration-300">
                {next.title}
              </span>
              <ArrowUpRight size={28} className="text-[var(--text-muted)] group-hover:text-[var(--accent)] transition-colors duration-300" />
            </div>
          </Link>
        </div>
      </article>
    </div>
  );
}

export default CaseStudyPage;
