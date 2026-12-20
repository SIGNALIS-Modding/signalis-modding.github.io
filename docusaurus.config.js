import { themes } from 'prism-react-renderer';

export default {
  title: 'SIGNALIS Modding',
  tagline: 'Guides for SIGNALIS mods',
  favicon: 'img/logo.png',

  url: 'https://signalis-modding.github.io',
  baseUrl: '/',
  trailingSlash: true,

  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',
  markdown: { format: 'detect' },

  presets: [
    [
      'classic',
      {
        docs: {
          routeBasePath: 'SignaLIS-wiki',
          sidebarPath: './sidebars.js',
        },
        blog: false,
        theme: { customCss: './src/css/custom.css' },
      },
    ],
  ],

  themes: [
    [
      '@easyops-cn/docusaurus-search-local',
      {
        indexBlog: false,
        docsRouteBasePath: 'SignaLIS-wiki',
        hashed: true,
      },
    ],
  ],

  themeConfig: {
    colorMode: {
      defaultMode: 'dark',
      respectPrefersColorScheme: false,
    },
    navbar: {
      title: 'SIGNALIS Modding',
      logo: { alt: 'SIGNALIS Modding', src: 'img/logo.png' },
      items: [
        { type: 'docSidebar', sidebarId: 'wiki', label: 'SignaLIS Wiki', position: 'left' },
        { href: 'https://discord.gg/Jrx63fxccJ', label: 'Discord', position: 'right' },
      ],
    },
    footer: {
      copyright: 'Made by achelia',
    },
    prism: {
      theme: { ...themes.github, plain: { color: '#24211c', backgroundColor: '#eae8e0' } },
      darkTheme: { ...themes.vsDark, plain: { color: '#eae8e0', backgroundColor: '#16161d' } },
      additionalLanguages: ['json'],
    },
  },
};
