import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import * as esbuild from 'esbuild';

const rootDir = process.cwd();
const distAssetsDir = path.join(rootDir, 'dist', 'assets');
const publicDir = path.join(rootDir, 'public');
const outputHtmlPath = path.join(publicDir, 'english-badini-website.html');

console.log('1) Building Tailwind v4 CSS via Vite...');
execSync('npx vite build', { stdio: 'inherit', cwd: rootDir });

const cssFiles = fs
  .readdirSync(distAssetsDir)
  .filter((name) => name.endsWith('.css'));

if (cssFiles.length === 0) {
  throw new Error('No CSS file generated in dist/assets');
}

const cssContent = cssFiles
  .map((name) => fs.readFileSync(path.join(distAssetsDir, name), 'utf8'))
  .join('\n')
  .replace(/<\/style>/gi, '<\\/style>');

console.log('2) Bundling application JS + inline background image via esbuild (IIFE)...');
const result = await esbuild.build({
  entryPoints: [path.join(rootDir, 'src', 'main.tsx')],
  bundle: true,
  minify: true,
  format: 'iife',
  jsx: 'automatic',
  target: ['es2020'],
  write: false,
  loader: {
    '.css': 'empty',
    '.jpg': 'dataurl',
    '.jpeg': 'dataurl',
    '.png': 'dataurl',
    '.webp': 'dataurl',
    '.svg': 'dataurl',
  },
  define: {
    'process.env.NODE_ENV': '"production"',
  },
  plugins: [
    {
      name: 'stub-virtual-pwa-register',
      setup(build) {
        build.onResolve({ filter: /^virtual:pwa-register$/ }, () => ({
          path: 'virtual:pwa-register',
          namespace: 'pwa-stub',
        }));
        build.onLoad({ filter: /.*/, namespace: 'pwa-stub' }, () => ({
          contents: 'export function registerSW() { return () => {}; }',
          loader: 'js',
        }));
      },
    },
  ],
});

if (!result.outputFiles || result.outputFiles.length === 0) {
  throw new Error('esbuild produced no output');
}

const rawJs = result.outputFiles[0].text;
const safeJs = rawJs.replace(/<\/script/gi, '<\\/script');

const logoPublicUrl = '/assets/aistudio/928265624_1688539062654837_7923212459910187459_n_a481c098.webp';
const logoFilePath = path.join(publicDir, 'assets', 'aistudio', '928265624_1688539062654837_7923212459910187459_n_a481c098.webp');
const logoDataUri = fs.existsSync(logoFilePath)
  ? `data:image/webp;base64,${fs.readFileSync(logoFilePath).toString('base64')}`
  : logoPublicUrl;

console.log('3) Assembling single self-contained HTML file...');
const indexHtml = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf8');

const headWithoutClosing = indexHtml
  .replace(/<script\s+type="module"\s+src="\/src\/main\.tsx"><\/script>\s*/i, '')
  .replaceAll(logoPublicUrl, logoDataUri)
  .replace('</head>', () => `<style>\n${cssContent}\n</style>\n  </head>`)
  .replace('</body>', () => `<script>\n${safeJs.replaceAll(logoPublicUrl, () => logoDataUri)}\n</script>\n  </body>`);

fs.mkdirSync(publicDir, { recursive: true });
fs.writeFileSync(outputHtmlPath, headWithoutClosing, 'utf8');

const sizeMb = (fs.statSync(outputHtmlPath).size / (1024 * 1024)).toFixed(2);
console.log(`Done! Single HTML file written to ${outputHtmlPath} (${sizeMb} MB).`);
