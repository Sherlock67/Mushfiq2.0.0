export const CV_URL =
  'https://drive.google.com/drive/folders/17I9TikWmKHpqSOEnd2AnsRMCWoZSUUmd?usp=sharing';

export interface NavLink {
  href: string;
  label: string;
}

export const NAV_LINKS: NavLink[] = [
  { href: '#intro', label: 'Intro' },
  { href: '#about', label: 'About' },
  { href: '#resume', label: 'Resume' },
  { href: '#research', label: 'Research & Publications' },
  { href: '#competitions', label: 'Competitions' },
  { href: '#works', label: 'Works' },
  { href: '#footer', label: 'Contact' },
];
