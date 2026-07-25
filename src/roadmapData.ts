import { RoadmapTrack } from "./types";

export const ROADMAP_TRACKS: RoadmapTrack[] = [
  {
    id: "frontend",
    name: "Frontend Web Developer",
    description: "Beginner-friendly track to master HTML, CSS, modern JavaScript, responsive interfaces, and React web apps.",
    icon: "Layout",
    nodes: [
      {
        id: "html-basics",
        label: "HTML Basics & Semantics",
        description: "Learn how the structural bones of a webpage are constructed using clean, semantic tagging.",
        category: "Fundamentals",
        estimatedTime: "1 Week",
        notes: "### 🏗️ HTML Basics & Structured Semantics\n\nHTML (HyperText Markup Language) provides the fundamental skeletal structure of any website. Semantic HTML means using tags that carry meaning rather than just visual representation.\n\n#### Why Semantics Matter:\n- **Accessibility (a11y)**: Screen readers utilize tags like `<nav>` and `<main>` to easily navigate a page for visual-impaired guests.\n- **Search Engine Optimization (SEO)**: Google index crawlers prioritize content structures that are properly categorized.\n\n#### Fundamental Structures:\n1. `<header>` - Nav bars, corporate branding, page summaries.\n2. `<main>` - Holds unique primary content of that specific document.\n3. `<article>` - Repostable or independent modules (e.g., news bulletins).\n4. `<footer>` - Copyright limits, contact addresses, reference sites.",
        faqs: [
          { q: "What is the difference between <div> and <article>?", a: "A <div> has zero semantic meaning and is strictly used for group styling, while an <article> represents a self-contained composition that makes sense on its own." },
          { q: "Is <b> deprecated?", a: "No, but it is preferred to use <strong> representing strong importance, while <b> is reserved to attract attention without extra emphasis." }
        ],
        resources: [
          { name: "MDN Web Docs: HTML Elements", type: "doc", url: "https://developer.mozilla.org/en-US/docs/Web/HTML" },
          { name: "Build a Semantic Portfolio Profile", type: "project", url: "#" }
        ]
      },
      {
        id: "css-flexbox",
        label: "CSS Layouts (Flexbox & Grid)",
        description: "Control element alignment, direction, spacing, and fluid sizing across screens.",
        category: "Fundamentals",
        estimatedTime: "1 Week",
        notes: "### 📐 Modern Layouts with Flexbox & Grid\n\nNo more floating hacks! Flexbox handles single-dimension alignment (either rows or columns), while CSS Grid handles double-dimension layouts simultaneously.\n\n#### Key Flexbox Controls:\n- `display: flex;` activates the flex environment on parent container.\n- `justify-content` controls spacing on the primary axis (horizontal layout by default).\n- `align-items` controls alignment across the secondary axis (vertical alignment by default).\n\n#### Core Grid Commands:\n- `display: grid;` declares grid parameters.\n- `grid-template-columns: repeat(3, 1fr);` generates 3 equal columns that scale dynamically.",
        faqs: [
          { q: "When should I use Flexbox instead of CSS Grid?", a: "Use Flexbox when aligning items linearly in a single direction (like a nav bar or list). Use Grid for complete page layouts or complex bento grids where rows and columns must align precisely." }
        ],
        resources: [
          { name: "CSS Tricks Guide to Flexbox", type: "doc", url: "https://css-tricks.com/snippets/css/a-guide-to-flexbox/" },
          { name: "Interactive CSS Layout Sandbox", type: "project", url: "#" }
        ]
      },
      {
        id: "js-dom",
        label: "JavaScript & DOM Control",
        description: "Study variable bindings, function callbacks, array controls, and dynamic event listeners.",
        category: "Fundamentals",
        estimatedTime: "2 Weeks",
        notes: "### ⚡ Dynamic Web Pages with JavaScript\n\nJavaScript adds active logic to static layouts. The DOM (Document Object Model) is the browser's structured model of your page, which JavaScript can dynamically update.\n\n#### Crucial Operations:\n- `document.querySelector('.class')` targets individual elements.\n- `addEventListener('click', callback)` registers touch/click triggers.\n- `fetch('/api/data')` pulls server updates without reloading the tab.",
        faqs: [
          { q: "What is DOM manipulation?", a: "It is using programming scripts like JavaScript to add, remove, or modify elements, classes, and styles on the fly based on user events." }
        ],
        resources: [
          { name: "Modern JS Tutorial", type: "doc", url: "https://javascript.info" }
        ]
      },
      {
        id: "react-components",
        label: "React, Hooks, & State",
        description: "Understand reusable components, stateful hooks, and synchronized life cycles.",
        category: "Advanced",
        estimatedTime: "2 Weeks",
        notes: "### 🌀 Decoupled React Components & State Control\n\nReact organizes web apps into independent, self-contained interactive bricks called components.\n\n#### React Axioms:\n1. **Props**: Input data passed down to components (immutable by the receiver).\n2. **State**: Internal mutable variables managed inside the component via `useState` hook.\n3. **Effects**: Synchronize component actions with services/APIs using `useEffect` hook.",
        faqs: [
          { q: "What does useState do?", a: "It declares a local variable that survives renders, and a trigger function. Clicking the trigger schedules React to re-render the layout with updated data." }
        ],
        resources: [
          { name: "React 19 Official Documentation", type: "doc", url: "https://react.dev" }
        ]
      },
      {
        id: "api-integration",
        label: "REST & Server Communication",
        description: "Safely process request headers, handle CORS systems, and render real-time elements.",
        category: "Advanced",
        estimatedTime: "1 Week",
        notes: "### 🌐 REST APIs & Asynchronous HTTP Integration\n\nHow do clients query databases? Through standardized APIs (Application Programming Interfaces).\n\n#### Best Practice Protocols:\n- `GET` requests read resources (must be safe & idempotent).\n- `POST` requests create new resource records.\n- `Header Authorization` holds security tokens secretly without exposing browser users.",
        faqs: [
          { q: "What is CORS?", a: "Cross-Origin Resource Sharing is a browser security mechanism that blocks tabs from requesting APIs on different host URL domains unless the target server explicitly permits it." }
        ],
        resources: []
      },
      {
        id: "frontend-deployment",
        label: "App Compilation & Deployment",
        description: "Host built production bundles, configure fast CDNs, and verify web performances.",
        category: "Deployment",
        estimatedTime: "1 Week",
        notes: "### 🚀 Packaging, Optimizing & Hosting\n\nBefore deploying, code bundles undergo tree-shaking, minification, and visual assets mapping to keep loading payload files small.\n\n#### Main Steps:\n1. Run `npm run build` to output optimized static HTML/JS inside `/dist/`.\n2. Configure a reliable global CDN (Content Delivery Network).\n3. Monitor analytics performance score using automated tools.",
        faqs: [],
        resources: []
      }
    ],
    edges: [
      { from: "html-basics", to: "css-flexbox" },
      { from: "css-flexbox", to: "js-dom" },
      { from: "js-dom", to: "react-components" },
      { from: "react-components", to: "api-integration" },
      { from: "api-integration", to: "frontend-deployment" }
    ]
  },
  {
    id: "ai-data",
    name: "AI & Data Science Specialist",
    description: "Beginner-friendly portal covering Python data tools, statistics, model prompts, and neural structures.",
    icon: "Brain",
    nodes: [
      {
        id: "python-math",
        label: "Python Skills & NumPy",
        description: "Learn Pythons basics, matrix operations, vectors, and basic file operations.",
        category: "Fundamentals",
        estimatedTime: "1 Week",
        notes: "### 🐍 Python & Vector Operations\n\nPython dominates artificial intelligence because of its high readability and powerful numeric libraries like NumPy.\n\n#### Why NumPy matters:\n- Standard lists in Python are relatively slow because they store arbitrary type pointers.\n- NumPy arrays use contiguous allocations in memory and execute compiled C operations instantaneously (vectorization).",
        faqs: [
          { q: "What is NumPy vectorization?", a: "It means applying operations to entire numeric arrays directly instead of writing explicit slow for-loops." }
        ],
        resources: []
      },
      {
        id: "stats",
        label: "Probability & Data Analytics",
        description: "Understand statistical distributions, hypotheses testing, and standard regressions.",
        category: "Fundamentals",
        estimatedTime: "2 Weeks",
        notes: "### 📊 Statistics & Data Distribution\n\nAI isn't magic; it is advanced applied probability. High data literacy guarantees you identify legitimate trends instead of noise.\n\n#### Core Concepts:\n- **Mean/Median/Mode**: Measures of central tendency.\n- **Standard Deviation (`σ`)**: Measures dispersion from the average.\n- **Correlations**: Explores relationship strength between separate factors.",
        faqs: [],
        resources: []
      },
      {
        id: "supervised-ml",
        label: "Supervised Learning Models",
        description: "Implement regression lines, support vectors, random forests, and decision trees.",
        category: "Advanced",
        estimatedTime: "2 Weeks",
        notes: "### 📈 Supervised ML Pipelines\n\nSupervised learning means training mathematical models on labeled samples where the correct answers are already known.",
        faqs: [],
        resources: []
      },
      {
        id: "neural-nets",
        label: "Deep Learning Foundations",
        description: "Write neural weight updates, manage backpropagation, and evaluate epoch loss curves.",
        category: "Advanced",
        estimatedTime: "2 Weeks",
        notes: "### 🧠 Deep Learning & Multi-Layer Networks\n\nDeep learning uses artificial neural connections to learn abstract hierarchies of complex features directly.",
        faqs: [],
        resources: []
      },
      {
        id: "llm-apis",
        label: "LLMs & Intelligent SDKs",
        description: "Learn model prompt engineering, function triggers, temperature parameters, and server-side model querying.",
        category: "Specialization",
        estimatedTime: "1 Week",
        notes: "### 🤖 Utilizing AI SDKs & Prompt Logic\n\nIntegrating trained networks (like Gemini) directly into applications via developer endpoints.\n\n#### Key Configs:\n- **MimeType**: Restrict outputs to parsable formats like `application/json` for solid system integrations.\n- **Temperature**: Balance deterministic predictability (0.0) with creative variations (1.0).",
        faqs: [
          { q: "What is zero-shot prompt testing?", a: "Giving the model a target instruction directly without showing any training examples beforehand." }
        ],
        resources: []
      }
    ],
    edges: [
      { from: "python-math", to: "stats" },
      { from: "stats", to: "supervised-ml" },
      { from: "supervised-ml", to: "neural-nets" },
      { from: "neural-nets", to: "llm-apis" }
    ]
  },
  {
    id: "product-manager",
    name: "Modern Product Manager (PM)",
    description: "Launch products systematically by identifying user problems, drafting specs, and analyzing metrics.",
    icon: "Target",
    nodes: [
      {
        id: "pm-discovery",
        label: "Product Discovery & Problems",
        description: "Learn to separate user symptoms from deep-root structural problems.",
        category: "Fundamentals",
        estimatedTime: "1 Week",
        notes: "### 🔍 User Research & Problem Identification\n\nA product manager's primary job is keeping the team from building features nobody actually wants.\n\n#### Strategies:\n- **User Interviews**: Ask open-ended questions about *recent behaviors* instead of speculative *ideal opinions*.\n- **The Five Whys**: Systematically drill down to reveal root psychological or logistical hurdles.",
        faqs: [],
        resources: []
      },
      {
        id: "pm-prds",
        label: "Specs & Requirements (PRDs)",
        description: "Write clean spec documents translating customer problems into strict milestones for engineers.",
        category: "Fundamentals",
        estimatedTime: "1 Week",
        notes: "### 📄 Crafting Unambiguous Specifications (PRDs)\n\nA PRD (Product Requirement Document) keeps engineers, designers, and executives synchronized.\n\n#### Essential PM Columns:\n1. **User Stories**: 'As a learner, I want to see a clear visual map so I don't feel lost.'\n2. **Out of Scope (Critical)**: Explicit bounds to avoid endless feature expansion.\n3. **Success Indicators**: Specific target rates to track once public.",
        faqs: [],
        resources: []
      },
      {
        id: "pm-metrics",
        label: "Performance Metrics & telemetry",
        description: "Understand Daily Active Users (DAU), retention curves, churn rate, and analytical dashboards.",
        category: "Advanced",
        estimatedTime: "1 Week",
        notes: "### 📐 Analytics & Retention Metrics\n\nIf you don't track metrics, you can't measure value.\n\n#### Crucial Formulas:\n- **DAU/MAU Ratio**: Indicator of user habit strength and product dependency.\n- **Chum rate (Churn)**: Percentage of visitors abandoning the site over selected periods.",
        faqs: [],
        resources: []
      }
    ],
    edges: [
      { from: "pm-discovery", to: "pm-prds" },
      { from: "pm-prds", to: "pm-metrics" }
    ]
  },
  {
    id: "cybersecurity",
    name: "Cybersecurity Analyst",
    description: "Identify server vulnerabilities, secure system networks, and configure defensive countermeasures.",
    icon: "Shield",
    nodes: [
      {
        id: "sec-networks",
        label: "Networking & Port Audits",
        description: "Learn DNS protocols, TCP handshakes, port triggers, and SSL/TLS security layers.",
        category: "Fundamentals",
        estimatedTime: "1 Week",
        notes: "### 🌐 Networking Baselines & Secure Handshakes\n\nYou cannot protect what you don't understand. Mastery of packet travels is non-negotiable.\n\n#### Core Protocols:\n- **TCP (Transmission Control Protocol)**: Guarantees reliable, ordered byte delivery via three-way handshakes.\n- **SSL/TLS**: Cryptographically secures transmissions between browser and host server.",
        faqs: [],
        resources: []
      },
      {
        id: "sec-owasp",
        label: "Web App Security (OWASP Top 10)",
        description: "Guard databases against injection parameters, enforce CORS, and secure cookies.",
        category: "Advanced",
        estimatedTime: "2 Weeks",
        notes: "### 🛡️ Web Application Defenses & Threat Mitigations\n\nOWASP (Open Web Application Security Project) catalogues the most severe live web weaknesses.\n\n#### Principal Threats:\n1. **SQL Injections**: Sanitizing database queries so users can't run rogue commands.\n2. **Broken Auth**: Sessions must expire and passcodes should always be hashed with robust algorithms.",
        faqs: [],
        resources: []
      }
    ],
    edges: [
      { from: "sec-networks", to: "sec-owasp" }
    ]
  }
];
