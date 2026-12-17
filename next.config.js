// Static export for GitHub Pages.
// NEXT_PUBLIC_BASE_PATH is "/shamap" when served from <user>.github.io/shamap,
// and empty when a custom domain is used.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

/** @type {import('next').NextConfig} */
module.exports = {
  output: 'export',
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
};
