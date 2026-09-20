// @ts-nocheck
import React, { useState, useEffect, useRef } from "react";
import { Terminal, Mail, Github, Linkedin, Phone, ExternalLink } from "lucide-react";

const Mark = () => (
  <svg
    width="22"
    height="28"
    viewBox="0 0 22 28"
    fill="none"
    aria-hidden="true"
    className="text-brass"
  >
    <circle cx="11" cy="7.5" r="5" stroke="currentColor" strokeWidth="1.2" />
    <circle cx="11" cy="7.5" r="1.6" fill="currentColor" />
    <path
      d="M11 12.5v13M11 18h7M11 22h4.5M11 25.5h6"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="square"
    />
  </svg>
);

const SectionIndex = ({
  numeral,
  label,
  compact = false,
}: {
  numeral?: string;
  label: string;
  compact?: boolean;
}) => (
  <div
    className={`flex items-baseline gap-3 font-mono text-[11px] tracking-[0.16em] ${
      compact ? "" : "mb-8"
    }`}
  >
    {numeral ? (
      <>
        <span className="text-brass">{numeral}</span>
        <span className="text-muted">/</span>
      </>
    ) : null}
    <span className="text-muted">{label}</span>
  </div>
);

const Hairline = () => (
  <div className="rule-tick my-16 h-px w-full bg-line" />
);

const Portfolio: React.FC = () => {
  const [mode, setMode] = useState("landing");
  const [terminalHistory, setTerminalHistory] = useState<any[]>([]);
  const [currentCommand, setCurrentCommand] = useState("");
  const [showCursor, setShowCursor] = useState(true);
  const terminalRef = useRef<HTMLDivElement | null>(null);
  const [selectedProject, setSelectedProject] = useState<any | null>(null);
  const [rotation, setRotation] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => setShowCursor((prev) => !prev), 500);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (mode !== "3d" || selectedProject) return;
    const interval = setInterval(() => {
      setRotation((prev) => (prev + 0.5) % 360);
    }, 50);
    return () => clearInterval(interval);
  }, [mode, selectedProject]);

  const emphasizedSkills = new Set(["C#", ".NET / ASP.NET Core", "PostgreSQL", "Docker"]);

  const projects = [
    {
      name: "RelayRoom",
      description:
        "Browser-based room system for transferring files, text, and voice recordings between devices in real time, with temporary cloud storage and automatic expiry.",
      highlights: [
        "transferring files, text, and voice recordings between devices in real time",
        "temporary cloud storage and automatic expiry",
      ],
      tech: [
        "C#",
        "ASP.NET Core",
        "EF Core",
        "TypeScript",
        "PostgreSQL",
        "SignalR",
        "xUnit",
        "React",
        "Azure",
        "GitHub Actions",
        "Docker",
      ],
      github: "https://github.com/faytonn/relayroom",
    },
    {
      name: "BookIt",
      description:
        "Event ticket booking and management system with multi-language support, real-time seat reservations, and an administrative dashboard.",
      highlights: [
        "multi-language support",
        "real-time seat reservations",
        "an administrative dashboard",
      ],
      tech: [
        "C#",
        "ASP.NET Core",
        "Entity Framework Core",
        "SQL Server",
        "RabbitMQ",
        "Docker",
        "Stripe",
        "Cloudinary",
        "MailKit",
      ],
      github: "https://github.com/faytonn/BookIt",
    },
    {
      name: "WebhookFortress",
      description:
        "NuGet package for securely handling webhooks in ASP.NET Core applications, preventing duplicate processing and validating signatures from providers such as Stripe and GitHub.",
      highlights: [
        "preventing duplicate processing",
        "validating signatures from providers such as Stripe and GitHub",
      ],
      tech: [
        "C#",
        "ASP.NET Core",
        "Entity Framework Core",
        "NuGet Packaging",
        "HMAC cryptography",
      ],
      github: "https://github.com/faytonn/webhook-fortress",
    },
  ];

  const experience = [
    {
      company: "Apple",
      location: "Prague, Czech Republic",
      role: "Software Engineer Intern",
      dates: "Mar 2026 – Sep 2026",
      bullets: [
        "Built an internal repository-health platform with Django and React evaluating 1,500+ CoreOS repositories across 30 engineering checks and 6 health dimensions, covering documentation, testing, security, AI adoption, and delivery health.",
        "Integrated Bitbucket, GitHub, and internal CI/CD systems to aggregate repository metadata and generate per-check evidence, health scores, trends, and actionable recommendations for engineering teams.",
        "Placed 2nd in the intern presentation cohort for the final project presentation.",
      ],
    },
    {
      company: "HP Inc.",
      location: "Prague, Czech Republic",
      role: "Software Systems Engineer Intern",
      dates: "May 2025 – Mar 2026",
      bullets: [
        "Automated ksqlDB streams and Kafka Connect JDBC sinks into PostgreSQL with Ansible for a Kubernetes telemetry pipeline aggregating data from 32+ factory servers worldwide and a 60M+ device fleet.",
        "Built and maintained Kafka Connect Docker images, resolving dependency, schema, and failed-record issues through log analysis and remediating Harbor-flagged vulnerabilities.",
      ],
    },
    {
      company: "TeskUp",
      location: "Baku, Azerbaijan (Remote)",
      role: "Backend Web Developer (Team Lead)",
      dates: "May 2025 – Apr 2026",
      bullets: [
        "Led a 4-person backend team at an early-stage EdTech startup, assigning tasks and reviewing code.",
        "Designed ASP.NET Core REST APIs for bookings, payments, and integrations.",
      ],
    },
  ];

  const skillGroups = [
    {
      title: "Languages",
      skills: ["C#", "Python", "TypeScript", "JavaScript", "C++"],
    },
    {
      title: "Backend",
      skills: [
        ".NET / ASP.NET Core",
        "Django",
        "Entity Framework Core",
        "REST APIs",
        "SignalR",
        "JWT / Auth",
      ],
    },
    {
      title: "Databases",
      skills: ["PostgreSQL", "Microsoft SQL Server"],
    },
    {
      title: "DevOps & Infrastructure",
      skills: [
        "Docker",
        "Kubernetes",
        "Apache Kafka",
        "Azure",
        "Ansible",
        "GitHub Actions / CI/CD",
        "Linux",
        "RabbitMQ",
      ],
    },
  ];

  const skills = {
    languages: ["C#", "Python", "TypeScript", "JavaScript", "C++"],
    backend: [
      ".NET",
      "ASP.NET Core",
      "Entity Framework Core",
      "LINQ",
      "Django",
      "REST APIs",
      "SignalR",
      "JWT/Auth",
      "OpenAPI/Swagger",
    ],
    databases: ["Microsoft SQL Server", "PostgreSQL"],
    devops: [
      "Linux",
      "Docker",
      "Kubernetes",
      "Azure",
      "Apache Kafka",
      "Ansible",
      "GitHub Actions",
      "CI/CD",
      "Bash",
      "PowerShell",
      "RabbitMQ",
    ],
    tools: ["Git", "GitHub", "Bitbucket", "Postman", "NuGet"],
  };

  const spokenLanguages = [
    "Azerbaijani (Native)",
    "English (C1)",
    "Turkish (B2)",
    "Russian (B1)",
    "German (A2)",
    "Czech (A1)",
  ];

  const formatExperience = () => {
    let output = "WORK EXPERIENCE:\n\n";
    experience.forEach((job) => {
      output += `${job.company} — ${job.role}\n`;
      output += `${job.location} · ${job.dates}\n`;
      job.bullets.forEach((bullet) => {
        output += `• ${bullet}\n`;
      });
      output += "\n";
    });
    return output.trimEnd();
  };

  const commands: any = {
    help: "Available commands: help, about, skills, projects, experience, education, contact, clear, mode [terminal|3d], exit",
    about: `Hey! I'm Fatima Valiyeva, a backend-focused software engineer in Prague.
I work on distributed systems, DevOps, infrastructure, and developer tooling — building reliable, scalable backend systems and engineering platforms.`,
    skills: () => {
      let output = "TECHNICAL SKILLS:\n\n";
      Object.entries(skills).forEach(([category, items]) => {
        output += `${category.toUpperCase()}:\n`;
        (items as string[]).forEach((item) => (output += `  • ${item}\n`));
        output += "\n";
      });
      output += "SPOKEN LANGUAGES:\n";
      spokenLanguages.forEach((lang) => (output += `  • ${lang}\n`));
      return output;
    },
    projects: () => {
      let output = "MY PROJECTS:\n\n";
      projects.forEach((proj, idx) => {
        output += `${idx + 1}. ${proj.name}\n   ${proj.description}\n   Tech: ${proj.tech.join(
          ", "
        )}\n   GitHub: ${proj.github}\n\n`;
      });
      output += 'Tip: Try "mode 3d" to explore projects in 3D!';
      return output;
    },
    experience: formatExperience,
    education: `EDUCATION:

Czech University of Life Sciences (ČZU) — Prague, Czech Republic
Bachelor of Science in Informatics
Oct 2025 – Jun 2028`,
    contact: `CONTACT ME:

Email: fatimavaliyeva0704@gmail.com
Phone: +420 775 084 641
LinkedIn: https://www.linkedin.com/in/0x73656e74696e656c/
GitHub: github.com/faytonn
Location: Prague, Czech Republic

Feel free to reach out for collaborations or opportunities!`,
    clear: "clear",
  };

  const openProjects = () => {
    setSelectedProject(null);
    setMode("3d");
  };

  const handleCommand = (cmd: string) => {
    const trimmed = cmd.trim().toLowerCase();

    if (trimmed === "clear") {
      setTerminalHistory([]);
      return;
    }

    if (trimmed === "exit") {
      setMode("landing");
      return;
    }

    if (trimmed.startsWith("mode ")) {
      const newMode = trimmed.split(" ")[1];
      if (newMode === "terminal" || newMode === "3d") {
        if (newMode === "3d") setSelectedProject(null);
        setMode(newMode);
        setTerminalHistory([
          ...terminalHistory,
          { type: "command", text: cmd },
          { type: "output", text: `Switched to ${newMode} mode` },
        ]);
      } else {
        setTerminalHistory([
          ...terminalHistory,
          { type: "command", text: cmd },
          { type: "error", text: "Invalid mode. Use: terminal or 3d" },
        ]);
      }
      return;
    }

    const command = commands[trimmed];
    if (command) {
      const output = typeof command === "function" ? command() : command;
      setTerminalHistory([
        ...terminalHistory,
        { type: "command", text: cmd },
        { type: "output", text: output },
      ]);
    } else {
      setTerminalHistory([
        ...terminalHistory,
        { type: "command", text: cmd },
        {
          type: "error",
          text: `Command not found: ${cmd}. Type 'help' for available commands.`,
        },
      ]);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleCommand(currentCommand);
      setCurrentCommand("");
    }
  };

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [terminalHistory]);

  if (mode === "landing") {
    return (
      <div className="min-h-screen bg-bg text-ink font-sans">
        <div className="mx-auto max-w-[1080px] px-6 py-20 md:py-24">
          <header className="mb-20 text-center">
            <div className="mb-8 flex justify-center">
              <Mark />
            </div>

            <h1 className="font-serif text-[44px] font-semibold leading-tight text-ink md:text-[60px]">
              Fatima Valiyeva
            </h1>
            <div className="mx-auto mt-5 h-px w-20 bg-brass" />

            <p className="mt-6 font-mono text-[12px] text-muted">
              <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-brass align-middle" />
              Software Engineer · Backend · Distributed Systems
            </p>

            <p className="mx-auto mt-6 max-w-[34em] text-[15px] leading-relaxed text-muted md:text-base">
              Backend-focused software engineer with experience in distributed
              systems, DevOps, infrastructure, and developer tooling. Focused on
              building reliable, scalable backend systems and engineering
              platforms.
            </p>

            <div className="mx-auto mt-10 flex w-full max-w-md flex-col gap-3 sm:max-w-none sm:flex-row sm:flex-wrap sm:items-center sm:justify-center">
              <button
                onClick={() => setMode("terminal")}
                className="inline-flex w-full items-center justify-center gap-2 rounded-mechanical border border-copper bg-brass px-5 py-2.5 font-sans text-sm font-medium text-bg transition-colors hover:bg-[#c49649] sm:w-auto"
              >
                <Terminal className="h-3.5 w-3.5" />
                Enter Terminal
              </button>
              <div className="grid grid-cols-2 gap-3 sm:flex sm:w-auto">
                <button
                  onClick={openProjects}
                  className="inline-flex items-center justify-center rounded-mechanical border border-line px-5 py-2.5 text-sm text-ink transition-colors hover:border-brass hover:text-brass"
                >
                  Explore Projects
                </button>
                <a
                  href="/FatimaValiyeva_CV.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-mechanical border border-line px-5 py-2.5 text-sm text-ink transition-colors hover:border-brass hover:text-brass"
                >
                  View Resume
                </a>
              </div>
            </div>
          </header>

          <Hairline />

          <section>
            <SectionIndex numeral="I" label="INDEX" />
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-3 sm:gap-0">
              {[
                {
                  label: "Projects",
                  value: "3",
                  desc: "RelayRoom, BookIt, WebhookFortress",
                },
                {
                  label: "Tech Stack",
                  value: "Core",
                  desc: "C#, ASP.NET Core, Django, Kafka, Kubernetes",
                },
                {
                  label: "Experience",
                  value: "Apple · HP",
                  desc: "Backend, DevOps, and engineering platforms",
                },
              ].map((stat, idx) => (
                <div
                  key={stat.label}
                  className={`sm:px-6 first:sm:pl-0 last:sm:pr-0 ${
                    idx > 0 ? "border-t border-line pt-6 sm:border-l sm:border-t-0 sm:pt-0" : ""
                  }`}
                >
                  <div className="font-mono text-[11px] tracking-[0.14em] text-brass">
                    {stat.label}
                  </div>
                  <div className="mt-2 font-serif text-[22px] text-ink">{stat.value}</div>
                  <p className="mt-1 text-[13px] leading-relaxed text-muted">{stat.desc}</p>
                </div>
              ))}
            </div>
          </section>

          <Hairline />

          <section>
            <SectionIndex numeral="II" label="EXPERIENCE" />
            <div>
              {experience.map((job, idx) => (
                <article
                  key={`${job.company}-${job.dates}`}
                  className={idx > 0 ? "mt-10 border-t border-line pt-10" : ""}
                >
                  <div className="flex flex-col gap-1 md:flex-row md:items-start md:justify-between">
                    <div>
                      <h3 className="font-serif text-[24px] text-ink">{job.company}</h3>
                      <p className="mt-1 text-sm text-muted">{job.role}</p>
                    </div>
                    <div className="mt-2 font-mono text-[12px] text-muted md:mt-1 md:text-right">
                      <div>{job.dates}</div>
                      <div>{job.location}</div>
                    </div>
                  </div>
                  <ul className="mt-5 space-y-3 text-[14px] leading-relaxed text-ink/90">
                    {job.bullets.map((bullet) => (
                      <li key={bullet} className="flex gap-3">
                        <span className="mt-0.5 shrink-0 text-brass">▹</span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </section>

          <Hairline />

          <section>
            <SectionIndex numeral="III" label="STACK" />
            <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
              {skillGroups.map((group) => (
                <div key={group.title}>
                  <h3 className="mb-4 font-mono text-[11px] tracking-[0.16em] text-muted">
                    {group.title}
                  </h3>
                  <ul className="space-y-2.5">
                    {group.skills.map((skill) => {
                      const emphasized = emphasizedSkills.has(skill);
                      return (
                        <li
                          key={skill}
                          className={`flex items-center gap-2 text-[14px] ${
                            emphasized ? "font-medium text-ink" : "text-muted"
                          }`}
                        >
                          {emphasized && (
                            <span className="h-[5px] w-[5px] shrink-0 bg-brass" />
                          )}
                          {!emphasized && <span className="w-[5px] shrink-0" />}
                          {skill}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <Hairline />

          <section>
            <div className="grid grid-cols-1 gap-12 md:grid-cols-[1.2fr_1fr]">
              <div>
                <SectionIndex numeral="IV" label="EDUCATION" />
                <h3 className="font-serif text-[22px] text-ink">
                  Czech University of Life Sciences (ČZU)
                </h3>
                <p className="mt-2 text-sm text-muted">
                  Bachelor of Science in Informatics
                </p>
                <p className="mt-2 font-mono text-[12px] text-muted">
                  Prague, Czech Republic · Oct 2025 – Jun 2028
                </p>
              </div>
              <div>
                <SectionIndex numeral="" label="SPOKEN LANGUAGES" />
                <p className="text-[14px] leading-7 text-muted">
                  {spokenLanguages.join("  ·  ")}
                </p>
              </div>
            </div>
          </section>

          <Hairline />

          <footer className="flex flex-col items-start gap-3 pb-8 text-[13px] text-muted md:flex-row md:flex-wrap md:items-center md:gap-x-5">
            <a
              href="mailto:fatimavaliyeva0704@gmail.com"
              className="inline-flex items-center gap-2 text-ink transition-colors hover:text-brass"
            >
              <Mail className="h-3.5 w-3.5" />
              fatimavaliyeva0704@gmail.com
            </a>
            <a href="tel:+420775084641" className="inline-flex items-center gap-2 hover:text-brass">
              <Phone className="h-3.5 w-3.5" />
              +420 775 084 641
            </a>
            <a
              href="https://github.com/faytonn"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 hover:text-brass"
            >
              <Github className="h-3.5 w-3.5" />
              github.com/faytonn
            </a>
            <a
              href="https://www.linkedin.com/in/0x73656e74696e656c/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 hover:text-brass"
            >
              <Linkedin className="h-3.5 w-3.5" />
              LinkedIn profile
            </a>
            <span>Prague, Czech Republic</span>
          </footer>
        </div>
      </div>
    );
  }

  if (mode === "terminal") {
    return (
      <div className="min-h-screen bg-bg p-4 font-mono text-ink md:p-8">
        <div className="mx-auto max-w-5xl">
          <div className="corner-frame overflow-hidden rounded-mechanical border border-line bg-surface">
            <div className="flex items-center justify-between border-b border-line px-4 py-2">
              <div className="flex gap-1.5">
                <div className="h-2 w-2 rounded-full bg-copper" />
                <div className="h-2 w-2 rounded-full bg-brass" />
                <div className="h-2 w-2 rounded-full bg-muted" />
              </div>
              <div className="text-[12px] text-muted">fatima@portfolio:~</div>
              <button
                onClick={() => setMode("landing")}
                className="text-[12px] text-muted hover:text-brass"
              >
                Exit
              </button>
            </div>

            <div
              ref={terminalRef}
              className="h-[600px] overflow-y-auto p-5 text-[13px] leading-relaxed"
            >
              <div className="mb-4 text-muted">
                <div className="text-brass">Welcome to Fatima&apos;s Portfolio Terminal v1.0</div>
                <div>Type &apos;help&apos; to see available commands</div>
                <div>Try &apos;mode 3d&apos; to switch to Mechanism Explorer!</div>
              </div>

              {terminalHistory.map((entry, idx) => (
                <div key={idx} className="mb-2">
                  {entry.type === "command" && (
                    <div className="flex">
                      <span className="mr-2 text-brass">›</span>
                      <span>{entry.text}</span>
                    </div>
                  )}
                  {entry.type === "output" && (
                    <div className="ml-4 whitespace-pre-wrap text-ink/85">{entry.text}</div>
                  )}
                  {entry.type === "error" && (
                    <div className="ml-4 text-danger">{entry.text}</div>
                  )}
                </div>
              ))}

              <div className="flex items-center">
                <span className="mr-2 text-brass">›</span>
                <input
                  type="text"
                  value={currentCommand}
                  onChange={(e) => setCurrentCommand(e.target.value)}
                  onKeyDown={handleKeyPress}
                  className="flex-1 bg-transparent text-ink outline-none"
                  autoFocus
                />
                {showCursor && <span className="text-brass">▊</span>}
              </div>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {[
              "help",
              "about",
              "skills",
              "projects",
              "experience",
              "education",
              "contact",
              "mode 3d",
            ].map((cmd) => (
              <button
                key={cmd}
                onClick={() => {
                  handleCommand(cmd);
                  setCurrentCommand("");
                }}
                className="rounded-mechanical border border-line px-3 py-1 text-[12px] text-muted transition-colors hover:border-brass hover:text-brass"
              >
                {cmd}
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (mode === "3d") {
    return (
      <div className="relative min-h-screen overflow-hidden bg-bg text-ink font-sans">
        <div className="absolute top-6 left-6 z-20 flex gap-3">
          <button
            onClick={() => setMode("landing")}
            className="rounded-mechanical border border-line px-4 py-2 text-sm text-ink transition-colors hover:border-brass hover:text-brass"
          >
            ← Home
          </button>
          <button
            onClick={() => setMode("terminal")}
            className="inline-flex items-center gap-2 rounded-mechanical border border-line px-4 py-2 text-sm text-ink transition-colors hover:border-brass hover:text-brass"
          >
            <Terminal className="h-3.5 w-3.5" />
            Terminal
          </button>
        </div>

        <div className="absolute top-6 right-6 z-20 text-right">
          <SectionIndex numeral="III" label="PROJECTS" compact />
          <p className="mt-1 font-mono text-[11px] text-muted">
            Click a card to inspect
          </p>
        </div>

        <div className="perspective-1000 relative flex h-screen items-center justify-center">
          <div
            className="relative h-full w-full"
            style={{ transform: `rotateY(${rotation * 0.1}deg)` }}
          >
            {projects.map((project, idx) => {
              const angle = (idx / projects.length) * Math.PI * 2;
              const radius = 280;
              const x = Math.cos(angle + rotation * 0.01) * radius;
              const z = Math.sin(angle + rotation * 0.01) * radius;
              const scale = 1 + z / 500;
              const y = idx === 1 ? 16 : idx === 2 ? -8 : 0;

              return (
                <button
                  key={project.name}
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="absolute top-1/2 left-1/2 cursor-pointer text-left"
                  style={{
                    transform: `translate(-50%, -50%) translate3d(${x}px, ${y}px, ${z}px) scale(${scale})`,
                    zIndex: Math.floor(z + 500),
                    opacity: scale > 0.7 ? 1 : 0.45,
                  }}
                >
                  <div className="min-w-[280px] max-w-sm rounded-mechanical border border-line bg-surface px-6 py-5 transition-colors hover:border-brass">
                    <h3 className="font-serif text-xl text-ink">{project.name}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted">
                      {project.description}
                    </p>
                    <p className="mt-4 font-mono text-[11px] text-muted">
                      {project.tech.slice(0, 3).join(" · ")}
                      {project.tech.length > 3 ? ` · +${project.tech.length - 3}` : ""}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {selectedProject && (
          <div
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-30 flex items-center justify-center bg-bg/80 p-6"
          >
            <article
              onClick={(e) => e.stopPropagation()}
              className="corner-frame relative w-full max-w-2xl rounded-mechanical border border-line bg-surface px-8 py-7"
            >
              <div className="mb-5 flex items-start justify-between gap-4">
                <h2 className="font-serif text-3xl text-ink">{selectedProject.name}</h2>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="text-muted hover:text-brass"
                  aria-label="Close"
                >
                  ×
                </button>
              </div>

              <p className="text-[15px] leading-relaxed text-muted">
                {selectedProject.description}
              </p>

              <ul className="mt-6 space-y-3 text-[14px] text-ink/90">
                {selectedProject.highlights.map((item: string) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-0.5 shrink-0 text-brass">▹</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-8 font-mono text-[12px] leading-7 text-muted">
                {selectedProject.tech.join("  ·  ")}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={selectedProject.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-mechanical border border-copper bg-brass px-5 py-2.5 text-sm font-medium text-bg transition-colors hover:bg-[#c49649]"
                >
                  <Github className="h-3.5 w-3.5" />
                  View on GitHub
                </a>
                {selectedProject.live && (
                  <a
                    href={selectedProject.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-mechanical border border-line px-5 py-2.5 text-sm text-ink transition-colors hover:border-brass hover:text-brass"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Live demo
                  </a>
                )}
              </div>
            </article>
          </div>
        )}

        <div className="absolute bottom-6 left-1/2 z-20 -translate-x-1/2 font-mono text-[11px] text-muted">
          Cards auto-rotate · Click any project to inspect
        </div>
      </div>
    );
  }

  return null;
};

export default Portfolio;
