/**
 * Automatic Christmas Badge & Icon Synchronization
 * Forces browsers, tabs, and installed PWAs to automatically refresh to the
 * latest Red Christmas Edition badge without manual cache clearing.
 */
export const CHRISTMAS_BADGE_VERSION = '2026-red-v2';
export const CHRISTMAS_THEME_COLOR = '#991b1b';

export const CHRISTMAS_ICON_SVG = `/icon.svg?v=${CHRISTMAS_BADGE_VERSION}`;
export const CHRISTMAS_ICON_192 = `/pwa-192x192.png?v=${CHRISTMAS_BADGE_VERSION}`;
export const CHRISTMAS_ICON_512 = `/pwa-512x512.png?v=${CHRISTMAS_BADGE_VERSION}`;
export const CHRISTMAS_ICON_1080 = `/icon-1080x1080.png?v=${CHRISTMAS_BADGE_VERSION}`;
export const CHRISTMAS_APPLE_ICON = `/apple-touch-icon.png?v=${CHRISTMAS_BADGE_VERSION}`;

const BADGE_VERSION_STORAGE_KEY = 'dananty_active_badge_version';
let pendingUpgradeToast = false;

export function consumeBadgeUpgradeNotice(): boolean {
  if (!pendingUpgradeToast) return false;
  pendingUpgradeToast = false;
  return true;
}

function upsertLinkTag(rel: string, href: string, extraAttrs: Record<string, string> = {}) {
  const existing = document.head.querySelectorAll<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (existing.length > 0) {
    existing.forEach((link) => {
      if (link.getAttribute('href') !== href) {
        link.setAttribute('href', href);
      }
      Object.entries(extraAttrs).forEach(([k, v]) => link.setAttribute(k, v));
    });
    return;
  }

  const link = document.createElement('link');
  link.rel = rel;
  link.href = href;
  Object.entries(extraAttrs).forEach(([k, v]) => link.setAttribute(k, v));
  document.head.appendChild(link);
}

function upsertMetaTag(attr: 'name' | 'property', key: string, content: string) {
  let meta = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!meta) {
    meta = document.createElement('meta');
    meta.setAttribute(attr, key);
    document.head.appendChild(meta);
  }
  if (meta.getAttribute('content') !== content) {
    meta.setAttribute('content', content);
  }
}

/**
 * Automatically updates favicon, Apple touch icon, theme color, manifest,
 * and asks any registered service worker to fetch the latest Christmas badge.
 * Returns true if the badge automatically upgraded from a previous version.
 */
export function syncChristmasBadgeAssets(): boolean {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return false;
  }

  // Update browser tab icon links with cache-busted red Christmas badge
  upsertLinkTag('icon', CHRISTMAS_ICON_SVG, { type: 'image/svg+xml' });
  upsertLinkTag('shortcut icon', CHRISTMAS_ICON_192, { type: 'image/png', sizes: '192x192' });
  upsertLinkTag('apple-touch-icon', CHRISTMAS_APPLE_ICON, { sizes: '180x180' });

  // Sync mobile browser chrome & tile colors to rich Christmas red
  upsertMetaTag('name', 'theme-color', CHRISTMAS_THEME_COLOR);
  upsertMetaTag('name', 'msapplication-navbutton-color', CHRISTMAS_THEME_COLOR);
  upsertMetaTag('name', 'msapplication-TileColor', CHRISTMAS_THEME_COLOR);
  upsertMetaTag('property', 'og:image', CHRISTMAS_ICON_512);
  upsertMetaTag('name', 'twitter:image', CHRISTMAS_ICON_512);

  // Track whether we just automatically switched to this Christmas badge version
  let autoUpgraded = false;
  try {
    const previous = localStorage.getItem(BADGE_VERSION_STORAGE_KEY);
    if (previous !== CHRISTMAS_BADGE_VERSION) {
      localStorage.setItem(BADGE_VERSION_STORAGE_KEY, CHRISTMAS_BADGE_VERSION);
      autoUpgraded = true;
      pendingUpgradeToast = true;
    }
  } catch {
    // Ignore storage errors in restricted browsing modes
  }

  // Prompt any installed PWA service worker to immediately check for & apply updated icons
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker
      .getRegistrations()
      .then((registrations) => {
        registrations.forEach((reg) => {
          reg.update().catch(() => {});
          if (reg.waiting) {
            reg.waiting.postMessage({ type: 'SKIP_WAITING' });
          }
        });
      })
      .catch(() => {});
  }

  return autoUpgraded;
}

/**
 * Automatically sets the OS app icon badge count when supported (Android/Desktop/iOS 16.4+ PWAs).
 */
export async function syncOsAppBadge(count: number = 1): Promise<void> {
  if (typeof navigator === 'undefined') return;
  const nav = navigator as Navigator & {
    setAppBadge?: (contents?: number) => Promise<void>;
    clearAppBadge?: () => Promise<void>;
  };

  try {
    if (count > 0 && typeof nav.setAppBadge === 'function') {
      await nav.setAppBadge(count);
    } else if (count <= 0 && typeof nav.clearAppBadge === 'function') {
      await nav.clearAppBadge();
    }
  } catch {
    // Gracefully ignored on browsers that do not support Badging API
  }
}
