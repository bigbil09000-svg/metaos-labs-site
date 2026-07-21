import { NextResponse } from 'next/server';
import { readFile } from 'fs/promises';
import path from 'path';

const DEFAULT_DEMO_FILE = path.join(process.cwd(), 'public', 'demo', 'demo.mp4');

function resolveDownloadUrl(): string | null {
  const candidate =
    process.env.DEMO_DOWNLOAD_URL?.trim() ||
    process.env.NEXT_PUBLIC_DEMO_DOWNLOAD_URL?.trim();

  if (!candidate) {
    return null;
  }

  // Allow absolute URLs or root-relative paths.
  if (candidate.startsWith('/')) {
    return candidate;
  }

  try {
    // Validate absolute URL format.
    new URL(candidate);
    return candidate;
  } catch {
    return null;
  }
}

async function loadDemoAsset(downloadUrl: string | null): Promise<Buffer | null> {
  if (downloadUrl) {
    try {
      if (downloadUrl.startsWith('http://') || downloadUrl.startsWith('https://')) {
        const response = await fetch(downloadUrl);
        if (!response.ok) {
          return null;
        }

        const arrayBuffer = await response.arrayBuffer();
        return Buffer.from(arrayBuffer);
      }

      const localPath = downloadUrl.startsWith('/')
        ? path.join(process.cwd(), 'public', downloadUrl)
        : path.isAbsolute(downloadUrl)
          ? downloadUrl
          : path.join(process.cwd(), downloadUrl);

      return await readFile(localPath);
    } catch {
      return null;
    }
  }

  try {
    return await readFile(DEFAULT_DEMO_FILE);
  } catch {
    return null;
  }
}

export async function GET() {
  const downloadUrl = resolveDownloadUrl();
  const demoAsset = await loadDemoAsset(downloadUrl);

  if (!demoAsset) {
    return NextResponse.json(
      { error: 'Demo video is not available yet' },
      { status: 404 }
    );
  }

  const filename = 'rua-demo.mp4';
  return new Response(demoAsset, {
    status: 200,
    headers: {
      'Content-Type': 'video/mp4',
      'Content-Disposition': `attachment; filename="${filename}"`,
      'Cache-Control': 'public, max-age=0, must-revalidate',
    },
  });
}
