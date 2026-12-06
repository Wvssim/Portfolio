import { Link } from "@/types";
import { BASE_PATH } from "@/lib/asset-path";

const links: Link[] = [
  {
    title: 'Home',
    titleKey: 'home',
    href: '/',
    thumbnail: `${BASE_PATH}/assets/nav-link-previews/landing.png`
  },
  {
    title: 'About',
    titleKey: 'about',
    href: '/#about',
    thumbnail: `${BASE_PATH}/assets/nav-link-previews/about.png`
  },
  {
    title: 'Skills',
    titleKey: 'skills',
    href: '/#skills',
    thumbnail: `${BASE_PATH}/assets/nav-link-previews/skills.png`
  },
  {
    title: 'Projects',
    titleKey: 'projects',
    href: '/#projects',
    thumbnail: `${BASE_PATH}/assets/nav-link-previews/projects.png`
  },
  // {
  //   title: 'Skills',
  //   href: '/skills',
  //   thumbnail: `${BASE_PATH}/assets/nav-link-previews/skills.png`
  // },
  // {
  //   title: 'Testimonials',
  //   href: '/testimonials',
  //   thumbnail: `${BASE_PATH}/assets/nav-link-previews/testimonials.png`
  // },
  {
    title: 'Blogs',
    titleKey: 'blogs',
    href: '/blogs',
    thumbnail: `${BASE_PATH}/assets/nav-link-previews/blog.png`,
  },
  {
    title: 'Contact',
    titleKey: 'contact',
    href: '/#contact',
    thumbnail: `${BASE_PATH}/assets/nav-link-previews/contact.png`
  }
];

export { links };
