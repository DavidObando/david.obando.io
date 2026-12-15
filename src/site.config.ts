export const SITE = {
  title: 'David Obando',
  description:
    'David Obando writes about G#, .NET, developer tools, and the things he builds.',
  author: 'David Obando',
  url: 'https://david.obando.io',
  github: 'https://github.com/DavidObando',
  repo: 'https://github.com/DavidObando/david.obando.io',
  socials: [
    {
      id: 'github',
      label: 'GitHub',
      handle: 'DavidObando',
      href: 'https://github.com/DavidObando',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      handle: 'daobando',
      href: 'https://www.linkedin.com/in/daobando',
    },
    {
      id: 'twitter',
      label: 'X / Twitter',
      handle: '@DavidObando',
      href: 'https://x.com/DavidObando',
    },
    {
      id: 'bluesky',
      label: 'Bluesky',
      handle: '@davidobando.bsky.social',
      href: 'https://bsky.app/profile/davidobando.bsky.social',
    },
  ],
  projects: [
    {
      index: '01',
      name: 'G#',
      category: 'Language · .NET',
      description:
        'A compact, modern programming language for .NET with Go, Kotlin, and Swift ergonomics, null safety, and structured concurrency.',
      href: 'https://davidobando.github.io/gsharp/',
      cta: 'Explore G#',
    },
    {
      index: '02',
      name: 'Oahu',
      category: 'Desktop · G# + Vulkan',
      description:
        'A standalone desktop audiobook manager written in G# and rendered declaratively with the Goo Vulkan UI framework.',
      href: 'https://github.com/DavidObando/Oahu',
      cta: 'View repo',
    },
    {
      index: '03',
      name: 'Cider',
      category: 'AI · .NET',
      description:
        'Fast, System 1-style decisions and lightweight semantic routing built on LLMs and vector embeddings.',
      href: 'https://github.com/DavidObando/Cider',
      cta: 'View repo',
    },
    {
      index: '04',
      name: 'Hyperplane',
      category: 'AI · Embeddings',
      description:
        'Geometric primitives for fast embedding-based classification and low-latency inference decisions.',
      href: 'https://github.com/DavidObando/Hyperplane',
      cta: 'View repo',
    },
  ],
} as const;
