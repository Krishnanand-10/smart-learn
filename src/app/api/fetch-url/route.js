import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';

const BLOCKED_HOSTNAMES = new Set([
  'localhost',
  '127.0.0.1',
  '0.0.0.0',
  '::1',
  '169.254.169.254',
]);

function isPrivateIp(hostname) {
  if (BLOCKED_HOSTNAMES.has(hostname.toLowerCase())) return true;
  if (/^10\./.test(hostname)) return true;
  if (/^192\.168\./.test(hostname)) return true;
  if (/^172\.(1[6-9]|2\d|3[0-1])\./.test(hostname)) return true;
  return false;
}

function extractReadableText(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<noscript[\s\S]*?<\/noscript>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

export async function POST(request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized. Please sign in.' }, { status: 401 });
    }

    const { url } = await request.json();
    if (!url || typeof url !== 'string') {
      return NextResponse.json({ error: 'A valid URL is required.' }, { status: 400 });
    }

    let parsedUrl;
    try {
      parsedUrl = new URL(url.trim());
    } catch {
      return NextResponse.json({ error: 'Invalid URL format.' }, { status: 400 });
    }

    if (parsedUrl.protocol !== 'http:' && parsedUrl.protocol !== 'https:') {
      return NextResponse.json({ error: 'Only HTTP and HTTPS URLs are supported.' }, { status: 400 });
    }

    if (isPrivateIp(parsedUrl.hostname)) {
      return NextResponse.json({ error: 'Access to local or private network URLs is not allowed.' }, { status: 400 });
    }

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000);

    let response;
    try {
      response = await fetch(parsedUrl.toString(), {
        signal: controller.signal,
        headers: {
          'User-Agent': 'SmartLearnBot/1.0 (+https://github.com/Krishnanand-10/smart-learn)',
          'Accept': 'text/html, text/plain, application/xhtml+xml',
        },
      });
    } finally {
      clearTimeout(timeoutId);
    }

    if (!response.ok) {
      return NextResponse.json(
        { error: `Failed to fetch URL (HTTP ${response.status}).` },
        { status: 400 }
      );
    }

    const contentType = response.headers.get('content-type') || '';
    if (!contentType.includes('text/') && !contentType.includes('application/xhtml+xml')) {
      return NextResponse.json(
        { error: 'The URL does not point to a readable text or HTML page.' },
        { status: 400 }
      );
    }

    const rawBody = await response.text();
    const extractedText = contentType.includes('text/plain')
      ? rawBody.trim()
      : extractReadableText(rawBody);

    if (!extractedText) {
      return NextResponse.json(
        { error: 'No readable text content could be extracted from that URL.' },
        { status: 400 }
      );
    }

    return NextResponse.json({ text: extractedText.substring(0, 20000) });
  } catch (err) {
    if (err.name === 'AbortError') {
      return NextResponse.json({ error: 'Timed out while fetching the URL.' }, { status: 504 });
    }
    console.error('Fetch URL API Error:', err);
    return NextResponse.json({ error: 'Failed to extract content from URL.' }, { status: 500 });
  }
}
