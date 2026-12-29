/*
  All the words and links for the site live in this one file.
  To change a link or a project description, edit it here — the
  components just read from this data and render it.
*/

export const links = {
  github: "https://github.com/Adimchin",
  linkedin: "https://www.linkedin.com/in/nkoro-fortune-85434a44a",
  email: "nkorofortune@gmail.com",
};

export type Project = {
  slug: string;
  index: string;
  name: string;
  status: string;
  /* Problem first: what this solves, before any technology is named. */
  problem: string;
  highlights: string[];
  /* Optional honest note shown in a highlighted box. */
  note?: string;
  stack: string[];
  /* Screenshot of the live site, shown inside the browser frame. */
  screenshot: string;
  screenshotAlt: string;
  liveUrl: string;
  liveLabel: string;
  githubUrl: string;
  /* Optional live backend API link, for full-stack projects. */
  apiUrl?: string;
  /* "panel" renders the inverted (dark in light mode) treatment. */
  variant: "panel" | "surface";
};

export const projects: Project[] = [
  {
    slug: "nexus-shop",
    index: "01",
    name: "Nexus Shop",
    status: "Live",
    problem:
      "Lets shoppers buy electronic equipment online without visiting a physical store, while the owner manages products, categories and stock from a protected admin dashboard with role-based access — instead of tracking inventory by hand.",
    highlights: [
      "Full storefront with categories, featured products and clear pricing",
      "Protected admin dashboard for products, categories and inventory",
      "Role-based access: only admin accounts can reach the dashboard",
      "Sign-up and sign-in secured with JWT auth",
      "Separate frontend and backend, deployed and running live",
    ],
    note: "The admin dashboard and inventory tools sit behind sign-in, so they are not visible on the public storefront. I am happy to walk through them live — just ask.",
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "Postgres",
      "JWT auth",
      "Vercel",
      "Railway",
      "Neon",
    ],
    screenshot: "/screenshots/nexus-shop.jpg",
    screenshotAlt: "Nexus Shop storefront homepage with featured electronic products",
    liveUrl: "https://nexus-shop-frontend.vercel.app/",
    liveLabel: "nexus-shop-frontend.vercel.app",
    githubUrl: "https://github.com/Adimchin/nexus-shop-frontend",
    apiUrl: "https://nexus-shop-backend-production.up.railway.app/",
    variant: "panel",
  },
  {
    slug: "movieworld",
    index: "02",
    name: "MovieWorld",
    status: "Live · finished for now",
    problem:
      "Helps users browse, search and decide what to watch next, with detailed pages for movies and TV series instead of scrolling through endless lists with no information.",
    highlights: [
      "Browse popular movies, TV series and genres like action",
      "Search across the TMDB catalogue",
      "Detail pages with the information needed to pick what to watch",
      "Loading skeletons, error and empty states handled properly",
      "Fully typed API responses — no `any` in the data layer",
    ],
    stack: ["React", "Vite", "TypeScript", "Tailwind CSS", "TMDB API", "Vercel"],
    screenshot: "/screenshots/movieworld.jpg",
    screenshotAlt: "MovieWorld homepage browsing popular movies",
    liveUrl: "https://adimchin-movie-recommender-app.vercel.app/",
    liveLabel: "adimchin-movie-recommender-app.vercel.app",
    githubUrl: "https://github.com/Adimchin/movie-recommender-app",
    variant: "surface",
  },
];

export const skillGroups = [
  {
    title: "Frontend",
    skills: ["Next.js", "React", "TypeScript", "JavaScript", "Tailwind CSS", "HTML & CSS"],
  },
  {
    title: "Backend",
    skills: ["Node.js", "Express", "REST APIs", "JWT auth"],
  },
  {
    title: "Database & tools",
    skills: ["Postgres", "Neon", "Railway", "Vercel", "Git & GitHub", "pgAdmin"],
  },
];

/* Words shown in the scrolling strip under the hero. */
export const marqueeWords = [
  "Next.js",
  "React",
  "TypeScript",
  "Node.js",
  "Express",
  "Postgres",
  "Tailwind CSS",
  "REST APIs",
];
