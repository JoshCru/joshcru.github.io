export interface ContactLink {
  label: string;
  href: string;
}

// Shared by the home page and the contact page.
export const contactLinks: ContactLink[] = [
  { label: 'Email', href: 'mailto:joshcruzado2003@gmail.com' },
  { label: 'GitHub', href: 'https://github.com/joshcru' },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/joshua-cruzado' },
];
