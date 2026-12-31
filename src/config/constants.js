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

// The buttons open these Google Forms, owned by the Ease & Bloom Google account.
// hl=en keeps Google's own buttons in English wherever the visitor is.
const googleForm = (id) => `https://docs.google.com/forms/d/e/${id}/viewform?hl=en`;
export const GOOGLE_FORMS = {
  bigSister: googleForm("1FAIpQLSf4HsAlaJy9I1ttmEsNHkHEQgKvkBTYUazy6MvWsPh3A4PsEg"),
  volunteer: googleForm("1FAIpQLScNKiKDXsFrHeQnbsXie9MUEuuhkETS6Vn0vIDpXBntpIGqlg"),
  partner: googleForm("1FAIpQLSfaAahvQNO7Er6VNlfSzjP4Zemw9qFxQAPmodZjkX61278Y1g"),
  newsletter: googleForm("1FAIpQLScdTiTRearBubB8aOonxPtDhEWC8l7GJTEPmRDttE2eeoORUg"),
};

// The website's own forms, for later. They need RESEND_API_KEY, RESEND_NEWSLETTER_SEGMENT_ID and
// MAIL_FROM on the server first. Ask Didi, then change false to true and they replace the Google Forms.
export const FORMS_OPEN = false;
