interface FooterLink {
  href: string;
  label: string;
}

interface FooterProps {
  links: FooterLink[];
  copyright: string;
}

export { FooterProps, FooterLink };
