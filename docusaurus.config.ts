import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const config: Config = {
  title: 'phpwcms User Manual',
  tagline: 'How to run and edit a phpwcms website',
  favicon: 'img/favicon.ico',

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
  },

  // Set the production url of your site here
  url: process.env.SITE_URL || 'https://www.phpwcms.org',
  // Set the /<baseUrl>/ pathname under which your site is served
  baseUrl: process.env.BASE_URL || '/',

  organizationName: 'slackero',
  projectName: 'phpwcms-manual',

  onBrokenLinks: 'throw',
  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'throw',
    },
  },

  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'de', 'fr', 'it', 'es', 'pl', 'ru'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          routeBasePath: '/',
          sidebarPath: './sidebars.ts',
          editUrl: 'https://github.com/slackero/phpwcms-manual/edit/main/docs/',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  plugins: [
    'docusaurus-plugin-image-zoom',
    [
      '@docusaurus/plugin-client-redirects',
      {
        // Add {from: '/old-path', to: '/new-path'} entries when pages move.
        redirects: [],
      },
    ],
  ],

  themes: [
    [
      '@easyops-cn/docusaurus-search-local',
      {
        hashed: true,
        language: ['en', 'de', 'fr', 'it', 'es', 'pl', 'ru'],
        indexDocs: true,
        indexBlog: false,
        docsRouteBasePath: '/',
      },
    ],
  ],

  themeConfig: {
    image: 'img/phpwcms-social-card.png',
    colorMode: {
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'User Manual',
      logo: {
        alt: 'phpwcms',
        src: 'img/phpwcms-logo.svg',
        srcDark: 'img/phpwcms-logo-white.svg',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'gettingStarted',
          position: 'left',
          label: 'Getting started',
        },
        {
          type: 'docSidebar',
          sidebarId: 'roleEditor',
          position: 'left',
          label: 'Editor',
        },
        {
          type: 'docSidebar',
          sidebarId: 'roleAdministrator',
          position: 'left',
          label: 'Administrator',
        },
        {
          type: 'docSidebar',
          sidebarId: 'roleIntegrator',
          position: 'left',
          label: 'Integrator',
        },
        {
          type: 'docSidebar',
          sidebarId: 'tips',
          position: 'left',
          label: 'Tips & tricks',
        },
        {
          type: 'localeDropdown',
          position: 'right',
        },
        {
          href: 'https://github.com/slackero/phpwcms-manual',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Manual',
          items: [
            {
              label: 'phpwcms User Manual',
              to: '/',
            },
          ],
        },
        {
          title: 'phpwcms',
          items: [
            {
              label: 'phpwcms.org',
              href: 'https://www.phpwcms.org/',
            },
            {
              label: 'phpwcms source',
              href: 'https://github.com/slackero/phpwcms',
            },
            {
              label: 'Support forum',
              href: 'https://forum.phpwcms.org/',
            },
          ],
        },
        {
          title: 'Source',
          items: [
            {
              label: 'Manual repository',
              href: 'https://github.com/slackero/phpwcms-manual',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Oliver Georgi and contributors. Built with Docusaurus.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
    zoom: {
      selector: '.markdown img',
      background: {
        light: 'rgb(255, 255, 255)',
        dark: 'rgb(50, 50, 50)',
      },
      config: {
        margin: 24,
      },
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
