import { Github, Linkedin, Mail, Globe, ExternalLink, BookOpen, Star, Code2 } from "lucide-react";

const profile = {
  name: "Samuel Matthew Koesnadi",
  tagline: "Machine Learning • AI Agents • MLOps • On‑device AI",
  location: "Jakarta, Indonesia",
  links: {
    github: "https://github.com/samkoesnadi",
    medium: "https://medium.com/@samuel.koesnadi",
    linkedin: "https://www.linkedin.com/in/samkoesnadi/",
    email: "mailto:hello@samkoesnadi.com",
    website: "https://samkoesnadi.github.io",
  },
  focusAreas: [
    "AI agents",
    "LLMs & Vision",
    "Generative models",
    "Reinforcement learning",
    "MLOps & Cloud",
    "On‑device intelligence",
  ],
  skills: {
    ml: [
      "Transformers",
      "RL (DDPG)",
      "Normalizing Flows",
      "Vision",
      "Speech/Audio",
      "Evaluation & Benchmarks",
    ],
    engineering: ["Python", "TensorFlow", "PyTorch", "CUDA basics", "API design", "CI/CD"],
    mlops: [
      "Containers",
      "Model serving",
      "Monitoring",
      "Experiment tracking",
      "Data pipelines",
      "Cloud deploy",
    ],
    product: ["Technical writing", "Rapid prototyping", "Mobile (Flutter)", "UX for AI"],
  },
  projects: [
    {
      name: "DDPG‑tf2",
      blurb:
        "Deep Deterministic Policy Gradient in TensorFlow 2 with classic control examples and training utilities.",
      links: [{ href: "https://github.com/samkoesnadi/DDPG-tf2", label: "GitHub" }],
      stack: ["TensorFlow 2", "Gym", "RL"],
    },
    {
      name: "GLOW‑tf2",
      blurb:
        "Normalizing‑flow generative model (GLOW) with sampling and checkpoints implemented in TF2.",
      links: [{ href: "https://github.com/samkoesnadi/GLOW-tf2", label: "GitHub" }],
      stack: ["TF2", "Generative", "Flows"],
    },
    {
      name: "image2source‑tf2",
      blurb:
        "From UI screenshot to HTML/CSS using an EfficientNet encoder and Transformer decoder.",
      links: [{ href: "https://github.com/samkoesnadi/image2source-tf2", label: "GitHub" }],
      stack: ["EfficientNet", "Transformer", "Vision"],
    },
    {
      name: "Pali‑AI (Mobile)",
      blurb:
        "Offline AI chat app (Flutter) with image input powered by lightweight vision‑language models.",
      links: [{ href: "https://github.com/samkoesnadi/pali-ai", label: "GitHub" }],
      stack: ["Flutter", "On‑device", "VLM"],
    },
  ],
  writing: [
    {
      title: "Current state of voice cloning and how you can implement it yourself",
      href: "https://medium.com/@samuel.koesnadi",
      where: "ML6team / Medium",
    },
  ],
};

function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-balance text-2xl font-semibold tracking-tight text-gray-900 dark:text-gray-100">
          {title}
        </h2>
        <div className="mt-4 text-gray-700 dark:text-gray-300">{children}</div>
      </div>
    </section>
  );
}

function Chip({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-full border border-gray-200 bg-white/60 px-3 py-1 text-xs font-medium text-gray-700 shadow-sm backdrop-blur dark:border-white/10 dark:bg-white/5 dark:text-gray-200">
      {children}
    </span>
  );
}

function Card({ children }: { children: React.ReactNode }) {
  return (
    <div className="group relative h-full rounded-xl border border-gray-200 bg-white/70 p-5 shadow-sm transition hover:shadow-md backdrop-blur dark:border-white/10 dark:bg-white/5">
      {children}
    </div>
  );
}

export default function HomePage() {
  return (
    <main className="min-h-dvh bg-gradient-to-b from-white to-gray-50 text-gray-900 dark:from-gray-950 dark:to-black dark:text-gray-50">
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-1/2 top-[-10%] aspect-[4/3] w-[60rem] -translate-x-1/2 rounded-[100%] bg-[radial-gradient(closest-side,theme(colors.blue.400/.25),transparent)] blur-3xl" />
        <div className="absolute left-[10%] top-[30%] aspect-square w-[32rem] rounded-full bg-[radial-gradient(closest-side,theme(colors.fuchsia.500/.15),transparent)] blur-3xl" />
        <div className="absolute right-[5%] top-[55%] aspect-square w-[24rem] rounded-full bg-[radial-gradient(closest-side,theme(colors.emerald.400/.15),transparent)] blur-3xl" />
      </div>

      <header className="sticky top-0 z-10 border-b border-transparent bg-gradient-to-b from-white/70 to-white/0 backdrop-blur dark:from-black/40">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="size-8 rounded-lg bg-gradient-to-br from-blue-500 via-fuchsia-500 to-emerald-400" />
              <span className="text-sm font-semibold tracking-tight text-gray-900 dark:text-gray-100">
                {profile.name}
              </span>
            </div>
            <nav className="flex items-center gap-2 text-sm">
              <a
                className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-gray-600 transition hover:bg-gray-100 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-white/10 dark:hover:text-white"
                href="#projects"
              >
                <Code2 className="size-4" /> Projects
              </a>
              <a
                className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-gray-600 transition hover:bg-gray-100 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-white/10 dark:hover:text-white"
                href="#writing"
              >
                <BookOpen className="size-4" /> Writing
              </a>
              <a
                className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-gray-600 transition hover:bg-gray-100 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-white/10 dark:hover:text-white"
                href="#contact"
              >
                <Mail className="size-4" /> Contact
              </a>
            </nav>
          </div>
        </div>
      </header>

      <section className="relative">
        <div className="mx-auto max-w-6xl px-4 pb-8 pt-14 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 md:grid-cols-12">
            <div className="md:col-span-7">
              <h1 className="text-pretty text-4xl font-bold leading-tight tracking-tight text-gray-900 dark:text-gray-50 sm:text-5xl">
                {profile.name}
              </h1>
              <p className="mt-3 text-pretty text-lg text-gray-700 dark:text-gray-300">
                {profile.tagline}
              </p>
              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">{profile.location}</p>

              <div className="mt-6 flex flex-wrap items-center gap-2">
                <a
                  href={profile.links.github}
                  className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white/70 px-3 py-2 text-sm font-medium text-gray-800 shadow-sm transition hover:bg-gray-50 dark:border-white/10 dark:bg-white/5 dark:text-gray-100 dark:hover:bg-white/10"
                >
                  <Github className="size-4" /> GitHub
                </a>
                <a
                  href={profile.links.linkedin}
                  className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white/70 px-3 py-2 text-sm font-medium text-gray-800 shadow-sm transition hover:bg-gray-50 dark:border-white/10 dark:bg-white/5 dark:text-gray-100 dark:hover:bg-white/10"
                >
                  <Linkedin className="size-4" /> LinkedIn
                </a>
                <a
                  href={profile.links.medium}
                  className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white/70 px-3 py-2 text-sm font-medium text-gray-800 shadow-sm transition hover:bg-gray-50 dark:border-white/10 dark:bg-white/5 dark:text-gray-100 dark:hover:bg-white/10"
                >
                  <BookOpen className="size-4" /> Medium
                </a>
                <a
                  href={profile.links.website}
                  className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white/70 px-3 py-2 text-sm font-medium text-gray-800 shadow-sm transition hover:bg-gray-50 dark:border-white/10 dark:bg-white/5 dark:text-gray-100 dark:hover:bg-white/10"
                >
                  <Globe className="size-4" /> Website
                </a>
                <a
                  href={profile.links.email}
                  className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-fuchsia-600 px-3 py-2 text-sm font-semibold text-white shadow-sm transition hover:brightness-110"
                >
                  <Mail className="size-4" /> Email
                </a>
              </div>

              <div className="mt-8 flex flex-wrap gap-2">
                {profile.focusAreas.map((f) => (
                  <Chip key={f}>{f}</Chip>
                ))}
              </div>
            </div>

            <div className="md:col-span-5">
              <div className="relative mx-auto aspect-square max-w-sm overflow-hidden rounded-2xl border border-gray-200 bg-white/70 shadow-sm dark:border-white/10 dark:bg-white/5">
                <div className="absolute inset-0 bg-[conic-gradient(at_50%_50%,theme(colors.blue.500/.25),theme(colors.fuchsia.500/.25),theme(colors.emerald.400/.25),theme(colors.blue.500/.25))]" />
                <div className="absolute inset-6 rounded-xl bg-white/60 backdrop-blur-sm dark:bg-white/5" />
                <div className="absolute inset-0 grid place-items-center">
                  <div className="text-center">
                    <div className="mx-auto mb-4 size-24 rounded-xl bg-gradient-to-br from-blue-500 via-fuchsia-500 to-emerald-400 shadow" />
                    <p className="text-sm text-gray-600 dark:text-gray-300">Procedural avatar</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      No external assets used
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Section id="skills" title="Skills">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card>
            <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100">
              Machine Learning
            </h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {profile.skills.ml.map((s) => (
                <Chip key={s}>{s}</Chip>
              ))}
            </div>
          </Card>
          <Card>
            <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100">Engineering</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {profile.skills.engineering.map((s) => (
                <Chip key={s}>{s}</Chip>
              ))}
            </div>
          </Card>
          <Card>
            <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100">MLOps</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {profile.skills.mlops.map((s) => (
                <Chip key={s}>{s}</Chip>
              ))}
            </div>
          </Card>
          <Card>
            <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100">Product</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {profile.skills.product.map((s) => (
                <Chip key={s}>{s}</Chip>
              ))}
            </div>
          </Card>
        </div>
      </Section>

      <Section id="projects" title="Featured Projects">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {profile.projects.map((p) => (
            <Card key={p.name}>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-base font-semibold text-gray-900 dark:text-gray-100">
                    {p.name}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-gray-700 dark:text-gray-300">
                    {p.blurb}
                  </p>
                </div>
                <Star className="size-5 text-blue-500/80" />
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {p.stack.map((s) => (
                  <Chip key={s}>{s}</Chip>
                ))}
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {p.links.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    className="inline-flex items-center gap-1 rounded-lg border border-gray-200 bg-white/70 px-3 py-1.5 text-xs font-medium text-gray-800 shadow-sm transition hover:bg-gray-50 dark:border-white/10 dark:bg-white/5 dark:text-gray-100 dark:hover:bg-white/10"
                  >
                    <Github className="size-3.5" /> {l.label} <ExternalLink className="size-3.5" />
                  </a>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </Section>

      <Section id="writing" title="Writing">
        <div className="grid gap-5 sm:grid-cols-2">
          {profile.writing.map((w) => (
            <Card key={w.href}>
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-base font-semibold text-gray-900 dark:text-gray-100">
                    {w.title}
                  </h3>
                  <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">{w.where}</p>
                </div>
                <BookOpen className="size-5 text-fuchsia-500/80" />
              </div>
              <div className="mt-4">
                <a
                  href={w.href}
                  className="inline-flex items-center gap-1 rounded-lg bg-gradient-to-r from-fuchsia-600 to-blue-600 px-3 py-1.5 text-xs font-semibold text-white shadow-sm transition hover:brightness-110"
                >
                  Read on Medium <ExternalLink className="size-3.5" />
                </a>
              </div>
            </Card>
          ))}
        </div>
        <div className="mt-4 text-sm">
          More at{" "}
          <a className="underline decoration-dotted underline-offset-4" href={profile.links.medium}>
            {profile.links.medium}
          </a>
        </div>
      </Section>

      <Section id="contact" title="Contact">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <Card>
            <div className="flex items-center gap-3">
              <Mail className="size-5 text-blue-500/80" />
              <div>
                <div className="text-sm font-semibold">Email</div>
                <a
                  className="text-sm text-blue-700 underline dark:text-blue-400"
                  href={profile.links.email}
                >
                  {profile.links.email.replace("mailto:", "")}
                </a>
              </div>
            </div>
          </Card>
          <Card>
            <div className="flex items-center gap-3">
              <Github className="size-5 text-gray-900/80 dark:text-gray-100/80" />
              <div>
                <div className="text-sm font-semibold">GitHub</div>
                <a
                  className="text-sm text-blue-700 underline dark:text-blue-400"
                  href={profile.links.github}
                >
                  {profile.links.github}
                </a>
              </div>
            </div>
          </Card>
          <Card>
            <div className="flex items-center gap-3">
              <Linkedin className="size-5 text-sky-600/80" />
              <div>
                <div className="text-sm font-semibold">LinkedIn</div>
                <a
                  className="text-sm text-blue-700 underline dark:text-blue-400"
                  href={profile.links.linkedin}
                >
                  {profile.links.linkedin}
                </a>
              </div>
            </div>
          </Card>
        </div>
      </Section>

      <footer className="mt-16 border-t border-gray-200/60 py-8 text-center text-xs text-gray-500 dark:border-white/10 dark:text-gray-400">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p>
            © {new Date().getFullYear()} — Built with Next.js. No external images; gradients and
            shapes are procedurally generated.
          </p>
        </div>
      </footer>
    </main>
  );
}
