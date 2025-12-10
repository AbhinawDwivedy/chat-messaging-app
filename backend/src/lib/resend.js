import { Resend } from "resend";
import { ENV } from "./env.js";

let _resendClient = null;
if (ENV.RESEND_API_KEY) {
  try {
    _resendClient = new Resend(ENV.RESEND_API_KEY);
  } catch (err) {
    // If the Resend constructor throws for some reason, don't let the whole app crash on import
    // Log a warning and keep the client as null so callers can handle the absence gracefully.
    console.warn("Resend client initialization failed:", err.message);
    _resendClient = null;
  }
} else {
  console.warn("RESEND_API_KEY not set — email sending disabled.");
}

export const resendClient = _resendClient;

export const sender = {
  email: ENV.EMAIL_FROM,
  name: ENV.EMAIL_FROM_NAME,
};
