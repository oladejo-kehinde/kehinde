import projectImg1 from '../assets/Calm-waters.png'; 
import projectImg2 from '../assets/CleanSpace.png';
import projectImg3 from '../assets/invoice.png';
import projectImg4 from '../assets/MR-B.png';
import projectImg5 from '../assets/verified-b2b.png';
import projectImg6 from '../assets/birthday.png'; 

export const projects = [
  {
    id: 1,
    slug: "project-one",
    category: "SPA RESERVATIONS",
    description: "Helps customers book and manage spa appointments through WhatsApp.",
    image: projectImg1, 
    video: null,
    workflowImage: null,
    liveLink: null,
    before: "Staff manually handle customer enquiries, check appointments, track payments and manage bookings, making the process time-consuming.",
    after: "Customers can ask questions, book appointments and confirm payments through WhatsApp, while the system handles the booking process.",
    whatItDoes: [
      "Receives and understands customer messages.",
      "Answers questions about services, prices and availability.",
      "Helps customers book, reschedule and cancel appointments.",
      "Verifies deposits before confirming bookings.",
      "Keeps customer and appointment records organised."
    ],
    howItsBuilt: "Tools used: n8n, AI models, WhatsApp Cloud API, PostgreSQL, Paystack and webhooks."
  },

  {
    id: 2,
    slug: "cleanspace-services",
    category: "CLEANING SERVICES",
    description: "Handles cleaning service enquiries, quotation requests and booking confirmations in one streamlined process.",
    image: projectImg2, // CleanSpace.png
    video: null,
    workflowImage: null,
    liveLink: "https://cleanspace-services.lovable.app",
    before: "Customers had to contact the business manually to enquire about services, get estimates and arrange cleaning appointments. This made handling requests and following up time-consuming.",
    after: "Customers can view services, calculate estimates and submit requests online. The business receives organised enquiries, while customers receive quotation estimates and booking confirmations by email.",
    whatItDoes: [
      "Displays cleaning services and pricing.",
      "Calculates estimates based on customer selections.",
      "Organises quote requests and sends PDF estimates by email.",
      "Sends booking confirmations after approval."
    ],
    howItsBuilt: "Lovable, n8n, Airtable, Google Docs, Google Drive, Gmail and webhooks."
  },

  {
    id: 3,
    slug: "project-three",
    category: "CLIENT BILLING",
    description: "Simplifies client onboarding by generating and emailing invoices automatically.",
    image: projectImg3, // invoice.png
    video: null,
    workflowImage: null,
    liveLink: null,
    before: "Preparing client invoices manually involves collecting information, creating documents, converting them into PDFs and sending them individually.",
    after: "Client information is collected through an online form, invoices are generated automatically and completed PDFs are delivered by email.",
    whatItDoes: [
      "Collects client details and selected services through an online form.",
      "Sends submitted information to Make.com.",
      "Generates invoices using a Google Docs template.",
      "Converts completed invoices into PDF files.",
      "Emails the invoice to the client through Gmail.",
    ],
    howItsBuilt: "Tools used: Make.com, online forms, Google Docs and Gmail.",
  },

  {
    id: 4,
    slug: "project-four",
    category: "PROPERTY ENQUIRIES",
    description: "Manages high volumes of property inquiries, helping agents save time, respond faster, and track potential buyers and renters more easily.",
    image: projectImg4,
    image: null, // Add your Property Enquiries image here when ready
    video: null,
    workflowImage: null,
    liveLink: null,
    before: "Property enquiries arrive from potential buyers and renters, making it difficult for agents to keep track of requests, respond promptly and manage interested prospects.",
    after: "Enquiries are collected and organised in one place, customers receive automatic responses and agents are notified about new prospects.",
    whatItDoes: [
      "Captures property enquiries through an online form.",
      "Stores customer and property information in Airtable.",
      "Sends automatic acknowledgement emails.",
      "Notifies the relevant agents through Slack.",
      "Keeps enquiry records organised for follow-up.",
    ],
    howItsBuilt: "Tools used: Tally, Make.com, Airtable, Gmail and Slack.",
  },

  {
    id: 5,
    slug: "project-five",
    category: "CUSTOMER SUPPORT",
    description: "Streamlines customer inquiries and data organization, reducing manual work and helping ensure faster follow-ups.",
    image: projectImg5, // MR-B.png
    video: null,
    workflowImage: null,
    liveLink: null,
    before: "Customer enquiries require manual collection, organisation and follow-up, making it harder to keep track of incoming requests.",
    after: "Enquiries are captured, organised and routed automatically, reducing repetitive administrative work.",
    whatItDoes: [
      "Collects customer enquiries through a Tally form.",
      "Sends submissions to Make.com through a webhook.",
      "Stores enquiry details in Airtable.",
      "Sends appropriate email responses.",
      "Notifies the business owner through Slack.",
      "Uses submitted budget information to trigger different notifications.",
      "Sends a weekly enquiry summary.",
    ],
    howItsBuilt: "Tools used: Tally, Make.com, Airtable, Gmail and Slack.",
  },

  {
    id: 6,
    slug: "project-six",
    category: "BUSINESS RESEARCH · B2B OUTREACH",
    description: "Creates accurate, organized contact lists to help businesses reach the right decision makers and improve sales outreach.",
    image: projectImg6, // verified-b2b.png
    video: null,
    workflowImage: null,
    liveLink: null,
    before: "Finding business contacts and checking their details manually can be time-consuming, especially when preparing organised prospect lists for outreach.",
    after: "Business contact information is researched, checked and organised to support more structured outreach.",
    whatItDoes: [
      "Researches relevant businesses and decision-makers.",
      "Collects business contact information.",
      "Uses contact verification tools to check email addresses.",
      "Organises findings into structured records.",
    ],
    howItsBuilt: "Tools used: Apollo, Bouncer and data management tools.",
  },
];