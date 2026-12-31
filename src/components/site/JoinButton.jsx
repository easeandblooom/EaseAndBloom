import { JOIN_URL } from "../../config/constants";
import { appLinkHref, onAppLinkClick } from "../../lib/appLink";

/** Opens the app's sign-up box, keeping the advert details from the visitor's landing link. */
export default function JoinButton({ className = "", onClick }) {
  return (
    <a
      className={`b ${className}`}
      href={appLinkHref(JOIN_URL)}
      onClick={() => {
        onAppLinkClick();
        onClick?.();
      }}
    >
      Join free
    </a>
  );
}
