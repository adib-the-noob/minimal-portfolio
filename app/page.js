const experience = [
  {
    title: "Software Engineer · Bravestudio Inc.",
    href: "https://bravestudio.co.jp/",
    location: "Matsue, Japan",
    period: "Nov 2024 — Present",
    summary:
      "Building handoff AI surfaces and shipping internal tools across Rails and React.",
    stack: ["Rails", "React", "AWS", "PostgreSQL"],
  },
  {
    title: "Freelance Dev · Upwork",
    href: "https://www.upwork.com/freelancers/~01c70542cd46c1caed",
    location: "Remote",
    period: "Oct 2023 — Sep 2024",
    summary:
      "Delivered realtime chat, media pipelines, and cloud infra for startups across the globe.",
    stack: ["Python", "Django", "FastAPI", "AWS"],
  },
  {
    title: "Backend Engineer · Gigalogy Ltd.",
    href: "https://gigalogy.com/",
    location: "Dhaka, Bangladesh",
    period: "Jun 2023 — Sep 2023",
    summary:
      "Scaled GAIP microservices and ML-facing APIs with FastAPI and Vue integrations.",
    stack: ["FastAPI", "Vue", "PostgreSQL", "Docker"],
  },
];

const projects = [
  {
    name: "Handoff AI Console",
    description: "Console-inspired workflow that translates product intent into AI-ready briefs.",
    year: "2024",
    link: "#",
  },
  {
    name: "Visitor Ops",
    description: "Visitor and access management suite for distributed teams, built with Rails/React.",
    year: "2024",
    link: "#",
  },
  {
    name: "Realtime Chat Core",
    description: "WebSocket-first messaging core with delivery analytics and pluggable auth.",
    year: "2023",
    link: "#",
  },
];

const posts = [
  {
    title: "Hello World, Again",
    date: "Jan 2025",
    link: "#",
    tags: ["product", "infra"],
  },
  {
    title: "Shipping calm, not chaos",
    date: "Nov 2024",
    link: "#",
    tags: ["culture", "delivery"],
  },
  {
    title: "Notes from a distributed team",
    date: "Sep 2024",
    link: "#",
    tags: ["remote", "process"],
  },
];

const photos = [
  {
    title: "Midnight deploys",
    palette: "from-cyan-400/20 via-sky-500/10 to-purple-500/20",
  },
  {
    title: "Rails in the rain",
    palette: "from-emerald-400/20 via-teal-400/10 to-slate-700/30",
  },
  {
    title: "City lights",
    palette: "from-amber-300/20 via-orange-400/10 to-rose-500/20",
  },
  {
    title: "Headphones on",
    palette: "from-indigo-400/20 via-blue-500/10 to-slate-800/40",
  },
];

const socials = [
  { label: "GitHub", href: "https://github.com/alex-pythonista" },
  { label: "X", href: "https://x.com/youralexpy" },
  { label: "LinkedIn", href: "https://linkedin.com/in/indrajit-alex" },
  { label: "Email", href: "mailto:hello@alexpy.com" },
];

export default function Home() {
  return (
    <div className="relative overflow-hidden">
      <div className="grid-overlay absolute inset-0 opacity-80" aria-hidden />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(124,58,237,0.16),transparent_28%),radial-gradient(circle_at_80%_10%,rgba(6,182,212,0.14),transparent_26%),radial-gradient(circle_at_40%_70%,rgba(255,255,255,0.06),transparent_32%)] blur-3xl"
        aria-hidden
      />

      <main className="relative mx-auto flex max-w-6xl flex-col gap-10 px-6 py-14 md:gap-12 md:px-10 md:py-16 lg:px-16">
        <header className="panel relative overflow-hidden rounded-3xl border border-white/5 p-8 md:p-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(124,58,237,0.12),transparent_30%),radial-gradient(circle_at_80%_0%,rgba(6,182,212,0.12),transparent_35%)]" />
          <div className="relative flex flex-col gap-6">
            <div className="flex flex-wrap items-center gap-3 text-sm text-slate-300">
              <span className="badge">visitor@alexpy:~$</span>
              <span className="badge bg-gradient-to-r from-purple-500/20 to-cyan-500/20 text-slate-100">
                Live · Building useful things
              </span>
            </div>

            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div className="max-w-3xl space-y-3">
                <p className="section-heading">Hello / intro</p>
                <h1 className="text-3xl font-semibold leading-tight text-slate-50 sm:text-4xl md:text-5xl">
                  Alex here — I design, code, and ship web products with a console-inspired calm.
                </h1>
                <p className="text-lg leading-relaxed text-slate-300 sm:text-xl">
                  Currently focused on product handoff AI and reliable delivery for distributed teams.
                  I believe in fast feedback loops, readable code, and docs that stay in sync.
                </p>
              </div>
              <div className="flex gap-3 text-sm text-slate-200">
                <a
                  className="badge hover:border-purple-400/40 hover:text-purple-100"
                  href="#contact"
                >
                  → Contact
                </a>
                <a
                  className="badge hover:border-cyan-300/50 hover:text-cyan-50"
                  href="#career"
                >
                  → Timeline
                </a>
              </div>
            </div>

            <div className="grid gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 sm:grid-cols-2 lg:grid-cols-4">
              {[{ label: "Current", value: "Software Engineer @ Bravestudio" }, { label: "Location", value: "Matsue ↔ Remote" }, { label: "Availability", value: "Select freelance slots" }, { label: "Stack", value: "Rails · React · Python · AWS" }].map(
                (item) => (
                  <div key={item.label} className="space-y-1">
                    <p className="text-xs uppercase tracking-[0.2em] text-slate-400">{item.label}</p>
                    <p className="text-base font-medium text-slate-100">{item.value}</p>
                  </div>
                ),
              )}
            </div>
          </div>
        </header>

        <section className="grid gap-8 lg:grid-cols-3" id="career">
          <div className="panel relative col-span-2 rounded-3xl border border-white/5 p-8">
            <div className="flex items-center justify-between">
              <p className="section-heading">Career</p>
              <span className="badge">Rails · React · FastAPI</span>
            </div>
            <div className="mt-6 flex flex-col gap-6">
              {experience.map((role) => (
                <div
                  key={role.title}
                  className="rounded-2xl border border-white/10 bg-white/5 p-5 shadow-[0_12px_40px_rgba(0,0,0,0.28)]"
                >
                  <div className="flex flex-wrap items-center gap-3 text-sm text-slate-400">
                    <span className="badge">{role.period}</span>
                    <span className="text-slate-500">{role.location}</span>
                  </div>
                  <a
                    className="mt-3 inline-flex items-center gap-2 text-lg font-semibold text-slate-50 hover:text-cyan-100"
                    href={role.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {role.title}
                    <span className="text-sm text-slate-400">↗</span>
                  </a>
                  <p className="mt-2 text-slate-300">{role.summary}</p>
                  <div className="mt-3 flex flex-wrap gap-2 text-xs uppercase tracking-[0.15em] text-slate-400">
                    {role.stack.map((tech) => (
                      <span key={tech} className="badge bg-white/5 text-xs text-slate-200">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="panel relative rounded-3xl border border-white/5 p-7">
            <div className="flex items-center justify-between">
              <p className="section-heading">Quick Links</p>
              <span className="badge">Always up to chat</span>
            </div>
            <div className="mt-6 flex flex-col gap-3">
              {socials.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="flex items-center justify-between rounded-xl border border-white/5 bg-white/5 px-4 py-3 text-slate-100 transition hover:border-cyan-300/40 hover:text-cyan-50"
                  target={item.label === "Email" ? "_self" : "_blank"}
                  rel="noreferrer"
                >
                  <span className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-gradient-to-r from-purple-400 to-cyan-400 shadow-[0_0_0_4px_rgba(124,58,237,0.15)]" />
                    {item.label}
                  </span>
                  <span className="text-sm text-slate-400">↗</span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="grid gap-8 lg:grid-cols-3">
          <div className="panel relative col-span-2 rounded-3xl border border-white/5 p-8">
            <div className="flex items-center justify-between">
              <p className="section-heading">Projects</p>
              <span className="badge">Selected builds</span>
            </div>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {projects.map((project) => (
                <div
                  key={project.name}
                  className="group rounded-2xl border border-white/10 bg-white/5 p-5 transition hover:-translate-y-1 hover:border-cyan-300/50 hover:bg-white/10"
                >
                  <div className="flex items-center justify-between text-sm text-slate-400">
                    <span className="badge bg-white/5 text-xs text-slate-200">{project.year}</span>
                    <span className="opacity-70">↗</span>
                  </div>
                  <a
                    className="mt-3 block text-lg font-semibold text-slate-50 group-hover:text-cyan-50"
                    href={project.link}
                  >
                    {project.name}
                  </a>
                  <p className="mt-2 text-slate-300">{project.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="panel relative rounded-3xl border border-white/5 p-8">
            <div className="flex items-center justify-between">
              <p className="section-heading">Latest posts</p>
              <span className="badge">Console log</span>
            </div>
            <div className="mt-6 flex flex-col gap-4">
              {posts.map((post) => (
                <a
                  key={post.title}
                  href={post.link}
                  className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 transition hover:border-purple-300/40 hover:bg-white/10"
                >
                  <div className="flex items-center justify-between text-sm text-slate-400">
                    <span>{post.date}</span>
                    <span className="text-xs uppercase tracking-[0.2em] text-slate-500">{post.tags.join(" · ")}</span>
                  </div>
                  <p className="mt-2 text-base font-semibold text-slate-50">{post.title}</p>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="grid gap-8 lg:grid-cols-3" id="photos">
          <div className="panel rounded-3xl border border-white/5 p-8">
            <div className="flex items-center justify-between">
              <p className="section-heading">Latest photos</p>
              <span className="badge">Film & city</span>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {photos.map((photo) => (
                <div
                  key={photo.title}
                  className={`relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br ${photo.palette} p-4 shadow-[0_20px_60px_rgba(0,0,0,0.35)]`}
                >
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.08),transparent_35%)]" />
                  <div className="relative flex h-28 flex-col justify-between text-slate-50">
                    <span className="text-xs uppercase tracking-[0.2em] text-slate-200">Snapshot</span>
                    <p className="text-lg font-semibold drop-shadow">{photo.title}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="panel rounded-3xl border border-white/5 p-8 lg:col-span-2" id="contact">
            <div className="flex items-center justify-between">
              <p className="section-heading">Socials</p>
              <span className="badge">Let&apos;s build</span>
            </div>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <p className="text-sm text-slate-400">Status</p>
                <p className="mt-2 text-xl font-semibold text-slate-50">Open to select freelance and product collaborations.</p>
                <p className="mt-2 text-slate-300">Prefer projects with clear user outcomes, measurable success, and thoughtful docs.</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <p className="text-sm text-slate-400">Ping</p>
                <p className="mt-2 text-lg text-slate-100">hello@alexpy.com</p>
                <p className="text-sm text-slate-400">Timezone: JST (flexible)</p>
                <div className="mt-4 flex flex-wrap gap-2 text-sm text-slate-200">
                  {socials.map((item) => (
                    <a
                      key={item.label}
                      className="link-underline"
                      href={item.href}
                      target={item.label === "Email" ? "_self" : "_blank"}
                      rel="noreferrer"
                    >
                      {item.label}
                      <span className="text-slate-500">↗</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
