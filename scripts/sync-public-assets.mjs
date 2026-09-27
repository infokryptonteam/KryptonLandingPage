import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const manifestPath = path.join(rootDir, 'assets-local', 'manifest.json');

function ensureDir(dirPath) {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
}

async function downloadAsset(url, targetPath) {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Failed to download ${url} (${response.status})`);
  }

  const buffer = Buffer.from(await response.arrayBuffer());
  ensureDir(path.dirname(targetPath));
  fs.writeFileSync(targetPath, buffer);
  console.log(`[assets] Downloaded ${path.basename(targetPath)} from deploy URL`);
}

async function syncAsset({ source, target, envUrl, optional }) {
  const sourcePath = path.join(rootDir, source);
  const targetPath = path.join(rootDir, target);

  if (fs.existsSync(sourcePath)) {
    ensureDir(path.dirname(targetPath));
    fs.copyFileSync(sourcePath, targetPath);
    console.log(`[assets] Copied ${path.basename(target)} from assets-local`);
    return;
  }

  const deployUrl = process.env[envUrl];
  if (deployUrl) {
    await downloadAsset(deployUrl, targetPath);
    return;
  }

  if (fs.existsSync(targetPath)) {
    console.log(`[assets] Using existing ${path.basename(target)} in public/`);
    return;
  }

  if (optional) {
    console.log(`[assets] Optional ${path.basename(targetPath)} not configured; skipping`);
    return;
  }

  console.warn(
    `[assets] Missing ${target}. Add it to ${source} locally, or set ${envUrl} in your deploy environment.`,
  );
}

async function main() {
  if (!fs.existsSync(manifestPath)) {
    console.warn('[assets] No manifest found at assets-local/manifest.json');
    return;
  }

  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));

  for (const asset of manifest.assets) {
    await syncAsset(asset);
  }
}

main().catch((error) => {
  console.error('[assets] Sync failed:', error.message);
  process.exit(1);
});
