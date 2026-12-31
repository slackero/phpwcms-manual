import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const sidebars: SidebarsConfig = {
  gettingStarted: [
    {
      type: 'category',
      label: 'Getting started',
      link: {type: 'doc', id: 'getting-started/index'},
      collapsible: false,
      items: [],
    },
  ],

  roleEditor: [
    {
      type: 'category',
      label: 'Editor',
      link: {type: 'doc', id: 'editor/index'},
      collapsible: true,
      collapsed: false,
      items: [
        {
          type: 'category',
          label: 'Structure',
          link: {type: 'doc', id: 'editor/structure/index'},
          items: [],
        },
        {
          type: 'category',
          label: 'Articles',
          link: {type: 'doc', id: 'editor/articles/index'},
          items: [],
        },
        {
          type: 'category',
          label: 'Content parts',
          link: {type: 'doc', id: 'editor/content-parts/index'},
          items: [
            'editor/content-parts/plaintext',
            'editor/content-parts/text-with-image',
            'editor/content-parts/html',
            'editor/content-parts/wysiwyg-html',
            'editor/content-parts/code',
            'editor/content-parts/list',
            'editor/content-parts/list-ul',
            'editor/content-parts/link-email',
            'editor/content-parts/linklist',
            'editor/content-parts/images',
            'editor/content-parts/images-div',
            'editor/content-parts/images-special',
            'editor/content-parts/multimedia',
            'editor/content-parts/flashplayer',
            'editor/content-parts/rollover-images',
            'editor/content-parts/map',
            'editor/content-parts/filelist',
            'editor/content-parts/teaser-link-article',
            'editor/content-parts/article-menu',
            'editor/content-parts/news',
            'editor/content-parts/search',
            'editor/content-parts/sitemap',
            'editor/content-parts/rss-feed',
            'editor/content-parts/ext-content',
            'editor/content-parts/ecard',
            'editor/content-parts/form',
            'editor/content-parts/email-form-old',
            'editor/content-parts/newsletter-cp',
            'editor/content-parts/guestbook',
            'editor/content-parts/contentpart-alias',
            'editor/content-parts/php-variables',
            'editor/content-parts/poll',
            'editor/content-parts/recipe',
            'editor/content-parts/faq',
            'editor/content-parts/frontend-login',
            'editor/content-parts/tabs',
            'editor/content-parts/custom-cp',
          ],
        },
        {
          type: 'category',
          label: 'Files and images',
          link: {type: 'doc', id: 'editor/files-images/index'},
          items: [
            'editor/files-images/file-center',
            'editor/files-images/upload-files',
            'editor/files-images/multiple-upload',
          ],
        },
        {
          type: 'category',
          label: 'Messaging',
          link: {type: 'doc', id: 'editor/messaging/index'},
          items: [
            'editor/messaging/newsletter',
            'editor/messaging/subscribers',
            'editor/messaging/subscriptions',
          ],
        },
        {
          type: 'category',
          label: 'Profile',
          link: {type: 'doc', id: 'editor/profile/index'},
          items: [
            'editor/profile/profile',
          ],
        },
        {
          type: 'category',
          label: 'Languages',
          link: {type: 'doc', id: 'editor/languages/index'},
          items: [
            'editor/languages/languages',
          ],
        },
        {
          type: 'category',
          label: 'Modules',
          link: {type: 'doc', id: 'editor/modules/index'},
          items: [
            'editor/modules/shop',
            'editor/modules/shop-catalog',
            'editor/modules/shop-ordering',
            'editor/modules/shop-options',
            'editor/modules/calendar',
            'editor/modules/newsletter',
            'editor/modules/ads',
            'editor/modules/addresses',
            'editor/modules/glossary',
          ],
        },
      ],
    },
  ],

  roleAdministrator: [
    {
      type: 'category',
      label: 'Administrator',
      link: {type: 'doc', id: 'administrator/index'},
      collapsible: true,
      collapsed: false,
      items: [
        {
          type: 'category',
          label: 'Admin panel',
          link: {type: 'doc', id: 'administrator/admin-panel/index'},
          items: [],
        },
        {
          type: 'category',
          label: 'Users and usergroups',
          link: {type: 'doc', id: 'administrator/users-usergroups/index'},
          items: [],
        },
        {
          type: 'category',
          label: 'File storage',
          link: {type: 'doc', id: 'administrator/file-storage/index'},
          items: [],
        },
        {
          type: 'category',
          label: 'Image processing',
          link: {type: 'doc', id: 'administrator/image-processing/index'},
          items: [],
        },
        {
          type: 'category',
          label: 'SEO settings',
          link: {type: 'doc', id: 'administrator/seo-settings/index'},
          items: [],
        },
        {
          type: 'category',
          label: 'Cache and performance',
          link: {type: 'doc', id: 'administrator/cache-performance/index'},
          items: [],
        },
        {
          type: 'category',
          label: 'Whitelabel',
          link: {type: 'doc', id: 'administrator/whitelabel/index'},
          items: [],
        },
        {
          type: 'category',
          label: 'Modules',
          link: {type: 'doc', id: 'administrator/modules/index'},
          items: [],
        },
        {
          type: 'category',
          label: 'Updates',
          link: {type: 'doc', id: 'administrator/updates/index'},
          items: [],
        },
      ],
    },
  ],

  roleIntegrator: [
    {
      type: 'category',
      label: 'Integrator',
      link: {type: 'doc', id: 'integrator/index'},
      collapsible: true,
      collapsed: false,
      items: [
        {
          type: 'category',
          label: 'Templates',
          link: {type: 'doc', id: 'integrator/templates/index'},
          items: [],
        },
        {
          type: 'category',
          label: 'Template editor',
          link: {type: 'doc', id: 'integrator/template-editor/index'},
          items: [],
        },
        {
          type: 'category',
          label: 'Layout tags',
          link: {type: 'doc', id: 'integrator/layout-tags/index'},
          items: [],
        },
        {
          type: 'category',
          label: 'Frontend scripts',
          link: {type: 'doc', id: 'integrator/frontend-scripts/index'},
          items: [],
        },
      ],
    },
  ],
};

export default sidebars;
