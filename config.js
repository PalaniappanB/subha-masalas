// Shop settings for the Anjarai website.
//
// PREVIEW MODE (now): leave `firebase` as null. The site works fully, but orders and
// product changes are saved only in each visitor's own browser. Good for showing a client.
//
// LIVE MODE: paste the firebaseConfig from your Firebase project below (see SETUP.md),
// and set ownerEmail to the shop owner's login email. Everything stays on the free plan.
window.ANJARAI_CONFIG = {
  // WhatsApp number that receives orders: country code + number, no + or spaces.
  // In live mode the seller can also change this from the dashboard (Shop settings).
  whatsapp: "919876543210",

  // The only email allowed into the seller dashboard in live mode.
  ownerEmail: "",

  // Paste your Firebase web app config here, e.g.
  // firebase: { apiKey: "...", authDomain: "...", projectId: "...", appId: "..." },
  firebase: null
};
