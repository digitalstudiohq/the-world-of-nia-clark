/* =====================================================================
   THE WORLD OF NIA CLARK — SITE CONFIGURATION
   ---------------------------------------------------------------------
   This is the ONLY file you need to edit for:
     • your contact email
     • your main Beacons storefront link
     • your five social media profile links

   HOW TO EDIT
   Replace the text inside the quotation marks. Keep the quotation marks
   and the comma at the end of each line.

   Anything still set to "EMAIL_REQUIRED", "BEACONS_URL_REQUIRED" or
   "SOCIAL_URL_REQUIRED" is treated as NOT SUPPLIED YET:
     • the matching button is shown as inactive ("coming soon")
     • it never links to a random or generic page
   ===================================================================== */

window.NIA_CONFIG = {

  /* ---------------------------------------------------------------
     SETUP HINTS
     true  = while you are setting up, placeholders show the exact
             file name they expect, and a small "Setup checklist"
             button lists everything still missing.
     false = visitors only see elegant "coming soon" placeholders.
     Set this to false once every image and link has been added.
     --------------------------------------------------------------- */
  showSetupHints: false,   /* turned off: the site is ready to publish */

  /* ---------------------------------------------------------------
     CONTACT EMAIL — used by "Work With Nia", the Contact section,
     "Connect" and the footer (shown as text and as an email link).
     --------------------------------------------------------------- */
  contactEmail: "niaclark.collabs@gmail.com",

  /* Subject line pre-filled when someone clicks the email button. */
  contactEmailSubject: "Collaboration enquiry — The World of Nia Clark",

  /* ---------------------------------------------------------------
     CONTACT FORM (the form in the "Contact" section)
     The website has no server of its own, so the form is delivered
     by FormSubmit (formsubmit.co), a free form-to-email service.
     It needs NO account and NO secret key: the address below is
     public anyway (it is shown on the site).

     ONE-TIME ACTIVATION: the very first message sent from the live
     website makes FormSubmit email niaclark.collabs@gmail.com an
     "Activate Form" link. Click it once; every message after that
     arrives in the inbox. Until then the form tells visitors their
     message could not be sent and offers the email link instead.

     Optional, after activation: FormSubmit's activation email also
     gives you a random alias (e.g. "a1b2c3d4e5..."). You can replace
     the email at the end of the endpoint with that alias so the
     address is not visible in the page source:
       "https://formsubmit.co/ajax/YOUR-ALIAS"

     Prefer Formspree? Create a form at formspree.io and paste its
     endpoint, e.g. "https://formspree.io/f/abcdwxyz" (also no key).
     Set endpoint to "" to hide the form and show only the email link.
     --------------------------------------------------------------- */
  contactForm: {
    endpoint: "https://formsubmit.co/ajax/niaclark.collabs@gmail.com",
    subjectPrefix: "New enquiry",           /* email subject: "New enquiry: Brand collaboration — The World of Nia Clark" */
    enquiryTypes: [
      "Brand collaboration",
      "Sponsored content",
      "Partnership enquiry",
      "General enquiry",
      "Other"
    ]
  },

  /* ---------------------------------------------------------------
     MAIN BEACONS STOREFRONT (your Beacons home page).
     Used for the general "Beacons" links in Connect and the footer.
     Individual product links live in products.js, NOT here.
     Example: "https://beacons.ai/yourname"
     --------------------------------------------------------------- */
  beaconsStoreUrl: "https://beacons.ai/itsniaclark",

  /* ---------------------------------------------------------------
     SOCIAL PROFILES — paste the full profile address, including
     https://   Optionally add your @handle so it shows on the site.
     --------------------------------------------------------------- */
  social: {
    instagram: { label: "Instagram", handle: "@niaclarkofficial", url: "https://www.instagram.com/niaclarkofficial" },
    tiktok:    { label: "TikTok",    handle: "@heyitsniaclark",   url: "https://www.tiktok.com/@heyitsniaclark" },
    pinterest: { label: "Pinterest", handle: "",                 url: "https://pin.it/1L86to0Um" },
    x:         { label: "X",         handle: "@theniaclark",      url: "https://x.com/theniaclark" },
    snapchat:  { label: "Snapchat",  handle: "",                 url: "https://snapchat.com/t/xdFXWtyU" }
  },

  /* All prices on the site are US dollars (USD). Prices are set in
     products.js only (one price per product). */
  currency: "USD"
};
