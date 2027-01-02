import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const sidebars: SidebarsConfig = {
  gettingStarted: [
    {
      type: 'category',
      label: 'Getting started',
      link: {type: 'doc', id: 'getting-started/index'},
      collapsible: false,
      items: [
        'getting-started/install',
        'getting-started/install-wizard',
        'getting-started/configuration',
        'getting-started/directory-structure',
        'getting-started/login',
        'getting-started/backend-tour',
        'getting-started/concepts',
        'getting-started/first-page',
        'getting-started/third-party-libraries',
      ],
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
          label: 'News',
          link: {type: 'doc', id: 'editor/news/index'},
          items: [
            'editor/news/manage-news',
          ],
        },
        {
          type: 'category',
          label: 'Protect content',
          link: {type: 'doc', id: 'editor/protect-content/index'},
          items: [
            'editor/protect-content/protect-content',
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
          items: [
            'administrator/admin-panel/admin-panel',
          ],
        },
        {
          type: 'category',
          label: 'Custom Content Parts',
          link: {type: 'doc', id: 'administrator/custom-content-parts/index'},
          items: [
            'administrator/custom-content-parts/build-and-design',
          ],
        },
        {
          type: 'category',
          label: 'Email Templates',
          link: {type: 'doc', id: 'administrator/email-templates/index'},
          items: [
            'administrator/email-templates/email-templates',
          ],
        },
        {
          type: 'category',
          label: 'File categories',
          link: {type: 'doc', id: 'administrator/file-categories/index'},
          items: [
            'administrator/file-categories/file-categories',
          ],
        },
        {
          type: 'category',
          label: 'Users and usergroups',
          link: {type: 'doc', id: 'administrator/users-usergroups/index'},
          items: [
            'administrator/users-usergroups/users-and-usergroups',
          ],
        },
        {
          type: 'category',
          label: 'File storage',
          link: {type: 'doc', id: 'administrator/file-storage/index'},
          items: [
            'administrator/file-storage/file-storage',
          ],
        },
        {
          type: 'category',
          label: 'Image processing',
          link: {type: 'doc', id: 'administrator/image-processing/index'},
          items: [
            'administrator/image-processing/image-processing',
          ],
        },
        {
          type: 'category',
          label: 'SEO settings',
          link: {type: 'doc', id: 'administrator/seo-settings/index'},
          items: [
            'administrator/seo-settings/seo-settings',
          ],
        },
        {
          type: 'category',
          label: 'Cache and performance',
          link: {type: 'doc', id: 'administrator/cache-performance/index'},
          items: [
            'administrator/cache-performance/cache-performance',
          ],
        },
        {
          type: 'category',
          label: 'Whitelabel',
          link: {type: 'doc', id: 'administrator/whitelabel/index'},
          items: [
            'administrator/whitelabel/whitelabel',
          ],
        },
        {
          type: 'category',
          label: 'Modules',
          link: {type: 'doc', id: 'administrator/modules/index'},
          items: [
            'administrator/modules/feedimport',
            'administrator/modules/seolog',
            'administrator/modules/statistic',
          ],
        },
        {
          type: 'category',
          label: 'Updates',
          link: {type: 'doc', id: 'administrator/updates/index'},
          items: [
            'administrator/updates/updates',
          ],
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
          items: [
            'integrator/templates/template-system',
            'integrator/templates/layout-templates',
            'integrator/templates/template-sets',
            'integrator/templates/template-defaults',
          ],
        },
        {
          type: 'category',
          label: 'Template editor',
          link: {type: 'doc', id: 'integrator/template-editor/index'},
          items: [
            'integrator/template-editor/template-editor',
          ],
        },
        {
          type: 'category',
          label: 'Layout tags',
          link: {type: 'doc', id: 'integrator/layout-tags/index'},
          items: [
            'integrator/layout-tags/layout-tags',
          ],
        },
        {
          type: 'category',
          label: 'Replacement tags',
          link: {type: 'doc', id: 'integrator/replacement-tags/index'},
          items: [
            'integrator/replacement-tags/overview',
            'integrator/replacement-tags/nav-list-ul',
            'integrator/replacement-tags/site',
            'integrator/replacement-tags/show-content',
            'integrator/replacement-tags/article',
            'integrator/replacement-tags/cp-paginate',
            'integrator/replacement-tags/meta',
            'integrator/replacement-tags/date-time',
            'integrator/replacement-tags/login-functions',
            'integrator/replacement-tags/rss',
            'integrator/replacement-tags/functions-misc',
          ],
        },
        {
          type: 'category',
          label: 'Text formatting',
          link: {type: 'doc', id: 'integrator/text-formatting/index'},
          items: [
            'integrator/text-formatting/text-formatting',
          ],
        },
        {
          type: 'category',
          label: 'Frontend scripts',
          link: {type: 'doc', id: 'integrator/frontend-scripts/index'},
          items: [
            'integrator/frontend-scripts/frontend-scripts',
          ],
        },
      ],
    },
  ],

  tips: [
    {
      type: 'category',
      label: 'Tips and tricks',
      link: {type: 'doc', id: 'tips/index'},
      collapsible: false,
      items: [
        'tips/editor-tips',
        'tips/administrator-tips',
        'tips/integrator-tips',
        'tips/frontend-scripts',
        'tips/troubleshooting',
        'tips/migrating-from-1x',
      ],
    },
  ],
};

export default sidebars;
