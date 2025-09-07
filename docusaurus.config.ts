import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const config: Config = {
  title: 'ICT101 Bridge',
  tagline: 'Bridging the Digital Divide, Empowering the Future.',

  customFields: {
    about: 'About ICT101 Bridge',
      aboutDescription: [
    "ICT101 Bridge is a grassroots education initiative committed to bridging Cambodia’s digital divide by empowering teachers and students with future-ready digital skills.",
    "We believe that technology, when paired with strong teaching and inclusive resources, can transform classrooms into spaces of creativity, problem-solving, and innovation.",
    "Our team is made up of educators, technologists, and youth innovators who understand the challenges faced by Cambodian schools.",
    "Through ICT101 Bridge, we are not just building a platform—we are building a bridge to opportunity, connecting teachers to resources, students to skills, and schools to a brighter, more inclusive digital future."
  ],
//     aboutDescription: `ICT101 Bridge is a grassroots education initiative committed to bridging Cambodia’s digital divide by empowering teachers and students with future-ready digital skills.\n\n

// We believe that technology, when paired with strong teaching and inclusive resources, can transform classrooms into spaces of creativity, problem-solving, and innovation. That’s why we focus on integrating ICT and Media & Information Literacy (MIL) into everyday teaching—so every student, whether in urban or rural schools, can thrive in the digital age.

// Our team is made up of educators, technologists, and youth innovators who understand the challenges faced by Cambodian schools. We work closely with local NGOs, schools, and communities to design practical, low-cost, and sustainable solutions that maximize existing ICT investments.

// Through ICT101 Bridge, we are not just building a platform—we are building a bridge to opportunity, connecting teachers to resources, students to skills, and schools to a brighter, more inclusive digital future.`,
  },

  // favicon: 'img/favicon.ico',

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
  },

  // Set the production url of your site here
  url: 'https://your-docusaurus-site.example.com',
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: '/',

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: 'facebook', // Usually your GitHub org/user name.
  projectName: 'docusaurus', // Usually your repo name.

  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  // i18n: {
  //   defaultLocale: 'en',
  //   locales: ['en'],
  // },

  // i18n: {
  //   // defaultLocale: 'en',
  //   // locales: ['en', 'km'], // km = Khmer
  //   // localeConfigs: {
  //   //   en: {
  //   //     label: 'English',
  //   //   },
  //   //   km: {
  //   //     label: 'ភាសាខ្មែរ',
  //   //   },
  //   // },
  // },


  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          docItemComponent: '@theme/DocItem', 
        },
        blog: {
          showReadingTime: true,
          feedOptions: {
            type: ['rss', 'atom'],
            xslt: true,
          },
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          // editUrl:
          //   'https://github.com/facebook/docusaurus/tree/main/packages/create-docusaurus/templates/shared/',
          // Useful options to enforce blogging best practices
          onInlineTags: 'warn',
          onInlineAuthors: 'warn',
          onUntruncatedBlogPosts: 'warn',
        },
        // EduFileBank: {

        // },
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    // Replace with your project's social card
    image: 'img/docusaurus-social-card.jpg',
    navbar: {
      title: 'ICT101 Bridge',
      logo: {
        alt: 'My Site Logo',
        src: 'img/ict101-bridge-logo.png',
      },
      items: [
        // {
        //   type: 'docSidebar',
        //   sidebarId: 'courseSidebar',
        //   position: 'left',
        //   label: 'Doc',
        // },
        // {
        //   type: 'docSidebar',
        //   sidebarId: 'guidesSidebar',
        //   position: 'left',
        //   label: 'gui',          
        // },
        {
          to: '/resource',
          label: 'Resource',
          position: 'left',
        },
        {
          to: '/comming-soon',
          label: 'Webinar',
          position: 'left',
        },
        {
          to: '/comming-soon', 
          label: 'Blog', 
          position: 'left'
        },
        {href: 'https://lookcloser-hub.vercel.app/', label: 'Media and Information Literacy', position: 'left'},
        // {
        //   href: 'https://github.com/facebook/docusaurus',
        //   label: 'Media and Information Literacy',
        //   position: 'right',
        // },
        // ✅ Add language switcher here
        // {
        //   type: 'localeDropdown',
        //   position: 'right',
        // },
      ],
    },
      colorMode: {
        defaultMode: 'light', // or 'dark' if you prefer dark mode
        disableSwitch: true,   // Hides the toggle button
        respectPrefersColorScheme: false, // Set to false to ignore system preferences
    },
    footer: {
      style: 'dark',
      links: [
        // {
        //   title: 'Course',
        //   // items: [
        //   //   {
        //   //     label: 'Tutorial',
        //   //     to: '/docs/intro',
        //   //   },
        //   // ],
        // },
        {
          title: 'Community',
          // items: [
          //   {
          //     label: 'Facebook',
          //     href: 'https://stackoverflow.com/questions/tagged/docusaurus',
          //   },
          //   {
          //     label: 'Youtube',
          //     href: 'https://discordapp.com/invite/docusaurus',
          //   },
          //   {
          //     label: 'Telegram',
          //     href: 'https://x.com/docusaurus',
          //   },
          // ],
        },
        {
          title: 'Other',
          // items: [
          //   // {
          //   //   label: 'Blog',
          //   //   to: '/blog',
          //   // },
          //   {
          //     label: 'GitHub',
          //     href: 'https://github.com/facebook/docusaurus',
          //   },
          // ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} ICT101 Bridge. Built with Docusaurus.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,

  clientModules: [
    require.resolve('./src/theme/DocSidebarSwitch.tsx'), // Register client module
  ],

};

export default config;
