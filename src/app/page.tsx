import {
  ArrowDown,
  ArrowUpRight,
  Code2,
  GitFork,
  MessageCircle,
  MapPin,
} from "lucide-react";
import { Navbar } from "@/components/navbar";
import { ProjectCard } from "@/components/project-card";
import { SectionHeading } from "@/components/section-heading";
import { experiences, projects, skills } from "@/data/portfolio";
import { MagicBento } from "@/components/magic-bento";
import { ScrollAnimations } from "@/components/scroll-animations";
import Image from "next/image";
import PixelCard from "@/components/PixelCard";
import Ferrofluid from "@/components/Ferrofluid";

export default function Home() {
  return (
    <main id="home" className="overflow-hidden">
      <Navbar />
      <ScrollAnimations />

      <section className="relative isolate pt-16">
        <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
          <Ferrofluid
            colors={["#34d399", "#22d3ee", "#0f766e"]}
            speed={0.12}
            scale={1.8}
            turbulence={0.55}
            fluidity={0.18}
            rimWidth={0.16}
            sharpness={2.4}
            shimmer={0.45}
            glow={1.45}
            flowDirection="right"
            opacity={0.72}
            mouseInteraction={false}
            dpr={1}
            mixBlendMode="normal"
          />
        </div>

        <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-slate-950/95 via-slate-950/65 to-slate-950/20" />
        <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-transparent via-transparent to-slate-950" />

        <div className="relative z-10 mx-auto grid min-h-[calc(100svh-4rem)] max-w-6xl items-center gap-12 px-5 py-14 sm:px-6 sm:py-16 lg:grid-cols-[minmax(0,1fr)_390px] lg:gap-16 lg:px-8">
          <div data-hero className="max-w-2xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-300/20 bg-slate-950/55 px-3 py-1.5 text-xs text-emerald-200 backdrop-blur">
              <span className="size-1.5 rounded-full bg-emerald-300 shadow-[0_0_12px_rgba(110,231,183,0.9)]" />
              Open for collaboration and internship opportunities
            </div>

            <p className="mb-4 font-mono text-sm text-slate-400">
              Hello, I&apos;m <span className="text-emerald-300">Ahsan Rizaqu</span>
            </p>
            <h1 className="max-w-3xl text-5xl font-semibold leading-[1.03] tracking-[-0.045em] text-white sm:text-6xl lg:text-[4rem]">
              I build practical <span className="text-emerald-300">digital systems</span> for real-world work.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
              Management Informatics student, web developer, and mobile device
              technician based in Kediri. I turn real operational problems into
              clear, useful web applications.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-300 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:-translate-y-0.5 hover:bg-emerald-200"
              >
                Explore my work <ArrowDown size={16} />
              </a>
              <a
                href="https://github.com/ahsanrizaqu"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/[0.035] px-5 py-3 text-sm font-medium text-white transition hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/[0.06]"
              >
                <GitFork size={17} /> GitHub profile
              </a>
            </div>

            <div className="mt-8 flex flex-wrap gap-x-7 gap-y-3 text-sm text-slate-400">
              <span className="flex items-center gap-2">
                <MapPin size={15} className="text-emerald-300" /> Kediri, Indonesia
              </span>
              <span className="flex items-center gap-2">
                <Code2 size={15} className="text-sky-300" /> Laravel · Next.js · MySQL
              </span>
            </div>
          </div>

          <div data-hero className="relative mx-auto w-full max-w-[390px] lg:ml-auto">
            <div className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-emerald-400/10 blur-3xl" />

            <PixelCard
              variant="default"
              gap={8}
              speed={24}
              colors="#6ee7b7,#67e8f9"
              className="w-full"
            >
              <div className="pixel-card-content">
                <Image
                  src="/images/ahsan-profil.webp"
                  alt="Ahsan Rizaqu di kawasan pegunungan"
                  fill
                  priority
                  sizes="(max-width: 640px) 88vw, (max-width: 1024px) 420px, 390px"
                  className="pixel-card-photo object-cover object-[50%_62%]"
                />
                <div className="pixel-card-shade" />
              </div>
            </PixelCard>

            <div className="absolute -bottom-5 left-5 right-5 z-30 flex items-center justify-between rounded-2xl border border-white/10 bg-slate-950/80 px-4 py-3 shadow-2xl shadow-black/30 backdrop-blur-xl">
              <div>
                <p className="text-sm font-semibold text-white">Ahsan Rizaqu</p>
                <p className="mt-0.5 text-xs text-slate-400">Web Developer · Kediri</p>
              </div>
              <span className="size-2.5 rounded-full bg-emerald-300 shadow-[0_0_14px_rgba(110,231,183,0.9)]" />
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="scroll-mt-24 border-t border-white/5 py-16 sm:py-28">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-6 lg:grid-cols-[0.7fr_1.3fr] lg:px-8">
          <div data-reveal>
            <SectionHeading eyebrow="01 / About" title="Technology grounded in real operations." />
          </div>

          <div data-reveal className="space-y-6 text-base leading-8 text-slate-300 sm:text-lg">
            <p>
              I am a Management Informatics student at Politeknik Negeri Malang
              PSDKU Kediri. My interests include web development, information
              systems, databases, and the way technology can simplify everyday
              business processes.
            </p>
            <p>
              Outside campus, I work directly in PANAMACELL&apos;s service and store
              operations. That experience shapes how I develop software: features
              should not only look good, but must also match the workflow of the
              people who use them.
            </p>
            <div className="grid gap-4 pt-3 sm:grid-cols-3">
              {[
                ["Focus", "Web systems"],
                ["Approach", "Practical & iterative"],
                ["Location", "Kediri, Indonesia"],
              ].map(([label, value]) => (
                <div key={label} className="rounded-2xl border border-white/10 bg-white/[0.025] p-5">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-slate-600">{label}</p>
                  <p className="mt-2 text-sm font-medium text-slate-200">{value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="skills" className="scroll-mt-24 bg-white/[0.015] py-16 sm:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div data-reveal>
            <SectionHeading
              eyebrow="02 / Skills"
              title="A growing technical toolkit."
              description="I prioritize tools that help me ship maintainable applications and understand the full workflow behind them."
            />
          </div>
          <div data-reveal className="mt-12">
            <MagicBento
              skills={skills}
              glowColor="52, 211, 153"
              particleCount={8}
              enableStars
              enableSpotlight
              enableTilt
              clickEffect
            />
          </div>
        </div>
      </section>

      <section id="projects" className="scroll-mt-24 py-16 sm:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div data-reveal>
            <SectionHeading
              eyebrow="03 / Selected Work"
              title="Projects shaped by actual problems."
              description="Selected systems and academic work that show how I translate requirements into working software."
            />
          </div>
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {projects.map((project, index) => (
              <div data-reveal key={project.title} className={index === 0 ? "lg:col-span-2" : ""}>
                <ProjectCard project={project} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="experience" className="scroll-mt-24 border-y border-white/5 bg-white/[0.015] py-16 sm:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div data-reveal>
            <SectionHeading
              eyebrow="04 / Experience"
              title="Learning in class and in the field."
            />
          </div>
          <div className="mt-12 border-l border-white/10 pl-6 sm:pl-9">
            {experiences.map((experience) => (
              <article data-reveal key={`${experience.company}-${experience.role}`} className="relative pb-12 last:pb-0">
                <span className="absolute -left-[1.91rem] top-1 size-3 rounded-full border-2 border-slate-950 bg-emerald-300 sm:-left-[2.66rem]" />
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                  <div>
                    <h3 className="text-xl font-semibold text-white">{experience.role}</h3>
                    <p className="mt-1 text-sm text-emerald-300">{experience.company}</p>
                  </div>
                  <span className="font-mono text-xs text-slate-500">{experience.period}</span>
                </div>
                <p className="mt-4 max-w-3xl leading-7 text-slate-400">{experience.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="scroll-mt-24 py-16 sm:py-32">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div data-reveal className="relative overflow-hidden rounded-[2rem] border border-emerald-300/15 bg-gradient-to-br from-emerald-300/10 via-slate-900/80 to-sky-300/10 p-7 sm:p-12 lg:p-16">
            <div className="absolute -right-20 -top-20 size-64 rounded-full border border-white/10" />
            <div className="relative max-w-3xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-emerald-300">05 / Contact</p>
              <h2 className="mt-5 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                Let&apos;s build something useful.
              </h2>
              <p className="mt-5 max-w-2xl leading-8 text-slate-400">
                I am open to project discussions, collaboration, internships, and
                opportunities to learn through real development work.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a
                  href="https://wa.me/6281804077748"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-100"
                >
                  <MessageCircle size={17} /> Contact via WhatsApp
                </a>
                <a
                  href="https://github.com/ahsanrizaqu"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-3 text-sm font-medium text-white transition hover:bg-white/[0.08]"
                >
                  View GitHub <ArrowUpRight size={16} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/5 py-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 text-sm text-slate-600 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>© 2026 Ahsan Rizaqu. Built with Next.js.</p>
          <a href="#home" className="transition hover:text-slate-300">Back to top ↑</a>
        </div>
      </footer>
    </main>
  );
}
