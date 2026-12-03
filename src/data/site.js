export const SITE_INFO = {
  name: "Rotary Club of Karachi Quaid",
  shortName: "RCK Quaid",
  district: "RID 3271",
  motto: "Service Above Self",
  description:
    "A Rotary club in Karachi bringing people together through fellowship and community service.",
  meeting: {
    schedule: "Contact the secretariat for meeting dates",
    venue: "Venue confirmed for each meeting",
    address: "Karachi, Pakistan",
    mapsUrl:
      "/contact-us/#contact-form",
  },
  secretariat: {
    address: "231, Muhammadi House, I.I. Chundrigar Road, Karachi – 74000",
    subtitle: "Financial & Commercial District Center",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Muhammadi+House+I.I.+Chundrigar+Road+Karachi",
    phones: [
      { label: "(9221) 3241-1458", href: "tel:+922132411458" },
      { label: "(9221) 3246-0541", href: "tel:+922132460541" },
    ],
    fax: "(92-21) 3242-2379",
    emails: [
      { label: "info@rck.org.pk", href: "mailto:info@rck.org.pk" },
      { label: "rotarykhi@gmail.com", href: "mailto:rotarykhi@gmail.com" },
      { label: "info@rid3271.org", href: "mailto:info@rid3271.org" },
    ],
    primaryEmail: "info@rid3271.org",
    districtWebsite: {
      label: "rid3271.org",
      href: "https://rid3271.org",
    },
  },
  socials: [
    {
      name: "Facebook",
      href: "https://www.facebook.com/rckquaid",
      ariaLabel: "Rotary Club of Karachi Quaid on Facebook",
    },
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/in/rotary-club-of-karachi-quaid-a3ba22420/",
      ariaLabel: "Rotary Club of Karachi Quaid on LinkedIn",
    },
    {
      name: "Instagram",
      href: "https://www.instagram.com/rckquaid/",
      ariaLabel: "Rotary Club of Karachi Quaid on Instagram",
    },
  ],
  poweredBy: {
    name: "Digitech Infra",
    href: "https://www.digitechinfra.com/",
  },
};

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about/" },
  { label: "Our Causes", href: "/our-causes/" },
  { label: "Projects", href: "/projects/" },
  { label: "Leadership", href: "/leadership/" },
  { label: "Events", href: "/events/" },
  { label: "Contact Us", href: "/contact-us/" },
];

export const FOOTER_QUICK_LINKS = [
  { label: "About Club", href: "/about/" },
  { label: "Our Projects", href: "/projects/" },
  { label: "Leadership", href: "/leadership/" },
  { label: "Contact Us", href: "/contact-us/" },
  { label: "Rotary District 3271", href: "https://rid3271.org", external: true },
];

export const CORE_FOCUS_AREAS = [
  {
    id: "education",
    title: "Education",
    description:
      "Supporting learning, literacy, and access to education.",
    icon: "/images/graduation.svg",
    alt: "Education focus icon",
  },
  {
    id: "healthcare",
    title: "Healthcare",
    description:
      "Promoting disease prevention and access to care.",
    icon: "/images/health-shield.svg",
    alt: "Healthcare focus icon",
  },
  {
    id: "clean-water",
    title: "Clean Water",
    description:
      "Supporting safe water, sanitation, and hygiene.",
    icon: "/images/water_full.svg",
    alt: "Clean water focus icon",
  },
  {
    id: "youth-empowerment",
    title: "Youth Empowerment",
    description:
      "Encouraging young people to develop leadership and service skills.",
    icon: "/images/group.svg",
    alt: "Youth empowerment focus icon",
  },
];

export const PROJECTS = [
  {
    id: "education",
    category: "Education",
    title: "Scholarships & School Support",
    summary:
      "Education and literacy are priorities for community service.",
    details:
      "Ask the club about current education initiatives and opportunities to support learning.",
    image: "/images/education-image.png",
    alt: "Education and school support",
  },
  {
    id: "healthcare",
    category: "Healthcare",
    title: "Community Medical Camps & Wellness",
    summary:
      "Disease prevention and access to healthcare are priorities for Rotary service.",
    details:
      "Contact the club for details of current health activities and ways to participate.",
    image: "/images/healthcare.png",
    alt: "Community healthcare",
  },
  {
    id: "clean-water",
    category: "Clean Water",
    title: "Water, Sanitation & Hygiene",
    summary:
      "Supporting safe water, sanitation, and hygiene.",
    details:
      "Contact the club to learn about current water initiatives and partnership opportunities.",
    image: "/images/clean-water.png",
    alt: "Clean water access",
  },
  {
    id: "environment",
    category: "Environment",
    title: "Environmental Stewardship",
    summary:
      "Environmental service supports healthier surroundings and responsible use of resources.",
    details:
      "Ask the club about opportunities to take part in environmental activities.",
    image: "/images/environment.png",
    alt: "Environmental stewardship",
  },
];

export const LEGACY_REDIRECTS = [
  { from: "/index.html", to: "/" },
  { from: "/leadership.html", to: "/leadership/" },
  { from: "/contact-us.html", to: "/contact-us/" },
  { from: "/pdg-m-rizwan-adhia.html", to: "/pdg-m-rizwan-adhia/" },
  { from: "/nadeem-polani.html", to: "/nadeem-polani/" },
  { from: "/adnan-saeed.html", to: "/adnan-saeed/" },
];
