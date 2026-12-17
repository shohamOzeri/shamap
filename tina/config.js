import { defineConfig } from 'tinacms';

const imageFields = [
  { type: 'image', name: 'image', label: 'תמונה' },
  { type: 'string', name: 'imageAlt', label: 'תיאור התמונה (לנגישות)' },
];

const servicePageFields = [
  { type: 'string', name: 'title', label: 'כותרת', required: true },
  { type: 'string', name: 'description', label: 'תיאור (SEO)' },
  { type: 'string', name: 'intro', label: 'פתיח', ui: { component: 'textarea' } },
  ...imageFields,
  {
    type: 'object', name: 'sections', label: 'מקטעים', list: true,
    fields: [
      { type: 'string', name: 'heading', label: 'כותרת' },
      { type: 'string', name: 'body', label: 'תוכן', ui: { component: 'textarea' } },
      ...imageFields,
    ],
  },
];

// Each page is a single fixed JSON file; the client can edit but not create/delete it.
const singleFile = (slug) => ({
  match: { include: slug },
  ui: { allowedActions: { create: false, delete: false } },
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
        name: 'site', label: 'הגדרות אתר', path: 'content/settings', format: 'json',
        ...singleFile('site'),
        fields: [
          { type: 'string', name: 'title', label: 'שם האתר', required: true },
          { type: 'string', name: 'description', label: 'תיאור כללי' },
          { type: 'string', name: 'url', label: 'כתובת האתר (לשיתוף ברשתות)' },
        ],
      },
      {
        name: 'home', label: 'דף הבית', path: 'content/pages', format: 'json',
        ...singleFile('home'),
        fields: [
          { type: 'string', name: 'heroTitle', label: 'כותרת ראשית' },
          { type: 'string', name: 'heroSubtitle', label: 'כותרת משנה' },
          { type: 'image', name: 'heroImage', label: 'תמונת רקע (ריק = תמונת ברירת מחדל)' },
          { type: 'string', name: 'servicesTitle', label: 'כותרת שירותים' },
          {
            type: 'object', name: 'services', label: 'כרטיסי שירותים', list: true,
            fields: [
              { type: 'string', name: 'title', label: 'כותרת' },
              { type: 'string', name: 'description', label: 'תיאור', ui: { component: 'textarea' } },
              { type: 'string', name: 'link', label: 'קישור', options: ['/fertility-awareness', '/care'] },
              ...imageFields,
            ],
          },
        ],
      },
      {
        name: 'about', label: 'אודות', path: 'content/pages', format: 'json',
        ...singleFile('about'),
        fields: [
          { type: 'string', name: 'title', label: 'כותרת', required: true },
          { type: 'string', name: 'description', label: 'תיאור (SEO)' },
          { type: 'string', name: 'body', label: 'תוכן', ui: { component: 'textarea' } },
          ...imageFields,
        ],
      },
      {
        name: 'fertilityAwareness', label: 'שיטת המודעות לפוריות', path: 'content/pages', format: 'json',
        ...singleFile('fertility-awareness'),
        fields: servicePageFields,
      },
      {
        name: 'care', label: 'ליווי אחרי לידה', path: 'content/pages', format: 'json',
        ...singleFile('care'),
        fields: servicePageFields,
      },
      {
        name: 'contact', label: 'צרי קשר', path: 'content/pages', format: 'json',
        ...singleFile('contact'),
        fields: [
          { type: 'string', name: 'title', label: 'כותרת' },
          { type: 'string', name: 'intro', label: 'פתיח' },
          { type: 'string', name: 'phone', label: 'טלפון' },
          { type: 'string', name: 'email', label: 'אימייל' },
          { type: 'string', name: 'whatsapp', label: 'וואטסאפ (מספר בפורמט בינלאומי, ללא +)' },
          { type: 'string', name: 'instagram', label: 'קישור לאינסטגרם' },
        ],
      },
    ],
  },
});
