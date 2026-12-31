import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { PAGE_SEO, SITE_NAME } from '../config/seoConfig';

function upsertMetaTag(
  attribute: 'name' | 'property',
  key: string,
  content: string
) {
  let element = document.querySelector<HTMLMetaElement>(
    `meta[${attribute}="${key}"]`
  );
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

function upsertCanonical(href: string) {
  let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

function upsertRouteJsonLd(payload: Record<string, unknown> | undefined) {
  const scriptId = 'route-structured-data';
  const existing = document.getElementById(scriptId);
  if (!payload) {
    existing?.remove();
    return;
  }
  const script =
    existing instanceof HTMLScriptElement
      ? existing
      : document.createElement('script');
  script.id = scriptId;
  script.type = 'application/ld+json';
  script.textContent = JSON.stringify(payload);
  if (!existing) {
    document.head.appendChild(script);
  }
}

export function useRouteSeoManager() {
  const { pathname } = useLocation();

  useEffect(() => {
    const normalizedPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
    const meta = PAGE_SEO[normalizedPath] ?? PAGE_SEO['/'];
    const canonicalUrl = `${window.location.origin}${meta.path}`;

    document.title = meta.title;
    upsertMetaTag('name', 'description', meta.description);
    upsertMetaTag(
      'name',
      'robots',
      meta.robots ?? 'index, follow, max-image-preview:large'
    );
    upsertMetaTag(
      'name',
      'keywords',
      [meta.primaryKeyword, ...meta.secondaryKeywords].join(', ')
    );

    upsertMetaTag('property', 'og:type', meta.ogType ?? 'website');
    upsertMetaTag('property', 'og:site_name', SITE_NAME);
    upsertMetaTag('property', 'og:title', meta.title);
    upsertMetaTag('property', 'og:description', meta.description);
    upsertMetaTag('property', 'og:url', canonicalUrl);

    upsertMetaTag('name', 'twitter:card', 'summary_large_image');
    upsertMetaTag('name', 'twitter:title', meta.title);
    upsertMetaTag('name', 'twitter:description', meta.description);

    upsertCanonical(canonicalUrl);
    upsertRouteJsonLd(meta.jsonLd);
  }, [pathname]);
}
