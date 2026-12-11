import { Injectable } from '@angular/core';
import emailjs from '@emailjs/browser';

/* These identifiers are public by design - they ship in the page source and cannot be hidden
 * in a static site. The protections that actually matter live in the EmailJS dashboard:
 * allowed origins, reCAPTCHA and rate limits. The checks in the contact form only filter
 * naive form-spam bots. */
const PUBLIC_KEY = 'FfDG2wmIWrZuFjhQx';
const SERVICE_ID = 'service_zd4k24a';
const TEMPLATE_ID = 'template_2ccvei7';

export const CONTACT_EMAIL = 'alammushfiqul366@gmail.com';

/** humans take longer than this to fill the form */
export const MIN_FILL_MS = 3000;
/** one send per minute per browser */
export const COOLDOWN_MS = 60 * 1000;
const COOLDOWN_KEY = 'contactFormLastSent';

export interface ContactMessage {
  name: string;
  email: string;
  subject: string;
  message: string;
}

@Injectable({ providedIn: 'root' })
export class EmailService {
  /** when the page came up, for the "too quick" bot check */
  readonly loadedAt = Date.now();

  constructor() {
    emailjs.init({ publicKey: PUBLIC_KEY });
  }

  /** Milliseconds left before this browser may send again (0 when it may). */
  cooldownRemainingMs(): number {
    let lastSent = 0;
    try {
      lastSent = parseInt(localStorage.getItem(COOLDOWN_KEY) ?? '', 10) || 0;
    } catch {
      lastSent = 0; // storage blocked (private mode); skip the throttle
    }
    return Math.max(0, COOLDOWN_MS - (Date.now() - lastSent));
  }

  /**
   * The template's {{variables}} are configured in the EmailJS dashboard and cannot be read from
   * here, so each value is sent under every common alias. Unused keys are ignored by EmailJS.
   */
  async send({ name, email, subject, message }: ContactMessage): Promise<void> {
    await emailjs.send(SERVICE_ID, TEMPLATE_ID, {
      name,
      from_name: name,
      user_name: name,
      sender_name: name,

      email,
      reply_to: email,
      from_email: email,
      user_email: email,
      sender_email: email,

      subject,
      title: subject,

      message,
      message_html: message,
      user_message: message,

      to_name: 'Mushfiqul Alam',
      to_email: CONTACT_EMAIL,
    });

    try {
      localStorage.setItem(COOLDOWN_KEY, String(Date.now()));
    } catch {
      // storage unavailable - the throttle simply does not persist
    }
  }
}
