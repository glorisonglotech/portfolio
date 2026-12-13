import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Award, ExternalLink, Calendar, Shield, Code2, X, ZoomIn, BadgeCheck } from "lucide-react";
import cybersecJ from "@/assets/cybersecJ.jpg";
import cybershujaa from "@/assets/cybershujaa.png";
import plp from "@/assets/plp.jpg";
import ajira from "@/assets/ajira.jpg";
import javascript from "@/assets/javascript.jpg";
import courseraFoundations from "@/assets/1 (copy 3).jpg";
import courseraAssetsThreats from "@/assets/1 (copy 4).jpg";
import courseraNetworks from "@/assets/network and network security.jpg";
import courseraDetection from "@/assets/1 (copy 2).jpg";
import courseraPython from "@/assets/1 (copy 1).jpg";
import courseraRisk from "@/assets/1 (copy 5).jpg";
import courseraLinuxSql from "@/assets/1 (copy 6).jpg";
import courseraJobs from "@/assets/1.jpg";

const developerCertifications = [
  {
    title: "Power Learn Project Web Development",
    issuer: "Power Learn Project",
    date: "2025",
    status: "Completed",
    credentialId: null,
    credentialUrl: null,
    skills: ["HTML", "CSS", "JavaScript", "React", "Node.js", "Express.js", "SQL", "MongoDB"],
    icon: Award,
    image: plp,
  },
  {
    title: "JavaScript Essentials",
    issuer: "JS Institute",
    date: "2025",
    status: "Completed",
    credentialId: null,
    credentialUrl: null,
    skills: ["JavaScript Fundamentals", "ES6+", "DOM Manipulation", "Functions", "Objects"],
    icon: Shield,
    image: javascript,
  },
  {
    title: "Ajira Web Development Training",
    issuer: "Ajira Digital Program",
    date: "2024",
    status: "Completed",
    credentialId: null,
    credentialUrl: null,
    skills: ["HTML", "CSS", "JavaScript", "React", "Node.js", "Databases"],
    icon: Award,
    image: ajira,
  },
];

const cybersecurityCertifications = [
  {
    title: "Junior Cybersecurity Analyst",
    issuer: "ICT Authority of Kenya & Cisco Networking Academy",
    date: "2025",
    status: "Completed",
    credentialId: null,
    credentialUrl: null,
    skills: ["Network Defense", "Penetration Testing Basics", "Vulnerability Analysis", "Security Operations"],
    icon: Shield,
    image: cybersecJ,
  },
  {
    title: "Security Analyst",
    issuer: "Cyber Shujaa (USIU-Africa · Serianu · Kenya Bankers Association)",
    date: "2026",
    status: "Completed",
    credentialId: null,
    credentialUrl: null,
    skills: ["Network Defense", "Penetration Testing", "Vulnerability Analysis", "Security Operations"],
    icon: Shield,
    image: cybershujaa,
  },
  {
    title: "Foundations of Cybersecurity",
    issuer: "Google Career Certificates via Coursera",
    date: "Dec 2026",
    status: "Completed",
    credentialId: "J33LVGB3I84S",
    credentialUrl: "https://coursera.org/verify/J33LVGB3I84S",
    skills: ["Cybersecurity Fundamentals", "CIA Triad", "Risk Management", "Compliance"],
    icon: Shield,
    image: courseraFoundations,
  },
  {
    title: "Assets, Threats, and Vulnerabilities",
    issuer: "Google Career Certificates via Coursera",
    date: "Dec 2026",
    status: "Completed",
    credentialId: "LM2LQ5HJJ5SX",
    credentialUrl: "https://coursera.org/verify/LM2LQ5HJJ5SX",
    skills: ["Asset Management", "Threat Modeling", "Vulnerability Analysis", "Attack Vectors"],
    icon: Shield,
    image: courseraAssetsThreats,
  },
  {
    title: "Connect and Protect: Networks and Network Security",
    issuer: "Google Career Certificates via Coursera",
    date: "Dec 2026",
    status: "Completed",
    credentialId: "9DSMHVFGDVTQ",
    credentialUrl: "https://coursera.org/verify/9DSMHVFGDVTQ",
    skills: ["Network Security", "Firewalls", "VPN", "Network Protocols", "Wi-Fi Security"],
    icon: Shield,
    image: courseraNetworks,
  },
  {
    title: "Sound the Alarm: Detection and Response",
    issuer: "Google Career Certificates via Coursera",
    date: "Dec 2026",
    status: "Completed",
    credentialId: "ISQM4ILOK4VW",
    credentialUrl: "https://coursera.org/verify/ISQM4ILOK4VW",
    skills: ["SIEM", "Log Analysis", "Incident Response", "Threat Detection"],
    icon: Shield,
    image: courseraDetection,
  },
  {
    title: "Automate Cybersecurity Tasks with Python",
    issuer: "Google Career Certificates via Coursera",
    date: "Dec 2026",
    status: "Completed",
    credentialId: "ATPQNGZK5DBQ",
    credentialUrl: "https://coursera.org/verify/ATPQNGZK5DBQ",
    skills: ["Python", "Automation", "Scripting", "Security Tooling"],
    icon: Shield,
    image: courseraPython,
  },
  {
    title: "Play It Safe: Manage Security Risks",
    issuer: "Google Career Certificates via Coursera",
    date: "Dec 2026",
    status: "Completed",
    credentialId: "OLTBXZQOHCGO",
    credentialUrl: "https://coursera.org/verify/OLTBXZQOHCGO",
    skills: ["Risk Assessment", "Security Policies", "Compliance", "Privacy"],
    icon: Shield,
    image: courseraRisk,
  },
  {
    title: "Tools of the Trade: Linux and SQL",
    issuer: "Google Career Certificates via Coursera",
    date: "Dec 2026",
    status: "Completed",
    credentialId: "R4EDPIEW5C0Q",
    credentialUrl: "https://coursera.org/verify/R4EDPIEW5C0Q",
    skills: ["Linux CLI", "Bash", "SQL", "Log Analysis", "Data Querying"],
    icon: Shield,
    image: courseraLinuxSql,
  },
  {
    title: "Put It to Work: Prepare for Cybersecurity Jobs",
    issuer: "Google Career Certificates via Coursera",
    date: "Dec 2026",
    status: "Completed",
    credentialId: "3ICWL554KK8F",
    credentialUrl: "https://coursera.org/verify/3ICWL554KK8F",
    skills: ["Career Readiness", "Portfolio Building", "Interview Prep", "SOC Roles"],
    icon: Shield,
    image: courseraJobs,
  }
];

// Section label — matches Services/About/Skills
const SectionLabel = ({ icon: Icon, label, color }) => {
  const styles = {
    green: { icon: "text-green-600 dark:text-green-400", border: "border-green-300 dark:border-green-500/30", bg: "bg-white/70 dark:bg-black/40", text: "text-green-700 dark:text-green-400", line: "from-green-400/50" },
    red: { icon: "text-red-500", border: "border-red-300 dark:border-red-500/30", bg: "bg-white/70 dark:bg-black/40", text: "text-red-600 dark:text-red-400", line: "from-red-400/50" },
  };
  const c = styles[color];
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className="flex items-center gap-2 sm:gap-3 mb-6 sm:mb-8"
    >
      <div className={`flex items-center gap-2 ${c.bg} border ${c.border} rounded-lg px-2.5 sm:px-3 py-1.5 backdrop-blur-sm`}>
        <Icon className={`h-4 w-4 sm:h-5 sm:w-5 shrink-0 ${c.icon}`} />
        <span className={`font-mono text-[11px] sm:text-sm ${c.text} font-semibold tracking-wide`}>{label}</span>
        {color === "red" && <span className="inline-block w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />}
      </div>
      <div className={`hidden sm:block flex-1 h-px bg-gradient-to-r ${c.line} to-transparent`} />
    </motion.div>
  );
};

// Full-screen cert lightbox
const CertLightbox = ({ cert, onClose }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    role="dialog"
    aria-modal="true"
    aria-label={`${cert.title} certificate`}
    className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/80 backdrop-blur-sm"
    onClick={onClose}
  >
    <motion.div
      initial={{ scale: 0.85, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0.85, opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="relative max-w-3xl w-full rounded-2xl overflow-hidden border-2 border-red-500 shadow-2xl shadow-red-500/30"
      onClick={e => e.stopPropagation()}
    >
      {/* Lightbox header */}
      <div className="flex items-center gap-2 px-4 py-2.5 bg-gray-950 border-b border-red-500/30">
        <div className="w-2.5 h-2.5 rounded-full bg-red-500" />
        <div className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
        <div className="w-2.5 h-2.5 rounded-full bg-green-500" />
        <span className="ml-2 font-mono text-xs text-gray-400 truncate flex-1">
          ~/certs/{cert.title.toLowerCase().replace(/\s+/g, "-")}.jpg
        </span>
        <button onClick={onClose} aria-label="Close certificate" className="text-gray-400 hover:text-red-400 transition-colors ml-2 -mr-1 p-1.5 rounded hover:bg-white/10">
          <X className="h-4 w-4" />
        </button>
      </div>
      <img src={cert.image} alt={cert.title} className="w-full object-contain bg-black max-h-[72vh] sm:max-h-[80vh]" />
    </motion.div>
  </motion.div>
);

// Cert card
const CertificationCard = ({ cert, index }) => {
  const [showLightbox, setShowLightbox] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const Icon = cert.icon;

  return (
    <>
      <AnimatePresence>
        {showLightbox && <CertLightbox cert={cert} onClose={() => setShowLightbox(false)} />}
      </AnimatePresence>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: index * 0.1 }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="group relative cursor-default"
      >
        <div className={`
          relative rounded-xl border overflow-hidden flex flex-col h-full
          backdrop-blur-sm transition-all duration-300
          ${isHovered
            ? "border-red-300 dark:border-red-500/30 shadow-md bg-white/90 dark:bg-black/50"
            : "border-red-200 dark:border-red-500/20 bg-white/70 dark:bg-black/30"
          }
        `}>
          {/* ── Certificate image preview ── */}
          <div
            className="relative h-36 sm:h-48 overflow-hidden cursor-pointer"
            onClick={() => setShowLightbox(true)}
          >
            <img
              src={cert.image}
              alt={cert.title}
              className={`w-full h-full object-contain bg-gray-50 dark:bg-gray-900 transition-transform duration-500 ${isHovered ? "scale-105" : "scale-100"}`}
            />
            {/* Dark overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

            {/* Tap hint for touch devices, where the hover overlay never appears */}
            <div className="absolute right-2 bottom-2 flex items-center gap-1.5 px-2 py-1 rounded-md bg-black/60 backdrop-blur-sm border border-red-500/40 sm:hidden">
              <ZoomIn className="h-3.5 w-3.5 text-red-400" />
              <span className="font-mono text-[10px] text-red-400">view</span>
            </div>

            {/* Hover zoom hint */}
            <motion.div
              className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-[2px]"
              initial={{ opacity: 0 }}
              animate={{ opacity: isHovered ? 1 : 0 }}
              transition={{ duration: 0.2 }}
            >
              <div className="flex items-center gap-2 bg-black/60 border border-red-500/50 rounded-lg px-3 py-2">
                <ZoomIn className="h-4 w-4 text-red-400" />
                <span className="font-mono text-xs text-red-400">view certificate</span>
              </div>
            </motion.div>

          </div>

          {/* ── Content ── */}
          <div className="p-4 sm:p-6 flex flex-col flex-1">

            {/* Icon + title row */}
            <div className="flex items-start justify-between gap-2 sm:gap-3 mb-3">
              <div className="flex items-start gap-2.5 sm:gap-3 min-w-0">
                <div className={`
                  w-8 h-8 sm:w-9 sm:h-9 rounded-lg flex items-center justify-center border transition-all duration-300 shrink-0
                  ${isHovered ? "bg-red-500 border-red-500" : "bg-red-50 dark:bg-red-500/10 border-red-200 dark:border-red-500/30"}
                `}>
                  <Icon className={`h-4 w-4 transition-colors duration-300 ${isHovered ? "text-white" : "text-red-500"}`} />
                </div>
                <div className="min-w-0">
                  <h3 className="font-bold text-[13px] sm:text-base text-gray-900 dark:text-foreground leading-snug break-words">
                    {cert.title}
                  </h3>
                  <p className="text-[11px] sm:text-xs text-red-600 dark:text-red-400 font-mono font-semibold mt-0.5 break-words">
                    {cert.issuer}
                  </p>
                </div>
              </div>
              {cert.credentialUrl && cert.credentialUrl !== "#" && (
                <a href={cert.credentialUrl} target="_blank" rel="noopener noreferrer"
                  className="text-gray-400 hover:text-red-500 transition-colors shrink-0 mt-1">
                  <ExternalLink className="h-4 w-4" />
                </a>
              )}
            </div>

            {/* Meta */}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 mb-3.5 sm:mb-4 text-[11px] sm:text-xs text-gray-500 dark:text-muted-foreground">
              <div className="flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5" />
                <span>
                  {cert.status === "Completed" ? "Issued" : "Started"}:{" "}
                  <span className="font-semibold">{cert.date}</span>
                </span>
              </div>
              {cert.credentialId && (
                <div className="flex items-center gap-1.5 font-mono">
                  <span className="text-red-500/60">ID:</span>
                  <span className="text-gray-600 dark:text-gray-400">{cert.credentialId}</span>
                </div>
              )}
              {cert.credentialUrl && cert.credentialUrl !== "#" && (
                <div className="flex items-center gap-1 text-green-600 dark:text-green-400 font-semibold">
                  <BadgeCheck className="h-3.5 w-3.5" />
                  <span>Verified</span>
                </div>
              )}
            </div>

            {/* Skills */}
            <div className="flex flex-wrap gap-1.5 flex-1">
              {cert.skills.map((skill, idx) => (
                <span key={idx}
                  className="text-[11px] sm:text-xs px-2 py-0.5 rounded
                    bg-red-50 dark:bg-red-500/10
                    border border-red-200 dark:border-red-500/25
                    text-red-600 dark:text-red-400"
                >
                  {skill}
                </span>
              ))}
            </div>

            {/* Status footer */}
            <div className="mt-3.5 sm:mt-4 pt-3 border-t border-red-100 dark:border-red-500/10 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <span className={`inline-block w-1.5 h-1.5 rounded-full shrink-0 ${cert.status === "Completed" ? "bg-green-500" : "bg-yellow-500"}`} />
                <span className={`font-mono text-[11px] sm:text-xs truncate ${cert.status === "Completed"
                  ? "text-green-600 dark:text-green-400"
                  : "text-yellow-600 dark:text-yellow-400"}`}>
                  {cert.status === "Completed" ? "completed" : "in progress"}
                </span>
              </div>
              <button
                onClick={() => setShowLightbox(true)}
                className="flex items-center gap-1.5 font-mono text-[11px] sm:text-xs text-red-600 dark:text-red-400 hover:text-red-500 transition-colors py-1 shrink-0"
              >
                <ZoomIn className="h-3.5 w-3.5" />
                View cert
              </button>
            </div>
          </div>

        </div>
      </motion.div>
    </>
  );
};

// ── Main section ──────────────────────────────────────────────────
export const Certifications = () => {
  const totalCerts = developerCertifications.length + cybersecurityCertifications.length;
  const completedCerts = [...developerCertifications, ...cybersecurityCertifications].filter(cert => cert.status === "Completed").length;
  const inProgressCerts = [...developerCertifications, ...cybersecurityCertifications].filter(cert => cert.status === "In progress").length;

  return (
    <section id="certifications" className="py-16 sm:py-20 bg-secondary/20 relative overflow-hidden">

      {/* Background grid */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.04] dark:opacity-[0.03]"
        style={{ backgroundImage: "linear-gradient(rgba(239,68,68,0.8) 1px,transparent 1px),linear-gradient(90deg,rgba(239,68,68,0.8) 1px,transparent 1px)", backgroundSize: "40px 40px" }} />
      <div className="absolute inset-0 pointer-events-none"
        style={{ backgroundImage: "repeating-linear-gradient(0deg,transparent,transparent 2px,rgba(0,0,0,0.025) 2px,rgba(0,0,0,0.025) 4px)" }} />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-2
            bg-white/70 dark:bg-black/40
            border border-red-300 dark:border-red-500/30
            rounded-full px-4 py-1.5 mb-5 backdrop-blur-sm"
          >
            <span className="inline-block w-2 h-2 rounded-full bg-red-500 animate-pulse" />
            <span className="font-mono text-[11px] sm:text-xs text-red-600 dark:text-red-400 tracking-widest uppercase">
              certs.db — {totalCerts} records found
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
            <span className="text-red-500 font-mono">[Certifications]</span>
          </h2>
          <p className="text-sm sm:text-lg text-gray-600 dark:text-muted-foreground max-w-2xl mx-auto">
            Industry training in security operations, offensive testing and software engineering — completed certifications and training
          </p>
        </motion.div>

        {/* Dev certs */}
        <div className="mb-10 sm:mb-14 max-w-6xl mx-auto">
          <SectionLabel icon={Code2} label="Development Certifications" color="green" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            {developerCertifications.map((cert, i) => (
              <CertificationCard key={`dev-${i}`} cert={cert} index={i} />
            ))}
          </div>
        </div>

        {/* Cyber certs */}
        <div className="max-w-6xl mx-auto">
          <SectionLabel icon={Shield} label="Cybersecurity Certifications" color="red" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            {cybersecurityCertifications.map((cert, i) => (
              <CertificationCard key={`cyber-${i}`} cert={cert} index={i} />
            ))}
          </div>
        </div>

        {/* Footer status bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-12 sm:mt-14 flex flex-wrap items-center justify-center gap-3 sm:gap-8 border-t border-red-200 dark:border-red-500/10 pt-7 sm:pt-8"
        >
          {[
            { label: "Dev Certs",   value: `${developerCertifications.length}`,      dot: "bg-green-500" },
            { label: "Cyber Certs", value: `${cybersecurityCertifications.length}`,  dot: "bg-red-500"   },
            { label: "Status",      value: inProgressCerts > 0 ? `${completedCerts} completed · ${inProgressCerts} in progress` : `${completedCerts} completed`, dot: "bg-blue-500"  },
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