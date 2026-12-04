# Case study images

Drop screenshots / UI shots / Figma frames here, then wire them up in
`src/data/caseStudies.js` (each image "slot" has a `src` field - see that file's
header comment for the 3-step swap).

Until a slot has a `src`, the page shows a clean labeled placeholder, so the site
looks intentional while you gather assets. **The placeholders are the one thing
still standing between this and fully answering the recruiter's "missing visual
design" note - real images here are the highest-impact next step.**

## Shot list (what to capture for each project)

### neo-explorer  (your strongest visual/motion piece - prioritize this one)
- `neo-hero` - full 3D scene at a dramatic camera angle (16/9)
- `neo-detail` - a single orbit highlighted with labels (4/3)
- `neo-motion` - a short GIF/MP4 of flying through the scene or time advancing (16/9)
- `neo-explore` - an early color/style exploration or rough version (4/3)

### literacy-pathways
- `literacy-hero` - primary mobile screen in a phone mockup (9/16)
- `literacy-screens` - 2-3 core screens side by side (16/9)
- `literacy-metrics` - the literacy-progress data viz (4/3)
- `literacy-flow` - a flow diagram or early wireframe (16/9)

### pathfinder  (redact anything internal/confidential first)
- `pathfinder-hero` - desktop view of the career site (16/9)
- `pathfinder-figma` - a Figma frame next to the shipped UI (before/after) (16/9)
- `pathfinder-responsive` - desktop + mobile of the same screen (16/9)
- `pathfinder-ab` - the two A/B variants, labeled A / B (4/3)

### rag-pipeline
- `rag-hero` - the Q&A interface answering a question, or an architecture diagram (16/9)
- `rag-architecture` - clean diagram: PDF -> chunk -> embed -> vector store -> retrieve -> Claude (16/9)
- `rag-qa` - interface answering a question with the cited source passage (16/9)

## Formats
- Screenshots: PNG. Export at 2x for retina sharpness.
- Motion: GIF (simple) or MP4 (crisper, smaller). For MP4 you'd use a `<video>`
  tag instead of the image slot - ask and I can wire that up.
- Keep files reasonably small (< ~500 KB each) so the page stays fast.
