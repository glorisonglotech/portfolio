import { useState } from "react";
import { ExternalLink, Github, Shield, Code2, Layers, BookOpen, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import rentwise from "@/assets/rentwise.png";
import fundifind from "@/assets/fundifind.png";
import ominbiz from "@/assets/ominbiz.png";
import glomovie from "@/assets/glomovie.png";
import glovcf from "@/assets/glovcf.png";

// ── Dev projects ──────────────────────────────────────────────────
const devProjects = [
  {
    id: 1,
    title: "OmniBiz Hub — Business Management Platform",
    description: "Operations platform for small businesses: inventory, e-commerce orders, appointments and finances in one dashboard. I built the React interface and the Express/MongoDB API behind it, and integrated M-Pesa (Daraja) payments so orders can be paid and reconciled in the same system.",
    image: ominbiz,
    tags: ["React", "Node.js", "Express", "MongoDB", "M-Pesa Daraja"],
    category: "Full-Stack",
    liveUrl: "https://omnibizhub.netlify.app/",
    githubUrl: "https://github.com/glorisonglotech",
  },
  {
    id: 2,
    title: "Movie Discovery App",
    description: "React search interface over a public movie API: results update as you type, genres are browsable, and loading, empty and error states are all handled explicitly so the UI never lies about what it is showing.",
    image: glomovie,
    tags: ["React", "Tailwind CSS", "REST API", "Async State"],
    category: "Frontend",
    liveUrl: "https://glomovie.netlify.app/",
    githubUrl: "https://github.com/glorisonglotech",
  },
  {
    id: 3,
    title: "RentWise — Rental Management System",
    description: "Property operations platform covering leases, rent tracking, maintenance requests and tenant messaging. React front end on an Express/MongoDB API, with authentication gating every dashboard route so users only reach their own records.",
    image: rentwise,
    tags: ["React", "Tailwind CSS", "Node.js", "Express", "MongoDB", "JWT Auth"],
    category: "Full-Stack",
    liveUrl: "https://rentwisek.netlify.app/",
    githubUrl: "https://github.com/glorisonglotech",
  },
  {
    id: 4,
    title: "GloVCF — Contact File Generator",
    description: "Turns contact details into importable .vcf files, removing the manual formatting work of moving contacts between devices. Input is validated before the file is generated and returned for download.",
    image: glovcf,
    tags: ["React", "Tailwind CSS", "Node.js", "Express", "MongoDB"],
    category: "Full-Stack",
    liveUrl: "https://glovcf.netlify.app/",
    githubUrl: "https://github.com/glorisonglotech",
  },
  {
    id: 5,
    title: "FundiFind — Service Marketplace",
    description: "Marketplace connecting customers with fundis (artisans) across Kenya: search by trade and location, review provider profiles and request work. React front end backed by an Express/MongoDB API.",
    image: fundifind,
    tags: ["React", "Tailwind CSS", "Node.js", "Express", "MongoDB"],
    category: "Full-Stack",
    liveUrl: "https://fundifind.netlify.app/",
    githubUrl: "https://github.com/glorisonglotech",
  },
];

const devCategories = [
  { label: "All",        icon: Layers   },
  { label: "Full-Stack", icon: Shield   },
  { label: "Frontend",   icon: Code2    },
];

// ── Dev project card ──────────────────────────────────────────────
const DevCard = ({ project, index }) => {
  const [isHovered, setIsHovered] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative cursor-default"
    >
      <div className={`
        relative rounded-xl border overflow-hidden
        backdrop-blur-sm transition-all duration-300 flex flex-col h-full
        ${isHovered
          ? "border-red-300 dark:border-red-500/30 shadow-md bg-white/90 dark:bg-black/50"
          : "border-red-200 dark:border-red-500/20 bg-white/70 dark:bg-black/30"}
      `}>

        <div className="relative overflow-hidden aspect-video">
          <img
            src={project.image}
            alt={project.title}
            className={`w-full h-full object-cover transition-transform duration-500 ${isHovered ? "scale-110" : "scale-100"}`}
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          <div className="absolute bottom-3 left-3">
            <div className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-black/60 backdrop-blur-sm border border-red-500/40">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
              <span className="font-mono text-xs text-red-400 font-bold">{project.category}</span>
            </div>
          </div>
        </div>

        <div className="p-4 sm:p-6 flex flex-col flex-1">
          <h3 className="text-base sm:text-xl font-bold mb-2 leading-snug text-gray-900 dark:text-foreground">{project.title}</h3>
          <p className="text-[13px] sm:text-sm text-gray-500 dark:text-muted-foreground leading-relaxed mb-3.5 sm:mb-4 flex-1">{project.description}</p>
          <div className="flex flex-wrap gap-1.5 mb-4 sm:mb-5">
            {project.tags.map(tag => (
              <span key={tag} className="text-xs px-2 py-0.5 rounded bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/25 text-red-600 dark:text-red-400">{tag}</span>
            ))}
          </div>
          <div className="border-t border-red-100 dark:border-red-500/10 pt-3.5 sm:pt-4 flex gap-2 sm:gap-3">
            <Button size="sm" className="bg-red-500 hover:bg-red-600 text-white flex-1 h-9 px-2 text-[11px] sm:text-sm" asChild>
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="mr-1.5 h-3.5 w-3.5" /> Live Demo
              </a>
            </Button>
            <Button variant="outline" size="sm" className="border-red-300 dark:border-red-500/40 text-red-600 dark:text-red-400 hover:bg-red-500 hover:text-white hover:border-red-500 flex-1 h-9 px-2 text-[11px] sm:text-sm" asChild>
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                <Github className="mr-1.5 h-3.5 w-3.5" /> GitHub
              </a>
            </Button>
          </div>
        </div>

      </div>
    </motion.div>
  );
};

const CYBER_JOURNAL_URL = "https://cyberjournal.glorisonglotech.workers.dev/";

// ── Main section ──────────────────────────────────────────────────
export const Projects = () => {
  const [activeTab, setActiveTab] = useState("dev");
  const [devCategory, setDevCategory] = useState("All");

  const filteredDev = devCategory === "All" ? devProjects : devProjects.filter(p => p.category === devCategory);
  const totalShown = activeTab === "dev" ? filteredDev.length : 1;

  return (
    <section id="projects" className="py-16 sm:py-20 bg-secondary/30 relative overflow-hidden">

      <div className="absolute inset-0 pointer-events-none opacity-[0.04] dark:opacity-[0.03]"
        style={{ backgroundImage: "linear-gradient(rgba(239,68,68,0.8) 1px,transparent 1px),linear-gradient(90deg,rgba(239,68,68,0.8) 1px,transparent 1px)", backgroundSize: "40px 40px" }} />
      <div className="absolute inset-0 pointer-events-none"
        style={{ backgroundImage: "repeating-linear-gradient(0deg,transparent,transparent 2px,rgba(0,0,0,0.025) 2px,rgba(0,0,0,0.025) 4px)" }} />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-white/70 dark:bg-black/40 border border-red-300 dark:border-red-500/30 rounded-full px-4 py-1.5 mb-5 backdrop-blur-sm">
            <span className="inline-block w-2 h-2 rounded-full bg-red-500 animate-pulse" />
            <span className="font-mono text-[11px] sm:text-xs text-red-600 dark:text-red-400 tracking-widest uppercase">
              projects.log — {totalShown} entries
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
            Featured <span className="text-red-500 font-mono">[Projects]</span>
          </h2>
          <p className="text-sm sm:text-lg text-gray-600 dark:text-muted-foreground max-w-2xl mx-auto px-1">
            Selected build work and security engagements — the problem, the approach, the tools, and what came out of it
          </p>
        </motion.div>

        {/* ── Main tab toggle: Dev vs Cyber ── */}
        <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.1 }}
          className="flex justify-center mb-8">
          <div className="flex sm:inline-flex w-full sm:w-auto rounded-xl border border-red-200 dark:border-red-500/25 bg-white/60 dark:bg-black/30 p-1 gap-1 backdrop-blur-sm">
            {[
              { key: "dev",   label: "Dev Projects",   icon: Code2   },
              { key: "cyber", label: "Cyber Journal",  icon: Shield  },
            ].map(({ key, label, icon: Icon }) => {
              const active = activeTab === key;
              return (
                <button key={key} onClick={() => setActiveTab(key)}
                  className={`flex flex-1 sm:flex-none items-center justify-center gap-1.5 sm:gap-2 px-2.5 sm:px-5 py-2.5 rounded-lg font-mono text-[11px] sm:text-sm font-semibold whitespace-nowrap transition-all duration-200
                    ${active
                      ? "bg-red-500 text-white shadow-lg shadow-red-500/25"
                      : "text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-black/50"}`}
                >
                  <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" />
                  {label}
                  {active && <span className="hidden sm:inline-block w-1.5 h-1.5 rounded-full bg-white/80 animate-pulse" />}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* ── Dev sub-filter (only shown on dev tab) ── */}
        <AnimatePresence>
          {activeTab === "dev" && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="flex flex-wrap justify-center gap-1.5 sm:gap-3 mb-8 sm:mb-10 overflow-hidden"
            >
              {devCategories.map(({ label, icon: Icon }) => {
                const active = devCategory === label;
                return (
                  <button key={label} onClick={() => setDevCategory(label)}
                    className={`flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 rounded-lg font-mono text-[11px] sm:text-sm font-semibold border whitespace-nowrap transition-all duration-200
                      ${active
                        ? "bg-red-500 border-red-500 text-white shadow-lg shadow-red-500/25"
                        : "bg-white/70 dark:bg-black/30 border-red-200 dark:border-red-500/25 text-red-600 dark:text-red-400 hover:border-red-500 hover:bg-red-50 dark:hover:bg-black/50"}`}
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0" />
                    {label}
                    {active && <span className="hidden sm:inline-block w-1.5 h-1.5 rounded-full bg-white/80 animate-pulse" />}
                  </button>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── Grid ── */}
        <AnimatePresence mode="wait">
          {activeTab === "dev" ? (
            <motion.div
              key={activeTab + devCategory}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 lg:gap-8"
            >
              {filteredDev.map((p, i) => <DevCard key={p.id} project={p} index={i} />)}
            </motion.div>
          ) : (
            <motion.div
              key="cyber-journal"
              initial={{ opacity: 0, scale: 0.92, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: -24 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="flex flex-col items-center justify-center text-center py-12 sm:py-20 gap-6"
            >
              <motion.div
                animate={{ y: [0, -10, 0], rotate: [0, 4, -4, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="relative"
              >
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl border-2 border-red-300 dark:border-red-500/40 bg-red-50 dark:bg-red-500/10 flex items-center justify-center shadow-lg shadow-red-500/20">
                  <BookOpen className="h-10 w-10 sm:h-12 sm:w-12 text-red-500" />
                </div>
                <motion.span
                  animate={{ scale: [1, 1.4, 1], opacity: [0.6, 0, 0.6] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
                  className="absolute inset-0 rounded-2xl border-2 border-red-500/40"
                />
              </motion.div>

              <div className="space-y-2 max-w-md">
                <h3 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-foreground font-mono">
                  Cyber Journal
                </h3>
                <p className="text-sm sm:text-base text-gray-500 dark:text-muted-foreground leading-relaxed">
                  Notes, write-ups and experiments from my cybersecurity learning journey — open for reading.
                </p>
              </div>

              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
                <Button
                  size="lg"
                  className="bg-red-500 hover:bg-red-600 text-white h-11 px-6 font-mono text-sm sm:text-base shadow-lg shadow-red-500/30"
                  asChild
                >
                  <a href={CYBER_JOURNAL_URL} target="_blank" rel="noopener noreferrer">
                    Visit my Journal <ArrowRight className="ml-2 h-4 w-4" />
                  </a>
                </Button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Footer status */}
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.4 }}
          className="mt-12 sm:mt-14 flex flex-wrap items-center justify-center gap-3 sm:gap-8 border-t border-red-200 dark:border-red-500/10 pt-7 sm:pt-8"
        >
          {[
            { label: "Showing", value: activeTab === "dev" ? `${totalShown} projects` : "cyber journal", dot: "bg-green-500" },
            { label: "Mode",    value: activeTab === "dev" ? "MERN Dev" : "CyberSec", dot: activeTab === "dev" ? "bg-blue-500" : "bg-red-500" },
            { label: "Status",  value: "Open to work", dot: "bg-orange-500" },
          ].map(item => (
            <div key={item.label} className="flex items-center gap-2">
              <span className={`inline-block w-2 h-2 rounded-full ${item.dot} animate-pulse`} />
              <span className="font-mono text-[11px] sm:text-xs text-gray-500 dark:text-muted-foreground">
                {item.label}:{" "}
                <span className="text-gray-900 dark:text-foreground font-bold">{item.value}</span>
              </span>
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};