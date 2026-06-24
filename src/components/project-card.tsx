import { ArrowUpRight, CheckCircle2 } from "lucide-react";

type ProjectCardProps = {
  project: {
    title: string;
    type: string;
    status: string;
    description: string;
    technologies: string[];
    highlights: string[];
    accent: string;
    codeUrl: string;
    demoUrl: string;
  };
};

export function ProjectCard({ project }: ProjectCardProps) {
  const destination = project.demoUrl || project.codeUrl;

  return (
    <article className="card-glow overflow-hidden rounded-3xl border border-white/10 bg-slate-900/70 shadow-2xl shadow-black/10 transition duration-300 hover:-translate-y-1 hover:border-emerald-300/20 hover:shadow-emerald-950/20">
      <div
        className={`relative min-h-48 overflow-hidden border-b border-white/10 bg-gradient-to-br ${project.accent} p-7`}
      >
        <div className="absolute -right-10 -top-10 size-44 rounded-full border border-white/10 bg-white/[0.03]" />
        <div className="absolute -bottom-14 right-16 size-32 rounded-full border border-white/10 bg-white/[0.02]" />
        <div className="relative flex h-full flex-col justify-between gap-10">
          <div className="flex items-center justify-between gap-4">
            <span className="rounded-full border border-white/10 bg-black/15 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-slate-300">
              {project.type}
            </span>
            <span className="text-xs text-slate-400">{project.status}</span>
          </div>
          <div>
            <p className="font-mono text-xs text-slate-500">FEATURED PROJECT</p>
            <h3 className="mt-2 text-2xl font-semibold tracking-tight text-white">
              {project.title}
            </h3>
          </div>
        </div>
      </div>

      <div className="p-7">
        <p className="leading-7 text-slate-400">{project.description}</p>

        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {project.highlights.map((item) => (
            <li key={item} className="flex items-start gap-2 text-sm text-slate-300">
              <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-300" />
              {item}
            </li>
          ))}
        </ul>

        <div className="mt-7 flex flex-wrap gap-2">
          {project.technologies.map((technology) => (
            <span
              key={technology}
              className="rounded-lg border border-white/10 bg-white/[0.035] px-2.5 py-1.5 font-mono text-[11px] text-slate-400"
            >
              {technology}
            </span>
          ))}
        </div>

        {destination ? (
          <a
            href={destination}
            target="_blank"
            rel="noreferrer"
            className="mt-7 inline-flex items-center gap-2 text-sm font-medium text-emerald-300 transition hover:text-emerald-200"
          >
            View project <ArrowUpRight size={16} />
          </a>
        ) : (
          <p className="mt-7 text-xs text-slate-500">
            Case study link will be added after publication.
          </p>
        )}
      </div>
    </article>
  );
}
