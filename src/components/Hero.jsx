import { ArrowRight, Github, Linkedin, Twitter, Code2, Shield, Terminal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

// ── Stats ─────────────────────────────────────────────────────────
const stats = [
  { label: "Certifications",   value: "13",  icon: <Shield   className="h-4 w-4 text-red-500" /> },
  { label: "CTF Challenges",   value: "80+", icon: <Terminal className="h-4 w-4 text-red-500" /> },
  { label: "Projects",         value: "11",  icon: <Code2    className="h-4 w-4 text-red-500" /> },
];

// ── Hero ──────────────────────────────────────────────────────────
export const Hero = () => {
  return (
    <section
      id="home"
      className="min-h-screen gradient-hero flex items-center pt-10 relative overflow-hidden"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 lg:py-20 relative z-10">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-center">

          {/* LEFT — text */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}>

            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold mb-4 leading-tight text-gray-900 dark:text-white">
              Hi, I&apos;m{" "}
              <span className="text-red-500 font-mono break-words">Glorison Ouma</span>
            </h1>

            <p className="text-lg sm:text-2xl font-semibold text-gray-700 dark:text-foreground mb-6">
              Cybersecurity Analyst · Full-Stack Developer
            </p>

            <p className="text-sm sm:text-base lg:text-lg text-gray-600 dark:text-muted-foreground mb-6 max-w-xl">
              I test web applications the way an attacker would, then help teams fix what I find. My work sits at
              the intersection of application security, penetration testing and SOC analysis &mdash; grounded in
              full-stack engineering, so every remediation comes with working code.
            </p>

            {/* Stats */}
            <div className="flex flex-wrap gap-2 sm:gap-3 mb-6">
              {stats.map((s, i) => (
                <motion.div key={s.label}
                  initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.4 + i * 0.1 }}
                  className="flex items-center gap-2
                    bg-red-50 dark:bg-black/30
                    border border-red-200 dark:border-red-500/25
                    rounded-lg px-3 py-2"
                >
                  {s.icon}
                  <div>
                    <div className="text-xs sm:text-sm font-bold text-gray-900 dark:text-white leading-none">{s.value}</div>
                    <div className="text-xs text-gray-500 dark:text-muted-foreground leading-tight">{s.label}</div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-3 mb-6">
              <Button variant="hero" asChild className="button-glow bg-red-500 hover:bg-red-600 text-white text-sm sm:text-base">
                <a href="#projects">
                  View Projects <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5" />
                </a>
              </Button>
              <Button variant="outline" size="lg" asChild
                className="button-glow border-red-300 dark:border-red-500/50 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10 text-sm sm:text-base">
                <a href="#contact">Contact Me</a>
              </Button>
            </div>

            {/* Socials */}
            <div className="flex gap-4">
              <a href="https://github.com/glorisonglotech" target="_blank" rel="noopener noreferrer"
                className="text-gray-500 dark:text-muted-foreground hover:text-red-500 transition-smooth" aria-label="GitHub">
                <Github className="h-5 w-5 sm:h-6 sm:w-6" />
              </a>
              <a href="https://linkedin.com/in/glorison" target="_blank" rel="noopener noreferrer"
                className="text-gray-500 dark:text-muted-foreground hover:text-red-500 transition-smooth" aria-label="LinkedIn">
                <Linkedin className="h-5 w-5 sm:h-6 sm:w-6" />
              </a>
              <a href="https://x.com/glorison01" target="_blank" rel="noopener noreferrer"
                className="text-gray-500 dark:text-muted-foreground hover:text-red-500 transition-smooth" aria-label="Twitter">
                <Twitter className="h-5 w-5 sm:h-6 sm:w-6" />
              </a>
            </div>
          </motion.div>

          {/* RIGHT — code card (visible on ALL screen sizes now) */}
          <motion.div
            className="flex justify-center lg:justify-end"
            initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="relative w-full max-w-xs sm:max-w-sm lg:max-w-md">
              <div className="relative
                bg-white/90 dark:bg-card/60
                backdrop-blur-sm rounded-2xl
                p-5 sm:p-8
                border border-red-200 dark:border-red-500/20
                shadow-sm"
              >
                {/* Terminal dots */}
                <div className="flex items-center gap-1.5 sm:gap-2 mb-3 sm:mb-4">
                  <div className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-red-500" />
                  <div className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-yellow-500" />
                  <div className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-green-500" />
                  <span className="ml-1 sm:ml-2 font-mono text-xs text-gray-500 dark:text-muted-foreground truncate">
                    ~/glorison — zsh
                  </span>
                </div>

                <div className="space-y-2 sm:space-y-3 font-mono text-xs sm:text-sm lg:text-base">
                  <motion.div initial={{ width: 0 }} animate={{ width: "100%" }}
                    transition={{ duration: 2, delay: 0.5 }} className="overflow-hidden">
                    <code className="text-gray-500 dark:text-muted-foreground">
                      <span className="text-purple-600 dark:text-purple-400">const</span>{" "}
                      <span className="text-blue-600 dark:text-blue-400">developer</span>{" "}
                      = <span className="text-yellow-600 dark:text-yellow-400">{"{"}</span>
                    </code>
                  </motion.div>

                  {[
                    { key: "name",  val: '"Glorison Ouma"',           delay: 1.5 },
                    { key: "role",  val: '"Cybersecurity Analyst"',   delay: 2   },
                    { key: "focus", val: '["AppSec", "VAPT", "SOC"]', delay: 2.5 },
                    { key: "stack", val: '"MERN + security tooling"', delay: 3   },
                  ].map(({ key, val, delay }) => (
                    <motion.div key={key} initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                      transition={{ duration: 0.5, delay }} className="pl-3 sm:pl-4">
                      <code className="text-gray-500 dark:text-muted-foreground">
                        {key}:{" "}
                        <span className="text-green-600 dark:text-green-400">{val}</span>
                        {key !== "stack" ? "," : ""}
                      </code>
                    </motion.div>
                  ))}

                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                    transition={{ duration: 0.5, delay: 3.5 }}>
                    <code className="text-yellow-600 dark:text-yellow-400">{"}"}</code>
                  </motion.div>

                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                    transition={{ duration: 0.5, delay: 4.2 }}
                    className="pt-2 border-t border-red-300 dark:border-red-500/20">
                    <code className="text-xs text-green-600 dark:text-green-400">
                      ✓ OWASP Top 10 · Burp Suite · Nmap · Wireshark
                    </code>
                  </motion.div>
                </div>

              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};