import type { MetadataRoute } from 'next';
import { brand } from '@/brand.config';
import { isProduction } from '@/lib/seo';

// Search and answer engines are allowed on every public page of the production site, so it can be found and cited.
// Previews and local builds block everything. Set BLOCK_AI_TRAINING to true to opt out of AI model-training crawlers while staying visible in AI search.
const BLOCK_AI_TRAINING = false;

const PRIVATE = ['/api/', '/admin/', '/pay/'];

const AI_SEARCH_AND_USER_BOTS = [
  'OAI-SearchBot',
  'ChatGPT-User',
  'Claude-SearchBot',
  'Claude-User',
  'PerplexityBot',
  'Perplexity-User',
  'Googlebot',
  'Bingbot',
  'Applebot',
];

const AI_TRAINING_BOTS = ['GPTBot', 'ClaudeBot', 'Google-Extended', 'Applebot-Extended', 'CCBot'];

export default function robots(): MetadataRoute.Robots {
  const base = brand.siteUrl.replace(/\/$/, '');
  if (!isProduction) return { rules: [{ userAgent: '*', disallow: '/' }] };
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: PRIVATE },
      // A bot with its own group ignores the general group, so the private paths are repeated here.
      { userAgent: AI_SEARCH_AND_USER_BOTS, allow: '/', disallow: PRIVATE },
      ...(BLOCK_AI_TRAINING ? [{ userAgent: AI_TRAINING_BOTS, disallow: '/' }] : []),
    ],
    sitemap: `${base}/sitemap.xml`,
  };
}
