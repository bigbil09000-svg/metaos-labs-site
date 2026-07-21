import { NextResponse } from 'next/server';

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

export async function GET(request: Request) {
  const downloadUrl = resolveDownloadUrl();

  if (downloadUrl) {
    return NextResponse.redirect(downloadUrl, { status: 302 });
  }

  const fallbackUrl = new URL('/join?intent=download-demo', request.url);
  return NextResponse.redirect(fallbackUrl, { status: 302 });
}
