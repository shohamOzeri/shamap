import { defineConfig } from 'tinacms';

const imageFields = [
  { type: 'image', name: 'image', label: 'Image' },
  { type: 'string', name: 'imageAlt', label: 'Image description (accessibility)' },
];

const servicePageFields = [
  { type: 'string', name: 'title', label: 'Title', required: true },
  { type: 'string', name: 'description', label: 'Description (SEO)' },
  { type: 'string', name: 'intro', label: 'Intro', ui: { component: 'textarea' } },
  ...imageFields,
  {
    type: 'object', name: 'sections', label: 'Sections', list: true,
    ui: { itemProps: (item) => ({ label: item?.heading }) },
    fields: [
      { type: 'string', name: 'heading', label: 'Heading' },
      { type: 'string', name: 'body', label: 'Text', ui: { component: 'textarea' } },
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
        ],
      },
      {
        name: 'home', label: 'Home page', path: 'content/pages', format: 'json',
        ...singleFile('home', '/'),
        fields: [
          { type: 'string', name: 'heroTitle', label: 'Hero title' },
          { type: 'string', name: 'heroSubtitle', label: 'Hero subtitle', ui: { component: 'textarea' } },
          { type: 'image', name: 'heroImage', label: 'Hero background image (empty = default)' },
          { type: 'string', name: 'servicesTitle', label: 'Services title' },
          {
            type: 'object', name: 'services', label: 'Service cards', list: true,
            ui: { itemProps: (item) => ({ label: item?.title }) },
            fields: [
              { type: 'string', name: 'title', label: 'Title' },
              { type: 'string', name: 'description', label: 'Description', ui: { component: 'textarea' } },
              { type: 'string', name: 'link', label: 'Link', options: ['/fertility-awareness', '/care'] },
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
          { type: 'string', name: 'description', label: 'Description (SEO)' },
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
        name: 'care', label: 'Postpartum care', path: 'content/pages', format: 'json',
        ...singleFile('care', '/care'),
        fields: servicePageFields,
      },
      {
        name: 'contact', label: 'Contact', path: 'content/pages', format: 'json',
        ...singleFile('contact', '/contact'),
        fields: [
          { type: 'string', name: 'title', label: 'Title' },
          { type: 'string', name: 'intro', label: 'Intro' },
          { type: 'string', name: 'phone', label: 'Phone' },
          { type: 'string', name: 'email', label: 'Email' },
          { type: 'string', name: 'whatsapp', label: 'WhatsApp (international format, no +, e.g. 972501234567)' },
          { type: 'string', name: 'instagram', label: 'Instagram URL' },
        ],
      },
    ],
  },
});
