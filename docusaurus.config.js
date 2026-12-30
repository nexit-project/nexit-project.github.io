// @ts-check

const BASE_URL = '/';
const GITHUB = 'https://github.com/nexit-project';

/** @type {import('prism-react-renderer').PrismTheme} */
const codeTheme = {
  plain: {color: '#d9dbe6', backgroundColor: '#101116'},
  styles: [
    {types: ['comment'], style: {color: '#8f93a8'}},
    {types: ['string', 'attr-value'], style: {color: '#ffc35c'}},
    {types: ['keyword', 'builtin', 'function'], style: {color: '#f3f4f9'}},
    {types: ['number', 'variable', 'parameter'], style: {color: '#e8a45a'}},
    {types: ['inserted', 'inserted-sign'], style: {color: '#8fd6a0'}},
    {types: ['deleted', 'deleted-sign'], style: {color: '#f0938a'}},
    {types: ['operator', 'punctuation'], style: {color: '#a9acbf'}},
  ],
};

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'nexit',
  tagline: 'Think outside. Boot inside.',
  favicon: 'img/favicon.svg',

  // Change these when you have your own domain.
  url: 'https://nexit-project.github.io',
  baseUrl: BASE_URL,
  organizationName: 'nexit-project',
  projectName: 'nexit-project.github.io',
  trailingSlash: false,

  onBrokenLinks: 'throw',
  markdown: {mermaid: true},
  themes: ['@docusaurus/theme-mermaid'],
  i18n: {defaultLocale: 'en', locales: ['en']},

  // Built from src/scss/bootstrap.scss by "npm run css". It is linked directly because
  // the Docusaurus CSS minifier does not understand the newest syntax in Bootstrap 6.
  stylesheets: [`${BASE_URL}css/bootstrap.css`],

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {sidebarPath: './sidebars.js'},
        blog: false,
        theme: {customCss: ['./src/css/custom.css', './src/css/motion.css']},
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      image: 'img/social-card.png',
      colorMode: {defaultMode: 'dark', disableSwitch: true, respectPrefersColorScheme: false},
      navbar: {
        title: 'nexit',
        logo: {alt: '', src: 'img/logo.svg'},
        items: [
          {type: 'docSidebar', sidebarId: 'docs', position: 'left', label: 'Documentation'},
          {to: '/architecture', position: 'left', label: 'Architecture'},
          {to: '/about', position: 'left', label: 'About'},
          {to: '/team', position: 'left', label: 'Team'},
          {href: GITHUB, position: 'right', label: 'GitHub'},
        ],
      },
      mermaid: {
        theme: {light: 'base', dark: 'base'},
        options: {
          fontFamily: "'Archivo Variable', sans-serif",
          themeVariables: {
            darkMode: true,
            background: '#050506',
            primaryColor: '#22232c',
            primaryTextColor: '#f3f4f9',
            primaryBorderColor: '#6d7083',
            secondaryColor: '#2c2e39',
            tertiaryColor: '#101116',
            lineColor: '#a9acbf',
            textColor: '#d9dbe6',
            edgeLabelBackground: '#050506',
            noteBkgColor: '#2a1c0b',
            noteTextColor: '#ffe2a6',
            noteBorderColor: '#b96a28',
            git0: '#6d7083',
            git1: '#ffc35c',
            gitBranchLabel0: '#f3f4f9',
            gitBranchLabel1: '#1a1206',
            commitLabelColor: '#d9dbe6',
            commitLabelBackground: '#050506',
          },
        },
      },
      footer: {
        links: [
          {
            title: 'Learn',
            items: [
              {label: 'What nexit is', to: '/docs/intro'},
              {label: 'Build from source', to: '/docs/build'},
              {label: 'Plan', to: '/docs/roadmap'},
            ],
          },
          {
            title: 'Project',
            items: [
              {label: 'About', to: '/about'},
              {label: 'Architecture', to: '/architecture'},
              {label: 'Team', to: '/team'},
              {label: 'Logo and slogans', to: '/docs/brand'},
              {label: 'GitHub', href: GITHUB},
            ],
          },
        ],
        copyright:
          'nexit is an independent project. It is not affiliated with or endorsed by the FreeBSD Project, the FreeBSD Foundation or NextBSD. FreeBSD is a registered trademark of the FreeBSD Foundation.',
      },
      prism: {theme: codeTheme, darkTheme: codeTheme, additionalLanguages: ['bash', 'c', 'diff', 'ini', 'json', 'lua', 'makefile']},
    }),
};

export default config;
