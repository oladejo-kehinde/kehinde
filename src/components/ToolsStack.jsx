// // ToolsStackSection.jsx
// import React from "react";

// const tools = [
//   {
//     name: "Make.com",
//     icon: (
//       <svg aria-hidden="true" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
//         <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
//       </svg>
//     ),
//   },
//   {
//     name: "n8n",
//     icon: (
//       <svg aria-hidden="true" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
//         <circle cx="5" cy="12" r="2.25" />
//         <circle cx="19" cy="6" r="2.25" />
//         <circle cx="19" cy="18" r="2.25" />
//         <path strokeLinecap="round" strokeLinejoin="round" d="M7.25 12h4.25l3-6h2.25M11.5 12l3 6h2.25" />
//       </svg>
//     ),
//   },
//   {
//     name: "Airtable",
//     icon: (
//       <svg aria-hidden="true" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
//         <ellipse cx="12" cy="5.5" rx="8" ry="2.75" />
//         <path strokeLinecap="round" strokeLinejoin="round" d="M4 5.5v13c0 1.52 3.58 2.75 8 2.75s8-1.23 8-2.75v-13M4 12c0 1.52 3.58 2.75 8 2.75s8-1.23 8-2.75" />
//       </svg>
//     ),
//   },
//   {
//     name: "APIs & Webhooks",
//     icon: (
//       <svg aria-hidden="true" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
//         <path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
//       </svg>
//     ),
//   },
//   {
//     name: "AI & LLMs",
//     icon: (
//       <svg aria-hidden="true" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
//         <path strokeLinecap="round" strokeLinejoin="round" d="M12 3l1.75 5.25a2 2 0 001.25 1.25L20.25 11.25l-5.25 1.75a2 2 0 00-1.25 1.25L12 19.5l-1.75-5.25a2 2 0 00-1.25-1.25L3.75 11.25 9 9.5a2 2 0 001.25-1.25L12 3z" />
//       </svg>
//     ),
//   },
//   {
//     name: "Google Sheets",
//     icon: (
//       <svg aria-hidden="true" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
//         <rect x="4" y="3" width="16" height="18" rx="2" />
//         <path strokeLinecap="round" d="M4 9h16M4 15h16M10 3v18" />
//       </svg>
//     ),
//   },
//   {
//     name: "Tally",
//     icon: (
//       <svg aria-hidden="true" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
//         <rect x="5" y="3" width="14" height="18" rx="2" />
//         <path strokeLinecap="round" d="M9 8h6M9 12h6M9 16h4" />
//       </svg>
//     ),
//   },
//   {
//     name: "Slack & Gmail",
//     icon: (
//       <svg aria-hidden="true" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
//         <rect x="3" y="5" width="18" height="14" rx="2" />
//         <path strokeLinecap="round" strokeLinejoin="round" d="M3 7l9 6 9-6" />
//       </svg>
//     ),
//   },
//   {
//     name: "More",
//     icon: (
//       <svg aria-hidden="true" className="h-7 w-7" fill="currentColor" viewBox="0 0 24 24">
//         <circle cx="6.5" cy="12" r="1.75" />
//         <circle cx="12" cy="12" r="1.75" />
//         <circle cx="17.5" cy="12" r="1.75" />
//       </svg>
//     ),
//   },
// ];

// export default function ToolsStackSection() {
//   return (
//     <section
//       id="tools"
//       className="relative overflow-hidden bg-body px-4 py-14 text-base-text transition-colors duration-300 sm:px-6 lg:px-8"
//     >
//       <div className="mx-auto max-w-7xl">
//         {/* Heading with short accent underline matching your Hero */}
//         <div className="mb-8 inline-flex flex-col items-start">
//           <h2 className="text-xl font-bold tracking-tight text-base-text sm:text-2xl">
//             Tools &amp; Platforms
//           </h2>
//           <span
//             aria-hidden="true"
//             className="mt-1.5 h-0.5 w-10 rounded-full bg-primary"
//           />
//         </div>

//         {/* Clean 9-column horizontal strip on desktop, 3-column grid on mobile */}
//         <div className="grid grid-cols-3 gap-3 sm:grid-cols-5 lg:grid-cols-9">
//           {tools.map((tool) => (
//             <div
//               key={tool.name}
//               className="group flex flex-col items-center justify-center rounded-xl border border-gray-medium/15 bg-card/60 px-2 py-5 text-center transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:bg-card"
//             >
//               <div className="mb-2.5 text-base-text transition-colors duration-200 group-hover:text-primary">
//                 {tool.icon}
//               </div>
//               <span className="text-[11px] font-medium leading-tight text-muted-text group-hover:text-base-text sm:text-xs">
//                 {tool.name}
//               </span>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }