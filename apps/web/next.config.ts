import path from 'node:path';
import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Keeps `next dev` from writing extra files into the project.
  agentRules: false,
  experimental: { agentUpgrade: false },
  // Lets every module write `@use 'abstracts' as *;` wherever it lives.
  sassOptions: { loadPaths: [path.join(process.cwd(), 'src/styles')] },
};

export default withNextIntl(nextConfig);
