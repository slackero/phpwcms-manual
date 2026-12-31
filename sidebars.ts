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
          items: [],
        },
        {
          type: 'category',
          label: 'Files and images',
          link: {type: 'doc', id: 'editor/files-images/index'},
          items: [],
        },
        {
          type: 'category',
          label: 'Messaging',
          link: {type: 'doc', id: 'editor/messaging/index'},
          items: [],
        },
        {
          type: 'category',
          label: 'Profile',
          link: {type: 'doc', id: 'editor/profile/index'},
          items: [],
        },
        {
          type: 'category',
          label: 'Modules',
          link: {type: 'doc', id: 'editor/modules/index'},
          items: [],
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
