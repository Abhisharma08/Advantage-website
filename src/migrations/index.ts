import * as migration_20261217_060149_initial from './20261217_060149_initial'
import * as migration_20261217_060743_add_site_favicon from './20261217_060743_add_site_favicon'
import * as migration_20261217_071347_hero_slider from './20261217_071347_hero_slider'
import * as migration_20261217_131432_live_site_design from './20261217_131432_live_site_design'
import * as migration_20261217_135343_live_site_sections from './20261217_135343_live_site_sections'
import * as migration_20261217_142540_site_map_embed from './20261217_142540_site_map_embed'
import * as migration_20261217_144207_services_hub_tiles from './20261217_144207_services_hub_tiles'
import * as migration_20261218_071047_media_owner from './20261218_071047_media_owner'
import * as migration_20261218_074917_rich_text_document from './20261218_074917_rich_text_document'
import * as migration_20261218_081343_testimonial_carousel from './20261218_081343_testimonial_carousel'
import * as migration_20261218_083032_ai_crawlers from './20261218_083032_ai_crawlers'
import * as migration_20261218_090541_hero_video_phone from './20261218_090541_hero_video_phone'
import * as migration_20261218_164020_media_object_key from './20261218_164020_media_object_key'
import * as migration_20261224_044133_home_revamp from './20261224_044133_home_revamp'
import * as migration_20261224_105924_logo_display from './20261224_105924_logo_display'
import * as migration_20261224_113000_about_link_text from './20261224_113000_about_link_text'

export const migrations = [
  {
    up: migration_20261217_060149_initial.up,
    down: migration_20261217_060149_initial.down,
    name: '20261217_060149_initial',
  },
  {
    up: migration_20261217_060743_add_site_favicon.up,
    down: migration_20261217_060743_add_site_favicon.down,
    name: '20261217_060743_add_site_favicon',
  },
  {
    up: migration_20261217_071347_hero_slider.up,
    down: migration_20261217_071347_hero_slider.down,
    name: '20261217_071347_hero_slider',
  },
  {
    up: migration_20261217_131432_live_site_design.up,
    down: migration_20261217_131432_live_site_design.down,
    name: '20261217_131432_live_site_design',
  },
  {
    up: migration_20261217_135343_live_site_sections.up,
    down: migration_20261217_135343_live_site_sections.down,
    name: '20261217_135343_live_site_sections',
  },
  {
    up: migration_20261217_142540_site_map_embed.up,
    down: migration_20261217_142540_site_map_embed.down,
    name: '20261217_142540_site_map_embed',
  },
  {
    up: migration_20261217_144207_services_hub_tiles.up,
    down: migration_20261217_144207_services_hub_tiles.down,
    name: '20261217_144207_services_hub_tiles',
  },
  {
    up: migration_20261218_071047_media_owner.up,
    down: migration_20261218_071047_media_owner.down,
    name: '20261218_071047_media_owner',
  },
  {
    up: migration_20261218_074917_rich_text_document.up,
    down: migration_20261218_074917_rich_text_document.down,
    name: '20261218_074917_rich_text_document',
  },
  {
    up: migration_20261218_081343_testimonial_carousel.up,
    down: migration_20261218_081343_testimonial_carousel.down,
    name: '20261218_081343_testimonial_carousel',
  },
  {
    up: migration_20261218_083032_ai_crawlers.up,
    down: migration_20261218_083032_ai_crawlers.down,
    name: '20261218_083032_ai_crawlers',
  },
  {
    up: migration_20261218_090541_hero_video_phone.up,
    down: migration_20261218_090541_hero_video_phone.down,
    name: '20261218_090541_hero_video_phone',
  },
  {
    up: migration_20261218_164020_media_object_key.up,
    down: migration_20261218_164020_media_object_key.down,
    name: '20261218_164020_media_object_key',
  },
  {
    up: migration_20261224_044133_home_revamp.up,
    down: migration_20261224_044133_home_revamp.down,
    name: '20261224_044133_home_revamp',
  },
  {
    up: migration_20261224_105924_logo_display.up,
    down: migration_20261224_105924_logo_display.down,
    name: '20261224_105924_logo_display',
  },
  {
    up: migration_20261224_113000_about_link_text.up,
    down: migration_20261224_113000_about_link_text.down,
    name: '20261224_113000_about_link_text',
  },
]
