/* ===================================================================
 * Contact form - EmailJS
 *
 * Uses send() rather than sendForm() so the payload is explicit. The
 * template's {{variables}} are configured in the EmailJS dashboard and
 * cannot be read from here, so each value is sent under every common
 * alias (name/from_name/user_name/...). Unused keys are ignored by
 * EmailJS, so this matches whichever names the template expects.
 * ------------------------------------------------------------------- */

(function() {

    'use strict';

    /* These identifiers are public by design - they ship in the page source and
     * cannot be hidden in a static site. The protections that actually matter
     * live in the EmailJS dashboard: allowed origins, reCAPTCHA and rate limits.
     * The checks below only filter naive form-spam bots. */
    const PUBLIC_KEY    = 'FfDG2wmIWrZuFjhQx';
    const SERVICE_ID    = 'service_zd4k24a';
    const TEMPLATE_ID   = 'template_2ccvei7';
    const CONTACT_EMAIL = 'alammushfiqul366@gmail.com';

    const MIN_FILL_MS   = 3000;             // humans take longer than this to fill the form
    const COOLDOWN_MS   = 60 * 1000;        // one send per minute per browser
    const COOLDOWN_KEY  = 'contactFormLastSent';

    const loadedAt = Date.now();

    if (typeof emailjs === 'undefined') {
        console.error('EmailJS failed to load; contact form is disabled.');
        return;
    }

    // EmailJS rejects requests from a null origin, which is what you get by
    // opening index.html straight off disk instead of through a web server
    if (window.location.protocol === 'file:') {
        console.warn('Contact form: page opened via file://, so EmailJS will ' +
            'reject the request. Serve the site over http:// (e.g. Live Server) to test it.');
    }

    emailjs.init({ publicKey: PUBLIC_KEY });

    const ssContactForm = function() {

        const form = document.getElementById('contact-form');
        if (!form) return;

        const status = document.getElementById('contact-status');
        const button = form.querySelector('[type="submit"]');
        const defaultLabel = button ? button.textContent.trim() : 'Send Message';

        const setStatus = function(message, state) {
            if (!status) return;
            status.textContent = message;
            status.className = 'contact-form__status' + (state ? ' is-' + state : '');
        };

        form.addEventListener('submit', function(event) {
            event.preventDefault();

            
            const honeypot = document.getElementById('cf-website');
            if (honeypot && honeypot.value !== '') {
                form.reset();
                setStatus('Thanks! Your message has been sent.', 'success');
                return;
            }

            if (Date.now() - loadedAt < MIN_FILL_MS) {
                setStatus('That was a little too quick - please try again.', 'error');
                return;
            }

            let lastSent = 0;
            try {
                lastSent = parseInt(window.localStorage.getItem(COOLDOWN_KEY), 10) || 0;
            } catch (e) {
                lastSent = 0;   // storage blocked (private mode); skip the throttle
            }

            const waitMs = COOLDOWN_MS - (Date.now() - lastSent);
            if (waitMs > 0) {
                setStatus('You have just sent a message. Please wait ' +
                    Math.ceil(waitMs / 1000) + ' seconds before sending another.', 'error');
                return;
            }

            // rely on the browser's own constraint validation
            form.classList.add('was-validated');

            if (!form.checkValidity()) {
                form.reportValidity();
                setStatus('Please fill in all fields with a valid email address.', 'error');
                return;
            }

            if (button) {
                button.disabled = true;
                button.textContent = 'Sending...';
            }
            setStatus('Sending your message...', 'pending');

            const value = function(id) {
                const el = document.getElementById(id);
                return el ? el.value.trim() : '';
            };

            const name    = value('cf-name');
            const email   = value('cf-email');
            const subject = value('cf-subject');
            const message = value('cf-message');

            // send each value under every common template variable name;
            // EmailJS ignores keys the template does not reference
            const params = {
                name         : name,
                from_name    : name,
                user_name    : name,
                sender_name  : name,

                email        : email,
                reply_to     : email,
                from_email   : email,
                user_email   : email,
                sender_email : email,

                subject      : subject,
                title        : subject,

                message      : message,
                message_html : message,
                user_message : message,

                to_name      : 'Mushfiqul Alam',
                to_email     : CONTACT_EMAIL
            };

            emailjs.send(SERVICE_ID, TEMPLATE_ID, params)
                .then(function() {
                    try {
                        window.localStorage.setItem(COOLDOWN_KEY, String(Date.now()));
                    } catch (e) {
                        /* storage unavailable - throttle simply does not persist */
                    }
                    form.reset();
                    form.classList.remove('was-validated');
                    setStatus('Thanks! Your message has been sent.', 'success');
                })
                .catch(function(error) {
                    console.error('Contact form failed:', error);
                    setStatus('Sorry, the message could not be sent. Please email me directly at ' +
                        CONTACT_EMAIL + '.', 'error');
                })
                .finally(function() {
                    if (button) {
                        button.disabled = false;
                        button.textContent = defaultLabel;
                    }
                });
        });

    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', ssContactForm);
    } else {
        ssContactForm();
    }

})();
