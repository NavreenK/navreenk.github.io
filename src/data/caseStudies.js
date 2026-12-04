// Case study content for in-site project pages.
//
// Each entry powers the "Selected Work" rows on the home page, the /work index
// page, and its own /work/:slug case study page - one source of truth so they
// never drift apart. Order here = display order everywhere.
//
// IMAGE SLOTS: `hero` and every item in `gallery` render as a labeled
// placeholder until you add a real asset. To swap in a screenshot:
//   1. Drop the file in  src/images/casestudies/  (see the README there).
//   2. Import it at the top of this file:  import neoHero from '../images/casestudies/neo-hero.png'
//   3. Set  src: neoHero  on that slot. The placeholder disappears automatically.
//
// Keep everything here TRUTHFUL. Anything in [brackets] is a number to confirm
// before this goes live. `VERIFY:` comments flag a conflict to resolve.

import neoHero from '../images/casestudies/neo-hero.png';
import ragHero from '../images/casestudies/rag-hero.png';
import ragDeliverables from '../images/casestudies/rag-deliverables.png';
import literacyHero from '../images/casestudies/literacy-hero.png';
import pathfinderHero from '../images/casestudies/pathfinder-hero.png';
import pathfinderDeliv1 from '../images/casestudies/pathfinder-deliv-1.png';
import pathfinderDeliv2 from '../images/casestudies/pathfinder-deliv-2.png';
import pathfinderLogic from '../images/casestudies/pathfinder-logic.png';

const caseStudies = [
  {
    slug: 'neo-explorer',
    title: 'NEO Explorer',
    category: 'Creative · Data Visualization',
    year: '2025',
    role: 'Sole Developer (Design + Engineering)',
    timeline: 'Personal project',
    tech: ['Three.js', 'Python', 'Flask', 'NASA NeoWs API'],
    tags: ['Motion design', '3D', 'Data viz'],
    links: {
      live: '', // TODO: add a live demo URL (hugely helps for a visual role)
      repo: '', // TODO: add the GitHub repo
    },
    description:
      'An interactive 3D visualization of Near-Earth Objects that turns NASA orbital data into an explorable solar system, with hazardous objects flagged in real time.',
    summary:
      'An interactive 3D visualization of Near-Earth Objects that makes complex astronomical data accessible and engaging - built solo from the data pipeline through the 3D render.',
    hero: {
      src: neoHero,
      caption:
        'The live interface: the Sun, Earth, and asteroids on NASA-sourced orbits, with potentially hazardous objects tinted red, free camera controls, and a real-time stats panel.',
      aspect: '16/9',
    },
    sections: [
      {
        heading: 'Problem & goal',
        blocks: [
          {
            p: 'The goal was to create an interactive 3D visualization of Near-Earth Objects (NEOs) that makes complex astronomical data accessible and engaging. The tool was designed to help users understand asteroid orbits, identify potentially hazardous objects, and explore the dynamic relationship between Earth and nearby celestial bodies.',
          },
          {
            p: "As the sole developer, I built the entire visualization pipeline from data ingestion through 3D rendering, integrating NASA's public APIs with Three.js to create a real-time, interactive solar system simulation.",
          },
        ],
      },
      {
        heading: 'Research & ideation',
        blocks: [
          {
            p: "Understanding the structure and limitations of NASA's NeoWs API was critical to the project's success. The API provides two key endpoints:",
          },
          {
            ul: [
              { lead: 'Feed endpoint', text: 'returns NEOs with close approaches within a 7-day window.' },
              { lead: 'Browse endpoint', text: 'returns paginated NEO catalog data with full orbital elements.' },
            ],
          },
          { p: 'Key technical challenges included:' },
          {
            ul: [
              'Converting orbital elements (semi-major axis, eccentricity, inclination, and others) into 3D Cartesian coordinates',
              'Deciding between 2D projection and full 3D rendering to best show orbital inclinations',
              'Balancing visual clarity with astronomical accuracy, making asteroids visually distinct while maintaining relative scale',
            ],
          },
          {
            p: 'I explored both D3.js and Three.js for the visualization layer, ultimately choosing Three.js for its native 3D support and built-in camera controls, which allowed users to freely rotate and explore the scene.',
          },
        ],
      },
      {
        heading: 'What I built',
        blocks: [
          { h: 'Backend (Python / Flask)' },
          {
            ul: [
              'Built an API integration layer that fetches and processes NEO data from NASA',
              "Implemented orbital mechanics calculations, converting Keplerian elements to Cartesian coordinates using Newton's method to solve Kepler's equation",
              "Generated orbit paths by calculating 100+ points along each NEO's elliptical trajectory",
              'Created a REST endpoint that serves processed NEO data as JSON to the frontend',
            ],
          },
          { h: 'Frontend (Three.js)' },
          {
            ul: [
              'Designed and implemented a 3D scene with the Sun, Earth, and 50+ asteroids on accurate orbital paths',
              'Created irregular, rocky asteroid geometries using randomized dodecahedron shapes with flat shading for a realistic appearance',
              'Built custom orbit controls for intuitive camera navigation (rotate, zoom, pan)',
              'Implemented raycasting for object selection and hover interactions with detailed tooltips',
              'Added animated orbital motion with adjustable speed controls',
              'Designed a modern, minimal UI with a dark theme, clean typography, and a real-time statistics panel',
            ],
          },
          { h: 'Visual design' },
          {
            ul: [
              'Differentiated the Sun (bright orange) from Earth (blue) to eliminate visual ambiguity',
              'Used grey, rocky materials for asteroids instead of bright colors for realism',
              'Added a dense starfield (10,000+ stars with varying brightness) for spatial depth',
              'Applied red tinting to potentially hazardous asteroids for quick identification',
            ],
          },
        ],
      },
      {
        heading: 'Reflection',
        blocks: [
          {
            ul: [
              {
                lead: 'Learning orbital mechanics in practice.',
                text: "This project required translating textbook physics (Kepler's laws, orbital elements) into working code. Debugging the coordinate transformations taught me to visualize 3D rotations and understand how inclination, eccentricity, and other parameters shape an orbit in space.",
              },
              {
                lead: 'Balancing realism with usability.',
                text: 'Early iterations used accurate astronomical scales, which made Earth and the asteroids invisible. I learned to apply non-linear scaling, keeping orbital distances proportional while making objects visible, a reminder that effective data visualization often requires thoughtful distortion of reality.',
              },
              {
                lead: 'Iterative design process.',
                text: 'The initial version used smooth blue spheres for asteroids, which looked too artificial. Feedback pushed me to implement irregular geometries with flat shading, dramatically improving the visual authenticity and reinforcing the importance of iterating on user perception, not just technical correctness.',
              },
              {
                lead: 'API integration and data transformation.',
                text: "Working with NASA's APIs taught me how to handle external data sources with varying structures, process complex scientific data, and transform it into formats suitable for web visualization.",
              },
            ],
          },
        ],
      },
    ],
    gallery: [],
  },

  {
    slug: 'literacy-pathways',
    title: 'Literacy Pathways',
    category: 'Product · AI · Mobile',
    year: '2025',
    role: 'Software Engineer (Frontend)',
    timeline: 'Personal project',
    tech: ['React Native', 'Speech Recognition', 'iOS / Android'],
    tags: ['Mobile UX', 'AI', 'Data viz'],
    links: {
      live: '',
      repo: '',
    },
    description:
      "An AI-powered educational app that helps parents improve their children's literacy through shared reading, analyzing sessions in real time with no manual input.",
    summary:
      "An AI-powered educational app that helps parents and caregivers improve their children's literacy through shared reading, analyzing sessions in real time and tracking progress with no manual input.",
    hero: {
      src: literacyHero,
      caption: 'Core screens: Tone Insights with per-utterance charts, a live recording session, the Literacy Point dashboard, and the parent community.',
      aspect: '3/2',
    },
    sections: [
      {
        heading: 'Problem & goal',
        blocks: [
          {
            p: 'The goal was to create an AI-powered educational app that helps parents and caregivers improve their children\'s literacy through shared reading experiences. The tool was designed to analyze reading sessions in real time, provide data-driven insights based on the science of reading, and track progress over time, all without requiring manual input from users.',
          },
          {
            p: 'As the Software Engineer on this project, I was responsible for building the frontend application from the ground up, creating an intuitive user interface that makes complex literacy data accessible to non-technical users, and ensuring the app works seamlessly across iOS and Android platforms.',
          },
        ],
      },
      {
        heading: 'Research & ideation',
        blocks: [
          {
            p: "Understanding the needs of parents and caregivers was critical to the project's success. We conducted user research to identify pain points in traditional literacy development approaches:",
          },
          {
            ul: [
              { lead: 'Manual tracking burden', text: 'parents struggle to consistently record reading sessions and progress.' },
              { lead: 'Lack of actionable insights', text: "most literacy apps don't provide scientifically-backed recommendations." },
              { lead: 'Intimidating data', text: 'complex educational metrics can overwhelm non-expert users.' },
            ],
          },
          { p: 'Key technical challenges included:' },
          {
            ul: [
              'Integrating speech recognition AI to analyze reading sessions in real time',
              'Designing data visualizations that make literacy metrics understandable for parents',
              'Creating an intuitive mobile-first experience that works during active reading sessions',
              'Balancing feature richness with simplicity to avoid overwhelming users',
            ],
          },
          {
            p: 'I explored various mobile frameworks including React Native and Flutter, ultimately choosing a solution that would allow us to maintain consistent cross-platform experiences while providing native performance for real-time audio processing.',
          },
        ],
      },
      {
        heading: 'What I built',
        blocks: [
          { h: 'Frontend application (React Native)' },
          {
            ul: [
              'Built a responsive mobile UI optimized for iOS and Android platforms',
              'Designed and implemented a recording interface that captures reading sessions with minimal user interaction',
              'Created a data visualization dashboard displaying reading metrics through interactive charts and graphs',
              'Developed a session history view allowing users to track progress over time',
              'Implemented social community features for parent engagement and support',
            ],
          },
          { h: 'User interface design' },
          {
            ul: [
              'Designed a clean, modern interface with intuitive navigation optimized for one-handed use during reading',
              'Created a visual hierarchy emphasizing key metrics and actionable insights',
              'Built a comprehensive onboarding flow introducing users to app features',
              'Implemented progress indicators and achievement tracking to encourage consistent use',
              'Designed a parent dashboard showing daily, weekly, and monthly reading trends',
            ],
          },
          { h: 'Features implemented' },
          {
            ul: [
              'Real-time audio capture and speech recognition integration',
              'Automated session recording and analysis without manual input',
              'Interactive data visualizations showing reading frequency, duration, and quality metrics',
              'Personalized recommendations based on science-of-reading principles',
              'Social community platform for questions, support, and team challenges',
              'Progress tracking with visual feedback and milestone celebrations',
            ],
          },
        ],
      },
      {
        heading: 'Reflection',
        blocks: [
          {
            ul: [
              {
                lead: 'Building for accessibility and inclusion.',
                text: 'This project taught me to design interfaces for users with varying levels of technical comfort. Creating an app that parents could use effortlessly while reading to their children required constant iteration on interaction patterns and information architecture. User testing with actual families revealed insights I would not have discovered through assumptions alone.',
              },
              {
                lead: 'Balancing complexity with simplicity.',
                text: 'Early designs displayed too much data at once, overwhelming users. I learned to progressively disclose information, showing high-level insights upfront with the option to drill deeper. This approach made the app feel approachable while still providing depth for engaged users.',
              },
              {
                lead: 'Real-time performance considerations.',
                text: 'Integrating speech recognition required careful optimization to ensure smooth performance during active reading sessions. I learned to implement efficient state management, minimize re-renders, and handle audio processing without blocking the UI thread, all critical for maintaining a natural reading experience.',
              },
              {
                lead: 'Mission-driven development.',
                text: "Working on an app with clear social impact, improving children's literacy, reinforced how technology can meaningfully address real-world educational challenges. Seeing positive feedback from beta testers and knowing the app helps families engage in quality reading time together made every technical challenge worthwhile.",
              },
              {
                lead: 'Cross-functional collaboration.',
                text: 'Working alongside learning designers, data scientists, and education experts taught me to translate complex educational concepts into intuitive user experiences. This required active listening, asking clarifying questions, and iterating based on expert feedback, skills that strengthened both the product and my professional growth.',
              },
            ],
          },
        ],
      },
    ],
    gallery: [],
  },

  {
    slug: 'pathfinder',
    title: 'Pathfinder',
    category: 'Enterprise · Internal Tooling',
    year: '2024',
    role: 'Developer',
    timeline: 'T-Mobile',
    // NOTE: internal T-Mobile tool. Redact/abstract any screenshots before publishing.
    tech: ['PowerApps', 'Canvas Apps', 'Low-code'],
    tags: ['Low-code', 'Algorithm design', 'Enterprise UX'],
    links: {
      live: '',
      repo: '',
    },
    description:
      'An internal PowerApps tool where T-Mobile employees take a career assessment and get matched to three internal roles, built to promote internal mobility.',
    summary:
      'An internal career-assessment tool that matches T-Mobile employees to three internal roles - built in PowerApps, where a logic-heavy matching algorithm had to translate cleanly into the UI.',
    hero: {
      src: pathfinderHero,
      caption: 'The Pathfinder landing page, where T-Mobile employees start the career assessment, browse all roles, or find a mentor.',
      aspect: '16/9',
    },
    sections: [
      {
        heading: 'Problem & goal',
        blocks: [
          {
            p: 'The goal was to build an internal tool used by T-Mobile employees to take a career assessment and receive matches to three internal roles. The tool was designed to promote internal mobility, improve employee engagement, and provide visibility into career growth opportunities within the T-Mobile ecosystem.',
          },
          {
            p: 'As a developer on this tool, I contributed to the application architecture, feature development, and problem-solving around the constraints of PowerApps, the low-code platform used to build Pathfinder.',
          },
        ],
      },
      {
        heading: 'Research & ideation',
        blocks: [
          {
            p: 'Understanding the constraints of PowerApps was critical to the success of this project. Since PowerApps does not support real-time multi-developer collaboration or responsive CSS layouts, we needed to:',
          },
          {
            ul: [
              "Create separate development environments for each developer to work in parallel without overwriting each other's work",
              'Manually mimic environments like dev and prod using copies of the application',
            ],
          },
          {
            p: 'We also worked closely with stakeholders in HR and career development to understand the matching logic and user flow for the career assessment.',
          },
        ],
      },
      {
        heading: 'What I built',
        blocks: [
          {
            p: "Developed and maintained the role-matching algorithm, which takes a user's responses to three sections of a career quiz (general, interest & skills, tools & applications) and matches them to roles in the database based on match counts and minimal deviation.",
          },
          {
            img: {
              src: pathfinderDeliv1,
              fit: 'contain',
              caption: 'The career assessment: the general section, where employees answer role-preference and experience questions.',
              aspect: '881 / 520',
            },
          },
          {
            img: {
              src: pathfinderDeliv2,
              fit: 'contain',
              caption: 'The Interests & Skills section, where users select up to five interests that shape their matches.',
              aspect: '897 / 550',
            },
          },
          { p: 'Built PowerApps collections and logic that:' },
          {
            ul: [
              'Filter roles by activity status',
              'Calculate match and deviation counts',
              'Rank and select roles based on match strength and career-level progression',
              'Generate fallback matches if no roles meet the required thresholds',
            ],
          },
          {
            ul: [
              'Documented and deployed an environment strategy to support safe development workflows',
              'Extended database tables and integrated newly added fields into connected canvas elements, galleries, and logic flows',
            ],
          },
          {
            img: {
              src: pathfinderLogic,
              fit: 'contain',
              caption: 'The results screen: the three best-matched roles, with fallback More Roles shown when no roles meet the thresholds.',
              aspect: '1327 / 785',
            },
          },
        ],
      },
      {
        heading: 'Reflection',
        blocks: [
          {
            ul: [
              {
                lead: 'Working within PowerApps limitations.',
                text: 'This project sharpened my ability to think creatively within low-code environments. Without the flexibility of traditional frontend frameworks, I relied on collections, dynamic expressions, and manual layout control to deliver a smooth user experience.',
              },
              {
                lead: 'Bridging logic and UI.',
                text: 'The most interesting part was building a logic-heavy matching algorithm and ensuring its output translated well into the visual UI. This included building resilience into the flow so that users would always see a result, even in edge cases.',
              },
              {
                lead: 'Process documentation.',
                text: 'I created internal developer docs outlining environment setup, naming conventions, matching-logic breakdowns, and UI layout strategies, ensuring the project was maintainable and scalable for future team members.',
              },
            ],
          },
        ],
      },
    ],
    gallery: [],
  },

  {
    slug: 'rag-pipeline',
    title: 'RAG Pipeline',
    category: 'AI · Systems',
    year: '2025',
    role: 'Developer (end-to-end)',
    timeline: 'Personal project',
    tech: ['Python', 'PyMuPDF', 'ChromaDB', 'Claude API'],
    tags: ['AI', 'RAG', 'Semantic search'],
    links: {
      live: '',
      repo: '',
    },
    description:
      'A Retrieval-Augmented Generation system that makes a 362-page technical book searchable and conversational - ask a natural-language question, get an answer grounded in the actual text.',
    summary:
      'A RAG system that makes technical books searchable and conversational: rather than reading hundreds of pages, users ask natural-language questions and receive accurate answers grounded in the actual text.',
    hero: {
      src: ragHero,
      fit: 'contain',
      caption: 'The Book Q&A system answering a natural-language question about derivatives, grounded in passages retrieved from "Infinite Powers."',
      aspect: '2048 / 1186',
    },
    sections: [
      {
        heading: 'Problem & goal',
        blocks: [
          {
            p: 'The goal was to build a Retrieval-Augmented Generation (RAG) system that makes technical books searchable and conversational. Rather than reading hundreds of pages to find specific information, users can ask natural-language questions and receive accurate answers grounded in the actual text.',
          },
          {
            p: `As the developer, I built the entire pipeline from PDF text extraction through vector search and AI-powered answer generation, integrating ChromaDB with Anthropic's Claude API to create a book Q&A system using "Infinite Powers" by Steven Strogatz as the test case.`,
          },
        ],
      },
      {
        heading: 'Research & ideation',
        blocks: [
          { p: "Understanding the technical architecture of RAG systems was critical to the project's success. A RAG pipeline has two core components:" },
          {
            ul: [
              { lead: 'Retrieval', text: 'finding relevant passages from a knowledge base using semantic search.' },
              { lead: 'Generation', text: 'using an LLM to synthesize those passages into coherent answers.' },
            ],
          },
          { p: 'A RAG pipeline follows four core steps:' },
          {
            ul: [
              { lead: 'Collect data.', text: 'Extract usable text from source documents.' },
              { lead: 'Create embeddings.', text: 'Convert text into numerical vectors that capture semantic meaning.' },
              { lead: 'Store in a vector DB.', text: 'Index embeddings for fast similarity search.' },
              { lead: 'Query + generate.', text: 'Retrieve relevant chunks, then use an LLM to generate answers.' },
            ],
          },
          { p: 'Key technical challenges included:' },
          {
            ul: [
              'Extracting clean, usable text from a 362-page PDF without losing structure',
              'Chunking the book into meaningful segments that preserve context while staying within embedding size limits',
              'Balancing chunk size (too small loses context, too large reduces search precision)',
              'Choosing between custom embeddings (OpenAI) and built-in embeddings (ChromaDB) based on API cost constraints',
            ],
          },
          {
            p: 'I explored multiple text chunking strategies including splitting by paragraphs, sentences, and fixed character counts. I ultimately chose 1000-character chunks with 200-character overlap to maintain continuity across chunk boundaries while keeping segments focused.',
          },
        ],
      },
      {
        heading: 'What I built',
        blocks: [
          { h: 'Step 1: Extract text from the PDF (PyMuPDF)' },
          {
            ul: [
              'Built a PDF text extraction pipeline to convert 362 pages into raw text (~696k characters, 115k words)',
              'Handled cover pages, table of contents, and body text extraction',
              'Saved extracted text to a .txt file for processing',
            ],
          },
          { h: 'Step 2: Split text into chunks (Python)' },
          {
            ul: [
              'Implemented a smart chunking algorithm with a 1000-character target size',
              'Added sentence boundary detection to avoid cutting mid-sentence',
              'Created 200-character overlap between chunks to preserve context across boundaries',
              'Generated 951 structured document chunks with metadata (chunk number, source, length) saved as JSON',
            ],
          },
          { h: 'Step 3: Create vectors (ChromaDB embeddings)' },
          {
            ul: [
              'Used an embedding model trained to understand language and convert text into numerical vectors',
              'Converted each chunk to a high-dimensional vector (embedding) that captures semantic meaning',
              'Enabled similarity search based on meaning rather than keyword matching',
              'Configured a persistent ChromaDB instance to store embeddings alongside the original text',
            ],
          },
          { h: 'Step 4: Query + generate (vector search + Claude API)' },
          {
            ul: [
              { lead: 'Retrieval.', text: 'Built semantic search that converts user questions into vectors and finds the top-3 most relevant chunks using cosine similarity.' },
              { lead: 'Generation.', text: "Integrated Anthropic's Claude API to read retrieved passages and generate human-readable answers." },
              'Designed a prompt template that provides context to the LLM and constrains answers to book content',
              'Created an interactive CLI interface for natural-language Q&A with the book',
            ],
          },
          {
            img: {
              src: ragDeliverables,
              fit: 'contain',
              caption: 'The system answering "what is calculus used for" - a structured, grounded response synthesized from the retrieved passages.',
              aspect: '1770 / 920',
            },
          },
        ],
      },
      {
        heading: 'Reflection',
        blocks: [
          {
            ul: [
              {
                lead: 'Understanding embeddings and semantic search.',
                text: 'This project helped me understand how vector databases work. Embeddings are vectors (lists of numbers) created by models trained to understand language, where similar concepts get similar numbers. Seeing queries like "What is a derivative?" match chunks about "rates of change" showed how embeddings capture meaning beyond keyword matching. Debugging low similarity scores taught me that even 0.1 to 0.2 similarities can be the best available matches in a specialized corpus.',
              },
              {
                lead: 'The importance of chunking strategy.',
                text: 'Early attempts treated the entire book as one paragraph (696k characters) because PDF formatting was lost during extraction. Learning to split text intelligently was crucial. The 200-character overlap prevented information loss at chunk edges, a subtle but critical design decision. Chunking makes the book searchable by creating focused segments that embeddings can meaningfully represent.',
              },
              {
                lead: 'Tradeoffs in RAG system design.',
                text: "Working with API quotas and rate limits forced practical decisions about embedding models. While OpenAI's embeddings would be higher quality, ChromaDB's built-in model was free and sufficient for a single book. This taught me to optimize for constraints rather than always choosing the best solution, and that good-enough often beats perfect when shipping a working prototype.",
              },
              {
                lead: 'From theory to working code.',
                text: 'Building RAG from scratch deepened my understanding of how these systems work under the hood. Manually implementing retrieval, context assembly, and prompt engineering revealed why certain design patterns exist and gave me the foundation to debug issues when abstractions fail. The iterative debugging process (fixing ChromaDB persistence, adjusting chunk sizes, refining prompts) taught me patience and systematic problem-solving in ML engineering.',
              },
            ],
          },
        ],
      },
    ],
    gallery: [],
  },
];

export default caseStudies;
