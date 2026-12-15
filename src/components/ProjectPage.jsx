import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { projects } from '../Data/projects.js';

const backLinkClass =
  "inline-flex items-center justify-center gap-2 rounded-full border border-black/25 bg-card/60 px-5 py-2.5 text-xs font-semibold text-base-text transition-colors hover:border-black hover:bg-black hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-base-text dark:border-gray-medium/25 dark:hover:border-white/35 dark:hover:bg-white/10 dark:hover:text-base-text";

function FadeIn({ children, className = "" }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
      } ${className}`}
    >
      {children}
    </div>
  );
}

function Callout({ icon, children, accent = false }) {
  return (
    <div
      className={`flex items-start gap-3.5 rounded-2xl border p-5 sm:p-6 ${
        accent
          ? 'border-black/25 bg-surface dark:border-gray-medium/40'
          : 'border-black/15 bg-card/60 dark:border-gray-medium/25'
      }`}
    >
      {icon && (
        <span className="mt-0.5 text-xl leading-none select-none" aria-hidden="true">
          {icon}
        </span>
      )}
      <div className="min-w-0 flex-1 text-base leading-relaxed text-base-text">
        {children}
      </div>
    </div>
  );
}

export default function ProjectPage() {
  const { slug } = useParams();
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return (
      <section className="min-h-svh bg-body px-4 pb-20 pt-36 text-center text-base-text sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold">Project not found</h1>
        <p className="mt-3 text-muted-text">That project doesn't exist or has moved.</p>
        <Link to="/#projects" className={`mt-8 ${backLinkClass}`}>
          <span aria-hidden="true">←</span> Back to projects
        </Link>
      </section>
    );
  }

  return (
    <section className="min-h-svh bg-body px-4 pb-24 pt-32 text-base-text transition-colors duration-300 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">

        {/* Back button */}
        <Link to="/#projects" className={backLinkClass}>
          <span aria-hidden="true">←</span> Back to projects
        </Link>

        {/* Header */}
        <FadeIn className="mt-8 space-y-3">
          <div className="inline-flex flex-col items-start">
            <span className="text-xs font-semibold uppercase tracking-widest text-base-text">
              {project.category}
            </span>
            <span
              aria-hidden="true"
              className="mt-1.5 h-0.5 w-10 rounded-full bg-primary"
            />
          </div>
          {project.title && (
            <h1 className="break-words text-2xl font-bold leading-tight text-base-text sm:text-3xl md:text-4xl">
              {project.title}
            </h1>
          )}
        </FadeIn>

        {/* Compact Video or Banner Preview */}
        
        {/* Top Banner Image */}
{project.image && (
  <FadeIn className="mt-6">
    <div className="overflow-hidden rounded-2xl border border-black/15 bg-card shadow-lg dark:border-gray-medium/30">
      <img
        src={project.image}
        alt={project.title || project.category}
        decoding="async"
        className="aspect-[21/9] max-h-[260px] w-full object-cover"
      />
    </div>
  </FadeIn>
)}

        {/* Before & After */}
        <div className="mt-8 space-y-4">
          {project.before && (
            <FadeIn>
              <Callout>
                <p className="font-bold text-base-text">Before automation</p>
                <p className="mt-1 text-muted-text">{project.before}</p>
              </Callout>
            </FadeIn>
          )}

          {project.after && (
            <FadeIn>
              <Callout accent>
                <p className="font-bold text-base-text">After automation</p>
                <p className="mt-1 text-base-text/90">{project.after}</p>
              </Callout>
            </FadeIn>
          )}
        </div>

        {/* What it does */}
        {project.whatItDoes?.length > 0 && (
          <FadeIn className="mt-10 space-y-3">
            <h2 className="text-lg font-bold tracking-tight text-base-text sm:text-xl">
              What happens automatically
            </h2>
            <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted-text sm:text-base">
              {project.whatItDoes.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </FadeIn>
        )}

        {/* Walkthrough Video */}
{project.video && (
  <FadeIn className="mt-6 space-y-2">
    <h2 className="text-lg font-bold tracking-tight text-base-text sm:text-xl">
      Walkthrough video
    </h2>
    <div className="overflow-hidden rounded-2xl border border-black/15 bg-card shadow-lg dark:border-gray-medium/30">
      <iframe
        src={project.video}
        title={`${project.title || project.category} walkthrough`}
        allow="autoplay; fullscreen"
        allowFullScreen
        className="aspect-video max-h-[360px] w-full border-0"
      />
    </div>
  </FadeIn>
)}

        {/* How it's built */}
        {(project.howItsBuilt || project.workflowImage || project.workflowImages?.length > 0) && (
          <FadeIn className="mt-10 space-y-4">
            <h2 className="text-lg font-bold tracking-tight text-base-text sm:text-xl">
              How it&apos;s built
            </h2>

            {/* Multiple workflow images (2-column grid on tablets/desktop, 1 column on phones) */}
            {project.workflowImages?.length > 0 && (
              <div className="grid gap-4 sm:grid-cols-2">
                {project.workflowImages.map((item, idx) => {
                  const src = typeof item === "string" ? item : item.src;
                  const caption = typeof item === "string" ? null : item.caption;

                  return (
                    <figure
                      key={idx}
                      className="overflow-hidden rounded-2xl border border-black/15 bg-card shadow-md dark:border-gray-medium/30"
                    >
                      <img
                        src={src}
                        alt={caption || `${project.title || project.category} step ${idx + 1}`}
                        loading="lazy"
                        className="aspect-video w-full object-contain bg-surface/50 p-2"
                      />
                      {caption && (
                        <figcaption className="border-t border-black/10 px-4 py-2.5 text-xs text-muted-text dark:border-gray-medium/20">
                          {caption}
                        </figcaption>
                      )}
                    </figure>
                  );
                })}
              </div>
            )}

            {/* Fallback for any project still using a single workflowImage */}
            {!project.workflowImages?.length && project.workflowImage && (
              <div className="overflow-hidden rounded-2xl border border-black/15 bg-card shadow-md dark:border-gray-medium/30">
                <img
                  src={project.workflowImage}
                  alt={`${project.title || project.category} workflow`}
                  loading="lazy"
                  className="max-h-[280px] w-full object-contain"
                />
              </div>
            )}

            {project.howItsBuilt && (
              <Callout>
                <p className="text-sm text-base-text sm:text-base">{project.howItsBuilt}</p>
              </Callout>
            )}
          </FadeIn>
        )}

        {/* Optional Live Link Button */}
        {project.liveLink && (
          <FadeIn className="mt-8">
            <a
              href={project.liveLink}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-black/25 bg-card/60 px-7 py-3.5 text-xs font-semibold uppercase tracking-wider text-base-text transition-colors hover:border-black hover:bg-black hover:text-white dark:border-gray-medium/25 dark:hover:border-white/35 dark:hover:bg-white/10 dark:hover:text-base-text sm:text-sm"
            >
              Open project <span aria-hidden="true">→</span>
            </a>
          </FadeIn>
        )}

      </div>
    </section>
  );
}