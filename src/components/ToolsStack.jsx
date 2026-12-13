// ToolsStack.jsx
import React from "react";

const ICON_SIZE = "h-6 w-6 sm:h-8 sm:w-8";

const tools = [
  {
    name: "Make.com",
    category: "Workflow Automation",
    iconBg: "bg-[#6d28d9]",
    isCore: true,
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`${ICON_SIZE} text-white`}>
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
      </svg>
    ),
  },
  {
    name: "n8n",
    category: "AI & Workflow Integration",
    iconBg: "bg-[#ea4b71]",
    isCore: true,
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`${ICON_SIZE} text-white`}>
        <circle cx="5" cy="12" r="2.5" />
        <circle cx="19" cy="6" r="2.5" />
        <circle cx="19" cy="18" r="2.5" />
        <path d="M7.5 12h4l3-6h2" />
        <path d="M11.5 12l3 6h2" />
      </svg>
    ),
  },
  {
    name: "Airtable",
    category: "Database & CRM",
    iconBg: "bg-[#18bfff]",
    isCore: true,
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`${ICON_SIZE} text-white`}>
        <ellipse cx="12" cy="5" rx="9" ry="3" />
        <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
        <path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3" />
      </svg>
    ),
  },
  {
    name: "APIs & Webhooks",
    category: "Custom Connectivity",
    iconBg: "bg-[#31ccbf]",
    isCore: false,
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`${ICON_SIZE} text-slate-900`}>
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
        <line x1="14" y1="4" x2="10" y2="20" />
      </svg>
    ),
  },
  {
    name: "AI & LLMs",
    category: "Intelligent Agents & Prompts",
    iconBg: "bg-[#10a37f]",
    isCore: false,
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`${ICON_SIZE} text-white`}>
        <path d="M12 3l1.9 5.8a2 2 0 001.3 1.3L21 12l-5.8 1.9a2 2 0 00-1.3 1.3L12 21l-1.9-5.8a2 2 0 00-1.3-1.3L3 12l5.8-1.9a2 2 0 001.3-1.3L12 3z" />
      </svg>
    ),
  },
  {
    name: "Tally",
    category: "Forms & Lead Capture",
    iconBg: "bg-[#111827] border border-white/10",
    isCore: false,
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`${ICON_SIZE} text-white`}>
        <rect x="4" y="3" width="16" height="18" rx="2" />
        <line x1="8" y1="8" x2="16" y2="8" />
        <line x1="8" y1="12" x2="16" y2="12" />
        <line x1="8" y1="16" x2="12" y2="16" />
      </svg>
    ),
  },
  {
    name: "Google Sheets",
    category: "Data & Reporting",
    iconBg: "bg-[#0f9d58]",
    isCore: false,
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`${ICON_SIZE} text-white`}>
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <line x1="3" y1="9" x2="21" y2="9" />
        <line x1="3" y1="15" x2="21" y2="15" />
        <line x1="9" y1="3" x2="9" y2="21" />
      </svg>
    ),
  },
  {
    name: "Gmail",
    category: "Email Operations",
    iconBg: "bg-[#ea4335]",
    isCore: false,
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`${ICON_SIZE} text-white`}>
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <polyline points="22,6 12,13 2,6" />
      </svg>
    ),
  },
  {
    name: "Slack",
    category: "Team Alerts & Comms",
    iconBg: "bg-[#4a154b]",
    isCore: false,
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`${ICON_SIZE} text-white`}>
        <line x1="4" y1="9" x2="20" y2="9" />
        <line x1="4" y1="15" x2="20" y2="15" />
        <line x1="10" y1="3" x2="8" y2="21" />
        <line x1="16" y1="3" x2="14" y2="21" />
      </svg>
    ),
  },
  {
    name: "Notion",
    category: "Knowledge & SOPs",
    iconBg: "bg-[#191919] border border-white/10",
    isCore: false,
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`${ICON_SIZE} text-white`}>
        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
      </svg>
    ),
  },
];

export default function ToolsStackSection() {
  return (
    <section
      id="tools"
      className="relative overflow-hidden bg-body px-4 py-16 text-base-text transition-colors duration-300 sm:px-6 md:px-16 md:py-20"
    >
      <div className="mx-auto max-w-6xl">
        {/* Header Block */}
        <div className="mb-10 text-center md:mb-14 md:text-left">
          <div className="mb-2 inline-block rounded-sm bg-primary/20 px-2.5 py-1">
            <span className="font-mono text-xs uppercase tracking-wider text-base-text">
              My Tool Stack
            </span>
          </div>
          <h2 className="mt-2 text-2xl font-bold uppercase leading-tight sm:text-3xl md:text-4xl">
            The systems and platforms behind every automated workflow
          </h2>
        </div>

        {/* Responsive 5x2 Grid */}
        <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 sm:gap-6 lg:grid-cols-5">
          {tools.map((tool) => (
            <div
              key={tool.name}
              className="group relative flex flex-col items-center justify-center rounded-2xl border border-gray-medium/20 bg-card p-4 text-center shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 sm:rounded-3xl sm:p-6 sm:shadow-xl"
            >
              {/* Core Stack Badge */}
              {tool.isCore && (
                <span className="absolute right-2.5 top-2.5 rounded-full bg-primary/15 px-2 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-wider text-primary sm:right-3.5 sm:top-3.5 sm:text-[10px]">
                  Core
                </span>
              )}

              {/* App Icon Box */}
              <div
                className={`mb-2.5 flex h-12 w-12 items-center justify-center rounded-xl ${tool.iconBg} shadow-md transition-transform duration-300 group-hover:scale-105 sm:mb-4 sm:h-16 sm:w-16 sm:rounded-2xl`}
              >
                {tool.icon}
              </div>

              {/* Tool Name */}
              <h3 className="text-xs font-bold leading-tight text-base-text sm:text-base">
                {tool.name}
              </h3>

              {/* Tool Category Subtitle */}
              <p className="mt-0.5 text-[11px] leading-tight text-muted-text sm:mt-1 sm:text-xs">
                {tool.category}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}