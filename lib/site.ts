/**
 * Single source of truth for business information, services, projects and reviews.
 * Everything displayed on the site is read from this file so the owner can update
 * content without touching component code.
 */

export const site = {
  name: "Canada Standard Roofing",
  shortName: "Canada Standard Roofing",
  tagline: "Reliable Roofing. Quality That Protects.",
  phone: {
    display: "+1 647-572-4212",
    href: "tel:+16475724212",
  },
  email: "service@canadasroofing.com",
  address: {
    street: "33 Saddleback Ct",
    city: "Scarborough",
    region: "ON",
    postal: "M1R 4X7",
    country: "Canada",
    full: "33 Saddleback Ct, Scarborough, ON M1R 4X7, Canada",
    locality: "Scarborough, ON M1R 4X7",
  },
  hours: "Monday – Sunday · 6:00 AM – 10:00 PM",
  hoursShort: "7 days a week, 6 AM – 10 PM",
  geo: { lat: 43.8039803, lng: -79.1745207 },
  maps: {
    placeId: "ChIJu_nm7IPO1IkRzDo5UBniXqE",
    directions:
      "https://www.google.com/maps/dir/?api=1&destination=Canada%20Standard%20Roofing%2C%2033%20Saddleback%20Ct%2C%20Scarborough%2C%20ON%20M1R%204X7&destination_place_id=ChIJu_nm7IPO1IkRzDo5UBniXqE",
    embed:
      "https://www.google.com/maps?q=Canada%20Standard%20Roofing%2C%2033%20Saddleback%20Ct%2C%20Scarborough%2C%20ON%20M1R%204X7&z=15&output=embed",
    listing:
      "https://www.google.com/maps/place/?q=place_id:ChIJu_nm7IPO1IkRzDo5UBniXqE",
  },
  /**
   * Add the company's Facebook page URL here and it appears in the header,
   * contact section and footer. Left empty, no link is rendered — nothing broken.
   */
  facebookUrl: "" as string,
  establishedNote: "Serving Scarborough, Toronto & the GTA",
} as const;

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "About Us", href: "#about" },
  { label: "Our Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
] as const;

export const services = [
  {
    icon: "home",
    title: "Residential Roofing",
    description:
      "New roofs, re-roofs and repairs for houses across Scarborough and the GTA — from bungalows to steep multi-gable homes.",
  },
  {
    icon: "building",
    title: "Commercial Roofing",
    description:
      "Flat and low-slope roofing for commercial and industrial buildings, scheduled to work around your operating hours.",
  },
  {
    icon: "wrench",
    title: "Roof Repair",
    description:
      "Leaks, missing or lifted shingles, storm damage and failed flashing — traced to the source and repaired properly.",
  },
  {
    icon: "replace",
    title: "Roof Replacement",
    description:
      "Full tear-off and rebuild with new underlayment, ice-and-water protection, drip edge and flashing before the first shingle goes down.",
  },
  {
    icon: "flat",
    title: "Flat Roofing",
    description:
      "Low-slope membrane systems for porches, additions, garages and commercial buildings, installed and maintained.",
  },
  {
    icon: "metal",
    title: "Metal Roofing",
    description:
      "Metal roofing installation for homeowners looking for a long service life and little ongoing maintenance.",
  },
  {
    icon: "cedar",
    title: "Cedar Roofing",
    description:
      "Cedar shingle installation and repair, including cedar breather, ventilation and ice-and-water protection.",
  },
  {
    icon: "gutter",
    title: "Eavestroughs & Gutters",
    description:
      "Seamless eavestrough, soffit and fascia work that moves water away from your roof edge and foundation.",
  },
] as const;

export type ServiceTitle = (typeof services)[number]["title"];

export const reasons = [
  {
    title: "Quality workmanship",
    body: "Your roof is installed by our own crew, with the materials and scope agreed in writing before work begins — no surprises halfway through.",
  },
  {
    title: "Clear communication",
    body: "One point of contact from the first call to the final walk-through. Questions get answered, and you always know what happens next.",
  },
  {
    title: "Attention to detail",
    body: "Valleys, vents, flashing and drip edge are the details that keep water out. We finish them properly instead of covering them up.",
  },
  {
    title: "Reliable service",
    body: "We arrive when we say we will, keep the site organized, and leave your property clean at the end of each day.",
  },
  {
    title: "Customer-focused solutions",
    body: "We repair where a repair makes sense and recommend replacement only when it is genuinely the better call — then explain why.",
  },
] as const;

/**
 * Authentic company project photography supplied for this site.
 * Files live in /public/images/projects — replace a file (same name) or add a new
 * entry here to update the gallery. See public/images/projects/README.md.
 */
export const projects = [
  {
    src: "/images/projects/project-03.webp",
    alt: "Shingle installation in progress over new underlayment on a residential roof",
    caption: "Shingle installation in progress",
    detail: "New underlayment laid before the first course",
  },
  {
    src: "/images/projects/project-05.webp",
    alt: "Completed grey architectural shingle roof and white fascia on a two-storey home",
    caption: "Completed shingle roof",
    detail: "Architectural shingles and finished fascia",
  },
  {
    src: "/images/projects/project-01.webp",
    alt: "Vent stack flashing sealed on a flat roof beside a paved terrace",
    caption: "Vent stack & flashing",
    detail: "Sealed penetration on a flat roof section",
  },
  {
    src: "/images/projects/project-04.webp",
    alt: "Completed blue-grey shingle roof on a house viewed from above",
    caption: "Roof replacement complete",
    detail: "Full shingle course, ridge to eavestrough",
  },
  {
    src: "/images/projects/project-02.webp",
    alt: "Flat roof being cleared with a gutter cleaning tool",
    caption: "Flat roof & gutter service",
    detail: "Clearing debris and checking drainage",
  },
] as const;

/**
 * Real customer reviews published on the company's Google Business Profile.
 * Quoted verbatim. Do not edit the wording, and do not add reviews here that
 * cannot be verified on Google.
 */
export const reviews = [
  {
    quote:
      "Jay and his team are pro's and did great work on what was a fairly complex cedar + flat roof job. Jay was responsive to questions and provided a detailed outline of the expected work and pricing. He came in on budget and on time, the price was fair and the work was top notch. I have recommended Jay and his team to friends and will continue to do so.",
    name: "Google review",
    meta: "Cedar & flat roof project · Scarborough",
  },
  {
    quote:
      "We had a fantastic experience with this team. They were punctual, friendly, and handled the repair quickly and efficiently. Everything was explained clearly, and we felt confident in their work from start to finish. The cost was fair, and the quality exceeded our expectations. Definitely a service we would use again!",
    name: "Brendon Mayer",
    meta: "Google review",
  },
  {
    quote:
      "These guys are awesome!! Very professional did our Roof replacement today, they were efficient and fast. Highly recommended.",
    name: "Brander Kalaw",
    meta: "Google review",
  },
] as const;

export const reviewSummary = {
  rating: "5.0",
  count: 81,
  source: "Google reviews",
} as const;

export const serviceAreas = [
  "Scarborough",
  "Toronto",
  "Greater Toronto Area",
] as const;
