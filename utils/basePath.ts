// Single source of truth for the Pages subpath.
// next.config.ts and every manual `src` must use this constant:
// with images.unoptimized (static export) next/image does NOT prepend basePath itself.
export const BASE_PATH = '/landing';
