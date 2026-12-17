export interface ContactLink {
  label: string;
  href: string;
}

// Shared by the home page and the contact page.
export const contactLinks: ContactLink[] = [
  { label: 'Email', href: 'mailto:josh@joshcru.com' },
  { label: 'GitHub', href: 'https://github.com/joshcru' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/josh-crzd/' },
];
