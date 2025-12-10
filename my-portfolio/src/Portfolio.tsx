// @ts-nocheck
import React, { useState, useEffect, useRef } from "react";
import {
  Terminal,
  Code,
  Mail,
  Github,
  Linkedin,
  Rocket,
  Sparkles,
  Layers,
  Database,
  Server,
  Box,
  Cog,
  FileText,
} from "lucide-react";

const Portfolio: React.FC = () => {
  const [mode, setMode] = useState("landing");
  const [terminalHistory, setTerminalHistory] = useState<any[]>([]);
  const [currentCommand, setCurrentCommand] = useState("");
  const [showCursor, setShowCursor] = useState(true);
  const terminalRef = useRef<HTMLDivElement | null>(null);
  const [rotation, setRotation] = useState(0);
  const [selectedProject, setSelectedProject] = useState<any | null>(null);

  useEffect(() => {
    const interval = setInterval(() => setShowCursor((prev) => !prev), 500);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (mode === "3d") {
      const interval = setInterval(() => {
        setRotation((prev) => (prev + 0.5) % 360);
      }, 50);
      return () => clearInterval(interval);
    }
  }, [mode]);

    const projects = [
    {
      name: "BookIt",
      description:
        "Event Management System with multi-user booking and real-time updates",
      tech: ["C#", "ASP.NET Core", "Entity Framework", "SQL Server", "RabbitMQ", "Docker"],
      color: "from-amber-600 to-orange-700",
      position: { x: -200, y: 50 },
      github: "https://github.com/faytonn/BookIt",
    },
    {
      name: "Pomodoro App (Backend)",
      description: "Backend of Pomodoro time management application",
      tech: ["ASP.NET Core", "SQL Server", "Cloudinary", "JWT", "SMTP"],
      color: "from-yellow-700 to-amber-800",
      position: { x: 0, y: 50 },
      github: "https://github.com/faytonn/PomodoroAppBackend",
    },
    {
      name: "StudyRooms",
      description:
        "Virtual study platform with Pomodoro timers and real-time chat",
      tech: ["ASP.NET Core", "Entity Framework", "SQL Server", "SignalR"],
      color: "from-orange-600 to-red-800",
      position: { x: 200, y: 50 },
      github: "https://github.com/faytonn/StudyRooms",
    },
    {
      name: "WebhookFortress",
      description:
        "Webhook processing library with validation and signature verification",
      tech: ["C#", "ASP.NET Core", "Entity Framework", "NuGet Package", "HMAC"],
      color: "from-amber-700 to-yellow-900",
      position: { x: -100, y: -100 },
      github: "https://github.com/faytonn/webhook-fortress",
    },
  ];

  const skillGroups = [
    {
      title: "Programming Languages",
      note: "Core coding languages",
      skills: [
        { name: "C#", level: "Strong", value: 85 },
        { name: "SQL", level: "Strong", value: 70 },
        { name: "Python", level: "Basic", value: 40 },
        { name: "JavaScript", level: "Basic", value: 30 },
        { name: "C++", level: "Basic", value: 25 },
      ],
    },
    {
      title: "Backend & Frameworks",
      note: "Daily drivers",
      skills: [
        { name: "ASP.NET Core", level: "Strong", value: 80 },
        { name: "Entity Framework Core", level: "Intermediate", value: 65 },
        { name: "REST APIs", level: "Strong", value: 75 },
        { name: "SignalR", level: "Basic", value: 40 },
      ],
    },
    {
      title: "Databases",
      note: "Relational focus",
      skills: [
        { name: "PostgreSQL", level: "Intermediate", value: 60 },
        { name: "SQL Server", level: "Intermediate", value: 60 },
      ],
    },
    {
      title: "Tools & Technologies",
      note: "Ecosystem & infra",
      skills: [
        { name: "Docker", level: "Intermediate", value: 60 },
        { name: "Kubernetes", level: "Basic", value: 35 },
        { name: "Kafka", level: "Basic", value: 35 },
        { name: "RabbitMQ", level: "Basic", value: 35 },
        { name: "Git/GitHub", level: "Intermediate", value: 70 },
        { name: "Postman", level: "Intermediate", value: 65 },
      ],
    },
  ];


const skills = {
  languages: ["C#", "SQL", "Python (basic)", "JavaScript (basic)", "C++ (basic)"],
  backend: ["ASP.NET Core", "Entity Framework Core", "REST APIs", "JWT Auth", "SignalR"],
  messaging: ["Kafka", "RabbitMQ"],
  databases: ["PostgreSQL", "SQL Server"],
  tools: ["Docker", "Kubernetes", "Git/GitHub", "Ansible", "Postman"],
};



const skillSections = [
  {
    title: "Programming Languages",
    items: ["C#", "SQL", "Python (basic)", "JavaScript (basic)", "C++ (basic)"],
  },
  {
    title: "Backend Development",
    items: ["ASP.NET Core", "Entity Framework Core", "REST APIs", "JWT Authentication", "SignalR"],
  },
  {
    title: "Databases",
    items: ["PostgreSQL", "SQL Server"],
  },
  {
    title: "DevOps & Tools",
    items: ["Docker", "Kubernetes", "Kafka", "Git/GitHub", "Ansible", "RabbitMQ", "Postman"],
  },
];


  const commands: any = {
    help: "Available commands: help, about, skills, projects, experience, contact, clear, mode [terminal|3d], exit",
    about: `Hey! I'm Fatima Valiyeva, a Software Engineer passionate about backend systems.
I love building scalable systems and solving complex problems.`,
    skills: () => {
      let output = "TECHNICAL SKILLS:\n\n";
      Object.entries(skills).forEach(([category, items]) => {
        output += `${category.toUpperCase()}:\n`;
        (items as string[]).forEach((item) => (output += `  • ${item}\n`));
        output += "\n";
      });
      return output;
    },
    projects: () => {
      let output = "MY PROJECTS:\n\n";
      projects.forEach((proj, idx) => {
        output += `${idx + 1}. ${proj.name}\n   ${proj.description}\n   Tech: ${proj.tech.join(
          ", "
        )}\n\n`;
      });
      output += 'Tip: Try "mode 3d" to explore projects in 3D!';
      return output;
    },
    experience: `WORK EXPERIENCE:

HP Inc. - Software Systems Engineer Intern (May 2025 - Present)
• Configuring Kafka message brokers and PostgreSQL on Kubernetes
• Creating Docker images with IBM i DSM/GSKit laptop units
• Building schema registries for better data distribution
• Collaborating with backend and DevOps teams

TeskUp - Backend Web Developer Team Lead (May 2025 - Present)
• Leading a team, assigning tasks, and mentoring peers
• Developing backend for e-commerce learning platform
• Coordinating with frontend and AI teams
• Developing REST APIs in ASP.NET Core`,
    contact: `CONTACT ME:

Email: fatimavaliyeva704@gmail.com
LinkedIn: https://www.linkedin.com/in/0x73656e74696e656c/
GitHub: github.com/faytonn
Location: Prague 8, Czech Republic

Feel free to reach out for collaborations or opportunities!`,
    clear: "clear",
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

  // LANDING MODE – COZY TECH
  if (mode === "landing") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-slate-50 overflow-hidden relative">
        <div className="pointer-events-none absolute inset-0 opacity-30">
          <div className="absolute -top-32 -left-24 w-96 h-96 bg-orange-600/20 blur-3xl rounded-full" />
          <div className="absolute -bottom-40 right-0 w-[28rem] h-[28rem] bg-emerald-600/15 blur-3xl rounded-full" />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-6 py-20">
          <header className="text-center mb-16">
            <div className="flex justify-center mb-8">
              <div className="relative">
                <div className="absolute inset-0 rounded-full bg-orange-500/30 blur-2xl" />
                <Rocket className="relative w-16 h-16 text-orange-400 drop-shadow-lg" />
              </div>
            </div>

            <h1 className="text-5xl md:text-6xl font-bold mb-4 tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-orange-300 via-amber-200 to-emerald-200">
              FATIMA VALIYEVA
            </h1>

            <p className="inline-flex items-center gap-2 mb-4 px-4 py-2 rounded-full bg-slate-900/70 border border-slate-700/80 text-sm md:text-base text-slate-200">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Software Engineer · Backend · DevOps
            </p>

            <p className="max-w-2xl mx-auto text-slate-300 text-sm md:text-base">
              Backend developer specializing in C# and ASP.NET Core. Building skills in Docker, Kubernetes, and modern DevOps while creating clean, reliable systems.
            </p>

            <div className="mt-8 flex justify-center gap-4 flex-wrap">
            <button
                onClick={() => setMode("terminal")}
                className="group relative inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-gradient-to-r from-orange-500 to-amber-600 text-slate-950 font-semibold text-sm md:text-base shadow-lg shadow-orange-900/30 hover:shadow-orange-500/40 hover:-translate-y-0.5 transition-all"
            >
                <Terminal className="w-4 h-4" />
                Enter Terminal
            </button>

            <button
                onClick={() => setMode("3d")}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-slate-600 bg-slate-900/70 text-slate-100 text-sm md:text-base hover:border-orange-400 hover:bg-slate-800 transition-all"
            >
                <Box className="w-4 h-4" />
                Explore Projects
            </button>

            {/* Resume / CV button */}
            <a
                href="/FatimaValiyeva_CV.pdf" // ← put your actual CV path or external link here
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-slate-600/80 bg-slate-900/60 text-slate-100 text-sm md:text-base hover:border-emerald-400 hover:bg-slate-800 transition-all"
            >
                <FileText className="w-4 h-4" />
                View Resume
            </a>
            </div>
          </header>

            <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6 mb-16">
            {[
              { icon: Code, label: "Projects", value: "4+", desc: "Backend-heavy builds" },
              {
                icon: Layers,
                label: "Tech Stack",
                value: "Core",
                desc: "C#, ASP.NET Core, SQL Server, Docker, K8s, Kafka",
              },
              { icon: Server, label: "Experience", value: "1+ yrs", desc: "Internships & teams" },
            ].map((stat, idx) => (

              <article
                key={idx}
                className="relative overflow-hidden rounded-xl border border-slate-700/70 bg-slate-900/70 backdrop-blur-sm p-5 hover:border-orange-400/80 transition-all"
              >
                <div className="absolute inset-0 opacity-0 hover:opacity-10 pointer-events-none bg-gradient-to-br from-orange-500 to-emerald-500 transition-opacity" />
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 rounded-lg bg-slate-800">
                    <stat.icon className="w-5 h-5 text-orange-300" />
                  </div>
                  <div className="text-xs uppercase tracking-[0.15em] text-slate-400">
                    {stat.label}
                  </div>
                </div>
                <div className="text-2xl font-semibold text-slate-50">
                  {stat.value}
                </div>
                <p className="mt-1 text-sm text-slate-400">{stat.desc}</p>
              </article>
            ))}
          </section>
                   {/* Tech stack grouped like CV, with levels */}
          <section className="max-w-4xl mx-auto mb-12">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-semibold tracking-[0.18em] text-slate-400 uppercase">
                Tech Stack
              </h2>
              <span className="text-xs text-slate-400">
                Same sections as my CV · honest levels
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {skillGroups.map((group) => (
                <div
                  key={group.title}
                  className="rounded-xl bg-slate-900/70 border border-slate-800 px-4 py-4"
                >
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-[11px] font-semibold tracking-[0.2em] text-slate-400 uppercase">
                      {group.title}
                    </h3>
                    {group.note && (
                      <span className="text-[10px] text-slate-500">
                        {group.note}
                      </span>
                    )}
                  </div>

                  <div className="space-y-2">
                    {group.skills.map((skill) => (
                      <div key={skill.name}>
                        <div className="flex items-center justify-between mb-1">
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-medium text-slate-100">
                              {skill.name}
                            </span>
                            <span className="text-[11px] px-2 py-0.5 rounded-full border border-slate-600 text-slate-300">
                              {skill.level}
                            </span>
                          </div>
                          <span className="text-xs text-slate-400">
                            {skill.value}%
                          </span>
                        </div>
                        <div className="h-1.5 rounded-full bg-slate-800 overflow-hidden">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-orange-500 via-amber-400 to-emerald-400 transition-all"
                            style={{ width: `${skill.value}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>


                    <section className="mt-10 flex flex-col items-center gap-3">
            {/* Icon row */}
            <div className="flex justify-center gap-4">
              <a
                href="mailto:fatimavaliyeva704@gmail.com"
                className="p-3 rounded-full bg-slate-900/80 border border-slate-700 hover:border-orange-400 hover:bg-slate-800 transition-all"
              >
                <Mail className="w-5 h-5 text-slate-200" />
              </a>
              <a
                href="https://github.com/faytonn"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-slate-900/80 border border-slate-700 hover:border-orange-400 hover:bg-slate-800 transition-all"
              >
                <Github className="w-5 h-5 text-slate-200" />
              </a>
              <a
                href="https://www.linkedin.com/in/0x73656e74696e656c/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-slate-900/80 border border-slate-700 hover:border-orange-400 hover:bg-slate-800 transition-all"
              >
                <Linkedin className="w-5 h-5 text-slate-200" />
              </a>
            </div>

            {/* Text row with copy-friendly contacts */}
            <div className="text-xs md:text-sm text-slate-300 flex flex-col items-center gap-1">
              <span className="font-medium text-slate-100 select-all">
                fatimavaliyeva0704@gmail.com
              </span>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <a
                  href="https://github.com/faytonn"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline-offset-2 hover:underline"
                >
                  github.com/faytonn
                </a>
                <span className="hidden md:inline text-slate-500">•</span>
                <a
                  href="https://www.linkedin.com/in/0x73656e74696e656c/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline-offset-2 hover:underline"
                >
                  LinkedIn profile
                </a>
              </div>
            </div>
          </section>
        </div>
      </div>
    );
  }

  // TERMINAL MODE
  if (mode === "terminal") {
    return (
      <div className="min-h-screen bg-stone-950 text-amber-400 font-mono p-6">
        <div className="max-w-5xl mx-auto">
          <div className="bg-amber-950 border-2 border-amber-800 rounded-t-lg px-4 py-2 flex items-center justify-between">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-red-700 border border-red-900" />
              <div className="w-3 h-3 rounded-full bg-yellow-700 border border-yellow-900" />
              <div className="w-3 h-3 rounded-full bg-green-700 border border-green-900" />
            </div>
            <div className="text-amber-500 text-sm flex items-center gap-2">
              <Cog className="w-3 h-3 animate-spin-slow" />
              fatima@portfolio:~
            </div>
            <button
              onClick={() => setMode("landing")}
              className="text-amber-500 hover:text-amber-300 text-sm"
            >
              Exit
            </button>
          </div>

          <div
            ref={terminalRef}
            className="bg-stone-900 border-2 border-amber-800 border-t-0 rounded-b-lg p-6 h-[600px] overflow-y-auto"
          >
            <div className="mb-4">
              <div className="text-amber-500">
                 Welcome to Fatima&apos;s  Portfolio Terminal v1.0 
              </div>
              <div className="text-amber-700">
                Type &apos;help&apos; to see available commands
              </div>
              <div className="text-amber-700 mb-2">
                Try &apos;mode 3d&apos; to switch to Mechanism Explorer!
              </div>
            </div>

            {terminalHistory.map((entry, idx) => (
              <div key={idx} className="mb-2">
                {entry.type === "command" && (
                  <div className="flex">
                    <span className="text-amber-600 mr-2">⚙</span>
                    <span className="text-amber-400">{entry.text}</span>
                  </div>
                )}
                {entry.type === "output" && (
                  <div className="text-amber-200 whitespace-pre-wrap ml-4">
                    {entry.text}
                  </div>
                )}
                {entry.type === "error" && (
                  <div className="text-red-400 ml-4">{entry.text}</div>
                )}
              </div>
            ))}

            <div className="flex items-center">
              <span className="text-amber-600 mr-2">⚙</span>
              <input
                type="text"
                value={currentCommand}
                onChange={(e) => setCurrentCommand(e.target.value)}
                onKeyDown={handleKeyPress}
                className="flex-1 bg-transparent border-none outline-none text-amber-400"
                autoFocus
              />
              {showCursor && <span className="text-amber-400">▊</span>}
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {["help", "about", "skills", "projects", "experience", "contact", "mode 3d"].map(
              (cmd) => (
                <button
                  key={cmd}
                  onClick={() => {
                    setCurrentCommand(cmd);
                    handleCommand(cmd);
                    setCurrentCommand("");
                  }}
                  className="px-3 py-1 bg-amber-950 border border-amber-800 hover:bg-amber-900 hover:border-amber-600 rounded text-amber-400 text-sm transition-colors"
                >
                  {cmd}
                </button>
              )
            )}
          </div>
        </div>

        <style>{`
          @keyframes spin-slow {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
          .animate-spin-slow {
            animation: spin-slow 4s linear infinite;
          }
        `}</style>
      </div>
    );
  }

  // 3D MODE
  // 3D MODE – COZY PROJECT ORBIT
  if (mode === "3d") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-slate-50 relative overflow-hidden">
        {/* Soft background glows & lines */}
        <div className="pointer-events-none absolute inset-0 opacity-40">
          <div className="absolute -top-40 -left-32 w-[28rem] h-[28rem] bg-orange-500/15 blur-3xl rounded-full" />
          <div className="absolute bottom-[-10rem] right-[-6rem] w-[32rem] h-[32rem] bg-emerald-500/10 blur-3xl rounded-full" />
          <div className="absolute inset-y-0 left-1/4 w-px bg-gradient-to-b from-transparent via-slate-600/40 to-transparent" />
          <div className="absolute inset-y-0 right-1/4 w-px bg-gradient-to-b from-transparent via-slate-600/40 to-transparent" />
        </div>

        {/* Top controls */}
        <div className="absolute top-6 left-6 z-20 flex gap-4">
          <button
            onClick={() => setMode("landing")}
            className="px-4 py-2 rounded-lg bg-slate-900/80 border border-slate-700 text-sm text-slate-100 hover:border-orange-400 hover:bg-slate-800 transition-all"
          >
            ← Home
          </button>
          <button
            onClick={() => setMode("terminal")}
            className="px-4 py-2 rounded-lg bg-slate-900/80 border border-slate-700 text-sm text-slate-100 flex items-center gap-2 hover:border-orange-400 hover:bg-slate-800 transition-all"
          >
            <Terminal className="w-4 h-4" />
            Terminal
          </button>
        </div>

        {/* Title */}
        <div className="absolute top-6 right-6 z-20 text-right">
          <h2 className="text-3xl font-semibold mb-1 text-slate-100 tracking-tight">
            Project Orbit
          </h2>
          <p className="text-sm text-slate-300">
            Click on a card to inspect the project
          </p>
        </div>

        {/* 3D orbit */}
        <div className="relative h-screen flex items-center justify-center perspective-1000">
          <div
            className="relative w-full h-full"
            style={{ transform: `rotateY(${rotation * 0.1}deg)` }}
          >
            {projects.map((project, idx) => {
              const angle = (idx / projects.length) * Math.PI * 2;
              const radius = 280;
              const x = Math.cos(angle + rotation * 0.01) * radius;
              const z = Math.sin(angle + rotation * 0.01) * radius;
              const scale = 1 + z / 500;

              return (
                <div
                  key={idx}
                  onClick={() => setSelectedProject(project)}
                  className="absolute top-1/2 left-1/2 cursor-pointer -translate-x-1/2 -translate-y-1/2 transition-all duration-300"
                  style={{
                    transform: `translate(-50%, -50%) translate3d(${x}px, ${project.position.y}px, ${z}px) scale(${scale})`,
                    zIndex: Math.floor(z + 500),
                    opacity: scale > 0.7 ? 1 : 0.45,
                  }}
                >
                  <div className="relative group">
                    {/* subtle glow around card */}
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-orange-500/40 via-amber-300/5 to-emerald-400/40 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity" />

                    <div className="relative min-w-[280px] max-w-sm rounded-2xl bg-slate-900/90 border border-slate-700/70 shadow-xl shadow-black/40 px-6 py-5 backdrop-blur-md group-hover:border-orange-400/80 transition-all">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="p-2 rounded-lg bg-slate-800/80">
                          <Layers className="w-5 h-5 text-orange-300" />
                        </div>
                        <h3 className="text-lg font-semibold text-slate-50">
                          {project.name}
                        </h3>
                      </div>

                      <p className="text-sm text-slate-200/90 mb-3">
                        {project.description}
                      </p>

                      <div className="flex flex-wrap gap-2">
                        {project.tech.slice(0, 3).map((tech, i) => (
                          <span
                            key={i}
                            className="px-2.5 py-1 rounded-full text-xs bg-slate-800/80 border border-slate-600 text-slate-100"
                          >
                            {tech}
                          </span>
                        ))}
                        {project.tech.length > 3 && (
                          <span className="px-2.5 py-1 rounded-full text-xs bg-slate-800/80 border border-slate-600 text-slate-100">
                            +{project.tech.length - 3}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Project detail modal */}
        {selectedProject && (
          <div
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-30 flex items-center justify-center p-6"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-2xl w-full rounded-2xl bg-slate-950/95 border border-slate-700 shadow-2xl shadow-black/60 px-8 py-7 animate-scale-in"
            >
              <div className="absolute inset-x-12 -top-[1px] h-px bg-gradient-to-r from-transparent via-orange-400/80 to-transparent" />

              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-semibold text-slate-50">
                  {selectedProject.name}
                </h2>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="text-slate-400 hover:text-slate-100 text-2xl leading-none"
                >
                  ×
                </button>
              </div>

              <p className="text-slate-200 mb-5">
                {selectedProject.description}
              </p>

              <div className="mb-5">
                <h3 className="text-sm font-semibold tracking-[0.18em] text-slate-400 uppercase mb-2">
                  Technologies
                </h3>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tech.map((tech: string, i: number) => (
                    <span
                      key={i}
                      className="px-3 py-1.5 rounded-full text-xs bg-slate-900 border border-slate-700 text-slate-100"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex gap-4 mt-4">
                <a
                  href={selectedProject.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 text-center px-4 py-2.5 rounded-lg bg-gradient-to-r from-orange-500 to-amber-500 text-slate-950 font-semibold text-sm hover:shadow-lg hover:shadow-orange-700/40 transition-all"
                >
                  View on GitHub
                </a>
              </div>
          </div>
        </div>
        )}

        {/* Bottom hint */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-center">
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-slate-900/80 border border-slate-700/80 backdrop-blur-md text-xs text-slate-200">
            <Sparkles className="w-4 h-4 text-orange-300" />
            <span>Cards auto-rotate · Click any project to inspect</span>
          </div>
        </div>

        <style>{`
          .perspective-1000 {
            perspective: 1000px;
          }

          @keyframes scale-in {
            from { transform: scale(0.9); opacity: 0; }
            to { transform: scale(1); opacity: 1; }
          }

          .animate-scale-in {
            animation: scale-in 0.3s ease-out;
          }
        `}</style>
      </div>
    );
  }

  return null;
};


export default Portfolio;
