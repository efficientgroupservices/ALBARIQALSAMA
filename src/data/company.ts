/**
 * COMPANY DETAILS: the only file to edit when details are verified.
 *
 * `null` means "not verified yet". The site then shows a marked placeholder
 * (or hides the feature) and leaves the detail out of the Google business data.
 * Replace null with the real value and every page updates.
 */

type Unverified<T> = T | null;

export const company = {
  /** Exactly as written on the trade licence. */
  name: "ALBARIQ ALSAMA TECHNICAL SERVICES CO.",
  shortName: "ALBARIQ ALSAMA",
  city: "Dubai",
  country: "United Arab Emirates",
  location: "Dubai, United Arab Emirates",
  copyrightYear: 2026,

  positioning:
    "ALBARIQ ALSAMA TECHNICAL SERVICES CO. is a Dubai-based technical services business focused on providing maintenance solutions and technical workforce support to meet customer requirements.",

  /** International format, e.g. "+971 4 123 4567" */
  phone: "+971 50 166 6879" as Unverified<string>,
  /** International format, e.g. "+971 50 123 4567" */
  whatsapp: "+971 50 166 6879" as Unverified<string>,
  email: "info@albariqalsama.com" as Unverified<string>,
  /** Registered address, e.g. "Office 10, Example Building, Al Qusais, Dubai" */
  address:
    "Office No. 209, Sharjah Islamic Building, Al Qusais 2, near Al Tawar Centre, Dubai, United Arab Emirates" as Unverified<string>,
  /** P.O. Box number only, e.g. "12345". Shown as "P.O. Box 12345, Dubai". */
  poBox: "20835" as Unverified<string>,
  /** e.g. "Monday to Saturday, 8:00 am to 6:00 pm" */
  hours: "Monday to Saturday, 9:00 am to 6:00 pm" as Unverified<string>,
  /** The same hours for Google's business data. Keep in step with `hours`. Times in 24-hour format. */
  openingHours: {
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: "09:00",
    closes: "18:00",
  } as Unverified<{ days: string[]; opens: string; closes: string }>,

  /**
   * Google Maps > Share > Embed a map > copy only the src="..." link.
   * It must start with https://www.google.com/maps/embed
   */
  mapEmbedUrl: null as Unverified<string>,

  /** Only genuine company profiles, e.g. { name: "LinkedIn", url: "https://..." } */
  social: [
    { name: "Facebook", url: "https://www.facebook.com/albariqalsama" },
  ] as { name: string; url: string }[],

  /** Shown in the footer and on the documents page once filled in. */
  tradeLicence: null as Unverified<{
    number: string;
    authority: string;
    expiry?: string;
  }>,
};

/**
 * LICENCE CHECK
 * true  = the activity is on the trade licence: shown with no note
 * false = not confirmed yet: shown with "Subject to licence and approvals"
 * "hide" = not licensed: removed from the website
 */
export type LicenceState = true | false | "hide";

export const licence = {
  acInstallation: false as LicenceState,
  electricalTechnicians: false as LicenceState,
  generalMaintenance: false as LicenceState,
};

/**
 * Set to true only if the company holds MOHRE approval for manpower supply or
 * temporary employment. While false, the workforce page states plainly that
 * those regulated services are not being offered.
 */
export const manpowerSupplyApproved = false;

/**
 * Set to true after a UAE lawyer has reviewed the Privacy Policy, Terms and
 * Cookie Policy. While false, those pages carry a short "draft" notice.
 */
export const legalTextReviewed = false;

/**
 * COMPANY DOCUMENTS PAGE (/company-documents)
 * Off by default: the page returns "not found" and is not linked anywhere.
 * To use it, put the PDF in /public/documents, list it here and set enabled: true.
 */
export const documents = {
  enabled: false,
  items: [] as {
    title: string;
    issuer: string;
    reference?: string;
    validUntil?: string;
    /** e.g. "/documents/trade-licence.pdf" */
    file?: string;
  }[],
};
