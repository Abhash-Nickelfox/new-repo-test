interface HeaderLink {
  href: string;
  text: string;
}

interface HeaderProps {
  title: string;
  links: HeaderLink[];
}

export type { HeaderLink, HeaderProps };
