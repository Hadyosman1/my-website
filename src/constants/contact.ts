const EMAIL = "hady.osman.dev@gmail.com";

const CONTACTS = {
  EMAIL,
  PHONE: "201157793069",
  LINKS: {
    WHATSAPP: "https://wa.me/+201157793069",
    LINKEDIN: "https://linkedin.com/in/hady-osman",
    GITHUB: "https://github.com/Hadyosman1",
    EMAIL_LINK: `mailto:${EMAIL}`,
  },
} as const;

export { CONTACTS };
