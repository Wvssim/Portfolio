export interface Link {
  title: string;
  // key into translations.nav, used in place of `title` when set
  titleKey?: "home" | "about" | "skills" | "projects" | "blogs" | "contact";
  href: string;
  thumbnail: string;
  target?: string;
}
