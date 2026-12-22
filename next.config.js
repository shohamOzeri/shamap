const { PHASE_DEVELOPMENT_SERVER } = require('next/constants');

// Static export for GitHub Pages.
// NEXT_PUBLIC_BASE_PATH is "/shamap" when served from <user>.github.io/shamap,
// and empty when a custom domain is used.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

/** @type {(phase: string) => import('next').NextConfig} */
module.exports = (phase) => {
  const isDev = phase === PHASE_DEVELOPMENT_SERVER;
  return {
    // Rewrites don't work with a static export, so export only in builds.
    ...(isDev ? {} : { output: 'export' }),
    basePath,
    trailingSlash: true,
    images: { unoptimized: true },
    // Footer shows this year in the exported HTML and updates it in the browser.
    env: { NEXT_PUBLIC_BUILD_YEAR: String(new Date().getFullYear()) },
    // In dev, Next.js doesn't serve folder index files; map /admin to the TinaCMS admin.
    // In production, GitHub Pages serves /admin/ -> admin/index.html by itself.
    ...(isDev && {
      async rewrites() {
        return [{ source: '/admin', destination: '/admin/index.html' }];
      },
    }),
  };
};
