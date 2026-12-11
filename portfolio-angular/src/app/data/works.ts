export interface WorkLink {
  label: string;
  href: string;
  /** secondary (outlined) button style */
  alt?: boolean;
}

export interface Work {
  category: string;
  title: string;
  /** the title links here */
  url: string;
  description: string;
  tags: string[];
  links: WorkLink[];
}

const COURIER_REPO = 'https://github.com/Sherlock67/Courier-System-Improvised/tree/main';

export const WORKS: Work[] = [
  {
    category: 'Web Application',
    title: 'Courier System',
    url: COURIER_REPO,
    description:
      'A courier and parcel management system built on a layered .NET solution — separate business, data access and entity layers behind both an MVC web front end and a REST API, with Docker support for deployment.',
    tags: ['C#', 'ASP.NET MVC', 'Web API', 'Entity Framework', 'MSSQL', 'Docker'],
    links: [
      { label: 'Live Site', href: 'https://courierx.runasp.net' },
      { label: 'View on GitHub', href: COURIER_REPO, alt: true },
    ],
  },
];
