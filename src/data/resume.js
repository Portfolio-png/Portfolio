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
