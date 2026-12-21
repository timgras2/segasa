const email = "website@segasa.nl";

export const site = {
  name: "Segasa",
  locale: "en",
  email,
  emailHref: `mailto:${email}`,
  contactHref: "/#contact",
  title: "Segasa — Independent strategic AI consultancy",
  description:
    "Segasa helps leadership teams make AI practical. Your team learns to test ideas with employees, see what improves their work and decide where to invest.",
  navigation: [
    { label: "Programme", href: "/#programme" },
    { label: "In practice", href: "/#examples" },
    { label: "Advisory", href: "/#advisory" },
    { label: "About", href: "/#about" },
  ],
  labels: {
    contact: "Get in touch",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    menu: "Menu",
    close: "Close",
    primaryNavigation: "Main navigation",
    footerNavigation: "Footer navigation",
    home: "Segasa home",
    skip: "Skip to content",
    footerDescription: "Independent strategic AI consultancy.",
    copyright: "Segasa. All rights reserved.",
  },
  contact: {
    eyebrow: "Get in touch",

    description:
      "Send Tim a few lines about the decision you face, who’s on your team and what you’ve tried so far.",
  },
  notFound: {
    eyebrow: "404 / Page not found",
    title: "A clearer way back.",
    description:
      "This page isn’t here. Head to the homepage to explore how Segasa can help.",
    action: "Back to Segasa",
  },
} as const;
