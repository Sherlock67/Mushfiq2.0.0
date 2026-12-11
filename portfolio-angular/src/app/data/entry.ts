/** One block in the "experience" style list: a job, a paper or a competition. */
export interface Entry {
  /** role, paper title or competition name */
  title: string;
  /** company, venue or result */
  subtitle: string;
  /** employment type, e.g. "Full-time" (jobs only) */
  type?: string;
  date?: string;
  location?: string;
  summary?: string;
  bullets: string[];
  demos?: Demo[];
}

export interface Demo {
  label: string;
  href: string;
  client: string;
  note: string;
}
