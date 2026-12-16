import { useEffect } from 'react';

const SITE_ORIGIN = 'https://www.growtopper.app';
const DEFAULT_ROBOTS =
  'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

function upsertMeta(selector, createAttr, attrName, attrVal, content) {
  let el = document.querySelector(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrVal);
    document.head.appendChild(el);
  }
  el.setAttribute(createAttr, content);
}

export default function usePageMeta({
  title,
  description,
  canonicalPath = '/',
  ogImage,
  robots = DEFAULT_ROBOTS
}) {
  useEffect(() => {
    if (title) {
      document.title = title;
      upsertMeta('meta[property="og:title"]', 'content', 'property', 'og:title', title);
      upsertMeta('meta[name="twitter:title"]', 'content', 'name', 'twitter:title', title);
    }

    if (description) {
      upsertMeta('meta[name="description"]', 'content', 'name', 'description', description);
      upsertMeta('meta[property="og:description"]', 'content', 'property', 'og:description', description);
      upsertMeta('meta[name="twitter:description"]', 'content', 'name', 'twitter:description', description);
    }

    if (robots) {
      upsertMeta('meta[name="robots"]', 'content', 'name', 'robots', robots);
    }

    const normalizedPath = canonicalPath.startsWith('/') ? canonicalPath : `/${canonicalPath}`;
    const fullUrl = `${SITE_ORIGIN}${normalizedPath}`;
    let canonicalEl = document.querySelector('link[rel="canonical"]');
    if (!canonicalEl) {
      canonicalEl = document.createElement('link');
      canonicalEl.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalEl);
    }
    canonicalEl.setAttribute('href', fullUrl);
    upsertMeta('meta[property="og:url"]', 'content', 'property', 'og:url', fullUrl);

    if (ogImage) {
      const absImg = ogImage.startsWith('/') ? `${SITE_ORIGIN}${ogImage}` : ogImage;
      upsertMeta('meta[property="og:image"]', 'content', 'property', 'og:image', absImg);
      upsertMeta('meta[property="og:image:secure_url"]', 'content', 'property', 'og:image:secure_url', absImg);
      upsertMeta('meta[name="twitter:image"]', 'content', 'name', 'twitter:image', absImg);
    }
  }, [title, description, canonicalPath, ogImage, robots]);
}
