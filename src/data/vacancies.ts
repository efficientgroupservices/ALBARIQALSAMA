/** Add a role only when it is genuinely open. Remove it when it is filled. */
export type Vacancy = {
  title: string;
  location: string;
  type: string;
  summary: string;
  requirements: string[];
};

export const vacancies: Vacancy[] = [];

/** Trades a candidate can choose on the application form. */
export const trades = [
  "AC technician",
  "Plumbing technician",
  "Carpenter",
  "Wood flooring installer",
  "Plasterer",
  "General maintenance worker",
  "Skilled helper",
  "Office or coordination role",
  "Other",
];
