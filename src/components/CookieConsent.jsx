import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import {
  OPEN_COOKIE_SETTINGS_EVENT,
  getConsent,
  loadMetaPixel,
  revokeMetaPixel,
  setConsent,
  trackPageView,
} from "../lib/metaPixel";
import { revokeTikTokPixel, trackTikTokPageView } from "../lib/tiktokPixel";
import { PRIVACY_POLICY_URL } from "../config/constants";

// Cookie banner + consent-gated Meta and TikTok Pixel loader. Must render inside the router.
// `wait`: on phones the box stays away until the page's main button has scrolled past, so it never covers it.
export default function CookieConsent({ wait = false }) {
  const location = useLocation();
  const [consent, setConsentState] = useState(getConsent);
  const [open, setOpen] = useState(() => getConsent() === null);
  const [showDetails, setShowDetails] = useState(false);
  const [askedFor, setAskedFor] = useState(false);

  // Load the Meta pixel only once the visitor has said yes.
  useEffect(() => {
    if (consent === "granted") loadMetaPixel();
  }, [consent]);

  // Manual PageView on first load (after consent) and on every route change.
  useEffect(() => {
    if (consent !== "granted") return;
    trackPageView();
    trackTikTokPageView();
  }, [consent, location.pathname]);

  // "Cookie settings" in the footer reopens the banner.
  useEffect(() => {
    const reopen = () => {
      setAskedFor(true);
      setOpen(true);
    };
    window.addEventListener(OPEN_COOKIE_SETTINGS_EVENT, reopen);
    return () => window.removeEventListener(OPEN_COOKIE_SETTINGS_EVENT, reopen);
  }, []);

  const choose = (value) => {
    if (value === "denied" && consent === "granted") {
      revokeMetaPixel();
      revokeTikTokPixel();
    }
    setConsent(value);
    setConsentState(value);
    setOpen(false);
  };

  if (!open) return null;

  return (
    <div role="dialog" aria-live="polite" aria-label="Cookie preferences" className={`cookie ${wait && !askedFor ? "wait" : ""}`}>
      <p>
        <strong>Help us reach more women? 🌸</strong> With your OK, we use Meta (Facebook) and TikTok cookies to see
        which of our adverts bring people here.
      </p>

      {showDetails ? (
        <p className="cookie-more">
          If you allow them, Meta and TikTok record which pages of this site you view and whether you click through to
          join the community, so we can tell which adverts work. They don&apos;t collect anything you type here. Say no
          and nothing from Meta or TikTok loads. You can change your mind any time with &ldquo;Cookie settings&rdquo; at
          the bottom of every page.{" "}
          <a href={PRIVACY_POLICY_URL} target="_blank" rel="noopener noreferrer" className="link">
            Privacy Policy
          </a>
        </p>
      ) : (
        <button type="button" onClick={() => setShowDetails(true)} className="link">
          What do these cookies do?
        </button>
      )}

      <div className="cookie-r">
        <button type="button" onClick={() => choose("denied")} className="no">
          No thanks
        </button>
        <button type="button" onClick={() => choose("granted")} className="b small">
          Allow
        </button>
      </div>
    </div>
  );
}
