import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation, useNavigationType } from "react-router-dom";
import { CONTACT_EMAIL, PRIVACY_POLICY_URL, SOCIAL_LINKS, TERMS_URL } from "../../config/constants";
import { openCookieSettings } from "../../lib/metaPixel";
import { ConfettiToggle, PartyHat } from "../NewYear";
import CookieConsent from "../CookieConsent";
import JoinButton from "./JoinButton";
import NewsletterForm from "./NewsletterForm";

const PAGES = [
  ["Home", "/"],
  ["Our Story", "/our-story"],
  ["Impact", "/impact"],
  ["Podcast", "/#podcast"],
  ["Get Involved", "/get-involved"],
  ["Donate", "/donate"],
];

const TITLES = {
  "/": "Ease & Bloom",
  "/our-story": "Our Story, Ease & Bloom",
  "/impact": "Our impact, Ease & Bloom",
  "/donate": "Donate to Ease & Bloom",
  "/get-involved": "Get involved with Ease & Bloom",
  "/get-involved/big-sister": "Apply as a Big Sister, Ease & Bloom",
  "/get-involved/big-sister-rules": "Our rules for keeping girls safe, Ease & Bloom",
  "/get-involved/volunteer": "Volunteer with Ease & Bloom",
};

function MenuLinks({ onClick }) {
  return PAGES.map(([label, to]) =>
    to.includes("#") ? (
      <Link key={to} to={to} onClick={onClick}>
        {label}
      </Link>
    ) : (
      <NavLink key={to} to={to} end onClick={onClick}>
        {label}
      </NavLink>
    ),
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <header className="head">
      <div className="hd">
        <Link className="brand" to="/" onClick={close} aria-label="Ease & Bloom, home">
          <span className="relative block">
            <img src="/images/logo-icon.svg" alt="" />
            <PartyHat className="w-[46%] left-[28%] -top-[31%]" />
          </span>
          <img src="/images/logo-name.svg" alt="" />
        </Link>
        <div className="desk">
          <nav aria-label="Main">
            <MenuLinks />
          </nav>
          <JoinButton className="small" />
        </div>
        <button
          className="mob burger"
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
            <path d={open ? "M6 6l12 12M18 6L6 18" : "M4 8h16M4 16h16"} />
          </svg>
        </button>
      </div>
      {open && (
        <nav className="mob phone-menu" aria-label="Phone menu">
          <MenuLinks onClick={close} />
        </nav>
      )}
    </header>
  );
}

function Footer({ newsletter }) {
  return (
    <footer className="ft dark">
      <div className="ft-in">
        {newsletter && (
          <div className="ft-news">
            <h2 className="t-foot">Get the things nobody told us about being a woman, once a week.</h2>
            <NewsletterForm id="footer-email" />
          </div>
        )}
        <div className="ft-row">
          <div>
            <p className="ft-name">Ease &amp; Bloom</p>
            <p>A safe community for women.</p>
            <a className="ft-mail" href={`mailto:${CONTACT_EMAIL}`}>
              {CONTACT_EMAIL}
            </a>
          </div>
          <div className="ft-social">
            {SOCIAL_LINKS.map(({ label, href }) => (
              <a key={label} href={href}>
                {label}
              </a>
            ))}
          </div>
        </div>
        <div className="ft-legal">
          <span>© {new Date().getFullYear()} Ease &amp; Bloom</span>
          <div>
            <a href={PRIVACY_POLICY_URL}>Privacy Policy</a>
            <a href={TERMS_URL}>Terms of Service</a>
            <button type="button" onClick={openCookieSettings}>
              Cookie settings
            </button>
            <ConfettiToggle />
          </div>
        </div>
      </div>
    </footer>
  );
}

/** True once the first section's main button (or the section itself) has scrolled off the top. */
function usePastHero(pathname) {
  const [past, setPast] = useState(false);
  useEffect(() => {
    setPast(false);
    const mark = document.querySelector(".s.top .b") || document.querySelector(".s.top");
    if (!mark) return;
    const watch = new IntersectionObserver((entries) => {
      const last = entries[entries.length - 1];
      setPast(!last.isIntersecting && last.boundingClientRect.bottom < 0);
    });
    watch.observe(mark);
    return () => watch.disconnect();
  }, [pathname]);
  return past;
}

/** New page: start at the top. Link to a part of a page: go to that part. Back button: stay where she was. */
function useScrollOnNavigate() {
  const { hash, key, pathname } = useLocation();
  const how = useNavigationType();
  useEffect(() => {
    document.title = TITLES[pathname] || TITLES["/"];
  }, [pathname]);
  useEffect(() => {
    if (hash) {
      const timer = setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "instant" }), 80);
      return () => clearTimeout(timer);
    }
    if (how !== "POP") window.scrollTo({ top: 0, behavior: "instant" });
  }, [hash, key, how]);
}

export default function Layout() {
  const { pathname } = useLocation();
  const past = usePastHero(pathname);
  useScrollOnNavigate();
  const isDonate = pathname === "/donate";

  return (
    <div className="site">
      {!isDonate && (
        <div className="bar">
          New on the Ease &amp; Bloom pod: honest talks with inspiring women. <Link to="/#podcast">Listen now</Link>
        </div>
      )}
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer newsletter={pathname !== "/" && !isDonate} />
      <div className="stick">
        <CookieConsent wait={!past} />
        {["/", "/our-story", "/impact"].includes(pathname) && (
          <div className="mob stick-b" style={{ visibility: past ? "visible" : "hidden" }}>
            {pathname === "/impact" ? (
              <Link className="b" to="/donate">
                Donate
              </Link>
            ) : (
              <JoinButton />
            )}
          </div>
        )}
      </div>
    </div>
  );
}
