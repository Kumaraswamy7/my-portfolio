export const ENV = {
  get cookieSecret() { return process.env.BETTER_AUTH_SECRET ?? ""; },
  get databaseUrl() { return process.env.DATABASE_URL ?? ""; },
  get isProduction() { return process.env.NODE_ENV === "production"; },
  get mailHost() { return process.env.SMTP_HOST ?? "smtp.gmail.com"; },
  get mailPort() { return Number(process.env.SMTP_PORT ?? 587); },
  get mailSecure() {
    return process.env.SMTP_SECURE === "true" || (process.env.SMTP_SECURE === undefined && this.mailPort === 465);
  },
  get mailUser() { return process.env.SMTP_USER ?? process.env.MAIL_USER ?? ""; },
  get mailAppPassword() {
    return (process.env.SMTP_PASS ?? process.env.MAIL_APP_PASSWORD ?? "").replace(/\s+/g, "");
  },
  get mailFrom() { return process.env.SMTP_FROM ?? process.env.MAIL_FROM ?? ""; },
};