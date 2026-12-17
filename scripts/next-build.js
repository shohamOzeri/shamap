// Runs `next build` with NODE_ENV=production. `tinacms build --local -c ...` starts the
// wrapped command with a non-production NODE_ENV, which breaks Next.js prerendering.
const { spawnSync } = require('child_process');

const result = spawnSync('npx', ['next', 'build'], {
  stdio: 'inherit',
  shell: true,
  env: { ...process.env, NODE_ENV: 'production' },
});
process.exit(result.status ?? 1);
