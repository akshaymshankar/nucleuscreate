// Single source of truth for contact details and external links used across the site.

export const SITE_URL = "https://nucleuscreate.in";
export const SITE_NAME = "Nucleus";

export const CALENDLY_URL = "https://calendly.com/nucleuscreates/30min";
export const EMAIL = "nucleuscreates@gmail.com";

// Brand enquiries from the AI video page are emailed here.
export const BRAND_ENQUIRY_EMAIL = "anush@nucleuscreate.in";

export const LINKEDIN_URL = "https://www.linkedin.com/in/anush-karthikeyan-40762a21a/";

// Google Apps Script webhook that writes form submissions to the leads sheet.
// Override with VITE_LEAD_WEBHOOK_URL in .env if the deployment changes.
export const LEAD_WEBHOOK_URL =
  import.meta.env.VITE_LEAD_WEBHOOK_URL ||
  "https://script.google.com/macros/s/AKfycbzLsjoZsyU4uFJ_92d14NckreYVdpWOCv7Y1tpObr4uXIGsw3fs2DvoNWMZ5sMZaXYO5g/exec";

export const STUDIO_LINE = "Studio based in Bangalore, working US and UK hours.";

export const DEFAULT_TITLE = "Nucleus | YouTube growth for founders and experts";
export const DEFAULT_DESCRIPTION =
  "We grow YouTube channels for founders and experts. Strategy, editing, titles and thumbnails. Book a call.";
