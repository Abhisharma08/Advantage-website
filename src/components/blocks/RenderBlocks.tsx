import React from 'react'

import { getGlobal } from '@/lib/cms/queries'
import {
  CampaignDetailsBlock,
  ComparisonTableBlock,
  CtaBlock,
  DividerBlock,
  FaqBlock,
  FeatureListBlock,
  ImageQuoteBlock,
  ProcessBlock,
  RichTextBlock,
  StatsBlock,
  TextImageBlock,
} from './ContentBlocks'
import { ContactDetailsBlock, EnquiryFormBlock } from './ConversionBlocks'
import { HeroBlock } from './Hero'
import {
  ArticleFeedBlock,
  PortfolioGridBlock,
  RelatedContentBlock,
  ServiceCardsBlock,
  TeamGridBlock,
  TestimonialsBlock,
} from './ListingBlocks'
import { DownloadCardBlock, GalleryBlock, LogoCloudBlock, VideoBlock } from './MediaBlocks'
import type { BlockContext, LayoutBlock } from './types'

async function renderBlock(block: LayoutBlock, ctx: BlockContext): Promise<React.ReactNode> {
  switch (block.blockType) {
    case 'hero':
      return HeroBlock({ block, ctx })
    case 'richText':
      return RichTextBlock({ block, ctx })
    case 'textImage':
      return TextImageBlock({ block, ctx })
    case 'featureList':
      return FeatureListBlock({ block, ctx })
    case 'serviceCards':
      return ServiceCardsBlock({ block, ctx })
    case 'portfolioGrid':
      return PortfolioGridBlock({ block, ctx })
    case 'gallery':
      return GalleryBlock({ block, ctx })
    case 'logoCloud':
      return LogoCloudBlock({ block, ctx })
    case 'testimonials':
      return TestimonialsBlock({ block, ctx })
    case 'stats':
      return StatsBlock({ block, ctx })
    case 'process':
      return ProcessBlock({ block, ctx })
    case 'faq':
      return FaqBlock({ block, ctx })
    case 'videoEmbed':
      return VideoBlock({ block, ctx })
    case 'articleFeed':
      return ArticleFeedBlock({ block, ctx })
    case 'enquiryForm':
      return EnquiryFormBlock({ block, ctx })
    case 'contactDetails':
      return ContactDetailsBlock({ block, ctx })
    case 'cta': {
      const settings = block.showContactShortcuts ? await getGlobal('site-settings') : null
      return CtaBlock({ block, ctx, contact: settings })
    }
    case 'teamGrid':
      return TeamGridBlock({ block, ctx })
    case 'comparisonTable':
      return ComparisonTableBlock({ block, ctx })
    case 'downloadCard':
      return DownloadCardBlock({ block, ctx })
    case 'relatedContent':
      return RelatedContentBlock({ block, ctx })
    case 'imageQuote':
      return ImageQuoteBlock({ block, ctx })
    case 'campaignDetails':
      return CampaignDetailsBlock({ block, ctx })
    case 'divider':
      return DividerBlock({ block, ctx })
    default: {
      const unknown: never = block
      void unknown
      return null
    }
  }
}

export async function RenderBlocks({
  blocks,
  ctx,
}: {
  blocks: LayoutBlock[] | null | undefined
  ctx: Omit<BlockContext, 'isFirst'>
}) {
  if (!blocks?.length) return null
  const rendered = await Promise.all(
    blocks.map(async (block, i) => {
      try {
        return await renderBlock(block, { ...ctx, isFirst: i === 0 })
      } catch (err) {
        console.error(
          `[RenderBlocks] ${block.blockType} failed`,
          err instanceof Error ? err.message : err,
        )
        return null
      }
    }),
  )
  // Each block is rendered (and awaited) inside try/catch above, so a malformed
  // section is dropped and logged instead of failing the whole page.
  return (
    <>
      {rendered.map((node, i) => (
        <React.Fragment key={blocks[i]!.id ?? i}>{node}</React.Fragment>
      ))}
    </>
  )
}

/** True when the layout provides the page H1 via a hero block. */
export function layoutHasH1(blocks: LayoutBlock[] | null | undefined): boolean {
  return Boolean(blocks?.some((b) => b.blockType === 'hero' && b.useAsPageHeading !== false))
}
