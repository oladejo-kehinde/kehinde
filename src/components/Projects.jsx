import { Link } from 'react-router-dom';
import { projects } from '../Data/projects';

export default function Projects({ id = "projects" }) {
    return (
        <section
            id={id}
            className="relative overflow-hidden bg-body px-4 py-20 text-base-text transition-colors duration-300 sm:px-6 lg:px-8"
        >
            <div className="mx-auto max-w-7xl">

                {/* Header matching the clean underline style */}
                <div className="mb-14 inline-flex flex-col items-start">
                    <h2 className="text-xl font-bold tracking-tight text-base-text sm:text-2xl">
                        Featured Projects
                    </h2>
                    <span
                        aria-hidden="true"
                        className="mt-1.5 h-0.5 w-10 rounded-full bg-primary"
                    />
                </div>

                {/* Card grid: 1 column on phones, 2 on tablets, 3 on desktops */}
                <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                    {projects.map((project) => (
                        <article
                            key={project.id}
                            className="group flex flex-col overflow-hidden rounded-xl border border-black/15 bg-card/60 transition-all duration-200 hover:-translate-y-0.5 hover:border-black/25 hover:bg-card dark:border-gray-medium/15 dark:hover:border-gray-medium/30"
                        >
                            {/* Framed image area separated from the text */}
                            <div className="border-b border-black/10 bg-surface/60 p-3 dark:border-gray-medium/15 dark:bg-surface/40">
                                <div className="aspect-video w-full overflow-hidden rounded-lg bg-card">
                                    {project.image && (
                                        <img
                                            src={project.image}
                                            alt={project.title}
                                            loading="lazy"
                                            decoding="async"
                                            className="h-full w-full object-cover"
                                        />
                                    )}
                                </div>
                            </div>

                            {/* Text area with clear breathing room */}
                            <div className="flex flex-1 flex-col px-6 pb-6 pt-5">
                                <p className="text-xs font-medium uppercase tracking-wider text-white">
                                    {project.category}
                                </p>
                                <h3 className="mt-2 text-lg font-bold text-base-text">
                                    {project.title}
                                </h3>
                                <p className="mt-2.5 text-sm leading-relaxed text-muted-text">
                                    {project.description}
                                </p>

                                <div className="mt-auto pt-6">
                                    <Link
                                        to={`/projects/${project.slug}`}
                                        className="inline-flex items-center gap-2 rounded-full border border-black/25 bg-card/60 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-base-text transition-colors hover:border-black/35 hover:bg-black/10 hover:text-base-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-base-text dark:border-gray-medium/25 dark:hover:border-white/35 dark:hover:bg-white/10 dark:hover:text-base-text"
                                    >
                                        View More
                                    </Link>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>

            </div>
        </section>
    );
}