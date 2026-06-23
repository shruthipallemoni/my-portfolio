import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Download, Github, Linkedin, ArrowRight, Sparkles, Bot, Network, FileText, MessagesSquare } from "lucide-react";
import {
  SiPython, SiReact, SiNextdotjs, SiFastapi, SiLangchain, SiOpenai, SiDocker,
  SiGithub, SiAnthropic, SiGooglegemini,
} from "react-icons/si";
import { Database } from "lucide-react";
import { TypingRoles } from "@/components/portfolio/TypingRoles";
import { NeuralBackground } from "@/components/portfolio/NeuralBackground";
import { MagneticButton } from "@/components/portfolio/MagneticButton";
import { TiltCard } from "@/components/portfolio/TiltCard";


export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Shruthi — AI Engineer & GenAI Developer" },
      { name: "description", content: "Portfolio of Shruthi, an AI Engineer building RAG systems, multi-agent workflows, and production-ready GenAI products." },
      { property: "og:title", content: "Shruthi — AI Engineer & GenAI Developer" },
      { property: "og:description", content: "RAG, LangGraph, multi-agent systems and production GenAI products." },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Index,
});

const projects = [
  { title: "GitHub Repository Chatbot", desc: "Chat with any GitHub repo. Code-aware retrieval over ASTs and READMEs.", tags: ["LangGraph", "Qdrant", "FastAPI"], icon: <Github className="h-5 w-5" /> },
  { title: "YouTube RAG Chatbot", desc: "Transcript-grounded Q&A over long-form videos with timestamped citations.", tags: ["RAG", "Whisper", "Gemini"], icon: <MessagesSquare className="h-5 w-5" /> },
  { title: "Multi-Agent Research Assistant", desc: "Planner / researcher / writer agents collaborating with tool-use and memory.", tags: ["CrewAI", "LangGraph", "OpenAI"], icon: <Network className="h-5 w-5" /> },
  { title: "AI Resume Analyzer", desc: "JD↔Resume scoring, gap analysis and tailored rewrite suggestions.", tags: ["LangChain", "Claude", "Next.js"], icon: <FileText className="h-5 w-5" /> },
  { title: "Customer Support AI Agent", desc: "Tool-using agent with knowledge base, ticket routing, and human handoff.", tags: ["Agents", "ChromaDB", "FastAPI"], icon: <Bot className="h-5 w-5" /> },
];

const stack: { name: string; Icon: React.ComponentType<{ className?: string }> }[] = [
  { name: "Python", Icon: SiPython },
  { name: "React", Icon: SiReact },
  { name: "Next.js", Icon: SiNextdotjs },
  { name: "FastAPI", Icon: SiFastapi },
  { name: "LangChain", Icon: SiLangchain },
  { name: "LangGraph", Icon: SiLangchain },
  { name: "Gemini", Icon: SiGooglegemini },
  { name: "OpenAI", Icon: SiOpenai },
  { name: "Claude", Icon: SiAnthropic },
  { name: "CrewAI", Icon: Bot as unknown as React.ComponentType<{ className?: string }> },
  { name: "Qdrant", Icon: Database as unknown as React.ComponentType<{ className?: string }> },
  { name: "ChromaDB", Icon: Database as unknown as React.ComponentType<{ className?: string }> },
  { name: "Docker", Icon: SiDocker },
  { name: "GitHub", Icon: SiGithub },
];

function Index() {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      {/* Nav */}
      <header className="relative z-20 mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
        <a href="#" className="flex items-center gap-2 font-display text-lg font-semibold">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-primary">
            <Sparkles className="h-4 w-4 text-primary-foreground" />
          </span>
          <span>Shruthi<span className="text-accent">.</span></span>
        </a>
        <nav className="hidden gap-8 text-sm text-muted-foreground md:flex">
          <a href="#projects" className="hover:text-foreground">Projects</a>
          <a href="#stack" className="hover:text-foreground">Stack</a>
          <a href="#contact" className="hover:text-foreground">Contact</a>
        </nav>
        <MagneticButton href="#contact" variant="primary" icon={<ArrowRight className="h-4 w-4" />}>
          Let's talk
        </MagneticButton>
      </header>

      {/* Hero */}
      <section className="relative">
        <div className="pointer-events-none absolute inset-0 grid-bg" aria-hidden />
        <NeuralBackground />
        {/* subtle gradient blobs */}
        <div className="pointer-events-none absolute -top-32 left-1/2 h-[520px] w-[520px] -translate-x-1/2 animate-blob rounded-full bg-primary/15 blur-[140px]" aria-hidden />
        <div className="pointer-events-none absolute top-40 right-0 h-[420px] w-[420px] animate-blob rounded-full bg-primary/10 blur-[140px]" style={{ animationDelay: "-6s" }} aria-hidden />
        <div className="pointer-events-none absolute top-20 left-0 h-[420px] w-[420px] animate-blob rounded-full bg-primary/10 blur-[140px]" style={{ animationDelay: "-10s" }} aria-hidden />

        <div className="relative mx-auto flex min-h-[calc(100vh-6rem)] max-w-5xl flex-col items-center justify-center px-6 pb-24 pt-16 text-center">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 text-xs text-muted-foreground backdrop-blur"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
            🚀 AI Engineer | GenAI Developer
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="font-bold leading-[1.1]"
          >
            <span className="block text-5xl sm:text-6xl lg:text-7xl">
              Hi, I'm <span className="text-gradient">Shruthi</span>
            </span>
            <span className="mt-6 block text-2xl text-foreground/90 sm:text-3xl lg:text-4xl">
              Building Intelligent AI Systems,
              <br />
              RAG Applications,
              <br />
              and Agentic Workflows.
            </span>
          </motion.h1>


          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="mt-7 flex items-center justify-center gap-3 text-lg"
          >
            <span className="text-muted-foreground">I'm a</span>
            <TypingRoles />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg"
          >
            I am passionate about building production-ready AI applications using LangGraph,
            LangChain, FastAPI, React, and modern GenAI technologies.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="mt-10 flex flex-wrap justify-center gap-3"
          >
            <MagneticButton href="#projects" variant="primary" icon={<ArrowRight className="h-4 w-4" />}>
              View Projects
            </MagneticButton>
            <MagneticButton href="#" icon={<Download className="h-4 w-4" />}>
              Download Resume
            </MagneticButton>
            <MagneticButton href="https://github.com" icon={<Github className="h-4 w-4" />}>
              GitHub
            </MagneticButton>
            <MagneticButton href="https://linkedin.com" icon={<Linkedin className="h-4 w-4" />}>
              LinkedIn
            </MagneticButton>
          </motion.div>
        </div>


        {/* Tech stack row */}
        <div className="relative mx-auto max-w-7xl px-6 pb-20">
          <p className="mb-5 text-center font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
            Built with
          </p>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-5 lg:grid-cols-10">
            {stack.slice(0, 10).map((s, i) => (
              <motion.div
                key={s.name}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.7 + i * 0.05 }}
                className="glass group flex flex-col items-center justify-center gap-1.5 rounded-xl px-3 py-4 transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-[0_0_30px_-5px_rgba(124,58,237,0.45)]"
              >
                <s.Icon className="h-6 w-6 text-foreground/80 transition-colors group-hover:text-primary" />
                <span className="text-[11px] text-muted-foreground">{s.name}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>


      {/* Projects */}
      <section id="projects" className="relative mx-auto max-w-7xl px-6 py-24">
        <SectionHeading eyebrow="Featured Work" title="AI projects shipped end-to-end" />
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.06 }}
            >
              <TiltCard className="h-full">
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-primary text-primary-foreground">
                  {p.icon}
                </div>
                <h3 className="text-lg font-semibold">{p.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{p.desc}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span key={t} className="rounded-full border border-border bg-secondary/50 px-2.5 py-1 text-xs text-muted-foreground">
                      {t}
                    </span>
                  ))}
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Tech stack */}
      <section id="stack" className="relative mx-auto max-w-7xl px-6 py-24">
        <SectionHeading eyebrow="Toolkit" title="The stack I build with" />
        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7">
          {stack.map((s, i) => (
            <motion.div
              key={s.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.03 }}
              className="glass group flex aspect-square flex-col items-center justify-center gap-2 rounded-2xl p-4 transition-transform hover:-translate-y-1"
            >
              <s.Icon className="h-8 w-8 text-foreground/80 transition-colors group-hover:text-accent" />
              <span className="text-xs text-muted-foreground">{s.name}</span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="relative mx-auto max-w-5xl px-6 py-24">
        <div className="glass relative overflow-hidden rounded-3xl p-10 text-center sm:p-16">
          <div className="pointer-events-none absolute inset-0 -z-10 opacity-60" style={{ background: "var(--gradient-hero)" }} />
          <h2 className="text-3xl font-bold sm:text-5xl">
            Let's build the next <span className="text-gradient">AI product</span>.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            Open to AI engineering internships and collaborations on RAG, agents, and applied GenAI.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <MagneticButton href="mailto:hello@example.com" variant="primary" icon={<ArrowRight className="h-4 w-4" />}>
              Get in touch
            </MagneticButton>
            <MagneticButton href="https://github.com" icon={<Github className="h-4 w-4" />}>GitHub</MagneticButton>
            <MagneticButton href="https://linkedin.com" icon={<Linkedin className="h-4 w-4" />}>LinkedIn</MagneticButton>
          </div>
        </div>
        <p className="mt-10 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} Shruthi · Built with React, TanStack & Framer Motion
        </p>
      </section>
    </div>
  );
}

function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="max-w-2xl"
    >
      <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-accent">{eyebrow}</p>
      <h2 className="text-3xl font-bold sm:text-5xl">{title}</h2>
    </motion.div>
  );
}
