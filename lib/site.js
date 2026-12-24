export const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

// Prefix a path in /public with the basePath (needed for plain <img>/<link> tags).
export const asset = (path) => `${basePath}${path}`;

export const services = [
  { href: '/fertility-awareness', label: 'שיטת המודעות לפוריות' },
  { href: '/postpartum-care', label: 'ליווי אחרי לידה' },
];
