import React, { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getProject, projects } from '../data/projects';
import ProjectLinks from '../components/ProjectLinks';
import useReveal from '../lib/useReveal';

const BackLink = () => (
  <Link to="/#projects" className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink/50 hover:text-gold transition-colors">
    ← All projects
  </Link>
);

const Gallery = ({ images }) => {
  const [active, setActive] = useState(0);
  const current = images[active];
  const go = (step) => setActive((i) => (i + step + images.length) % images.length);

  return (
    <div>
      <div className="relative rounded-xl overflow-hidden border border-ink/10 bg-night-900">
        <a href={current.src} target="_blank" rel="noopener noreferrer" title="Open full size">
          <img key={current.src} src={current.src} alt={current.caption} className="w-full h-auto block animate-[fadeIn_.5s_ease]" />
        </a>
        {images.length > 1 && (
          <>
            <button onClick={() => go(-1)} aria-label="Previous screenshot"
              className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-night/80 text-ink hover:bg-gold hover:text-night transition-colors">‹</button>
            <button onClick={() => go(1)} aria-label="Next screenshot"
              className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-night/80 text-ink hover:bg-gold hover:text-night transition-colors">›</button>
          </>
        )}
      </div>
      <p className="font-mono text-[11px] text-ink/50 mt-3">
        {String(active + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')} · {current.caption}
      </p>
      {images.length > 1 && (
        <div className="flex gap-3 mt-4 overflow-x-auto pb-2">
          {images.map((img, i) => (
            <button key={img.src} onClick={() => setActive(i)} aria-label={img.caption}
              className={`shrink-0 w-28 md:w-36 rounded-md overflow-hidden border transition-all ${
                i === active ? 'border-gold' : 'border-transparent opacity-50 hover:opacity-100'}`}>
              <img src={img.src} alt="" className="w-full h-auto block" loading="lazy" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

const ProjectDetail = () => {
  const { slug } = useParams();
  const project = getProject(slug);
  const root = useRef(null);
  useReveal(root, [slug]);

  useEffect(() => {
    document.title = project ? `${project.name} | Dhruv Desai` : 'Project not found | Dhruv Desai';
  }, [project]);

  if (!project) {
    return (
      <main className="relative z-10 min-h-screen flex flex-col items-center justify-center gap-6 px-6 text-center">
        <h1 className="font-serif text-4xl">Lost in space.</h1>
        <p className="text-ink/60">That project doesn’t exist.</p>
        <BackLink />
      </main>
    );
  }

  const idx = projects.findIndex((p) => p.slug === slug);
  const next = projects[(idx + 1) % projects.length];

  return (
    <main ref={root} key={slug} className="relative z-10 px-6 md:px-10 pt-32 pb-16">
      <div className="max-w-6xl mx-auto">
        <BackLink />

        <header className="mt-10 mb-14">
          <p data-reveal className="eyebrow">{project.kind || (project.category === 'side' ? 'Data & research' : 'Project')}</p>
          <h1 data-reveal="0.06" className="font-serif font-light text-[clamp(2.6rem,7vw,6rem)] leading-[1] tracking-[-0.02em] mt-4">
            {project.name}
          </h1>
          <p data-reveal="0.12" className="mt-6 text-ink/70 text-lg max-w-3xl leading-relaxed">{project.description}</p>
          <div data-reveal="0.16" className="mt-6 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[11px] uppercase tracking-[0.16em] text-gold/80">
            {project.tags.map((t) => <span key={t}>{t}</span>)}
          </div>
          {(project.liveUrl || project.repoUrl) && (
            <div data-reveal="0.2" className="flex flex-wrap gap-3 mt-8">
              <ProjectLinks liveUrl={project.liveUrl} liveLabel={project.liveLabel} repoUrl={project.repoUrl} />
            </div>
          )}
        </header>

        {project.images.length > 0 && (
          <section data-reveal className="mb-20"><Gallery images={project.images} /></section>
        )}

        {project.stats && (
          <section className="mb-20 grid sm:grid-cols-2 lg:grid-cols-4 border-t border-ink/10">
            {project.stats.map((s, i) => (
              <div key={s.label} data-reveal={i * 0.06} className="py-7 sm:pr-6 border-b border-ink/10">
                <p className="font-serif font-light text-5xl text-gold">{s.value}</p>
                <p className="text-sm text-ink/60 mt-3 leading-relaxed">{s.label}</p>
              </div>
            ))}
          </section>
        )}

        <div className="grid lg:grid-cols-[1.6fr_1fr] gap-14">
          <div className="space-y-14">
            <section>
              <h2 data-reveal className="eyebrow mb-5">{project.results ? 'The brief' : 'Overview'}</h2>
              <div className="space-y-5 text-ink/75 leading-relaxed text-lg">
                {project.overview.map((para) => <p key={para} data-reveal>{para}</p>)}
              </div>
            </section>
            <section>
              <h2 data-reveal className="eyebrow mb-5">What I built</h2>
              <ul>
                {project.features.map((f) => (
                  <li key={f} data-reveal className="flex gap-4 py-4 border-t border-ink/10 text-ink/75 leading-relaxed">
                    <span className="text-gold mt-0.5 shrink-0">✦</span><span>{f}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <aside className="space-y-8 lg:pt-12">
            {project.results && (
              <div data-reveal className="border-t border-gold/40 pt-5">
                <h2 className="eyebrow mb-3">Results</h2>
                <ul className="space-y-3">
                  {project.results.map((r) => (
                    <li key={r} className="flex gap-3 text-ink/80 leading-relaxed">
                      <span className="text-gold shrink-0">→</span><span>{r}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <div data-reveal className="border-t border-ink/15 pt-5">
              <h2 className="eyebrow mb-3">My role</h2>
              <p className="text-ink/75 leading-relaxed">{project.role}</p>
            </div>
            {project.note && (
              <div data-reveal className="border-t border-ink/15 pt-5">
                <h2 className="eyebrow mb-3">Note</h2>
                <p className="text-ink/60 leading-relaxed">{project.note}</p>
              </div>
            )}
          </aside>
        </div>

        <Link to={`/projects/${next.slug}`} className="group block mt-28 pt-10 border-t border-ink/10">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink/50">Next project</p>
          <p className="font-serif font-light text-[clamp(2rem,5vw,4rem)] leading-tight mt-3 group-hover:text-gold transition-colors">
            {next.name} →
          </p>
        </Link>
      </div>
    </main>
  );
};

export default ProjectDetail;
