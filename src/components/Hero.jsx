
import {
  ArrowRight,
  Github,
  Linkedin,
  Twitter,
  Code2,
  Shield,
  Mail,
  Download,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

// ── Content ─────────────────────────────────────────────

const CV_URL = "/Glorison-Ouma-CV.pdf";

const CYBER_JOURNAL_URL =
  "https://cyberjournal.glorisonglotech.workers.dev/";

const stats = [
  {
    value: "13",
    label: "Certifications",
    href: "#certifications",
  },
  {
    value: "80+",
    label: "CTF Challenges",
    href: CYBER_JOURNAL_URL,
    external: true,
  },
  {
    value: "11",
    label: "Projects",
    href: "#projects",
  },
];

// Lines shown inside the code card
const codeLines = [
  { key: "name", val: '"Glorison Ouma"', delay: 1.5 },
  { key: "role", val: '"Cybersecurity Analyst"', delay: 2 },
  { key: "focus", val: '["AppSec", "VAPT", "SOC"]', delay: 2.5 },
  { key: "stack", val: '"MERN + security tooling"', delay: 3 },
];

// ── Code Card ──────────────────────────────────────────

const CodeCard = () => (
  <div className="relative w-full max-w-xs sm:max-w-sm lg:max-w-md">
    <div className="relative rounded-2xl border border-red-500/20 bg-card/80 p-5 shadow-sm backdrop-blur-sm sm:p-8">
      {/* Terminal dots */}
      <div className="mb-3 flex items-center gap-1.5 sm:mb-4 sm:gap-2">
        <div className="h-2 w-2 rounded-full bg-red-500 sm:h-3 sm:w-3" />
        <div className="h-2 w-2 rounded-full bg-yellow-500 sm:h-3 sm:w-3" />
        <div className="h-2 w-2 rounded-full bg-green-500 sm:h-3 sm:w-3" />
        <span className="ml-1 truncate font-mono text-xs text-muted-foreground sm:ml-2">
          ~/glorison — zsh
        </span>
      </div>

      <div className="space-y-2 font-mono text-xs sm:space-y-3 sm:text-sm lg:text-base">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: "100%" }}
          transition={{ duration: 2, delay: 0.5 }}
          className="overflow-hidden"
        >
          <code className="text-muted-foreground">
            <span className="text-purple-600 dark:text-purple-400">const</span>{" "}
            <span className="text-blue-600 dark:text-blue-400">developer</span>{" "}
            = <span className="text-yellow-600 dark:text-yellow-400">{"{"}</span>
          </code>
        </motion.div>

        {codeLines.map(({ key, val, delay }) => (
          <motion.div
            key={key}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay }}
            className="pl-3 sm:pl-4"
          >
            <code className="text-muted-foreground">
              {key}:{" "}
              <span className="text-green-600 dark:text-green-400">{val}</span>
              {key !== "stack" ? "," : ""}
            </code>
          </motion.div>
        ))}

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 3.5 }}
        >
          <code className="text-yellow-600 dark:text-yellow-400">{"}"}</code>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 4.2 }}
          className="border-t border-red-500/20 pt-2"
        >
          <code className="text-xs text-green-600 dark:text-green-400">
            ✓ OWASP Top 10 · Burp Suite · Nmap · Wireshark
          </code>
        </motion.div>
      </div>
    </div>
  </div>
);

// ── Hero ────────────────────────────────────────────────

export const Hero = () => {
  return (
    <section
      id="home"
      className="relative flex min-h-svh items-center overflow-hidden pt-20 pb-8"
    >
      {/* Background grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.16]"
        style={{
          backgroundImage: `
            linear-gradient(to right, var(--border) 1px, transparent 1px),
            linear-gradient(to bottom, var(--border) 1px, transparent 1px)
          `,
          backgroundSize: "56px 56px",
          maskImage: "radial-gradient(ellipse at center, black, transparent 75%)",
          WebkitMaskImage:
            "radial-gradient(ellipse at center, black, transparent 75%)",
        }}
      />

      {/* Subtle accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/4 h-72 w-72 rounded-full bg-red-500/[0.06] blur-[110px]"
      />

      <div className="container relative z-10 mx-auto px-5 py-6 sm:px-8 lg:px-10 lg:py-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">

          {/* LEFT CONTENT */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
            className="flex flex-col items-start gap-[clamp(0.9rem,2.4vh,1.75rem)]"
          >
            {/* Availability */}
            <a
              href="#contact"
              className="inline-flex items-center gap-2.5 rounded-full border border-green-500/30 bg-green-500/10 px-3.5 py-1.5 text-xs text-foreground transition-colors hover:border-green-500/60 sm:text-sm"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
              </span>
              Open to new opportunities
            </a>

            {/* Identity + roles */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <span className="flex items-center gap-3">
                <span className="h-px w-8 bg-red-500" />
                <span className="font-mono text-xs uppercase tracking-[0.18em] text-foreground sm:text-sm">
                  Glorison Ouma
                </span>
              </span>

              <span className="flex items-center gap-2 rounded-md border border-border bg-card/70 px-3 py-1.5 text-xs text-foreground sm:text-sm">
                <Code2 className="h-4 w-4 text-red-500" />
                Full-Stack Developer
              </span>

              <span className="flex items-center gap-2 rounded-md border border-border bg-card/70 px-3 py-1.5 text-xs text-foreground sm:text-sm">
                <Shield className="h-4 w-4 text-red-500" />
                Cybersecurity Analyst
              </span>
            </div>

            {/* Main headline */}
            <h1 className="text-[2.6rem] font-bold leading-[1.04] tracking-[-0.055em] text-foreground sm:text-6xl lg:text-[clamp(3rem,9vh,4.5rem)]">
              I build web apps.
              <br />
              <span className="text-red-500">Then I break them.</span>
            </h1>

            {/* Introduction */}
            <p className="max-w-xl text-sm leading-7 text-muted-foreground sm:text-base lg:leading-7 xl:leading-8">
              I build full-stack applications and investigate how they can
              be compromised. I work across application security, penetration
              testing and security analysis, combining a developer&apos;s
              perspective with an attacker&apos;s mindset to identify vulnerabilities
              and understand how to fix them.
            </p>

            {/* Areas of focus */}
            <div className="flex flex-wrap gap-x-5 gap-y-2 font-mono text-xs text-muted-foreground">
              <span>01. Application Security</span>
              <span>02. Penetration Testing</span>
              <span>03. Secure Development</span>
            </div>

            {/* Statistics */}
            <div className="flex w-full items-center divide-x divide-border border-y border-border py-[clamp(0.75rem,2vh,1.25rem)]">
              {stats.map((stat, index) => (
                <motion.a
                  key={stat.label}
                  href={stat.href}
                  target={stat.external ? "_blank" : undefined}
                  rel={
                    stat.external ? "noopener noreferrer" : undefined
                  }
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + index * 0.12 }}
                  className="group flex-1 px-3 first:pl-0 last:pr-0 sm:px-6"
                >
                  <div className="text-2xl font-bold tracking-tight text-foreground transition-colors group-hover:text-red-500 sm:text-3xl">
                    {stat.value}
                  </div>
                  <div className="mt-1 text-[10px] text-muted-foreground sm:text-xs">
                    {stat.label}
                  </div>
                </motion.a>
              ))}
            </div>

            {/* Actions + socials */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
              <div className="flex flex-wrap gap-3">
                <Button
                  variant="hero"
                  asChild
                  className="h-11 bg-red-500 px-6 text-white hover:bg-red-600"
                >
                  <a href="#contact">
                    <Mail className="mr-2 h-4 w-4" />
                    Hire me
                  </a>
                </Button>

                <Button
                  variant="outline"
                  asChild
                  className="h-11 border-border px-6 hover:border-red-500/50 hover:text-red-500"
                >
                  <a href="#projects">
                    View my work
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </a>
                </Button>

                <Button
                  variant="ghost"
                  asChild
                  className="h-11 px-4 text-muted-foreground hover:text-red-500"
                >
                  <a href={CV_URL} download>
                    <Download className="mr-2 h-4 w-4" />
                    Download CV
                  </a>
                </Button>
              </div>

              <div className="flex items-center gap-5">
                <a
                  href="https://github.com/glorisonglotech"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="text-muted-foreground transition-colors hover:text-red-500"
                >
                  <Github className="h-5 w-5" />
                </a>

                <a
                  href="https://linkedin.com/in/glorison"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="text-muted-foreground transition-colors hover:text-red-500"
                >
                  <Linkedin className="h-5 w-5" />
                </a>

                <a
                  href="https://x.com/glorison01"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="X"
                  className="text-muted-foreground transition-colors hover:text-red-500"
                >
                  <Twitter className="h-5 w-5" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* RIGHT CONTENT — desktop only */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="hidden w-full justify-end lg:flex"
          >
            <CodeCard />
          </motion.div>

        </div>
      </div>
    </section>
  );
};
