import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: process.env.BUILD_STANDALONE === 'true' ? 'standalone' : undefined,
  // Keep server-only DB/auth packages out of the bundler. This avoids
  // Turbopack statically analyzing better-auth's internal kysely adapter
  // (which references kysely constants that aren't bundle-resolvable) and is
  // also Prisma's recommended setup for Next.js.
  // Externalize only the server-only DB packages. We must NOT externalize
  // `better-auth` itself, or `better-auth/react`'s React would resolve to null
  // during SSR. Externalizing the kysely adapter is enough to stop Turbopack
  // from statically analyzing its unbundle-able dialect files.
  serverExternalPackages: ['@prisma/client', 'prisma', '@better-auth/kysely-adapter', 'kysely'],
  transpilePackages: ['geist'],
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production'
  }
};

export default nextConfig;
