export const email = "adepukumaraswamy22@gmail.com";
export const phoneDisplay = "+91 62812 68102";
export const phoneHref = "tel:+916281268102";

export const socials = {
  github: "https://github.com/Kumaraswamy7",
  linkedin: "https://www.linkedin.com/in/adepu-kumaraswamy",

} as const;

/**
 * Opens Gmail's compose window in the browser, addressed to Kumaraswamy
 * with a ready-to-edit subject and message.
 */
export function gmailComposeUrl(
  subject = "Hello Adepu — portfolio enquiry",
  body = "Hi Adepu,\n\nI found your portfolio and wanted to talk about...\n\n",
  to: string = email,
): string {
  const params = new URLSearchParams({
    view: "cm",
    fs: "1",
    to,
    su: subject,
    body,
  });
  return `https://mail.google.com/mail/?${params.toString()}`;
}

export const mailtoUrl = `mailto:${email}`;
