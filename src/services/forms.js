import { getApiBaseUrl } from "./api";

/** Sends a form in the request body, never in the page address. Returns the HTTP status, or 0 if offline. */
export async function sendForm(path, answers) {
  try {
    const res = await fetch(`${getApiBaseUrl()}/api/forms/${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(answers),
    });
    return res.status;
  } catch {
    return 0;
  }
}

export const looksLikeEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());
