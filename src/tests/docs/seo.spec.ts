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
    const content = (head: ReturnType<typeof seoHead>, key: string) =>
      head.find(([, attrs]) => attrs.property === key || attrs.name === key)?.[1].content;

    it('emits a canonical link and a matching og:url', () => {
      expect(seoHead({ relativePath: 'api/index.md' }).slice(0, 2)).toEqual([
        ['link', { rel: 'canonical', href: 'https://twd.dev/api/' }],
        ['meta', { property: 'og:url', content: 'https://twd.dev/api/' }],
      ]);
    });

    it("gives a page without its own image the site's share card", () => {
      const head = seoHead({
        relativePath: 'api/index.md',
        title: 'API Reference',
        description: 'Every command.',
      });

      expect(content(head, 'og:image')).toBe('https://twd.dev/twd-og.png');
      expect(content(head, 'twitter:image')).toBe('https://twd.dev/twd-og.png');
      expect(content(head, 'og:title')).toBe(
        'TWD — Frontend tests that run in the browser you develop in',
      );
      expect(content(head, 'twitter:title')).toBe(content(head, 'og:title'));
      expect(content(head, 'og:description')).not.toBe('Every command.');
      expect(content(head, 'og:image:alt')).toBe(content(head, 'twitter:image:alt'));
    });

    it('gives a page with ogImage its own card, title and description', () => {
      const head = seoHead({
        relativePath: 'twd-vs-playwright-cypress-vitest.md',
        title: 'TWD vs Playwright, Cypress and Vitest',
        description: 'The same 209 tests in four tools.',
        frontmatter: { ogImage: '/comparison-og.png', ogImageAlt: 'CI times per tool' },
      });

      expect(content(head, 'og:image')).toBe('https://twd.dev/comparison-og.png');
      expect(content(head, 'twitter:image')).toBe('https://twd.dev/comparison-og.png');
      expect(content(head, 'og:title')).toBe('TWD vs Playwright, Cypress and Vitest');
      expect(content(head, 'twitter:title')).toBe('TWD vs Playwright, Cypress and Vitest');
      expect(content(head, 'og:description')).toBe('The same 209 tests in four tools.');
      expect(content(head, 'twitter:description')).toBe('The same 209 tests in four tools.');
      expect(content(head, 'og:image:alt')).toBe('CI times per tool');
      expect(content(head, 'twitter:image:alt')).toBe('CI times per tool');
    });

    it('falls back to the title for the image alt when the page sets none', () => {
      const head = seoHead({
        relativePath: 'some-page.md',
        title: 'Some page',
        frontmatter: { ogImage: '/some-og.png' },
      });

      expect(content(head, 'og:image:alt')).toBe('Some page');
    });

    it('emits nothing for the 404 page', () => {
      expect(seoHead({ relativePath: '404.md', isNotFound: true })).toEqual([]);
    });
  });
});
