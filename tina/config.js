import React from 'react';
import { defineConfig, DateFieldPlugin, useCMS, wrapFieldsWithMeta } from 'tinacms';

// New blog posts are named after their date (YYMMDD). Tina's filename generator is synchronous and
// can't see other files, so the date field loads the existing post names when a new post is opened.
const existingPosts = new Set();

const postFilename = (values) => {
  const d = values?.date ? new Date(values.date) : new Date();
  const pad = (n) => String(n).padStart(2, '0');
  const base = `${pad(d.getFullYear() % 100)}${pad(d.getMonth() + 1)}${pad(d.getDate())}`;
  let name = base;
  for (let n = 2; existingPosts.has(name); n += 1) name = `${base}-${n}`;
  return name;
};

function PostDateField(props) {
  const cms = useCMS();
  const { tinaForm } = props;
  React.useEffect(() => {
    if (tinaForm?.crudType !== 'create') return;
    cms.api.tina
      .request('{ postConnection(first: 1000) { edges { node { _sys { filename } } } } }', { variables: {} })
      .then((res) => {
        res.postConnection.edges.forEach(({ node }) => existingPosts.add(node._sys.filename));
        tinaForm.finalForm.change('filename', postFilename(tinaForm.finalForm.getState().values));
      })
      .catch(() => {});
  }, []);
  return React.createElement(DateFieldPlugin.Component, props);
}

// Shown greyed out: editors can see where something points but can't change it.
const LockedField = wrapFieldsWithMeta(({ input }) =>
  React.createElement('input', {
    type: 'text', value: input.value ?? '', readOnly: true, disabled: true, dir: 'ltr',
    className: 'shadow-inner block w-full px-3 py-2 text-base border border-gray-200 rounded-md bg-gray-100 text-gray-400 cursor-not-allowed',
  })
);

const imageFields = [
  { type: 'image', name: 'image', label: 'Image' },
  { type: 'string', name: 'imageAlt', label: 'Image description (accessibility)' },
];

// Per-page search engine / social sharing settings. Empty fields fall back to the site defaults.
const seoField = {
  type: 'object', name: 'seo', label: 'SEO',
  fields: [
    { type: 'string', name: 'title', label: 'Browser / search title (empty = page title)' },
    { type: 'string', name: 'description', label: 'Search description (1-2 full sentences, ~150 characters, unique per page)', ui: { component: 'textarea' } },
    { type: 'image', name: 'image', label: 'Social sharing image (empty = site default)' },
  ],
};

const servicePageFields = [
  { type: 'string', name: 'title', label: 'Title', required: true },
  seoField,
  { type: 'string', name: 'intro', label: 'Intro (*text* = bold)', ui: { component: 'textarea' } },
  ...imageFields,
  {
    type: 'object', name: 'sections', label: 'Sections', list: true,
    ui: { itemProps: (item) => ({ label: item?.heading }) },
    fields: [
      { type: 'string', name: 'heading', label: 'Heading' },
      { type: 'string', name: 'body', label: 'Text', ui: { component: 'textarea' } },
      {
        type: 'object', name: 'tabs', label: 'Tabs (optional, shown as buttons above the text)', list: true,
        ui: { itemProps: (item) => ({ label: item?.label }) },
        fields: [
          { type: 'string', name: 'label', label: 'Button label' },
          { type: 'string', name: 'body', label: 'Text', ui: { component: 'textarea' } },
        ],
      },
      ...imageFields,
    ],
  },
];

// Each page is a single fixed JSON file; the client can edit but not create/delete it.
const singleFile = (slug, route) => ({
  match: { include: slug },
  ui: {
    allowedActions: { create: false, delete: false },
    // Page shown in the preview pane while editing this document.
    router: () => route,
  },
});

export default defineConfig({
  branch: process.env.GITHUB_BRANCH || process.env.HEAD || 'main',
  clientId: process.env.NEXT_PUBLIC_TINA_CLIENT_ID,
  token: process.env.TINA_TOKEN,
  build: {
    outputFolder: 'admin',
    publicFolder: 'public',
    basePath: (process.env.NEXT_PUBLIC_BASE_PATH || '').replace(/^\//, ''),
  },
  media: {
    tina: { mediaRoot: 'static/uploads', publicFolder: 'public' },
  },
  schema: {
    collections: [
      {
        name: 'site', label: 'Site settings', path: 'content/settings', format: 'json',
        ...singleFile('site', '/'),
        fields: [
          { type: 'string', name: 'title', label: 'Site name', required: true },
          { type: 'string', name: 'description', label: 'Site description' },
          { type: 'string', name: 'url', label: 'Site URL (for social sharing)' },
          {
            type: 'object', name: 'seo', label: 'SEO defaults',
            fields: [
              { type: 'image', name: 'image', label: 'Default social sharing image (empty = /static/og-image.jpg)' },
            ],
          },
          {
            type: 'object', name: 'cta', label: 'Contact button band (bottom of every inner page)',
            fields: [
              { type: 'string', name: 'text', label: 'Text' },
              { type: 'string', name: 'button', label: 'Button label' },
            ],
          },
          {
            type: 'object', name: 'nav', label: 'Navigation bar items', list: true,
            ui: { itemProps: (item) => ({ label: item?.label }) },
            fields: [
              { type: 'string', name: 'label', label: 'Text' },
              { type: 'string', name: 'href', label: 'Link (fixed)', ui: { component: LockedField }, },
            ],
          },
          {
            type: 'object', name: 'navCta', label: 'Navigation bar highlighted button',
            fields: [
              { type: 'string', name: 'label', label: 'Text' },
              { type: 'string', name: 'href', label: 'Link (fixed)', ui: { component: LockedField }, },
            ],
          },
          { type: 'string', name: 'footerTagline', label: 'Footer tagline' },
          { type: 'string', name: 'footerCopyright', label: 'Footer copyright text (after "© year name.")' },
        ],
      },
      {
        name: 'home', label: 'Home page', path: 'content/pages', format: 'json',
        ...singleFile('home', '/'),
        fields: [
          seoField,
          { type: 'image', name: 'heroLogo', label: 'Hero logo (empty = default)' },
          { type: 'string', name: 'heroTitle', label: 'Hero title' },
          { type: 'string', name: 'heroSubtitle', label: 'Hero subtitle', ui: { component: 'textarea' } },
          {
            type: 'object', name: 'heroButtons', label: 'Hero buttons', list: true,
            ui: { itemProps: (item) => ({ label: item?.label }) },
            fields: [
              { type: 'string', name: 'label', label: 'Text' },
              { type: 'string', name: 'href', label: 'Link (fixed)', ui: { component: LockedField }, },
              { type: 'string', name: 'style', label: 'Style (fixed)', ui: { component: LockedField }, options: [{ value: 'primary', label: 'Filled' }, { value: 'outline', label: 'Outline' }] },
            ],
          },
          { type: 'image', name: 'heroImage', label: 'Hero background image (empty = default)' },
          { type: 'string', name: 'servicesEyebrow', label: 'Services section: small text above the title' },
          { type: 'string', name: 'servicesTitle', label: 'Services title' },
          {
            type: 'object', name: 'services', label: 'Service cards', list: true,
            ui: { itemProps: (item) => ({ label: item?.title }) },
            fields: [
              { type: 'string', name: 'title', label: 'Title' },
              { type: 'string', name: 'description', label: 'Description', ui: { component: 'textarea' } },
              { type: 'string', name: 'link', label: 'Link (fixed)', ui: { component: LockedField }, options: ['/fertility-awareness', '/postpartum-care'] },
              ...imageFields,
            ],
          },
        ],
      },
      {
        name: 'about', label: 'About', path: 'content/pages', format: 'json',
        ...singleFile('about', '/about'),
        fields: [
          { type: 'string', name: 'title', label: 'Title', required: true },
          seoField,
          { type: 'string', name: 'eyebrow', label: 'Small text above the heading' },
          { type: 'string', name: 'heading', label: 'Heading' },
          { type: 'string', name: 'body', label: 'Text', ui: { component: 'textarea' } },
          ...imageFields,
        ],
      },
      {
        name: 'fertilityAwareness', label: 'Fertility awareness', path: 'content/pages', format: 'json',
        ...singleFile('fertility-awareness', '/fertility-awareness'),
        fields: servicePageFields,
      },
      {
        name: 'postpartumCare', label: 'Postpartum care', path: 'content/pages', format: 'json',
        ...singleFile('postpartum-care', '/postpartum-care'),
        fields: [
          ...servicePageFields.slice(0, 3),
          { type: 'string', name: 'extraTitle', label: 'First section: title' },
          { type: 'string', name: 'extraBody', label: 'First section: text (*text* = bold)', ui: { component: 'textarea' } },
          { type: 'image', name: 'extraImage', label: 'First section: image' },
          { type: 'string', name: 'extraImageAlt', label: 'First section: image description (accessibility)' },
          { type: 'string', name: 'offerTitle', label: 'Offer section: title' },
          {
            type: 'object', name: 'offerCards', label: 'Offer section: cards', list: true,
            ui: { itemProps: (item) => ({ label: item?.title }) },
            fields: [
              { type: 'string', name: 'title', label: 'Title' },
              { type: 'string', name: 'body', label: 'Text (*text* = bold)', ui: { component: 'textarea' } },
            ],
          },
        ],
      },
      {
        name: 'blog', label: 'Blog page', path: 'content/pages', format: 'json',
        ...singleFile('blog', '/blog'),
        fields: [
          { type: 'string', name: 'title', label: 'Title', required: true },
          seoField,
          { type: 'string', name: 'intro', label: 'Intro', ui: { component: 'textarea' } },
          {
            // Documents can't be reordered in Tina, so ordering is a drag-sortable list of references.
            type: 'object', name: 'pinned', list: true,
            label: 'Post order (drag to reorder; the first one is shown large. Posts not listed follow, newest first)',
            ui: { itemProps: (item) => ({ label: item?.post?.split('/').pop()?.replace(/\.md$/, '') }) },
            fields: [{ type: 'reference', name: 'post', label: 'Post', collections: ['post'] }],
          },
        ],
      },
      {
        // Blog posts: one Markdown file per post. The file name (from the title) becomes the URL.
        name: 'post', label: 'Blog posts', path: 'content/posts', format: 'md',
        defaultItem: () => ({ date: new Date().toISOString(), author: 'שהם עוזרי', draft: false }),
        ui: {
          router: ({ document }) => `/blog/${document._sys.filename}`,
          filename: {
            readonly: true,
            slugify: postFilename,
            description: 'Set automatically from the publish date (YYMMDD, with -2, -3... if that day already has a post).',
          },
        },
        fields: [
          { type: 'string', name: 'title', label: 'Title', isTitle: true, required: true },
          { type: 'datetime', name: 'date', label: 'Publish date', required: true, ui: { component: PostDateField } },
          { type: 'string', name: 'author', label: 'Author' },
          { type: 'string', name: 'excerpt', label: 'Short summary (shown in the blog list and in search results)', ui: { component: 'textarea' } },
          { type: 'image', name: 'coverImage', label: 'Cover image' },
          { type: 'string', name: 'coverAlt', label: 'Cover image description (accessibility)' },
          { type: 'string', name: 'tags', label: 'Tags', list: true },
          { type: 'boolean', name: 'draft', label: 'Draft (hidden from the site)' },
          { type: 'rich-text', name: 'body', label: 'Content', isBody: true },
        ],
      },
      {
        name: 'contact', label: 'Contact', path: 'content/pages', format: 'json',
        ...singleFile('contact', '/contact'),
        fields: [
          { type: 'string', name: 'eyebrow', label: 'Small text above the title' },
          { type: 'string', name: 'title', label: 'Title' },
          seoField,
          { type: 'string', name: 'intro', label: 'Intro' },
          { type: 'string', name: 'phone', label: 'Phone' },
          { type: 'string', name: 'email', label: 'Email' },
          { type: 'string', name: 'whatsapp', label: 'WhatsApp (international format, no +, e.g. 972501234567)' },
          { type: 'string', name: 'whatsappGroup', label: 'WhatsApp group invite link (https://chat.whatsapp.com/...)' },
          { type: 'string', name: 'whatsappGroupLabel', label: 'WhatsApp group link text (empty = "הצטרפות לקבוצה")' },
          { type: 'string', name: 'instagram', label: 'Instagram URL' },
        ],
      },
    ],
  },
});
