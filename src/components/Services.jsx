import { useEffect, useRef, useState } from 'react';

const services = [
  {
    id: 1,
    title: "Workflow Automation & Integration",
    description: "",
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
  },
  {
    id: 2,
    title: "Lead & Client Management",
    description: "",
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
  },
  {
    id: 3,
    title: "Administrative & Business Support",
    description: "",
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582 4 8 4s8-1.79 8-4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
      </svg>
    ),
  },
];

export default function Services({ id = "services" }) {
  const rowRef = useRef(null);
  const [visible, setVisible] = useState(false);

  // Plays the fade-up once, the first time the row scrolls into view.
  useEffect(() => {
    const el = rowRef.current;
    if (!el) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id={id}
      className="relative overflow-hidden bg-body px-4 py-20 text-base-text transition-colors duration-300 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-14 inline-flex flex-col items-start">
          <span className="text-xs font-semibold uppercase tracking-widest text-muted-text">
            WHAT I DO
          </span>
          <h2 className="mt-1.5 text-xl font-bold tracking-tight text-base-text sm:text-2xl">
            Services I Offer
          </h2>
          <span
            aria-hidden="true"
            className="mt-1.5 h-0.5 w-10 rounded-full bg-primary"
          />
        </div>

        {/* Three items: stacked on phones, side by side from tablets up */}
        <div ref={rowRef} className="grid gap-4 md:grid-cols-3 md:gap-6">
          {services.map((service, index) => (
            <div
              key={service.id}
              style={{ transitionDelay: `${index * 120}ms` }}
              className={`transition-all duration-700 ease-out motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none ${
                visible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
              }`}
            >
              <div className="group h-full rounded-xl border border-black/15 bg-card/60 px-6 py-10 text-center transition-colors duration-200 hover:border-black/25 hover:bg-card dark:border-gray-medium/15 dark:hover:border-gray-medium/30 md:py-12">

                {/* Icon */}
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl border border-black/15 bg-card text-base-text transition-transform duration-200 group-hover:-translate-y-0.5 dark:border-gray-medium/15">
                  {service.icon}
                </div>

                {/* Title */}
                <h3 className="mt-6 text-lg font-bold leading-snug text-base-text">
                  {service.title}
                </h3>

                {service.description && (
                  <p className="mx-auto mt-3 max-w-xs text-sm leading-relaxed text-muted-text">
                    {service.description}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}