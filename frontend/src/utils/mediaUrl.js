/**
 * Helper to resolve media URLs across Vite dev server (port 5173) and Apache (localhost/krishna)
 */
export function resolveMediaUrl(url) {
  if (!url) return '';
  if (url.startsWith('data:') || url.startsWith('blob:') || url.startsWith('http://') || url.startsWith('https://')) {
    return url;
  }

  // If running in development Vite server (port 5173)
  if (typeof window !== 'undefined' && window.location.port === '5173') {
    return url;
  }

  // If running directly on Apache XAMPP (e.g. /krishna/)
  if (typeof window !== 'undefined') {
    const pathname = window.location.pathname;
    if (pathname.includes('/krishna')) {
      if (url.startsWith('/backend/uploads/')) {
        return `/krishna${url}`;
      }
      if (url.startsWith('/uploads/')) {
        return `/krishna${url}`;
      }
      if (url.startsWith('/assets/')) {
        return `/krishna${url}`;
      }
    }
  }

  return url;
}
