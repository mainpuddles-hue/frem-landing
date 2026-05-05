import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["fi", "en"],
  defaultLocale: "fi",
  pathnames: {
    "/": "/",
    "/jarjestajille": {
      fi: "/jarjestajille",
      en: "/for-organizers",
    },
    "/info": "/info",
    "/privacy": {
      fi: "/tietosuoja",
      en: "/privacy",
    },
  },
});
