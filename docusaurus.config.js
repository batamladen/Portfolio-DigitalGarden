// @ts-check

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: "Bata's Digital Garden",
  tagline: 'Notes, writeups, articles, blog, and virtual bookshelf',
  favicon: 'img/favicon.ico',

  url: 'https://digitalgarden.batamladen.com',
  baseUrl: '/',

  organizationName: 'batamladen',
  projectName: 'digital-garden',

  onBrokenLinks: 'warn',
  onBrokenMarkdownLinks: 'warn',

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: require.resolve('./sidebars.js'),
          routeBasePath: '/', // Docs served at root
          // editUrl: 'https://github.com/batamladen/digital-garden/tree/main/',
        },
        // Disable the default blog plugin — we use a docs folder for blog instead
        blog: false,
        theme: {
          customCss: require.resolve('./src/css/custom.css'),
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      colorMode: {
        defaultMode: 'dark',
        disableSwitch: true,
        respectPrefersColorScheme: false,
      },

      navbar: {
        title: '',
        logo: {
          alt: 'BataMladen Logo',
          src: 'img/BM-purple.webp',
          href: 'https://digitalgarden.batamladen.com',
        },
        items: [
          {
            to: '/',
            label: 'Welcome',
            position: 'left',
            activeBaseRegex: '^/$',
          },
          {
            type: 'docSidebar',
            sidebarId: 'notesSidebar',
            position: 'left',
            label: 'Notes',
          },
          {
            type: 'docSidebar',
            sidebarId: 'writeupsSidebar',
            position: 'left',
            label: 'Writeups',
          },
          {
            type: 'docSidebar',
            sidebarId: 'articlesSidebar',
            position: 'left',
            label: 'Articles',
          },
          {
            type: 'docSidebar',
            sidebarId: 'blogSidebar',
            position: 'left',
            label: 'Blog',
          },
          {
            to: '/bookshelf',
            label: 'Bookshelf',
            position: 'left',
          },
          {
            href: 'https://batamladen.com',
            label: '← Main Site',
            position: 'right',
          },
        ],
      },

      footer: {
        style: 'dark',
        links: [
          {
            title: 'Garden',
            items: [
              { label: 'Welcome', to: '/' },
              { label: 'Notes', to: '/notes' },
              { label: 'Writeups', to: '/writeups' },
              { label: 'Articles', to: '/articles' },
              { label: 'Blog', to: '/blog' },
              { label: 'Bookshelf', to: '/bookshelf' },
            ],
          },
          {
            title: 'Main Site',
            items: [
              { label: 'Home', href: 'https://batamladen.com' },
              { label: 'About Me', href: 'https://batamladen.com/about.html' },
              { label: 'Portfolio', href: 'https://batamladen.com/portfolio.html' },
              { label: 'Contact', href: 'https://batamladen.com/contact.html' },
            ],
          },
          {
            title: 'Find Me',
            items: [
              { label: 'GitHub', href: 'https://github.com/batamladen' },
              { label: 'Twitter / X', href: 'https://x.com/mbata' },
              { label: 'Wargames Platform', href: 'https://wargames.batamladen.com' },
            ],
          },
        ],
        copyright: `© ${new Date().getFullYear()} Mladen Nikolov · Built with Docusaurus`,
      },

      prism: {
        theme: require('prism-react-renderer').themes.dracula,
        darkTheme: require('prism-react-renderer').themes.dracula,
        additionalLanguages: ['bash', 'python', 'javascript', 'typescript', 'json', 'yaml', 'markdown'],
      },

      tableOfContents: {
        minHeadingLevel: 2,
        maxHeadingLevel: 4,
      },
    }),
};

module.exports = config;