import { licence, type LicenceState } from "./company";
import type { PhotoKey } from "./photos";

export type ScopeRow = {
  item: string;
  covers: string;
  arrangement: string;
  /** Links the row to a licence switch in company.ts */
  licence?: LicenceState;
};

export type Service = {
  slug: string;
  /** Short name for menus and lists */
  name: string;
  summary: string;
  /** The single H1 of the page */
  heading: string;
  intro: string;
  metaTitle: string;
  metaDescription: string;
  photo: PhotoKey;
  photoAlt: string;
  secondPhoto: PhotoKey;
  secondPhotoAlt: string;
  scopeHeading: string;
  scopeIntro: string;
  scope: ScopeRow[];
  settings: { title: string; text: string }[];
  tellUs: string[];
  /** Value preselected in the request form */
  formValue: string;
};

/** Removes rows for activities marked "hide" in company.ts */
export const visible = <T extends { licence?: LicenceState }>(rows: T[]) =>
  rows.filter((row) => row.licence !== "hide");

export const needsNote = (row: { licence?: LicenceState }) => row.licence === false;

export const services: Service[] = [
  {
    slug: "air-conditioning",
    name: "Air Conditioning",
    summary: "Servicing, fault finding and ventilation upkeep for homes and commercial buildings.",
    heading: "Air conditioning maintenance in Dubai",
    intro:
      "Regular servicing keeps cooling steady through the summer and helps catch small faults before a unit stops. We maintain air conditioning and ventilation in apartments, villas, offices, shops and managed buildings.",
    metaTitle: "AC Maintenance Dubai",
    metaDescription:
      "AC maintenance, troubleshooting and ventilation upkeep in Dubai for homes, offices and managed buildings. Hourly visits or planned servicing, quoted in writing.",
    photo: "ac-service",
    photoAlt: "Technician connecting a service hose to an outdoor air conditioning unit",
    secondPhoto: "ac-units",
    secondPhotoAlt: "Three outdoor air conditioning units mounted on the wall of a building",
    scopeHeading: "What our AC service covers",
    scopeIntro: "Each item can be requested on its own or combined in one visit.",
    scope: [
      {
        item: "AC maintenance",
        covers: "Filter and coil cleaning, drain line check, thermostat check and a general inspection of the unit.",
        arrangement: "Single visit or planned",
      },
      {
        item: "AC troubleshooting",
        covers: "Finding the cause of weak cooling, water leaks, unusual noise or a unit that will not start, with a repair quotation.",
        arrangement: "Hourly",
      },
      {
        item: "Ventilation maintenance",
        covers: "Inspection and cleaning of grilles, extract fans and accessible ductwork.",
        arrangement: "Single visit or planned",
      },
      {
        item: "AC installation",
        covers: "Fitting or replacing units, including mounting, pipework connection and a running test.",
        arrangement: "Fixed-scope job",
        licence: licence.acInstallation,
      },
    ],
    settings: [
      {
        title: "Residential AC services",
        text: "Split, window and ducted units in apartments and villas. Tell us how many units you have and when they were last serviced, so we can plan enough time for the visit.",
      },
      {
        title: "Commercial AC maintenance",
        text: "Offices, shops and common areas, with visits arranged around working hours. For buildings with many units, we can agree a maintenance schedule and a list of assets to cover.",
      },
    ],
    tellUs: [
      "Type and number of units",
      "The problem you have noticed, and when it started",
      "Date of the last service, if you know it",
      "Building access hours and any permit needed",
    ],
    formValue: "Air conditioning",
  },
  {
    slug: "plumbing",
    name: "Plumbing & Sanitary",
    summary: "Repairs, water supply and sanitary installations for homes and businesses.",
    heading: "Plumbing services in Dubai",
    intro:
      "From a leaking mixer to a full set of sanitary fittings, we carry out plumbing repairs, maintenance and installation for residential and commercial properties.",
    metaTitle: "Plumbing Services Dubai",
    metaDescription:
      "Plumbing services in Dubai: leak repairs, water supply systems, sanitary installations and maintenance for homes and businesses. Clear written quotations.",
    photo: "plumber",
    photoAlt: "Plumber in overalls working on pipework in a tiled bathroom",
    secondPhoto: "pipework",
    secondPhotoAlt: "Water pipes, valves and gauges in a building plant room",
    scopeHeading: "What our plumbing service covers",
    scopeIntro: "Small repairs can be handled in an hourly visit. Larger work is priced as a fixed scope.",
    scope: [
      {
        item: "Plumbing repairs",
        covers: "Leaks, blocked drains, low pressure, faulty mixers, flush tanks and valves.",
        arrangement: "Hourly",
      },
      {
        item: "Plumbing maintenance",
        covers: "Routine checks of visible pipework, valves, drains and fittings to find wear early.",
        arrangement: "Single visit or planned",
      },
      {
        item: "Water supply systems",
        covers: "Pipework, pumps, water heaters and tank connections inside the property.",
        arrangement: "Hourly or fixed scope",
      },
      {
        item: "Sanitary installations",
        covers: "Fitting or replacing basins, toilets, showers, sinks and mixers.",
        arrangement: "Fixed-scope job",
      },
    ],
    settings: [
      {
        title: "Residential plumbing",
        text: "Kitchens, bathrooms and utility areas in apartments and villas. If water is leaking now, close the main valve first, then send us a photo or short description of the problem.",
      },
      {
        title: "Commercial plumbing",
        text: "Washrooms, pantries and shared services in offices, shops and managed buildings. Work that needs the water supply isolated is planned with the building team in advance.",
      },
    ],
    tellUs: [
      "Where the problem is, and whether water is leaking now",
      "Type of property and floor",
      "Photos of the fitting or area, if you have them",
      "Whether you or we should supply the fittings",
    ],
    formValue: "Plumbing and sanitary",
  },
  {
    slug: "carpentry-building-works",
    name: "Carpentry & Building Works",
    summary: "Joinery repairs, wood flooring, plastering and general building upkeep.",
    heading: "Carpentry and building maintenance in Dubai",
    intro:
      "Doors that no longer close, worn wood floors, cracked plaster: the repairs that keep a property presentable and usable. We handle them individually or as one combined job.",
    metaTitle: "Carpentry & Building Maintenance Dubai",
    metaDescription:
      "Building maintenance in Dubai: carpentry, wood flooring, plastering and general repairs for homes, offices and managed properties. Hourly or fixed-scope work.",
    photo: "carpenter",
    photoAlt: "Carpenter sanding a long wooden board with a power sander",
    secondPhoto: "wood-floor",
    secondPhotoAlt: "Finished light wood flooring in a bright interior with full-height windows",
    scopeHeading: "What our building works cover",
    scopeIntro: "Useful when a unit is being handed over, refreshed or prepared for a new tenant.",
    scope: [
      {
        item: "Carpentry",
        covers: "Doors, frames, cabinets, shelves and other joinery: repair, adjustment and fitting.",
        arrangement: "Hourly or fixed scope",
      },
      {
        item: "Wood flooring",
        covers: "Laying new wood flooring, replacing damaged boards, and fitting skirting and trims.",
        arrangement: "Fixed-scope job",
      },
      {
        item: "Plastering",
        covers: "Filling cracks, patch repairs, and plastering walls and ceilings ready for painting.",
        arrangement: "Fixed-scope job",
      },
      {
        item: "General repair and maintenance",
        covers: "Small repairs around the property, grouped into one visit.",
        arrangement: "Hourly",
        licence: licence.generalMaintenance,
      },
    ],
    settings: [
      {
        title: "Homes",
        text: "Repairs and replacements in occupied homes, with the work area agreed beforehand. Send measurements or photos and we can usually give you a clearer first quotation.",
      },
      {
        title: "Offices and managed properties",
        text: "Snag lists, handover repairs and unit refreshes for property managers and contractors. Send the list and we will quote against each item.",
      },
    ],
    tellUs: [
      "What needs repair or fitting, with photos",
      "Approximate measurements or area",
      "The material or finish you want to match",
      "Your target completion date",
    ],
    formValue: "Carpentry, flooring or plastering",
  },
];

export const serviceHref = (slug: string) => `/services/${slug}`;
export const workforceHref = "/services/workforce-solutions";

export const serviceLinks = [
  ...services.map((s) => ({ name: s.name, href: serviceHref(s.slug), summary: s.summary })),
  {
    name: "Workforce Solutions",
    href: workforceHref,
    summary: "Technicians and helpers by the hour or for a defined job.",
  },
];

type ListedService = { name: string; text: string; href: string; licence?: LicenceState };

export const technicalMaintenance: ListedService[] = [
  {
    name: "Air Conditioning Maintenance",
    text: "Cleaning, inspection and fault finding for split, window and ducted units.",
    href: "/services/air-conditioning",
  },
  {
    name: "Ventilation Systems Maintenance",
    text: "Upkeep of grilles, extract fans and accessible ductwork.",
    href: "/services/air-conditioning",
  },
  {
    name: "Plumbing & Sanitary Works",
    text: "Leak repairs, water supply pipework and sanitary fittings.",
    href: "/services/plumbing",
  },
  {
    name: "Carpentry Works",
    text: "Repair, adjustment and fitting of doors, cabinets and joinery.",
    href: "/services/carpentry-building-works",
  },
  {
    name: "Wood Flooring Works",
    text: "New wood floors, board replacement, skirting and trims.",
    href: "/services/carpentry-building-works",
  },
  {
    name: "Plastering Works",
    text: "Crack repairs, patching and plastering of walls and ceilings.",
    href: "/services/carpentry-building-works",
  },
  {
    name: "General Technical Maintenance",
    text: "Small repairs around a property, grouped into one visit.",
    href: "/services/carpentry-building-works",
    licence: licence.generalMaintenance,
  },
];

export const workforceRoles: ListedService[] = [
  {
    name: "AC Technicians",
    text: "Servicing, cleaning and fault finding on air conditioning units.",
    href: workforceHref,
  },
  {
    name: "Plumbing Technicians",
    text: "Leaks, blockages, fittings and water supply pipework.",
    href: workforceHref,
  },
  {
    name: "Electrical Technicians",
    text: "Maintenance of fittings and fixtures within the approved scope.",
    href: workforceHref,
    licence: licence.electricalTechnicians,
  },
  {
    name: "General Maintenance Workers",
    text: "Routine upkeep and minor repairs across a property.",
    href: workforceHref,
  },
  {
    name: "Skilled Helpers",
    text: "Support for technicians: preparation, handling and finishing.",
    href: workforceHref,
  },
  {
    name: "Technical Support Workers",
    text: "Extra hands for inspections, shutdowns and unit handovers.",
    href: workforceHref,
  },
];

export const arrangements = [
  {
    name: "Hourly",
    suits: "Repairs, fault finding and short task lists",
    priced: "Hourly rate stated in the quotation, with materials listed separately",
  },
  {
    name: "Fixed-scope job",
    suits: "Installations, replacements and projects with a clear end point",
    priced: "One price against a written scope of work",
  },
  {
    name: "Planned maintenance",
    suits: "Buildings and premises that need regular visits",
    priced: "Agreed schedule and price for the assets covered",
  },
];

export const processSteps = [
  {
    title: "Send your request",
    text: "Tell us the service, the location and what you have noticed. Photos help.",
  },
  {
    title: "We review the scope",
    text: "We check the details with you and arrange a site visit if one is needed.",
  },
  {
    title: "You receive a quotation",
    text: "It sets out the work, the arrangement, the price and anything not included.",
  },
  {
    title: "Work is carried out",
    text: "Once you approve, we agree a time and access details and complete the work.",
  },
  {
    title: "Check and handover",
    text: "We go through the finished work with you and note anything that needs follow-up.",
  },
];

export const industries = [
  {
    name: "Residential Properties",
    icon: "home",
    text: "AC servicing, plumbing repairs and carpentry for apartments and villas.",
  },
  {
    name: "Commercial Buildings",
    icon: "building",
    text: "Upkeep of common areas, plant and tenant units, planned with the building team.",
  },
  {
    name: "Offices",
    icon: "office",
    text: "Cooling, washrooms and fit-out repairs arranged around working hours.",
  },
  {
    name: "Retail Establishments",
    icon: "shop",
    text: "Repairs scheduled before opening or after closing where access allows.",
  },
  {
    name: "Property Management Companies",
    icon: "keys",
    text: "Unit turnarounds, tenant requests and snag lists quoted item by item.",
  },
  {
    name: "Construction Contractors",
    icon: "crane",
    text: "Defined packages of AC, plumbing, carpentry, flooring or plaster work.",
  },
  {
    name: "Facility Management Companies",
    icon: "clipboard",
    text: "Trade support for planned and reactive maintenance across your sites.",
  },
  {
    name: "Industrial Facilities",
    icon: "factory",
    text: "Building services upkeep for warehouses, workshops and site offices.",
  },
] as const;

export const reasons = [
  {
    title: "Customer-focused service",
    text: "We start with what you need fixed and how your building operates, then plan the visit around it.",
  },
  {
    title: "Flexible arrangements",
    text: "Book by the hour, agree a fixed scope or set up regular visits. You can use one arrangement or combine them.",
  },
  {
    title: "Technical expertise by trade",
    text: "Air conditioning, plumbing, carpentry, flooring and plastering are each handled as a trade of their own.",
  },
  {
    title: "Professional communication",
    text: "You know who to contact, what has been agreed and what happens next.",
  },
  {
    title: "Transparent quotations",
    text: "Labour, materials and exclusions are written down before work begins.",
  },
  {
    title: "Commitment to quality",
    text: "Finished work is checked with you at handover, against the scope you approved.",
  },
  {
    title: "Responsive support",
    text: "Questions and follow-up points go back to the team that handled your request.",
  },
];

export const serviceOptions = [
  ...services.map((s) => s.formValue),
  "Ventilation",
  "Hourly technician or workforce support",
  "Planned maintenance for a building",
  "Something else",
];
