import type { Page } from '@/payload-types'
import type { RoutedCollection, RoutedDoc } from '@/lib/cms/queries'

export type LayoutBlock = NonNullable<Page['layout']>[number]
export type BlockOf<T extends LayoutBlock['blockType']> = Extract<LayoutBlock, { blockType: T }>

export type BlockContext = {
  doc: RoutedDoc
  collection: RoutedCollection
  path: string
  pageNumber: number
  /** Whether this block is the first on the page (above the fold). */
  isFirst: boolean
}

export type BlockProps<T extends LayoutBlock['blockType']> = { block: BlockOf<T>; ctx: BlockContext }
