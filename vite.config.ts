import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig, loadEnv} from 'vite';

const PLACEHOLDER_ORIGIN = 'https://wanderlust.travel';

function resolveBuildSiteOrigin(env: Record<string, string>): string {
  const raw =
    process.env.VITE_SITE_URL ||
    env.VITE_SITE_URL ||
    process.env.SITE_URL ||
    env.SITE_URL ||
    process.env.VERCEL_PROJECT_PRODUCTION_URL ||
    env.VERCEL_PROJECT_PRODUCTION_URL ||
    process.env.VERCEL_URL ||
    env.VERCEL_URL ||
    '';
  const trimmed = raw.trim().replace(/\/+$/, '');
  if (!trimmed) {
    return PLACEHOLDER_ORIGIN;
  }
  const withProtocol = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    return new URL(withProtocol).origin;
  } catch {
    return PLACEHOLDER_ORIGIN;
  }
}

export default defineConfig(({mode}) => {
  const env = loadEnv(mode, process.cwd(), '');
  const siteOrigin = resolveBuildSiteOrigin(env);
  const isVercelBuild = process.env.VERCEL === '1' || env.VERCEL === '1';

  return {
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
      // Rewrites the placeholder domain in built static SEO files to the live
      // deployment origin (e.g. Vercel's VERCEL_PROJECT_PRODUCTION_URL) so
      // Google Search Console accepts every <loc> URL inside /sitemap.xml.
      // If running on Vercel without any URL env var, remove dist/sitemap.xml
      // so vercel.json routes /sitemap.xml to the dynamic /api/sitemap handler.
      {
        name: 'sync-site-origin',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          if (siteOrigin === PLACEHOLDER_ORIGIN) {
            if (isVercelBuild) {
              const distSitemap = path.join(distDir, 'sitemap.xml');
              if (fs.existsSync(distSitemap)) {
                fs.unlinkSync(distSitemap);
              }
            }
            return;
          }
          for (const filename of ['sitemap.xml', 'robots.txt', 'index.html']) {
            const filePath = path.join(distDir, filename);
            if (!fs.existsSync(filePath)) {
              continue;
            }
            const original = fs.readFileSync(filePath, 'utf8');
            const updated = original.replaceAll(PLACEHOLDER_ORIGIN, siteOrigin);
            if (updated !== original) {
              fs.writeFileSync(filePath, updated, 'utf8');
            }
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    build: {
      minify: true,
      cssMinify: true,
      sourcemap: false,
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
