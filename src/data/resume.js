export const resumeData = {
    "Experience": {
        title: "Experience",
        items: [
            {
                role: "Freelance Software Engineer — MLOps — Agentic AI",
                company: "Self-directed",
                period: "Ongoing",
                points: [
                    "Architected LLM-driven, multi-agent software systems designed for continuous evolution.",
                    "Designed the Build-State Authority (BSA), a deterministic governance layer isolating LLM inference.",
                    "Built semantic governance pipelines with ephemeral agent swarms and intent validation.",
                    "Implemented resilience mechanisms including SLO-driven auto-repair and multi-LLM consensus.",
                    "Developed LLM-native tooling interfaces in Python (TensorFlow embeddings)."
                ]
            },
            {
                role: "Lead Full-Stack Engineer",
                company: "Enterprise Valuation Platform",
                period: "Jun 2025 – Jul 2025",
                points: [
                    "Led end-to-end development of an enterprise-grade financial valuation platform (FastAPI, React).",
                    "Built scalable backend services with real-time scenario and sensitivity analysis.",
                    "Implemented enterprise security (SSO, RBAC) and AWS-based CI/CD pipelines."
                ]
            }
        ]
    },
    "Technical Skills": {
        title: "Technical Skills",
        items: [
            { label: "Programming", value: "Python, Go, Rust" },
            { label: "AI / ML", value: "Agentic AI, LLM Systems, NLP, Multi-Modal Systems, TensorFlow" },
            { label: "Architecture / MLOps", value: "Distributed Systems, Orchestration, BSA, Git, Docker" },
            { label: "Infrastructure", value: "AWS, CI/CD, Redis, Event-Driven Architecture, Observability" }
        ]
    },
    "Projects": {
        title: "Selected Projects",
        items: [
            {
                name: "Paper",
                desc: "Cross-Platform ERP Dashboard | Sole Engineer — Flutter & Node.js",
                period: "Jul 2025 – Jun 2026",
                points: [
                    "Solely designed, built, and shipped an ERP-style business dashboard in Flutter targeting web, Windows desktop, and mobile, using a feature-first architecture with Provider state management and a shared AppShell with sidebar-driven content switching.",
                    "Developed modules for inventory, invoicing, production pipelines, dashboards, and reports on top of a reusable core widget system (cards, stat tiles, filter bars, empty states).",
                    "Engineered a Node.js + SQLite backend with JWT authentication, production env-gating, login rate-limiting and lockout, session revocation, and audit retention for auth events.",
                    "Deployed to AWS EC2 and Railway with PM2 process management, persistent-volume SQLite, health and smoke checks, backup/restore tooling, and scheduled security cleanup jobs."
                ]
            },
            {
                name: "Enterprise Valuation Platform",
                desc: "Full-Stack FinTech SaaS | Lead Full-Stack Engineer",
                period: "Jun 2025 – Jul 2025",
                points: [
                    "Led end-to-end development of an enterprise-grade financial valuation platform using Python (FastAPI) and React.",
                    "Implemented DCF, Comparable Analysis, LBO, and FCFF/FCFE models.",
                    "Built scalable backend services with real-time scenario and sensitivity analysis, reducing valuation turnaround from days to minutes.",
                    "Implemented enterprise security including SSO (OAuth2/Okta), RBAC, audit logging, and Dockerized AWS CI/CD pipelines."
                ]
            },
            {
                name: "Satellite Collision Simulator (Kite-ETA)",
                desc: "Deployed Web App | Three.js & Physics",
                link: "https://kite-eta.vercel.app/",
                points: [
                    "Built an interactive Satellite Collision Simulator to visualize orbital mechanics and collision risks (hosted at kite-eta.vercel.app).",
                    "Implemented real-time physics simulation of orbital trajectories using JavaScript/WebGL to model gravity and relative motion.",
                    "Enabled users to configure initial orbital parameters and observe simulated paths for educational aerospace dynamics.",
                    "Deployed using Vercel for scalable global access."
                ]
            },
            {
                name: "Branch / BSA",
                desc: "Distributed LLM Agent Orchestration Framework | Open Source",
                period: "Research-backed · Ongoing",
                points: [
                    "Designed a distributed, multi-agent LLM orchestration framework enabling task decomposition and semantic routing.",
                    "Implemented embeddings-based governance (Semantic Governor) with event sourcing via Redis/Webhooks.",
                    "Enabled fault-tolerant, self-healing agent workflows using shadow-run validation and cross-agent repair mechanisms."
                ]
            }
        ]
    },
    "Open Source": {
        title: "Open Source",
        items: [
            {
                name: "DeepFace — Merged Contribution",
                desc: "Robustness fix to a major face-recognition library | serengil/deepface",
                link: "https://github.com/serengil/deepface/pull/1484",
                points: [
                    "Contributed a robustness fix to DeepFace, a widely-used open-source Python face-recognition library — reviewed and merged upstream as PR #1484.",
                    "Added facial-landmark sanitization in the core face-extraction path: validated eye/nose/mouth coordinates against image bounds and discarded invalid off-image points.",
                    "Delivered with unit and end-to-end tests covering the new behaviour."
                ]
            },
            {
                name: "Mozilla Firefox Accounts — Contribution",
                desc: "Localization fix for Mozilla's identity platform | mozilla/fxa",
                link: "https://github.com/mozilla/fxa/issues/18859",
                points: [
                    "Worked inside Mozilla's Firefox Accounts monorepo — the identity and login platform behind Firefox, sync, and subscriptions, a 35,000-commit production codebase — to address issue #18859.",
                    "Corrected connected-device city/country names that displayed in the wrong language: made the location formatter locale-agnostic and used Intl.DisplayNames so each user sees their location in their own language.",
                    "Added test coverage across the geolocation, account-model, and shared formatter modules and polished the change to the project's review standards."
                ]
            }
        ]
    },
    "Architecture": {
        title: "System Architecture",
        items: [
            {
                name: "Build-State Authority (BSA)",
                desc: "Deterministic Governance Layer",
                points: [
                    "A pattern isolating stochastic LLM inference from canonical system state.",
                    "Ensures 100% reliable state transitions by enforcing a strict 'Plan-Apply-Verify' loop maintained by a non-AI authority.",
                    "Eliminates hallucinations in generated code by validating all mutations against a version-locked state graph."
                ]
            },
            {
                name: "Semantic Swarms",
                desc: "Ephemeral Agent Micro-Layouts",
                points: [
                    "Dynamic agent pools spawned for specific tasks (e.g., 'Refactor', 'Test') and dissolved upon completion.",
                    "Uses 'Intent Validation' to router requests to the correct swarm topology (Linear, Hierarchical, or Consensus).",
                    "Implements layered fallback protocols to switch from fast/cheap models to reasoning models upon failure."
                ]
            }
        ]
    }
}

// Incubator — iconic side projects with real future potential, separate from the
// main showcased work. Surfaced in the slide-out edge panel.
export const futureProjects = [
    {
        name: "MAPE Research OS",
        tag: "Second brain",
        note: "Your notes as a living physics-graph of ideas, plus an AI that reasons in your own style. Could become a real tool for researchers and thinkers.",
        link: "https://github.com/RUTUPARNk/My_attempt_at_brain",
    },
    {
        name: "Derived Intelligence",
        tag: "Contradiction geometry",
        note: "Maps claims into a space where contradictions show up as measurable distance — not metaphor. A genuinely novel reasoning and analysis tool.",
        link: "https://github.com/RUTUPARNk/solar",
    },
    {
        name: "AMKGC",
        tag: "Visual LLM orchestration",
        note: "Build AI workflows as a canvas of connected thinking-nodes, with conflict and hallucination checks. Room to grow into a visual agent-builder.",
        link: "https://github.com/RUTUPARNk/AMKGC",
    },
    {
        name: "Circle",
        tag: "Relationship graph",
        note: "Map the people in your life as a living, explorable network. A personal-CRM / social product waiting to happen.",
        link: "https://github.com/RUTUPARNk/Circle",
    },
    {
        name: "Psychometric AI",
        tag: "Personality-adaptive chat",
        note: "An AI companion that reads your personality and adapts to talk like a version of you. The consumer face of the model-your-mind work.",
        link: "https://github.com/RUTUPARNk/psychometric",
    },
    {
        name: "Workers",
        tag: "AI-camera factory analytics",
        note: "Turn CCTV into live productivity metrics — who's working, where the bottlenecks are. Real industrial demand behind it.",
        link: "https://github.com/RUTUPARNk/workers",
    },
    {
        name: "deepBuffer",
        tag: "High-throughput pipeline",
        note: "GIL-bypassing parallel data processing in Python with live telemetry. Could be hardened into a real performance library.",
        link: "https://github.com/RUTUPARNk/deepBuffer",
    },
    {
        name: "Continuum",
        tag: "Multi-arch telemetry",
        note: "Decide which chip (x86 / ARM / RISC-V) each workload belongs on, from real measured performance. Infra observability with genuine demand.",
        link: "https://github.com/RUTUPARNk/Continuum",
    },
]
