export interface NavItem {
  readonly label: string;
  readonly path: string;
  readonly isExternal?: boolean;
}

export const mainNavigation: readonly NavItem[] = [
  { label: 'Work', path: '/work' },
  { label: 'About', path: '/#about' },
  { label: 'Services', path: '/#services' },
  { label: 'Contact', path: '/#contact' },
];

export const footerNavigation: readonly NavItem[] = [
  { label: 'Work', path: '/work' },
  { label: 'About', path: '/#about' },
  { label: 'Contact', path: '/#contact' },
];
