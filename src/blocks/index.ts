import type { Block, BlocksField } from 'payload'

import {
  CampaignDetailsBlock,
  ComparisonTableBlock,
  CtaBlock,
  DividerBlock,
  FaqBlock,
  FeatureListBlock,
  HeroBlock,
  ImageQuoteBlock,
  ProcessBlock,
  RichTextBlock,
  StatsBlock,
  TextImageBlock,
} from './content'
import { ContactDetailsBlock, EnquiryFormBlock } from './conversion'
import {
  ArticleFeedBlock,
  PortfolioGridBlock,
  RelatedContentBlock,
  ServiceCardsBlock,
  TeamGridBlock,
  TestimonialsBlock,
} from './listings'
import { DownloadCardBlock, GalleryBlock, LogoCloudBlock, VideoBlock } from './media'

export const layoutBlocks: Block[] = [
  HeroBlock,
  RichTextBlock,
  TextImageBlock,
  FeatureListBlock,
  ServiceCardsBlock,
  PortfolioGridBlock,
  GalleryBlock,
  LogoCloudBlock,
  TestimonialsBlock,
  StatsBlock,
  ProcessBlock,
  FaqBlock,
  VideoBlock,
  ArticleFeedBlock,
  EnquiryFormBlock,
  ContactDetailsBlock,
  CtaBlock,
  TeamGridBlock,
  ComparisonTableBlock,
  DownloadCardBlock,
  RelatedContentBlock,
  ImageQuoteBlock,
  CampaignDetailsBlock,
  DividerBlock,
]

export function layoutField(overrides: Partial<BlocksField> = {}): BlocksField {
  return {
    name: 'layout',
    label: 'Page sections',
    type: 'blocks',
    blocks: layoutBlocks,
    admin: {
      initCollapsed: true,
      description: 'Add, reorder, duplicate or remove sections. Each section has its own settings.',
    },
    ...overrides,
  }
}
