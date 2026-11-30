import { describe, it, expect } from 'vitest';
import { canonicalUrl, isRedirectStub, seoHead } from '../../../docs/.vitepress/seo';

describe('docs SEO helpers', () => {
  describe('canonicalUrl', () => {
    it('maps the home page to the site root', () => {
      expect(canonicalUrl('index.md')).toBe('https://twd.dev/');
    });

    it('drops the .md extension for regular pages', () => {
      expect(canonicalUrl('getting-started.md')).toBe('https://twd.dev/getting-started');
      expect(canonicalUrl('twd-ai/setup.md')).toBe('https://twd.dev/twd-ai/setup');
    });

    it('keeps the trailing slash for section index pages', () => {
      expect(canonicalUrl('api/index.md')).toBe('https://twd.dev/api/');
      expect(canonicalUrl('tutorial/index.md')).toBe('https://twd.dev/tutorial/');
    });

    it('points a redirect stub at the page it redirects to', () => {
      expect(canonicalUrl('claude-plugin.md')).toBe('https://twd.dev/ai-overview');
    });
  });

  describe('isRedirectStub', () => {
    it('recognises redirect stubs by their sitemap url', () => {
      expect(isRedirectStub('claude-plugin')).toBe(true);
      expect(isRedirectStub('https://twd.dev/claude-plugin')).toBe(true);
    });

    it('does not flag regular pages', () => {
      expect(isRedirectStub('ai-overview')).toBe(false);
      expect(isRedirectStub('')).toBe(false);
      expect(isRedirectStub('api/')).toBe(false);
    });
  });

  describe('seoHead', () => {
    it('emits a canonical link and a matching og:url', () => {
      expect(seoHead({ relativePath: 'api/index.md' })).toEqual([
        ['link', { rel: 'canonical', href: 'https://twd.dev/api/' }],
        ['meta', { property: 'og:url', content: 'https://twd.dev/api/' }],
      ]);
    });

    it('emits nothing for the 404 page', () => {
      expect(seoHead({ relativePath: '404.md', isNotFound: true })).toEqual([]);
    });
  });
});
