// Configurable external links for the Ease & Bloom website
export const WEB_APP_URL = import.meta.env.VITE_WEB_APP_URL || "https://app.easeandbloom.org";
export const PRIVACY_POLICY_URL = `${WEB_APP_URL.replace(/\/$/, "")}/privacy`;
export const TERMS_URL = `${WEB_APP_URL.replace(/\/$/, "")}/terms`;

export const PODCAST_LINKS = {
  spotify: "https://open.spotify.com/show/77odHw77nUbir723tANWna?si=740d7ccc46a34785",
  apple: "https://podcasts.apple.com/us/podcast/the-easeandblooom-podcast/id6826600725",
  youtube: "https://youtu.be/rOKPDI4dY4M?si=BxRcwH-WBRqhD1lb",
};

export const PODCAST_URL = PODCAST_LINKS.spotify;

// "Join free" opens the app with its sign-up box already showing (the app reads ?join=1).
export const JOIN_URL = `${WEB_APP_URL.replace(/\/$/, "")}/?join=1`;

export const CONTACT_EMAIL = "hello@easeandbloom.org";

export const SOCIAL_LINKS = [
  { label: "Instagram", href: "https://www.instagram.com/_easeandbloom" },
  { label: "X", href: "https://x.com/_easeandbloom" },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/easeandbloom/" },
  { label: "Facebook", href: "https://www.facebook.com/share/15H6CWb3tW/" },
];

// Where the Donate button goes. Paste the public link of the giving page here (never a secret key).
// The once/monthly switch only shows when there is a link for both.
export const DONATION = {
  provider: "Paystack", // shown as "Secure payment with ..."
  onceUrl: "https://paystack.shop/pay/m5-z1nenxs",
  monthlyUrl: "https://paystack.shop/pay/81-4-kqgfo",
};

// Visitors get "email us" buttons instead of the forms until the server is set up for them
// (RESEND_API_KEY, RESEND_NEWSLETTER_SEGMENT_ID and MAIL_FROM). Then change false to true.
// Ask Didi first. The local test version always shows the forms.
const FORMS_READY = false;
export const FORMS_OPEN = FORMS_READY || import.meta.env.DEV;
