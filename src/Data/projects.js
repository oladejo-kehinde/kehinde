import projectImg1 from '../assets/Calm-waters.png'; 
import projectImg2 from '../assets/CleanSpace.png';
import projectImg3 from '../assets/northstar.jpeg';
import projectImg4 from '../assets/invoice.jpeg';
import projectImg5 from '../assets/palm-groove.jpeg';
import projectImg6 from '../assets/birthday.png'; 
import projectImg7 from '../assets/verified-b2b.png';
import spaIMG1 from '../assets/whatsapp-webhook.png'; // check path: use '../assets/whatsapp-webhook.png' if inside assets
import spaIMG2 from '../assets/payment.png';
import spaIMG3 from '../assets/appointment-reminder.png';
import spaIMG4 from '../assets/payment-expired.png';
import csIMG1 from '../assets/cleanspace-workflow.png';
import csIMG2 from '../assets/contact-workflow.png';
import csIMG3 from '../assets/booking-confirmation.png';
import pGIMG1 from '../assets/palm-grooveIMG.png';
import ntIMG from '../assets/northstar-workflow.png'; // check path: use '../assets/northstar-track.png' if inside assets


export const projects = [
  {
    id: 1,
    slug: "project-one",
    category: "SPA RESERVATIONS",
    description: "Helps customers book and manage spa appointments through WhatsApp.",
    image: projectImg1, 
    video: "https://drive.google.com/file/d/1csn1Y665dxFShNyR_2gOYHJh-rEtmOgU/preview",
    workflowImages: [
      { src: spaIMG1, caption: "1. WhatsApp message workflow" },
      { src: spaIMG2, caption: "2. Payment link generation" },
      { src: spaIMG3, caption: "3. Appointment reminder" },
      { src: spaIMG4, caption: "4. Payment expired notification" },
    ],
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
    video:"https://drive.google.com/file/d/1SlXCC9WCSvh2uUKr6GWknwICVV3uSdiQ/preview",
    workflowImages: [
      { src: csIMG1, caption: "1. CleanSpace service workflow" },
      { src: csIMG2, caption: "2. Contact information collection" },
      { src: csIMG3, caption: "3. Booking confirmation" },
      // { src: csIMG4, caption: "4. Payment expired notification" },
    ],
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
  category: "B2B LEAD QUALIFICATION",
  description: "Helps sales teams identify promising business leads, organise incoming inquiries and connect qualified prospects with the right team.",
  image: projectImg3, // northstar.jpeg
  video: "https://drive.google.com/file/d/1_ylhTFk8pjuT1oGjVISGS-U37pvtCqGQ/preview",
  workflowImages: [
    { src: ntIMG, caption: "Northstar Track lead workflow" },
  ],
  liveLink: "https://northstar-track-company.lovable.app",

  before: "Every inquiry had to be reviewed manually to determine whether the sender was a genuine business with a fleet worth pursuing. This made it time-consuming to assess leads, update records, notify the team and respond to potential prospects.",

  after: "Each inquiry is reviewed and scored automatically. Lead details are saved in HubSpot, the team receives a Slack notification, and qualified prospects receive an email inviting them to book a call.",

  whatItDoes: [
    "Collects inquiries submitted through the Northstar Track website.",
    "Reviews email addresses, company details, fleet size and inquiry messages.",
    "Uses AI to summarise inquiries and classify leads as High Fit, Medium Fit or Low Fit.",
    "Saves lead information in HubSpot.",
    "Notifies the team through Slack when a new lead comes in.",
    "Sends qualified prospects a personalised email with a link to book a 15-minute walkthrough."
  ],

  howItsBuilt: "Lovable, n8n, HubSpot, Slack, Gmail."

},

  {
    id: 4,
    slug: "project-four",
    category: "CLIENT BILLING",
    description: "Simplifies client onboarding by generating and emailing invoices automatically.",
    image: projectImg4, // invoice.jpeg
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
    id: 5,
    slug: "project-five",
    category: "PROPERTY ENQUIRIES",
    description: "Manages high volumes of property inquiries, helping agents save time, respond faster, and track potential buyers and renters more easily.",
    image: projectImg5, // MR-B.jpeg
    video: "https://drive.google.com/file/d/1AgMCCMSFc8lqk6zB6nDekOSc6ziEC-oD/preview",
    workflowImages: [
      { src: pGIMG1, caption: "Palm Grove Properties workflow" },
    ],
    liveLink: "https://tally.so/r/aONkGZ",
    before: "Palm Grove Properties handles 120 monthly property enquiries manually across four agents. Copying form details into spreadsheets, writing replies, and routing leads by hand, causing slow responses and missed follow-ups.",
    after: "Enquiries submitted via Form are automatically organized in Airtable, acknowledged by email, and routed to the right agent for fast follow-up.",
    whatItDoes: [
  "Captures incoming property enquiries from Tally form (https://tally.so/r/aONkGZ).",
  "Routes submission data through Make.com to extract and organize customer and property details.",
  "Saves structured enquiry records in Airtable for clean tracking and follow-up.",
  "Sends an automatic email response to the prospect.",
  "Alerts the relevant agents with lead details so they can follow up promptly.",
],
  },

  {
    id: 6,
    slug: "community-birthday-reminder",
    category: "COMMUNITY MANAGEMENT",
    description: "Keeps community managers informed about members' upcoming birthdays.",
    image: projectImg6, // birthday.png
    video: null,
    workflowImage: null,
    liveLink: null,
    before: "Community managers had to manually keep track of members' birthdays, making it easy to forget important dates and miss opportunities to celebrate members.",
    after: "Birthday reminders are sent automatically, helping community managers recognise and celebrate members on time.",
    whatItDoes: [
      "Stores members' names and birthdays in Google Sheets.",
      "Checks daily for upcoming birthdays.",
      "Sends email reminders to community managers.",
      "Lists members whose birthdays are approaching."
    ],
    howItsBuilt: "Tools used: Make.com, Google Sheets and Gmail."
  },

  {
    id: 7,
    slug: "project-seven",
    category: "BUSINESS RESEARCH · B2B OUTREACH",
    description: "Creates accurate, organized contact lists to help businesses reach the right decision makers and improve sales outreach.",
    image: projectImg7, // verified-b2b.png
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