import { ImageIcon } from 'lucide-react';

// Renders a real image when `slot.src` is set, otherwise a labeled placeholder
// that looks deliberate (not broken). Swap in assets by setting `src` in
// src/data/caseStudies.js - see that file's header for instructions.
function MediaSlot({ slot, priority }) {
  const aspect = slot.aspect || '16/9';

  if (slot.src) {
    return (
      <figure className="m-0">
        <div
          className="overflow-hidden rounded-md border border-[var(--border)] bg-[var(--bg-warm)]"
          style={{ aspectRatio: aspect }}
        >
          <img
            src={slot.src}
            alt={slot.caption || slot.label || ''}
            loading={priority ? 'eager' : 'lazy'}
            className={`h-full w-full ${slot.fit === 'contain' ? 'object-contain' : 'object-cover'}`}
          />
        </div>
        {slot.caption && (
          <figcaption className="mt-3 text-[12px] leading-relaxed text-[var(--text-muted)]">
            {slot.caption}
          </figcaption>
        )}
      </figure>
    );
  }

  return (
    <figure className="m-0">
      <div
        className="flex flex-col items-center justify-center gap-3 rounded-md border border-dashed border-[var(--border)] bg-[var(--bg-warm)] px-6 py-8 text-center"
        style={{ aspectRatio: aspect }}
      >
        <ImageIcon size={22} className="text-[var(--text-muted)]" strokeWidth={1.5} />
        <span className="text-[11px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
          {slot.label || 'Image'}
        </span>
        {slot.caption && (
          <span className="max-w-xs text-[12px] leading-relaxed text-[var(--text-secondary)]">
            {slot.caption}
          </span>
        )}
      </div>
    </figure>
  );
}

export default MediaSlot;
