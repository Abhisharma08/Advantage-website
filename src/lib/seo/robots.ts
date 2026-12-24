/** Crawlers that collect content for AI model training. */
export const AI_TRAINING_AGENTS = [
  'GPTBot',
  'Google-Extended',
  'Applebot-Extended',
  'ClaudeBot',
  'anthropic-ai',
  'CCBot',
  'meta-externalagent',
  'Bytespider',
  'cohere-ai',
]
/** AI search and answer crawlers (they cite and link to the site). */
export const AI_ANSWER_AGENTS = [
  'OAI-SearchBot',
  'ChatGPT-User',
  'PerplexityBot',
  'Perplexity-User',
  'Claude-SearchBot',
  'Claude-User',
]

export type AiCrawlerPolicy = 'allow' | 'blockTraining' | 'blockAll'

/** robots.txt body. Anything but an indexable production site disallows everything. */
export function robotsTxt({
  indexable,
  aiCrawlers,
  baseUrl,
}: {
  indexable: boolean
  aiCrawlers?: AiCrawlerPolicy | null
  baseUrl: string
}): string {
  if (!indexable)
    return '# Non-production or indexing disabled in SEO settings\nUser-agent: *\nDisallow: /\n'
  const blocked =
    aiCrawlers === 'blockAll'
      ? [...AI_TRAINING_AGENTS, ...AI_ANSWER_AGENTS]
      : aiCrawlers === 'blockTraining'
        ? AI_TRAINING_AGENTS
        : []
  const lines = [
    'User-agent: *',
    'Allow: /',
    'Disallow: /admin',
    'Disallow: /api/',
    // Images, video and PDFs are served from the media library under /api/; keep them crawlable
    // (image search, page rendering). The longer, more specific rule wins over Disallow: /api/.
    'Allow: /api/media/file/',
    'Disallow: /next/',
    'Disallow: /*?search=',
    '',
  ]
  for (const agent of blocked) lines.push(`User-agent: ${agent}`, 'Disallow: /', '')
  lines.push(`Sitemap: ${baseUrl}/sitemap.xml`)
  if (aiCrawlers !== 'blockAll') lines.push(`# Site guide for AI assistants: ${baseUrl}/llms.txt`)
  return lines.join('\n') + '\n'
}
