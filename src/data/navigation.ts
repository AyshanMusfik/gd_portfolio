export interface NavItem {
  readonly label: string;
  readonly path: string;
  readonly isExternal?: boolean;
}

export interface NavActionCta {
  readonly label: string;
  readonly path: string;
  readonly isExternal?: boolean;
}

export const mainNavigation: readonly NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'Work', path: '/work' },
  { label: 'About', path: '/about' },
  { label: 'Contact', path: '/contact' },
];

export const navActionCta: NavActionCta = {
  label: "Let's Talk",
  path: '/contact',
};

export const footerNavigation: readonly NavItem[] = [
  { label: 'Work', path: '/work' },
  { label: 'About', path: '/about' },
  { label: 'Contact', path: '/contact' },
];
