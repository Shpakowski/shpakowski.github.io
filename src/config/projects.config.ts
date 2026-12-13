export interface ProjectConfig {
  id: string;
  featured?: boolean;
  nameKey: string;
  taglineKey?: string;
  descriptionKey: string;
  /** Path relative to /public or external URL */
  logo: string;
  /** Optional light/dark interface preview screenshots for featured cards */
  preview?: {
    light: string;
    dark: string;
    altKey: string;
  };
  /** Accent color for top-bar and hover glow */
  accent: {
    bar: string;       // Tailwind bg class
    glow: string;      // box-shadow rgba string
    border: string;    // Tailwind border-color class on hover
  };
  href?: string;
  iosHref?: string;
  androidHref?: string;
  stack?: string[];
}

export const PROJECTS_CONFIG: ProjectConfig[] = [
  {
    id: 'mcp-coop-factory',
    featured: true,
    nameKey: 'projects.mcpCoopFactory.name',
    taglineKey: 'projects.mcpCoopFactory.tagline',
    descriptionKey: 'projects.mcpCoopFactory.description',
    logo: '/logos/mcp-coop-header-logo.png',
    preview: {
      light: '/projects/mcp-coop-parchment.webp',
      dark: '/projects/mcp-coop-blueprint.webp',
      altKey: 'projects.mcpCoopFactory.previewAlt',
    },
    accent: {
      bar: 'bg-teal-500',
      glow: 'rgba(20,184,166,0.14)',
      border: 'hover:border-teal-400/40 dark:hover:border-cyan-400/40',
    },
    href: 'https://mcpcoop.org/',
    stack: ['Swift 6.4', 'MCP', 'Context Graph', 'Local SLMs', 'Linux Micro-VM'],
  },
  {
    id: 'holdy',
    nameKey: 'projects.holdy.name',
    descriptionKey: 'projects.holdy.description',
    logo: '/logos/holdy_icon.png',
    accent: {
      bar: 'bg-blue-500',
      glow: 'rgba(59,130,246,0.12)',
      border: 'hover:border-blue-400/40',
    },
    href: 'https://holdy-app.web.app/download',
    stack: ['Flutter', 'Dart', 'Riverpod', 'Firebase', 'Apple & Google Wallet'],
  },
  {
    id: 'beerhandshake',
    nameKey: 'projects.beerhandshake.name',
    descriptionKey: 'projects.beerhandshake.description',
    logo: '/logos/beerhandshake_icon.jpg',
    accent: {
      bar: 'bg-amber-500',
      glow: 'rgba(245,158,11,0.12)',
      border: 'hover:border-amber-400/40',
    },
    iosHref: 'https://apps.apple.com/us/app/beerhandshake/id6772492609',
    androidHref: 'https://play.google.com/store/apps/details?id=org.mcpcoop.beer.handshake',
    stack: ['Flutter', 'Dart', 'Riverpod', 'Supabase', 'WebSockets'],
  },
  {
    id: 'znichka',
    nameKey: 'projects.znichka.name',
    descriptionKey: 'projects.znichka.description',
    logo: '/logos/znichka_icon.jpg',
    accent: {
      bar: 'bg-violet-500',
      glow: 'rgba(139,92,246,0.12)',
      border: 'hover:border-violet-400/40',
    },
    iosHref: 'https://apps.apple.com/app/znichka-match-numbers-puzzle/id6793941409',
    androidHref: 'https://play.google.com/store/apps/details?id=org.mcpcoop.znichka',
    stack: ['Flutter', 'Dart', 'Riverpod', 'Local-First', 'SQLite'],
  },
  {
    id: 'pipot',
    nameKey: 'projects.pipot.name',
    descriptionKey: 'projects.pipot.description',
    logo: '/logos/pipot_icon.jpg',
    accent: {
      bar: 'bg-red-500',
      glow: 'rgba(239,68,68,0.12)',
      border: 'hover:border-red-400/40',
    },
    iosHref: 'https://apps.apple.com/us/app/pipot-city-quest-guide/id6778160601',
    stack: ['Flutter', 'Dart', 'PostGIS', 'SQLite', 'Offline-First'],
  },
];
