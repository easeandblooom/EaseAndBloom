// Consent-gated TikTok Pixel. Shares the cookie choice in metaPixel.js.
//
// TikTok's script tracks clicks, forms and page changes by itself, and that
// can't be turned off from the page. So don't paste TikTok's snippet into
// index.html: the script runs in a hidden, empty frame, where there is nothing
// to click or read. It sees page addresses and the events sent below.

const TIKTOK_PIXEL_ID = "DCM3SUJC77U7HQO1MTF0";
const SCRIPT_URL = "https://analytics.tiktok.com/i18n/pixel/events.js";

const METHODS = [
  "page", "track", "identify", "instances", "debug", "on", "off", "once", "ready", "alias", "group",
  "enableCookie", "disableCookie", "holdConsent", "revokeConsent", "grantConsent",
];

// TikTok's own loader, run inside an empty frame instead of the page.
function createFrame() {
  const frame = document.createElement("iframe");
  frame.hidden = true;
  frame.title = "Advert measurement";
  frame.setAttribute("aria-hidden", "true");
  document.body.appendChild(frame);

  const w = frame.contentWindow;
  const doc = frame.contentDocument;
  if (!w || !doc) {
    frame.remove();
    return undefined;
  }
  doc.open();
  doc.write("<!doctype html><html><head></head><body></body></html>");
  doc.close();

  w.TiktokAnalyticsObject = "ttq";
  const queueOn = (target) => {
    for (const name of METHODS) target[name] = (...args) => target.push([name, ...args]);
    return target;
  };
  const ttq = queueOn((w.ttq = []));
  ttq.instance = (id) => queueOn(ttq._i[id] || []);
  ttq._i = { [TIKTOK_PIXEL_ID]: Object.assign([], { _u: SCRIPT_URL }) };
  ttq._t = { [TIKTOK_PIXEL_ID]: Date.now() };
  ttq._o = { [TIKTOK_PIXEL_ID]: {} };

  const script = doc.createElement("script");
  script.async = true;
  script.src = `${SCRIPT_URL}?sdkid=${TIKTOK_PIXEL_ID}&lib=ttq`;
  doc.head.appendChild(script);
  return frame;
}

let frame;

// Call only after consent is granted.
export function trackTikTokPageView() {
  frame ??= createFrame();
  frame?.contentWindow?.ttq?.page();
}

// Does nothing unless the visitor allowed cookies (no frame otherwise).
export function trackTikTokJoinClick() {
  frame?.contentWindow?.ttq?.track("ClickButton");
}

// Removes TikTok from the page and deletes the cookies it saved on this site.
export function revokeTikTokPixel() {
  frame?.remove();
  frame = undefined;
  const host = window.location.hostname;
  const domains = ["", host, `.${host.split(".").slice(-2).join(".")}`];
  for (const part of document.cookie.split(";")) {
    const name = part.split("=")[0].trim();
    if (!/^(_ttp|_tt_|ttcsid|ttclid)/.test(name)) continue;
    for (const domain of domains) {
      document.cookie =
        `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/` +
        (domain ? `; domain=${domain}` : "");
    }
  }
}
