"use client";

import { useEffect, useRef, useState, MouseEvent } from "react";
import ScrollReveal from "@/components/ScrollReveal";

/* ─────────────────────────── Data ─────────────────────────── */

type Service = {
  id: string;
  number: string;
  title: string;
  tagline: string;
  description: string;
  highlights: string[];
  gradient: string;
  accentColor: string;
};

const services: Service[] = [
  {
    id: "ai-ml",
    number: "01",
    title: "AI / ML Engineer",
    tagline: "Intelligent Systems at Scale",
    description:
      "End-to-end machine learning pipelines — from data wrangling and model training to deployment. I build production-grade LLM applications, RAG systems, fine-tuned transformers, and computer-vision models that actually ship.",
    highlights: [
      "LLM / RAG pipelines",
      "PyTorch · Transformers · scikit-learn",
      "OpenAI Agent SDK",
      "Model fine-tuning & evaluation",
      "ChromaDB · Pinecone vector stores",
    ],
    gradient: "from-[#2EE6D6]/20 via-[#2EE6D6]/5 to-transparent",
    accentColor: "#2EE6D6",
  },
  {
    id: "web-mobile",
    number: "02",
    title: "Web & Mobile Dev",
    tagline: "Pixel-Perfect. Production-Ready.",
    description:
      "Full-stack web and mobile applications built for performance and scale. React/Next.js frontends, Django/Laravel APIs, PostgreSQL databases — packaged into native Android apps with Kotlin when your users live on mobile.",
    highlights: [
      "React · Next.js · Tailwind CSS",
      "Django REST Framework · Laravel",
      "PostgreSQL · MySQL · MongoDB",
      "Kotlin Android native apps",
      "REST & GraphQL APIs",
    ],
    gradient: "from-[#2EE6D6]/20 via-[#2EE6D6]/5 to-transparent",
    accentColor: "#2EE6D6",
  },
  {
    id: "llm-systems",
    number: "03",
    title: "LLM Systems Architect",
    tagline: "Build the Brains Behind the Product",
    description:
      "Design and ship autonomous AI agents, multi-agent orchestration systems, and context-aware chatbots. From prompt engineering to evaluation pipelines and production monitoring — I architect the LLM layer your product needs.",
    highlights: [
      "Autonomous AI agents & tools",
      "Multi-agent orchestration",
      "Prompt engineering & optimization",
      "Evaluation & safety pipelines",
      "Streaming API integrations",
    ],
    gradient: "from-[#2EE6D6]/20 via-[#2EE6D6]/5 to-transparent",
    accentColor: "#2EE6D6",
  },
];

/* ─────────────── SVG Icons ─────────────── */

function NeuralNetIcon() {
  return (
    <svg viewBox="0 0 48 48" fill="none" className="w-full h-full" aria-hidden="true">
      <circle cx="24" cy="8"  r="3.5" stroke="currentColor" strokeWidth="2" />
      <circle cx="10" cy="24" r="3.5" stroke="currentColor" strokeWidth="2" />
      <circle cx="38" cy="24" r="3.5" stroke="currentColor" strokeWidth="2" />
      <circle cx="16" cy="38" r="3.5" stroke="currentColor" strokeWidth="2" />
      <circle cx="32" cy="38" r="3.5" stroke="currentColor" strokeWidth="2" />
      <circle cx="20" cy="18" r="2.5" fill="currentColor" opacity="0.4" />
      <circle cx="28" cy="18" r="2.5" fill="currentColor" opacity="0.4" />
      <circle cx="20" cy="30" r="2.5" fill="currentColor" opacity="0.4" />
      <circle cx="28" cy="30" r="2.5" fill="currentColor" opacity="0.4" />
      <line x1="24" y1="11.5" x2="20" y2="15.5" stroke="currentColor" strokeWidth="1.2" opacity="0.5" />
      <line x1="24" y1="11.5" x2="28" y2="15.5" stroke="currentColor" strokeWidth="1.2" opacity="0.5" />
      <line x1="13.5" y1="24" x2="20" y2="20.5" stroke="currentColor" strokeWidth="1.2" opacity="0.5" />
      <line x1="13.5" y1="24" x2="20" y2="27.5" stroke="currentColor" strokeWidth="1.2" opacity="0.5" />
      <line x1="34.5" y1="24" x2="28" y2="20.5" stroke="currentColor" strokeWidth="1.2" opacity="0.5" />
      <line x1="34.5" y1="24" x2="28" y2="27.5" stroke="currentColor" strokeWidth="1.2" opacity="0.5" />
      <line x1="20" y1="32.5" x2="16" y2="34.5" stroke="currentColor" strokeWidth="1.2" opacity="0.5" />
      <line x1="20" y1="32.5" x2="32" y2="34.5" stroke="currentColor" strokeWidth="1.2" opacity="0.5" />
      <line x1="28" y1="32.5" x2="16" y2="34.5" stroke="currentColor" strokeWidth="1.2" opacity="0.5" />
      <line x1="28" y1="32.5" x2="32" y2="34.5" stroke="currentColor" strokeWidth="1.2" opacity="0.5" />
    </svg>
  );
}

function WebMobileIcon() {
  return (
    <svg viewBox="0 0 48 48" fill="none" className="w-full h-full" aria-hidden="true">
      <rect x="4" y="8" width="30" height="22" rx="3" stroke="currentColor" strokeWidth="2" />
      <line x1="4" y1="24" x2="34" y2="24" stroke="currentColor" strokeWidth="1.5" opacity="0.4" />
      <line x1="19" y1="30" x2="19" y2="35" stroke="currentColor" strokeWidth="2" />
      <line x1="13" y1="35" x2="25" y2="35" stroke="currentColor" strokeWidth="2" />
      <line x1="9" y1="15" x2="18" y2="15" stroke="currentColor" strokeWidth="1.5" opacity="0.6" strokeLinecap="round" />
      <line x1="9" y1="19" x2="22" y2="19" stroke="currentColor" strokeWidth="1.5" opacity="0.4" strokeLinecap="round" />
      <rect x="34" y="18" width="10" height="18" rx="2" stroke="currentColor" strokeWidth="2" />
      <circle cx="39" cy="33" r="1" fill="currentColor" opacity="0.5" />
    </svg>
  );
}

function ChipIcon() {
  return (
    <svg viewBox="0 0 48 48" fill="none" className="w-full h-full" aria-hidden="true">
      <rect x="12" y="12" width="24" height="24" rx="3" stroke="currentColor" strokeWidth="2" />
      <rect x="17" y="17" width="14" height="14" rx="1.5" stroke="currentColor" strokeWidth="1.5" opacity="0.6" />
      <line x1="6" y1="17" x2="12" y2="17" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <line x1="6" y1="22" x2="12" y2="22" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <line x1="6" y1="27" x2="12" y2="27" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <line x1="36" y1="17" x2="42" y2="17" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <line x1="36" y1="22" x2="42" y2="22" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <line x1="36" y1="27" x2="42" y2="27" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <line x1="17" y1="6" x2="17" y2="12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <line x1="24" y1="6" x2="24" y2="12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <line x1="31" y1="6" x2="31" y2="12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <line x1="17" y1="36" x2="17" y2="42" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <line x1="24" y1="36" x2="24" y2="42" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <line x1="31" y1="36" x2="31" y2="42" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="24" cy="24" r="2.5" fill="currentColor" opacity="0.7" />
    </svg>
  );
}

const iconMap: Record<string, JSX.Element> = {
  "ai-ml": <NeuralNetIcon />,
  "web-mobile": <WebMobileIcon />,
  "llm-systems": <ChipIcon />,
};

/* ─────────────────────── 3D Tilt Card ─────────────────────── */

function ServiceCard({ service, index }: { service: Service; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    const glow = glowRef.current;
    if (!card) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const rotX = ((cy - y) / cy) * 8;
    const rotY = ((x - cx) / cx) * 8;

    card.style.transform = `perspective(900px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateZ(6px)`;

    if (glow) {
      (glow.style as CSSStyleDeclaration & { "--mx": string; "--my": string })["--mx"] = `${(x / rect.width) * 100}%`;
      (glow.style as CSSStyleDeclaration & { "--mx": string; "--my": string })["--my"] = `${(y / rect.height) * 100}%`;
      glow.style.opacity = "1";
    }
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    const glow = glowRef.current;
    if (card) {
      card.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg) translateZ(0px)";
      card.style.transition = "transform 0.6s cubic-bezier(0.23, 1, 0.32, 1)";
    }
    if (glow) glow.style.opacity = "0";
  };

  const handleMouseEnter = () => {
    const card = cardRef.current;
    if (card) card.style.transition = "transform 0.08s linear";
  };

  return (
    <ScrollReveal direction="up" delay={index * 150}>
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onMouseEnter={handleMouseEnter}
        className="relative rounded-2xl overflow-hidden h-full group"
        style={{ transformStyle: "preserve-3d", minHeight: "480px" }}
        aria-labelledby={`service-title-${service.id}`}
      >
        {/* Base bg */}
        <div className="absolute inset-0 bg-surface border border-border-strong rounded-2xl" />

        {/* Hover gradient */}
        <div
          className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl`}
        />

        {/* Cursor glow border */}
        <div
          ref={glowRef}
          className="absolute inset-0 rounded-2xl pointer-events-none opacity-0 transition-opacity duration-300"
          style={
            {
              background: `radial-gradient(280px circle at var(--mx, 50%) var(--my, 50%), ${service.accentColor}55, transparent 70%)`,
              mask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
              WebkitMask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
              maskComposite: "exclude",
              WebkitMaskComposite: "xor",
              padding: "1.5px",
            } as React.CSSProperties
          }
        />

        {/* Content */}
        <div className="relative z-10 p-8 flex flex-col h-full" style={{ transform: "translateZ(10px)" }}>
          {/* Header row */}
          <div className="flex items-start justify-between mb-6">
            <div
              className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-110"
              style={{
                background: `${service.accentColor}18`,
                color: service.accentColor,
                boxShadow: `0 0 0 1px ${service.accentColor}30`,
              }}
            >
              {iconMap[service.id]}
            </div>
            <span
              className="font-display text-6xl font-black leading-none select-none opacity-10 group-hover:opacity-20 transition-opacity duration-300"
              style={{ color: service.accentColor }}
            >
              {service.number}
            </span>
          </div>

          {/* Title */}
          <h3
            id={`service-title-${service.id}`}
            className="font-display text-2xl font-extrabold text-text uppercase tracking-tight mb-1"
          >
            {service.title}
          </h3>
          <p className="font-mono text-xs uppercase tracking-wider mb-4" style={{ color: service.accentColor }}>
            {service.tagline}
          </p>

          {/* Description */}
          <p className="font-sans text-sm text-text-dim leading-relaxed mb-6 flex-grow">{service.description}</p>

          {/* Highlights */}
          <ul className="space-y-2">
            {service.highlights.map((h, i) => (
              <li key={i} className="flex items-center space-x-2.5 group/item">
                <span
                  className="w-1.5 h-1.5 rounded-full flex-shrink-0 opacity-60 group-hover/item:opacity-100 transition-opacity duration-200"
                  style={{ background: service.accentColor }}
                />
                <span className="font-mono text-xs text-text-dim group-hover/item:text-text transition-colors duration-200">
                  {h}
                </span>
              </li>
            ))}
          </ul>

          {/* CTA */}
          <div className="mt-6 pt-6 border-t border-border flex items-center justify-between">
            <a
              href="#contact"
              className="font-mono text-xs font-semibold uppercase tracking-wider flex items-center space-x-2 hover:space-x-3 transition-all duration-200"
              style={{ color: service.accentColor }}
            >
              <span>Work with me</span>
              <svg
                viewBox="0 0 16 16"
                fill="none"
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <span
              className="w-2 h-2 rounded-full animate-pulse"
              style={{ background: service.accentColor, boxShadow: `0 0 8px ${service.accentColor}` }}
            />
          </div>
        </div>
      </div>
    </ScrollReveal>
  );
}

/* ─────────────────────── Main Section ─────────────────────── */

export default function Services() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section id="services" className="relative py-28 w-full bg-bg border-t border-border overflow-hidden">
      {mounted && (
        <div className="absolute inset-0 pointer-events-none -z-0" aria-hidden="true">
          <div className="absolute top-0 left-1/4 w-[30rem] h-[30rem] rounded-full bg-accent/5 blur-[100px]" />
          <div className="absolute bottom-0 right-1/4 w-[25rem] h-[25rem] rounded-full bg-[#7A2FD8]/5 blur-[80px]" />
        </div>
      )}

      <div className="relative z-10 max-w-[1280px] mx-auto px-6 w-full">
        <ScrollReveal direction="up" delay={0}>
          <div className="mb-4">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
              {"// What I do"}
            </span>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-4">
            <h2 className="font-display text-4xl sm:text-5xl font-black text-text tracking-tight uppercase">
              Services
            </h2>
            <p className="font-sans text-sm text-text-dim max-w-sm sm:text-right">
              Three core disciplines — one engineer who can own the full stack, from neural nets to native apps.
            </p>
          </div>

          <div className="w-16 h-[3px] bg-accent rounded-full mb-16" />
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, idx) => (
            <ServiceCard key={service.id} service={service} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
