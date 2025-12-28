import { themes as prismThemes } from 'prism-react-renderer';
import type { Config } from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'TerenZero',
  tagline: 'Czyścimy teren pod inwestycję — rozbiórki, wyburzenia, recykling, pełna dokumentacja.',
  favicon: 'img/favicon.png',

  url: 'https://terenzero.pl',
  baseUrl: '/',

  // GitHub pages deployment config.
  organizationName: 'Agadom', // Usually your GitHub org/user name.
  projectName: 'terenzero-website', // Usually your repo name.

  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'pl',
    locales: ['pl'], // Removing 'en' to disable broken English version
  },

  presets: [
    [
      'classic',
      {
        docs: false,
        blog: {
          showReadingTime: true,
          feedOptions: {
            type: ['rss', 'atom'],
            xslt: true,
          },
          // Remove this to remove the "edit this page" links.
          editUrl: undefined,
          // Useful options to enforce blogging best practices
          onInlineTags: 'warn',
          onInlineAuthors: 'warn',
          onUntruncatedBlogPosts: 'warn',
        },
        theme: {
          customCss: './src/css/custom.css',
        },
        sitemap: {
          changefreq: 'weekly',
          priority: 0.5,
          ignorePatterns: ['/tags/**'],
          filename: 'sitemap.xml',
        },
      } satisfies Preset.Options,
    ],
  ],

  plugins: [
    // [
    //   require.resolve('@cmfcmf/docusaurus-search-local'),
    //   {
    //     indexDocs: false,
    //     indexBlog: true,
    //     indexPages: true,
    //     language: "en", // Polish is not supported by default lunr pack in this plugin version
    //   }
    // ]
  ],

  themeConfig: {
    // Replace with your project's social card
    image: 'img/docusaurus-social-card.jpg',
    colorMode: {
      defaultMode: 'light',
      disableSwitch: false,
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'TerenZero',
      logo: {
        alt: 'TerenZero Logo',
        src: 'img/logo-no-bg.png', // Transparent logo
        srcDark: 'img/logo-dark.png', // Dark mode logo (white text)
      },
      items: [
        { to: '/uslugi', label: 'Usługi', position: 'left' },
        { to: '/dla-dewelopera', label: 'Dla Dewelopera', position: 'left' },
        { to: '/dla-przemyslu', label: 'Dla Przemysłu', position: 'left' },
        // { to: '/realizacje', label: 'Realizacje', position: 'left' }, // Hidden as per feedback
        { to: '/blog', label: 'Blog', position: 'left' },
        { to: '/kontakt', label: 'Kontakt', position: 'right' },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Usługi',
          items: [
            { label: 'Wyburzenia', to: '/uslugi/wyburzenia-mechaniczne' },
            { label: 'Rozbiórki', to: '/uslugi/rozbiorki-selektywne' },
            { label: 'Azbest', to: '/uslugi/azbest' },
          ],
        },
        {
          title: 'Firma',
          items: [
            { label: 'O nas (Agadom)', to: '/kontakt' },
            { label: 'BHP i Odpady', to: '/bhp-i-odpady' },
            { label: 'Obszar działania', to: '/obszar-dzialania' },
          ],
        },
        {
          title: 'Kontakt',
          items: [
            { label: 'Formularz', to: '/kontakt' },
            { label: 'Email', href: 'mailto:biuro@terenzero.pl' },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} TerenZero (marka Agadom). Built with Docusaurus.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,

  headTags: [
    {
      tagName: 'script',
      attributes: {
        type: 'application/ld+json',
      },
      innerHTML: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        "name": "TerenZero",
        "image": "https://terenzero.pl/img/logo.svg",
        "@id": "https://terenzero.pl",
        "url": "https://terenzero.pl",
        "telephone": "+48000000000",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "ul. Przykładowa 123",
          "addressLocality": "Kraków",
          "postalCode": "30-000",
          "addressCountry": "PL"
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": 50.0647,
          "longitude": 19.9450
        },
        "openingHoursSpecification": {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday"
          ],
          "opens": "07:00",
          "closes": "17:00"
        },
        "parentOrganization": {
          "@type": "Organization",
          "name": "Agadom Sp. z o.o.",
          "url": "https://agadom.com.pl"
        },
        "description": "Profesjonalne wyburzenia, rozbiórki, recykling i przygotowanie terenu pod inwestycję w Krakowie i Małopolsce.",
        "areaServed": ["Kraków", "Małopolska", "Śląsk"]
      }),
    },
  ],
};

export default config;
