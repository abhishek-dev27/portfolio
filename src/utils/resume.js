/**
 * Resolves a local path or online share URL (Google Drive, Google Docs, Dropbox)
 * into a downloadable href and flags whether it points to an external origin.
 */
export function resolveResumeLink(rawValue) {
  const raw = typeof rawValue === 'string' ? rawValue.trim() : '';
  if (!raw) {
    return { href: '', isExternal: false };
  }

  let href = raw;
  if (!raw.startsWith('/') && !/^https?:\/\//i.test(raw) && /^[\w.-]+\.[a-z]{2,}(\/|$)/i.test(raw)) {
    href = `https://${raw}`;
  }

  const isExternal = /^https?:\/\//i.test(href);
  if (!isExternal) {
    return { href, isExternal: false };
  }

  try {
    const url = new URL(href);

    if (url.hostname === 'drive.google.com') {
      const fileMatch = url.pathname.match(/\/file\/d\/([^/]+)/);
      const fileId = fileMatch?.[1] || url.searchParams.get('id');
      if (fileId) {
        return {
          href: `https://drive.google.com/uc?export=download&id=${fileId}`,
          isExternal: true,
        };
      }
    }

    if (url.hostname === 'docs.google.com') {
      const docMatch = url.pathname.match(/\/document\/d\/([^/]+)/);
      if (docMatch?.[1]) {
        return {
          href: `https://docs.google.com/document/d/${docMatch[1]}/export?format=pdf`,
          isExternal: true,
        };
      }
    }

    if (url.hostname.endsWith('dropbox.com') && url.searchParams.get('dl') !== '1') {
      url.searchParams.set('dl', '1');
      return { href: url.toString(), isExternal: true };
    }
  } catch {
    // Keep trimmed URL as-is when URL parsing fails
  }

  return { href, isExternal: true };
}
