import { createHash } from 'node:crypto';
import { mkdir, readdir, rename, writeFile } from 'node:fs/promises';
import path from 'node:path';

const cacheDirectory = path.join(process.cwd(), 'public', 'remote-images');
const maxImageBytes = 25 * 1024 * 1024;
const requestTimeoutMs = 20_000;

const extensionByMimeType = new Map([
  ['image/avif', 'avif'],
  ['image/gif', 'gif'],
  ['image/jpeg', 'jpg'],
  ['image/png', 'png'],
  ['image/svg+xml', 'svg'],
  ['image/tiff', 'tif'],
  ['image/webp', 'webp'],
]);

const supportedExtensions = new Set(extensionByMimeType.values());

function isRemoteImageUrl(value) {
  return typeof value === 'string' && /^https?:\/\//i.test(value);
}

function visitImages(node, callback) {
  if (!node || typeof node !== 'object') return;

  if (node.type === 'element' && node.tagName === 'img') {
    callback(node);
  }

  if (Array.isArray(node.children)) {
    for (const child of node.children) visitImages(child, callback);
  }
}

function extensionFromUrl(sourceUrl) {
  const extension = path.extname(new URL(sourceUrl).pathname).slice(1).toLowerCase();
  return supportedExtensions.has(extension) ? extension : null;
}

async function findCachedImage(hash) {
  try {
    const files = await readdir(cacheDirectory);
    return files.find((file) => file.startsWith(`${hash}.`) && supportedExtensions.has(file.split('.').at(-1)));
  } catch {
    return null;
  }
}

async function downloadRemoteImage(sourceUrl) {
  const url = new URL(sourceUrl);

  if (url.protocol !== 'http:' && url.protocol !== 'https:') {
    throw new Error('Only HTTP and HTTPS image URLs are supported.');
  }

  const hash = createHash('sha256').update(sourceUrl).digest('hex');
  await mkdir(cacheDirectory, { recursive: true });

  const cachedFile = await findCachedImage(hash);
  if (cachedFile) return `/remote-images/${cachedFile}`;

  const response = await fetch(url, {
    signal: AbortSignal.timeout(requestTimeoutMs),
    redirect: 'follow',
    headers: {
      'user-agent': 'FishyysLibrary-RemoteImageFetcher/1.0',
      accept: 'image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8',
    },
  });

  if (!response.ok) {
    throw new Error(`The image server responded with HTTP ${response.status}.`);
  }

  const contentLength = Number(response.headers.get('content-length') || 0);
  if (contentLength > maxImageBytes) {
    throw new Error(`The image exceeds the ${maxImageBytes / 1024 / 1024} MB size limit.`);
  }

  const mimeType = (response.headers.get('content-type') || '').split(';')[0].trim().toLowerCase();
  let extension = extensionByMimeType.get(mimeType);

  // Some image hosts use a generic content type. In that case, accept a known
  // image extension from the URL rather than guessing from arbitrary content.
  if (!extension && mimeType === 'application/octet-stream') {
    extension = extensionFromUrl(sourceUrl);
  }

  if (!extension) {
    throw new Error(`Unsupported image content type: ${mimeType || 'missing'}.`);
  }

  const image = Buffer.from(await response.arrayBuffer());
  if (image.byteLength === 0) {
    throw new Error('The image response was empty.');
  }
  if (image.byteLength > maxImageBytes) {
    throw new Error(`The image exceeds the ${maxImageBytes / 1024 / 1024} MB size limit.`);
  }

  const filename = `${hash}.${extension}`;
  const destination = path.join(cacheDirectory, filename);
  const temporaryFile = `${destination}.tmp`;

  await writeFile(temporaryFile, image);
  await rename(temporaryFile, destination);

  return `/remote-images/${filename}`;
}

/**
 * Downloads remote Markdown/HTML images at build time and rewrites them to
 * same-origin files in public/remote-images. Existing files are reused as a
 * local build cache.
 */
export default function rehypeRemoteImages() {
  return async (tree) => {
    const pendingImages = new Map();

    visitImages(tree, (imageNode) => {
      const sourceUrl = imageNode.properties?.src;
      if (!isRemoteImageUrl(sourceUrl)) return;

      if (!pendingImages.has(sourceUrl)) {
        pendingImages.set(
          sourceUrl,
          downloadRemoteImage(sourceUrl).catch((error) => {
            console.warn(`[remote-images] Could not download ${sourceUrl}: ${error.message}`);
            return null;
          }),
        );
      }

      imageNode.properties.src = pendingImages.get(sourceUrl);
    });

    for (const [sourceUrl, result] of pendingImages) {
      const localPath = await result;
      if (!localPath) continue;

      visitImages(tree, (imageNode) => {
        if (imageNode.properties?.src === result) return;
        if (imageNode.properties?.src === sourceUrl) {
          imageNode.properties.src = localPath;
        }
      });
    }
  };
}
