import type { NextConfig } from 'next';
import { BASE_PATH } from './utils/basePath';

const nextConfig: NextConfig = {
  /* config options here */
  output: 'export',
  images: {
    unoptimized: true,
  },
  basePath: BASE_PATH,
};

export default nextConfig;
