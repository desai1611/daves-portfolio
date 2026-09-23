import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getProject } from '../data/projects';
import ProjectLinks from '../components/ProjectLinks';

const BackLink = () => (
  <Link
    to="/#projects"
    className="font-space text-xs uppercase tracking-widest text-brand-green hover:text-white transition-colors"
  >
    ← Back to projects
  </Link>
);

const Gallery = ({ images }) => {
  const [active, setActive] = useState(0);
  const current = images[active];
  const go = (step) => setActive((i) => (i + step + images.length) % images.length);

  return (
    <div>
      <div className="relative rounded-2xl overflow-hidden border border-brand-green/20 bg-brand-near-black">
        <a href={current.src} target="_blank" rel="noopener noreferrer" title="Open full size">
          <img src={current.src} alt={current.caption} className="w-full h-auto block" />
        </a>
        {images.length > 1 && (
          <>
            <button
              onClick={() => go(-1)}
              aria-label="Previous screenshot"
              className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/70 text-white hover:bg-brand-green transition-colors"
            >
              ‹
            </button>
            <button
              onClick={() => go(1)}
              aria-label="Next screenshot"
              className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/70 text-white hover:bg-brand-green transition-colors"
            >
              ›
            </button>
          </>
        )}
      </div>
      <p className="text-brand-gray/60 text-xs mt-3 font-mono">
        {active + 1} / {images.length} · {current.caption}
      </p>

      {images.length > 1 && (
        <div className="flex gap-3 mt-4 overflow-x-auto pb-2">
          {images.map((img, i) => (
            <button
              key={img.src}
              onClick={() => setActive(i)}
              aria-label={img.caption}
              className={`shrink-0 w-28 md:w-36 rounded-lg overflow-hidden border-2 transition-colors ${
                i === active ? 'border-brand-green' : 'border-transparent opacity-60 hover:opacity-100'
              }`}
            >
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

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = project
      ? `${project.name} | Dhruv Desai`
      : 'Project not found | Dhruv Desai';
  }, [project]);

  if (!project) {
    return (
      <main className="relative min-h-screen flex flex-col items-center justify-center gap-6 px-6 text-center">
        <h1 className="font-space text-3xl font-bold">Project not found</h1>
        <BackLink />
      </main>
    );
  }

  return (
    <main className="relative min-h-screen py-16 md:py-24 px-6 md:px-12">
      <div className="max-w-5xl mx-auto">
        <BackLink />

        {/* Header */}
        <header className="mt-8 mb-12">
          <p className="font-space text-brand-green text-xs uppercase tracking-widest mb-2 font-bold">
            {project.category === 'side' ? 'Side Project' : 'Project'}
          </p>
          <h1 className="font-space text-3xl md:text-5xl font-bold text-white tracking-tight">
            {project.name}
          </h1>
          <div className="h-1 bg-brand-green w-12 mt-4 rounded-full"></div>

          <div className="flex flex-wrap gap-2 mt-6">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="text-[10px] font-mono text-brand-green bg-brand-green/5 px-2.5 py-1 rounded-md border border-brand-green/10"
              >
                {tag}
              </span>
            ))}
          </div>

          {(project.liveUrl || project.repoUrl) && (
            <div className="flex flex-wrap gap-3 mt-6">
              <ProjectLinks liveUrl={project.liveUrl} liveLabel={project.liveLabel} repoUrl={project.repoUrl} />
            </div>
          )}
        </header>

        {/* Screenshots */}
        {project.images.length > 0 && (
          <section className="mb-14">
            <Gallery images={project.images} />
          </section>
        )}

        {/* Key numbers */}
        {project.stats && (
          <section className="mb-14 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {project.stats.map((stat) => (
              <div
                key={stat.label}
                className="bg-brand-near-black border border-brand-green/20 rounded-2xl p-6"
              >
                <p className="font-space text-3xl md:text-4xl font-bold text-brand-green">{stat.value}</p>
                <p className="text-brand-gray/70 text-sm mt-2 font-light">{stat.label}</p>
              </div>
            ))}
          </section>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Overview + features */}
          <div className="lg:col-span-2 space-y-10">
            <section>
              <h2 className="font-space text-xl font-bold text-white mb-4">Overview</h2>
              <div className="space-y-4 text-brand-gray/80 leading-relaxed font-light">
                {project.overview.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>
            </section>

            <section>
              <h2 className="font-space text-xl font-bold text-white mb-4">Key Features</h2>
              <ul className="space-y-3">
                {project.features.map((feature) => (
                  <li key={feature} className="flex gap-3 text-brand-gray/80 font-light leading-relaxed">
                    <span className="text-brand-green mt-1 shrink-0">▹</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Sidebar */}
          <aside className="space-y-6">
            <div className="bg-brand-near-black border border-brand-green/20 rounded-2xl p-6">
              <h2 className="font-space text-xs uppercase tracking-widest text-brand-green font-bold mb-3">
                My Role
              </h2>
              <p className="text-brand-gray/80 text-sm leading-relaxed font-light">{project.role}</p>
            </div>
            {project.note && (
              <div className="bg-brand-near-black border border-brand-green/20 rounded-2xl p-6">
                <h2 className="font-space text-xs uppercase tracking-widest text-brand-green font-bold mb-3">
                  Note
                </h2>
                <p className="text-brand-gray/80 text-sm leading-relaxed font-light">{project.note}</p>
              </div>
            )}
          </aside>
        </div>

        <div className="mt-16">
          <BackLink />
        </div>
      </div>
    </main>
  );
};

export default ProjectDetail;
