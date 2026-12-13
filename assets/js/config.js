/* Rizorsa website settings. Edit this file only; no other code changes are needed.
   formEndpoint: the URL that receives contact-form submissions (for example a form service or a script on your host).
                 Leave it EMPTY ("") until a real, tested endpoint exists. While it is empty the form runs in
                 PREVIEW mode: nothing is sent and the visitor is told to email instead.
   formExtraFields: hidden fields some form services need. Do NOT put passwords or private keys here: this file is public.
   contactEmail / contactPhone: shown in the preview message. Keep them the same as the footer text in each page. */
window.RIZORSA_CONFIG = {
  formEndpoint: "",
  formExtraFields: {},
  contactEmail: "info@rizorsa.com",
  contactPhone: "+356 9977 4720"
};
