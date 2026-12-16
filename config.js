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
     by Web3Forms (web3forms.com), a form-to-email service.

     ACCESS KEY — paste yours between the quotes below.
       1. Go to https://web3forms.com, enter niaclark.collabs@gmail.com
          under "Create your Access Key" and submit.
       2. Web3Forms emails the key to that inbox. It is 36 characters long, in the
          form xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx.
       3. Paste it here, so the line reads  accessKey: "your-key",
     Messages go to the inbox the key was created for.

     Is it OK for the key to be in this public file? Yes: Web3Forms
     says the access key is public, not a secret API key. It can only
     send messages TO that inbox. (Any key a static website uses can
     be read by visitors, so there is no "hidden" place for it.)

     While the key is empty, the form is shown but explains that
     messages cannot be sent yet, and offers the email link instead.
     --------------------------------------------------------------- */
  contactForm: {
    accessKey: "e934960a-6ea6-4a45-adca-ac29e77e9034"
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
