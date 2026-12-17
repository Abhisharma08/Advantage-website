import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_hero_variant" AS ENUM('split', 'fullBleed', 'minimal');
  CREATE TYPE "public"."enum_pages_blocks_hero_alignment" AS ENUM('left', 'center');
  CREATE TYPE "public"."enum_pages_blocks_hero_primary_cta_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_hero_secondary_cta_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."bg" AS ENUM('default', 'muted', 'brand', 'dark');
  CREATE TYPE "public"."sp" AS ENUM('compact', 'default', 'spacious');
  CREATE TYPE "public"."enum_pages_blocks_rich_text_width" AS ENUM('prose', 'wide');
  CREATE TYPE "public"."enum_pages_blocks_text_image_image_position" AS ENUM('right', 'left');
  CREATE TYPE "public"."enum_pages_blocks_text_image_cta_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_feature_list_items_icon" AS ENUM('store', 'billboard', 'megaphone', 'users', 'bus', 'map', 'spark', 'chart', 'screen', 'gift', 'pin', 'check', 'phone', 'layers');
  CREATE TYPE "public"."enum_pages_blocks_feature_list_items_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_feature_list_columns" AS ENUM('2', '3', '4');
  CREATE TYPE "public"."enum_pages_blocks_service_cards_mode" AS ENUM('group', 'groups', 'manual');
  CREATE TYPE "public"."enum_pages_blocks_service_cards_variant" AS ENUM('cards', 'list');
  CREATE TYPE "public"."enum_pages_blocks_portfolio_grid_mode" AS ENUM('recent', 'related', 'manual');
  CREATE TYPE "public"."enum_pages_blocks_gallery_variant" AS ENUM('grid', 'masonry');
  CREATE TYPE "public"."enum_pages_blocks_logo_cloud_mode" AS ENUM('featured', 'all', 'manual');
  CREATE TYPE "public"."enum_pages_blocks_testimonials_variant" AS ENUM('grid', 'list');
  CREATE TYPE "public"."enum_pages_blocks_video_embed_source" AS ENUM('upload', 'embed');
  CREATE TYPE "public"."enum_pages_blocks_article_feed_mode" AS ENUM('recent', 'category', 'service', 'manual');
  CREATE TYPE "public"."enum_pages_blocks_article_feed_display_type" AS ENUM('all', 'insight', 'campaign');
  CREATE TYPE "public"."enum_pages_blocks_cta_buttons_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_cta_buttons_link_appearance" AS ENUM('primary', 'secondary', 'text');
  CREATE TYPE "public"."enum_pages_blocks_related_content_mode" AS ENUM('auto', 'manual');
  CREATE TYPE "public"."enum_pages_blocks_divider_style" AS ENUM('line', 'space');
  CREATE TYPE "public"."enum_pages_blocks_divider_size" AS ENUM('sm', 'md', 'lg');
  CREATE TYPE "public"."enum_pages_page_type" AS ENUM('standard', 'hub', 'landing', 'legal');
  CREATE TYPE "public"."enum_pages_source_editorial_status" AS ENUM('migrated', 'needsReview', 'reviewed', 'new');
  CREATE TYPE "public"."enum_pages_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__pages_v_blocks_hero_variant" AS ENUM('split', 'fullBleed', 'minimal');
  CREATE TYPE "public"."enum__pages_v_blocks_hero_alignment" AS ENUM('left', 'center');
  CREATE TYPE "public"."enum__pages_v_blocks_hero_primary_cta_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_hero_secondary_cta_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_rich_text_width" AS ENUM('prose', 'wide');
  CREATE TYPE "public"."enum__pages_v_blocks_text_image_image_position" AS ENUM('right', 'left');
  CREATE TYPE "public"."enum__pages_v_blocks_text_image_cta_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_feature_list_items_icon" AS ENUM('store', 'billboard', 'megaphone', 'users', 'bus', 'map', 'spark', 'chart', 'screen', 'gift', 'pin', 'check', 'phone', 'layers');
  CREATE TYPE "public"."enum__pages_v_blocks_feature_list_items_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_feature_list_columns" AS ENUM('2', '3', '4');
  CREATE TYPE "public"."enum__pages_v_blocks_service_cards_mode" AS ENUM('group', 'groups', 'manual');
  CREATE TYPE "public"."enum__pages_v_blocks_service_cards_variant" AS ENUM('cards', 'list');
  CREATE TYPE "public"."enum__pages_v_blocks_portfolio_grid_mode" AS ENUM('recent', 'related', 'manual');
  CREATE TYPE "public"."enum__pages_v_blocks_gallery_variant" AS ENUM('grid', 'masonry');
  CREATE TYPE "public"."enum__pages_v_blocks_logo_cloud_mode" AS ENUM('featured', 'all', 'manual');
  CREATE TYPE "public"."enum__pages_v_blocks_testimonials_variant" AS ENUM('grid', 'list');
  CREATE TYPE "public"."enum__pages_v_blocks_video_embed_source" AS ENUM('upload', 'embed');
  CREATE TYPE "public"."enum__pages_v_blocks_article_feed_mode" AS ENUM('recent', 'category', 'service', 'manual');
  CREATE TYPE "public"."enum__pages_v_blocks_article_feed_display_type" AS ENUM('all', 'insight', 'campaign');
  CREATE TYPE "public"."enum__pages_v_blocks_cta_buttons_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_cta_buttons_link_appearance" AS ENUM('primary', 'secondary', 'text');
  CREATE TYPE "public"."enum__pages_v_blocks_related_content_mode" AS ENUM('auto', 'manual');
  CREATE TYPE "public"."enum__pages_v_blocks_divider_style" AS ENUM('line', 'space');
  CREATE TYPE "public"."enum__pages_v_blocks_divider_size" AS ENUM('sm', 'md', 'lg');
  CREATE TYPE "public"."enum__pages_v_version_page_type" AS ENUM('standard', 'hub', 'landing', 'legal');
  CREATE TYPE "public"."enum__pages_v_version_source_editorial_status" AS ENUM('migrated', 'needsReview', 'reviewed', 'new');
  CREATE TYPE "public"."enum__pages_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_services_blocks_hero_variant" AS ENUM('split', 'fullBleed', 'minimal');
  CREATE TYPE "public"."enum_services_blocks_hero_alignment" AS ENUM('left', 'center');
  CREATE TYPE "public"."enum_services_blocks_hero_primary_cta_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_services_blocks_hero_secondary_cta_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_services_blocks_rich_text_width" AS ENUM('prose', 'wide');
  CREATE TYPE "public"."enum_services_blocks_text_image_image_position" AS ENUM('right', 'left');
  CREATE TYPE "public"."enum_services_blocks_text_image_cta_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_services_blocks_feature_list_items_icon" AS ENUM('store', 'billboard', 'megaphone', 'users', 'bus', 'map', 'spark', 'chart', 'screen', 'gift', 'pin', 'check', 'phone', 'layers');
  CREATE TYPE "public"."enum_services_blocks_feature_list_items_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_services_blocks_feature_list_columns" AS ENUM('2', '3', '4');
  CREATE TYPE "public"."enum_services_blocks_service_cards_mode" AS ENUM('group', 'groups', 'manual');
  CREATE TYPE "public"."enum_services_blocks_service_cards_variant" AS ENUM('cards', 'list');
  CREATE TYPE "public"."enum_services_blocks_portfolio_grid_mode" AS ENUM('recent', 'related', 'manual');
  CREATE TYPE "public"."enum_services_blocks_gallery_variant" AS ENUM('grid', 'masonry');
  CREATE TYPE "public"."enum_services_blocks_logo_cloud_mode" AS ENUM('featured', 'all', 'manual');
  CREATE TYPE "public"."enum_services_blocks_testimonials_variant" AS ENUM('grid', 'list');
  CREATE TYPE "public"."enum_services_blocks_video_embed_source" AS ENUM('upload', 'embed');
  CREATE TYPE "public"."enum_services_blocks_article_feed_mode" AS ENUM('recent', 'category', 'service', 'manual');
  CREATE TYPE "public"."enum_services_blocks_article_feed_display_type" AS ENUM('all', 'insight', 'campaign');
  CREATE TYPE "public"."enum_services_blocks_cta_buttons_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_services_blocks_cta_buttons_link_appearance" AS ENUM('primary', 'secondary', 'text');
  CREATE TYPE "public"."enum_services_blocks_related_content_mode" AS ENUM('auto', 'manual');
  CREATE TYPE "public"."enum_services_blocks_divider_style" AS ENUM('line', 'space');
  CREATE TYPE "public"."enum_services_blocks_divider_size" AS ENUM('sm', 'md', 'lg');
  CREATE TYPE "public"."enum_services_source_editorial_status" AS ENUM('migrated', 'needsReview', 'reviewed', 'new');
  CREATE TYPE "public"."enum_services_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__services_v_blocks_hero_variant" AS ENUM('split', 'fullBleed', 'minimal');
  CREATE TYPE "public"."enum__services_v_blocks_hero_alignment" AS ENUM('left', 'center');
  CREATE TYPE "public"."enum__services_v_blocks_hero_primary_cta_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__services_v_blocks_hero_secondary_cta_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__services_v_blocks_rich_text_width" AS ENUM('prose', 'wide');
  CREATE TYPE "public"."enum__services_v_blocks_text_image_image_position" AS ENUM('right', 'left');
  CREATE TYPE "public"."enum__services_v_blocks_text_image_cta_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__services_v_blocks_feature_list_items_icon" AS ENUM('store', 'billboard', 'megaphone', 'users', 'bus', 'map', 'spark', 'chart', 'screen', 'gift', 'pin', 'check', 'phone', 'layers');
  CREATE TYPE "public"."enum__services_v_blocks_feature_list_items_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__services_v_blocks_feature_list_columns" AS ENUM('2', '3', '4');
  CREATE TYPE "public"."enum__services_v_blocks_service_cards_mode" AS ENUM('group', 'groups', 'manual');
  CREATE TYPE "public"."enum__services_v_blocks_service_cards_variant" AS ENUM('cards', 'list');
  CREATE TYPE "public"."enum__services_v_blocks_portfolio_grid_mode" AS ENUM('recent', 'related', 'manual');
  CREATE TYPE "public"."enum__services_v_blocks_gallery_variant" AS ENUM('grid', 'masonry');
  CREATE TYPE "public"."enum__services_v_blocks_logo_cloud_mode" AS ENUM('featured', 'all', 'manual');
  CREATE TYPE "public"."enum__services_v_blocks_testimonials_variant" AS ENUM('grid', 'list');
  CREATE TYPE "public"."enum__services_v_blocks_video_embed_source" AS ENUM('upload', 'embed');
  CREATE TYPE "public"."enum__services_v_blocks_article_feed_mode" AS ENUM('recent', 'category', 'service', 'manual');
  CREATE TYPE "public"."enum__services_v_blocks_article_feed_display_type" AS ENUM('all', 'insight', 'campaign');
  CREATE TYPE "public"."enum__services_v_blocks_cta_buttons_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__services_v_blocks_cta_buttons_link_appearance" AS ENUM('primary', 'secondary', 'text');
  CREATE TYPE "public"."enum__services_v_blocks_related_content_mode" AS ENUM('auto', 'manual');
  CREATE TYPE "public"."enum__services_v_blocks_divider_style" AS ENUM('line', 'space');
  CREATE TYPE "public"."enum__services_v_blocks_divider_size" AS ENUM('sm', 'md', 'lg');
  CREATE TYPE "public"."enum__services_v_version_source_editorial_status" AS ENUM('migrated', 'needsReview', 'reviewed', 'new');
  CREATE TYPE "public"."enum__services_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_service_groups_icon" AS ENUM('store', 'billboard', 'megaphone', 'users', 'bus', 'map', 'spark', 'chart', 'screen', 'gift', 'pin', 'check', 'phone', 'layers');
  CREATE TYPE "public"."enum_posts_blocks_hero_variant" AS ENUM('split', 'fullBleed', 'minimal');
  CREATE TYPE "public"."enum_posts_blocks_hero_alignment" AS ENUM('left', 'center');
  CREATE TYPE "public"."enum_posts_blocks_hero_primary_cta_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_posts_blocks_hero_secondary_cta_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_posts_blocks_rich_text_width" AS ENUM('prose', 'wide');
  CREATE TYPE "public"."enum_posts_blocks_text_image_image_position" AS ENUM('right', 'left');
  CREATE TYPE "public"."enum_posts_blocks_text_image_cta_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_posts_blocks_feature_list_items_icon" AS ENUM('store', 'billboard', 'megaphone', 'users', 'bus', 'map', 'spark', 'chart', 'screen', 'gift', 'pin', 'check', 'phone', 'layers');
  CREATE TYPE "public"."enum_posts_blocks_feature_list_items_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_posts_blocks_feature_list_columns" AS ENUM('2', '3', '4');
  CREATE TYPE "public"."enum_posts_blocks_service_cards_mode" AS ENUM('group', 'groups', 'manual');
  CREATE TYPE "public"."enum_posts_blocks_service_cards_variant" AS ENUM('cards', 'list');
  CREATE TYPE "public"."enum_posts_blocks_portfolio_grid_mode" AS ENUM('recent', 'related', 'manual');
  CREATE TYPE "public"."enum_posts_blocks_gallery_variant" AS ENUM('grid', 'masonry');
  CREATE TYPE "public"."enum_posts_blocks_logo_cloud_mode" AS ENUM('featured', 'all', 'manual');
  CREATE TYPE "public"."enum_posts_blocks_testimonials_variant" AS ENUM('grid', 'list');
  CREATE TYPE "public"."enum_posts_blocks_video_embed_source" AS ENUM('upload', 'embed');
  CREATE TYPE "public"."enum_posts_blocks_article_feed_mode" AS ENUM('recent', 'category', 'service', 'manual');
  CREATE TYPE "public"."enum_posts_blocks_article_feed_display_type" AS ENUM('all', 'insight', 'campaign');
  CREATE TYPE "public"."enum_posts_blocks_cta_buttons_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_posts_blocks_cta_buttons_link_appearance" AS ENUM('primary', 'secondary', 'text');
  CREATE TYPE "public"."enum_posts_blocks_related_content_mode" AS ENUM('auto', 'manual');
  CREATE TYPE "public"."enum_posts_blocks_divider_style" AS ENUM('line', 'space');
  CREATE TYPE "public"."enum_posts_blocks_divider_size" AS ENUM('sm', 'md', 'lg');
  CREATE TYPE "public"."enum_posts_display_type" AS ENUM('insight', 'campaign');
  CREATE TYPE "public"."enum_posts_source_editorial_status" AS ENUM('migrated', 'needsReview', 'reviewed', 'new');
  CREATE TYPE "public"."enum_posts_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__posts_v_blocks_hero_variant" AS ENUM('split', 'fullBleed', 'minimal');
  CREATE TYPE "public"."enum__posts_v_blocks_hero_alignment" AS ENUM('left', 'center');
  CREATE TYPE "public"."enum__posts_v_blocks_hero_primary_cta_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__posts_v_blocks_hero_secondary_cta_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__posts_v_blocks_rich_text_width" AS ENUM('prose', 'wide');
  CREATE TYPE "public"."enum__posts_v_blocks_text_image_image_position" AS ENUM('right', 'left');
  CREATE TYPE "public"."enum__posts_v_blocks_text_image_cta_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__posts_v_blocks_feature_list_items_icon" AS ENUM('store', 'billboard', 'megaphone', 'users', 'bus', 'map', 'spark', 'chart', 'screen', 'gift', 'pin', 'check', 'phone', 'layers');
  CREATE TYPE "public"."enum__posts_v_blocks_feature_list_items_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__posts_v_blocks_feature_list_columns" AS ENUM('2', '3', '4');
  CREATE TYPE "public"."enum__posts_v_blocks_service_cards_mode" AS ENUM('group', 'groups', 'manual');
  CREATE TYPE "public"."enum__posts_v_blocks_service_cards_variant" AS ENUM('cards', 'list');
  CREATE TYPE "public"."enum__posts_v_blocks_portfolio_grid_mode" AS ENUM('recent', 'related', 'manual');
  CREATE TYPE "public"."enum__posts_v_blocks_gallery_variant" AS ENUM('grid', 'masonry');
  CREATE TYPE "public"."enum__posts_v_blocks_logo_cloud_mode" AS ENUM('featured', 'all', 'manual');
  CREATE TYPE "public"."enum__posts_v_blocks_testimonials_variant" AS ENUM('grid', 'list');
  CREATE TYPE "public"."enum__posts_v_blocks_video_embed_source" AS ENUM('upload', 'embed');
  CREATE TYPE "public"."enum__posts_v_blocks_article_feed_mode" AS ENUM('recent', 'category', 'service', 'manual');
  CREATE TYPE "public"."enum__posts_v_blocks_article_feed_display_type" AS ENUM('all', 'insight', 'campaign');
  CREATE TYPE "public"."enum__posts_v_blocks_cta_buttons_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__posts_v_blocks_cta_buttons_link_appearance" AS ENUM('primary', 'secondary', 'text');
  CREATE TYPE "public"."enum__posts_v_blocks_related_content_mode" AS ENUM('auto', 'manual');
  CREATE TYPE "public"."enum__posts_v_blocks_divider_style" AS ENUM('line', 'space');
  CREATE TYPE "public"."enum__posts_v_blocks_divider_size" AS ENUM('sm', 'md', 'lg');
  CREATE TYPE "public"."enum__posts_v_version_display_type" AS ENUM('insight', 'campaign');
  CREATE TYPE "public"."enum__posts_v_version_source_editorial_status" AS ENUM('migrated', 'needsReview', 'reviewed', 'new');
  CREATE TYPE "public"."enum__posts_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_case_studies_blocks_hero_variant" AS ENUM('split', 'fullBleed', 'minimal');
  CREATE TYPE "public"."enum_case_studies_blocks_hero_alignment" AS ENUM('left', 'center');
  CREATE TYPE "public"."enum_case_studies_blocks_hero_primary_cta_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_case_studies_blocks_hero_secondary_cta_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_case_studies_blocks_rich_text_width" AS ENUM('prose', 'wide');
  CREATE TYPE "public"."enum_case_studies_blocks_text_image_image_position" AS ENUM('right', 'left');
  CREATE TYPE "public"."enum_case_studies_blocks_text_image_cta_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_case_studies_blocks_feature_list_items_icon" AS ENUM('store', 'billboard', 'megaphone', 'users', 'bus', 'map', 'spark', 'chart', 'screen', 'gift', 'pin', 'check', 'phone', 'layers');
  CREATE TYPE "public"."enum_case_studies_blocks_feature_list_items_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_case_studies_blocks_feature_list_columns" AS ENUM('2', '3', '4');
  CREATE TYPE "public"."enum_case_studies_blocks_service_cards_mode" AS ENUM('group', 'groups', 'manual');
  CREATE TYPE "public"."enum_case_studies_blocks_service_cards_variant" AS ENUM('cards', 'list');
  CREATE TYPE "public"."enum_case_studies_blocks_portfolio_grid_mode" AS ENUM('recent', 'related', 'manual');
  CREATE TYPE "public"."enum_case_studies_blocks_gallery_variant" AS ENUM('grid', 'masonry');
  CREATE TYPE "public"."enum_case_studies_blocks_logo_cloud_mode" AS ENUM('featured', 'all', 'manual');
  CREATE TYPE "public"."enum_case_studies_blocks_testimonials_variant" AS ENUM('grid', 'list');
  CREATE TYPE "public"."enum_case_studies_blocks_video_embed_source" AS ENUM('upload', 'embed');
  CREATE TYPE "public"."enum_case_studies_blocks_article_feed_mode" AS ENUM('recent', 'category', 'service', 'manual');
  CREATE TYPE "public"."enum_case_studies_blocks_article_feed_display_type" AS ENUM('all', 'insight', 'campaign');
  CREATE TYPE "public"."enum_case_studies_blocks_cta_buttons_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_case_studies_blocks_cta_buttons_link_appearance" AS ENUM('primary', 'secondary', 'text');
  CREATE TYPE "public"."enum_case_studies_blocks_related_content_mode" AS ENUM('auto', 'manual');
  CREATE TYPE "public"."enum_case_studies_blocks_divider_style" AS ENUM('line', 'space');
  CREATE TYPE "public"."enum_case_studies_blocks_divider_size" AS ENUM('sm', 'md', 'lg');
  CREATE TYPE "public"."enum_case_studies_source_editorial_status" AS ENUM('migrated', 'needsReview', 'reviewed', 'new');
  CREATE TYPE "public"."enum_case_studies_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__case_studies_v_blocks_hero_variant" AS ENUM('split', 'fullBleed', 'minimal');
  CREATE TYPE "public"."enum__case_studies_v_blocks_hero_alignment" AS ENUM('left', 'center');
  CREATE TYPE "public"."enum__case_studies_v_blocks_hero_primary_cta_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__case_studies_v_blocks_hero_secondary_cta_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__case_studies_v_blocks_rich_text_width" AS ENUM('prose', 'wide');
  CREATE TYPE "public"."enum__case_studies_v_blocks_text_image_image_position" AS ENUM('right', 'left');
  CREATE TYPE "public"."enum__case_studies_v_blocks_text_image_cta_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__case_studies_v_blocks_feature_list_items_icon" AS ENUM('store', 'billboard', 'megaphone', 'users', 'bus', 'map', 'spark', 'chart', 'screen', 'gift', 'pin', 'check', 'phone', 'layers');
  CREATE TYPE "public"."enum__case_studies_v_blocks_feature_list_items_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__case_studies_v_blocks_feature_list_columns" AS ENUM('2', '3', '4');
  CREATE TYPE "public"."enum__case_studies_v_blocks_service_cards_mode" AS ENUM('group', 'groups', 'manual');
  CREATE TYPE "public"."enum__case_studies_v_blocks_service_cards_variant" AS ENUM('cards', 'list');
  CREATE TYPE "public"."enum__case_studies_v_blocks_portfolio_grid_mode" AS ENUM('recent', 'related', 'manual');
  CREATE TYPE "public"."enum__case_studies_v_blocks_gallery_variant" AS ENUM('grid', 'masonry');
  CREATE TYPE "public"."enum__case_studies_v_blocks_logo_cloud_mode" AS ENUM('featured', 'all', 'manual');
  CREATE TYPE "public"."enum__case_studies_v_blocks_testimonials_variant" AS ENUM('grid', 'list');
  CREATE TYPE "public"."enum__case_studies_v_blocks_video_embed_source" AS ENUM('upload', 'embed');
  CREATE TYPE "public"."enum__case_studies_v_blocks_article_feed_mode" AS ENUM('recent', 'category', 'service', 'manual');
  CREATE TYPE "public"."enum__case_studies_v_blocks_article_feed_display_type" AS ENUM('all', 'insight', 'campaign');
  CREATE TYPE "public"."enum__case_studies_v_blocks_cta_buttons_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__case_studies_v_blocks_cta_buttons_link_appearance" AS ENUM('primary', 'secondary', 'text');
  CREATE TYPE "public"."enum__case_studies_v_blocks_related_content_mode" AS ENUM('auto', 'manual');
  CREATE TYPE "public"."enum__case_studies_v_blocks_divider_style" AS ENUM('line', 'space');
  CREATE TYPE "public"."enum__case_studies_v_blocks_divider_size" AS ENUM('sm', 'md', 'lg');
  CREATE TYPE "public"."enum__case_studies_v_version_source_editorial_status" AS ENUM('migrated', 'needsReview', 'reviewed', 'new');
  CREATE TYPE "public"."enum__case_studies_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_categories_type" AS ENUM('blog', 'project', 'industry');
  CREATE TYPE "public"."enum_media_rights" AS ENUM('owned', 'client', 'licensed', 'unverified');
  CREATE TYPE "public"."enum_clients_approval_status" AS ENUM('pending', 'approved', 'rejected');
  CREATE TYPE "public"."enum_clients_source_editorial_status" AS ENUM('migrated', 'needsReview', 'reviewed', 'new');
  CREATE TYPE "public"."enum_testimonials_approval_status" AS ENUM('pending', 'approved', 'rejected');
  CREATE TYPE "public"."enum_testimonials_source_editorial_status" AS ENUM('migrated', 'needsReview', 'reviewed', 'new');
  CREATE TYPE "public"."enum_team_social_links_platform" AS ENUM('linkedin', 'instagram', 'x', 'facebook', 'website');
  CREATE TYPE "public"."enum_team_approval_status" AS ENUM('pending', 'approved', 'rejected');
  CREATE TYPE "public"."enum_team_source_editorial_status" AS ENUM('migrated', 'needsReview', 'reviewed', 'new');
  CREATE TYPE "public"."enum_forms_fields_name" AS ENUM('name', 'company', 'email', 'phone', 'service', 'budget', 'timeline', 'message', 'consent');
  CREATE TYPE "public"."enum_forms_fields_width" AS ENUM('full', 'half');
  CREATE TYPE "public"."enum_form_submissions_status" AS ENUM('new', 'contacted', 'qualified', 'won', 'lost', 'spam');
  CREATE TYPE "public"."enum_form_submissions_delivery_state" AS ENUM('pending', 'delivered', 'partial', 'failed', 'disabled');
  CREATE TYPE "public"."enum_delivery_jobs_channel" AS ENUM('email', 'webhook');
  CREATE TYPE "public"."enum_delivery_jobs_status" AS ENUM('pending', 'processing', 'delivered', 'failed', 'dead', 'disabled');
  CREATE TYPE "public"."enum_redirects_to_type" AS ENUM('reference', 'path');
  CREATE TYPE "public"."enum_redirects_reason" AS ENUM('migration', 'normalisation', 'pathChange', 'manual');
  CREATE TYPE "public"."enum_migration_records_status" AS ENUM('imported', 'updated', 'unchanged', 'skipped', 'review', 'error', 'editorModified');
  CREATE TYPE "public"."enum_users_roles" AS ENUM('admin', 'editor', 'author', 'sales');
  CREATE TYPE "public"."enum_payload_jobs_log_task_slug" AS ENUM('inline', 'processLeadDelivery');
  CREATE TYPE "public"."enum_payload_jobs_log_state" AS ENUM('failed', 'succeeded');
  CREATE TYPE "public"."enum_payload_jobs_task_slug" AS ENUM('inline', 'processLeadDelivery');
  CREATE TYPE "public"."enum_header_nav_items_groups_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_header_nav_items_groups_heading_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_header_nav_items_kind" AS ENUM('link', 'menu');
  CREATE TYPE "public"."enum_header_nav_items_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_header_quote_cta_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_footer_columns_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_footer_legal_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_site_settings_social_links_platform" AS ENUM('linkedin', 'instagram', 'facebook', 'youtube', 'x');
  CREATE TYPE "public"."enum_site_settings_schema_type" AS ENUM('Organization', 'LocalBusiness', 'ProfessionalService');
  CREATE TYPE "public"."enum_seo_settings_analytics_mode" AS ENUM('none', 'gtm', 'ga4');
  CREATE TABLE "pages_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"use_as_page_heading" boolean DEFAULT true,
  	"intro" varchar,
  	"variant" "enum_pages_blocks_hero_variant" DEFAULT 'split',
  	"alignment" "enum_pages_blocks_hero_alignment" DEFAULT 'left',
  	"media_id" integer,
  	"video_id" integer,
  	"primary_cta_type" "enum_pages_blocks_hero_primary_cta_type" DEFAULT 'reference',
  	"primary_cta_new_tab" boolean,
  	"primary_cta_url" varchar,
  	"primary_cta_label" varchar,
  	"secondary_cta_type" "enum_pages_blocks_hero_secondary_cta_type" DEFAULT 'reference',
  	"secondary_cta_new_tab" boolean,
  	"secondary_cta_url" varchar,
  	"secondary_cta_label" varchar,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_rich_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"content" jsonb,
  	"width" "enum_pages_blocks_rich_text_width" DEFAULT 'prose',
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_text_image" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"body" jsonb,
  	"media_id" integer,
  	"image_position" "enum_pages_blocks_text_image_image_position" DEFAULT 'right',
  	"cta_type" "enum_pages_blocks_text_image_cta_type" DEFAULT 'reference',
  	"cta_new_tab" boolean,
  	"cta_url" varchar,
  	"cta_label" varchar,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_feature_list_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"icon" "enum_pages_blocks_feature_list_items_icon",
  	"image_id" integer,
  	"link_type" "enum_pages_blocks_feature_list_items_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar
  );
  
  CREATE TABLE "pages_blocks_feature_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" jsonb,
  	"columns" "enum_pages_blocks_feature_list_columns" DEFAULT '3',
  	"side_image_id" integer,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_service_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"mode" "enum_pages_blocks_service_cards_mode" DEFAULT 'group',
  	"group_id" integer,
  	"limit" numeric DEFAULT 24,
  	"variant" "enum_pages_blocks_service_cards_variant" DEFAULT 'cards',
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_portfolio_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"mode" "enum_pages_blocks_portfolio_grid_mode" DEFAULT 'recent',
  	"limit" numeric DEFAULT 6,
  	"show_filters" boolean DEFAULT false,
  	"view_all_label" varchar,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_gallery_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"media_id" integer,
  	"caption" varchar
  );
  
  CREATE TABLE "pages_blocks_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"variant" "enum_pages_blocks_gallery_variant" DEFAULT 'grid',
  	"lightbox" boolean DEFAULT true,
  	"initial_count" numeric DEFAULT 12,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_logo_cloud" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"mode" "enum_pages_blocks_logo_cloud_mode" DEFAULT 'featured',
  	"limit" numeric DEFAULT 30,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_testimonials" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"variant" "enum_pages_blocks_testimonials_variant" DEFAULT 'grid',
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_stats_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"unit" varchar,
  	"label" varchar,
  	"source" varchar,
  	"verified" boolean DEFAULT false
  );
  
  CREATE TABLE "pages_blocks_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_process_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"media_id" integer
  );
  
  CREATE TABLE "pages_blocks_process" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_faq_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" jsonb
  );
  
  CREATE TABLE "pages_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar DEFAULT 'Frequently asked questions',
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_video_embed" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"source" "enum_pages_blocks_video_embed_source" DEFAULT 'upload',
  	"video_id" integer,
  	"url" varchar,
  	"title" varchar,
  	"poster_id" integer,
  	"caption" varchar,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_article_feed" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"mode" "enum_pages_blocks_article_feed_mode" DEFAULT 'recent',
  	"category_id" integer,
  	"service_id" integer,
  	"display_type" "enum_pages_blocks_article_feed_display_type" DEFAULT 'all',
  	"limit" numeric DEFAULT 3,
  	"paginate" boolean,
  	"show_category_filter" boolean,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_enquiry_form" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar DEFAULT 'Request a quote',
  	"intro" varchar,
  	"form_id" integer,
  	"show_contact_details" boolean DEFAULT true,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_contact_details" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar DEFAULT 'Contact details',
  	"intro" varchar,
  	"show_hours" boolean DEFAULT true,
  	"show_whats_app" boolean DEFAULT true,
  	"show_map" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_cta_buttons" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_pages_blocks_cta_buttons_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum_pages_blocks_cta_buttons_link_appearance" DEFAULT 'primary'
  );
  
  CREATE TABLE "pages_blocks_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"text" varchar,
  	"show_contact_shortcuts" boolean,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_team_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_comparison_table_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar
  );
  
  CREATE TABLE "pages_blocks_comparison_table_rows_cells" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar
  );
  
  CREATE TABLE "pages_blocks_comparison_table_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_comparison_table" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"caption" varchar,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_download_card" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"summary" varchar,
  	"file_id" integer,
  	"cta_label" varchar DEFAULT 'Download',
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_related_content" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar DEFAULT 'Related',
  	"mode" "enum_pages_blocks_related_content_mode" DEFAULT 'auto',
  	"limit" numeric DEFAULT 3,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_image_quote" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"media_id" integer,
  	"quote" varchar,
  	"author" varchar,
  	"source" varchar,
  	"caption" varchar,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_campaign_details_formats" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar
  );
  
  CREATE TABLE "pages_blocks_campaign_details_deliverables" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar
  );
  
  CREATE TABLE "pages_blocks_campaign_details" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"objective" varchar,
  	"locations" varchar,
  	"execution" jsonb,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_divider" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"style" "enum_pages_blocks_divider_style" DEFAULT 'line',
  	"size" "enum_pages_blocks_divider_size" DEFAULT 'md',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"meta_title" varchar,
  	"meta_description" varchar,
  	"meta_image_id" integer,
  	"meta_noindex" boolean,
  	"meta_nofollow" boolean,
  	"meta_canonical_override" varchar,
  	"meta_og_title" varchar,
  	"meta_og_description" varchar,
  	"is_home" boolean,
  	"parent_id" integer,
  	"slug" varchar,
  	"path" varchar,
  	"path_key" varchar,
  	"page_type" "enum_pages_page_type" DEFAULT 'standard',
  	"published_at" timestamp(3) with time zone,
  	"created_by_id" integer,
  	"source_source_url" varchar,
  	"source_source_key" varchar,
  	"source_source_hash" varchar,
  	"source_import_checksum" varchar,
  	"source_imported_at" timestamp(3) with time zone,
  	"source_editorial_status" "enum_pages_source_editorial_status" DEFAULT 'migrated',
  	"source_review_notes" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_pages_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "pages_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"services_id" integer,
  	"posts_id" integer,
  	"case_studies_id" integer,
  	"clients_id" integer,
  	"testimonials_id" integer,
  	"team_id" integer
  );
  
  CREATE TABLE "_pages_v_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"use_as_page_heading" boolean DEFAULT true,
  	"intro" varchar,
  	"variant" "enum__pages_v_blocks_hero_variant" DEFAULT 'split',
  	"alignment" "enum__pages_v_blocks_hero_alignment" DEFAULT 'left',
  	"media_id" integer,
  	"video_id" integer,
  	"primary_cta_type" "enum__pages_v_blocks_hero_primary_cta_type" DEFAULT 'reference',
  	"primary_cta_new_tab" boolean,
  	"primary_cta_url" varchar,
  	"primary_cta_label" varchar,
  	"secondary_cta_type" "enum__pages_v_blocks_hero_secondary_cta_type" DEFAULT 'reference',
  	"secondary_cta_new_tab" boolean,
  	"secondary_cta_url" varchar,
  	"secondary_cta_label" varchar,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_rich_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"content" jsonb,
  	"width" "enum__pages_v_blocks_rich_text_width" DEFAULT 'prose',
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_text_image" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"body" jsonb,
  	"media_id" integer,
  	"image_position" "enum__pages_v_blocks_text_image_image_position" DEFAULT 'right',
  	"cta_type" "enum__pages_v_blocks_text_image_cta_type" DEFAULT 'reference',
  	"cta_new_tab" boolean,
  	"cta_url" varchar,
  	"cta_label" varchar,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_feature_list_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"icon" "enum__pages_v_blocks_feature_list_items_icon",
  	"image_id" integer,
  	"link_type" "enum__pages_v_blocks_feature_list_items_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_feature_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" jsonb,
  	"columns" "enum__pages_v_blocks_feature_list_columns" DEFAULT '3',
  	"side_image_id" integer,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_service_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"mode" "enum__pages_v_blocks_service_cards_mode" DEFAULT 'group',
  	"group_id" integer,
  	"limit" numeric DEFAULT 24,
  	"variant" "enum__pages_v_blocks_service_cards_variant" DEFAULT 'cards',
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_portfolio_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"mode" "enum__pages_v_blocks_portfolio_grid_mode" DEFAULT 'recent',
  	"limit" numeric DEFAULT 6,
  	"show_filters" boolean DEFAULT false,
  	"view_all_label" varchar,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_gallery_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"media_id" integer,
  	"caption" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"variant" "enum__pages_v_blocks_gallery_variant" DEFAULT 'grid',
  	"lightbox" boolean DEFAULT true,
  	"initial_count" numeric DEFAULT 12,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_logo_cloud" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"mode" "enum__pages_v_blocks_logo_cloud_mode" DEFAULT 'featured',
  	"limit" numeric DEFAULT 30,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_testimonials" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"variant" "enum__pages_v_blocks_testimonials_variant" DEFAULT 'grid',
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_stats_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"unit" varchar,
  	"label" varchar,
  	"source" varchar,
  	"verified" boolean DEFAULT false,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_process_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"media_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_process" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_faq_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" jsonb,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar DEFAULT 'Frequently asked questions',
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_video_embed" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"source" "enum__pages_v_blocks_video_embed_source" DEFAULT 'upload',
  	"video_id" integer,
  	"url" varchar,
  	"title" varchar,
  	"poster_id" integer,
  	"caption" varchar,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_article_feed" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"mode" "enum__pages_v_blocks_article_feed_mode" DEFAULT 'recent',
  	"category_id" integer,
  	"service_id" integer,
  	"display_type" "enum__pages_v_blocks_article_feed_display_type" DEFAULT 'all',
  	"limit" numeric DEFAULT 3,
  	"paginate" boolean,
  	"show_category_filter" boolean,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_enquiry_form" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar DEFAULT 'Request a quote',
  	"intro" varchar,
  	"form_id" integer,
  	"show_contact_details" boolean DEFAULT true,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_contact_details" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar DEFAULT 'Contact details',
  	"intro" varchar,
  	"show_hours" boolean DEFAULT true,
  	"show_whats_app" boolean DEFAULT true,
  	"show_map" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_cta_buttons" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"link_type" "enum__pages_v_blocks_cta_buttons_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum__pages_v_blocks_cta_buttons_link_appearance" DEFAULT 'primary',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"text" varchar,
  	"show_contact_shortcuts" boolean,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_team_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_comparison_table_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_comparison_table_rows_cells" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_comparison_table_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_comparison_table" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"caption" varchar,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_download_card" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"summary" varchar,
  	"file_id" integer,
  	"cta_label" varchar DEFAULT 'Download',
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_related_content" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar DEFAULT 'Related',
  	"mode" "enum__pages_v_blocks_related_content_mode" DEFAULT 'auto',
  	"limit" numeric DEFAULT 3,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_image_quote" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"media_id" integer,
  	"quote" varchar,
  	"author" varchar,
  	"source" varchar,
  	"caption" varchar,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_campaign_details_formats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_campaign_details_deliverables" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_campaign_details" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"objective" varchar,
  	"locations" varchar,
  	"execution" jsonb,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_divider" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"style" "enum__pages_v_blocks_divider_style" DEFAULT 'line',
  	"size" "enum__pages_v_blocks_divider_size" DEFAULT 'md',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_meta_title" varchar,
  	"version_meta_description" varchar,
  	"version_meta_image_id" integer,
  	"version_meta_noindex" boolean,
  	"version_meta_nofollow" boolean,
  	"version_meta_canonical_override" varchar,
  	"version_meta_og_title" varchar,
  	"version_meta_og_description" varchar,
  	"version_is_home" boolean,
  	"version_parent_id" integer,
  	"version_slug" varchar,
  	"version_path" varchar,
  	"version_path_key" varchar,
  	"version_page_type" "enum__pages_v_version_page_type" DEFAULT 'standard',
  	"version_published_at" timestamp(3) with time zone,
  	"version_created_by_id" integer,
  	"version_source_source_url" varchar,
  	"version_source_source_key" varchar,
  	"version_source_source_hash" varchar,
  	"version_source_import_checksum" varchar,
  	"version_source_imported_at" timestamp(3) with time zone,
  	"version_source_editorial_status" "enum__pages_v_version_source_editorial_status" DEFAULT 'migrated',
  	"version_source_review_notes" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__pages_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "_pages_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"services_id" integer,
  	"posts_id" integer,
  	"case_studies_id" integer,
  	"clients_id" integer,
  	"testimonials_id" integer,
  	"team_id" integer
  );
  
  CREATE TABLE "services_formats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar
  );
  
  CREATE TABLE "services_deliverables" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar
  );
  
  CREATE TABLE "services_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"use_as_page_heading" boolean DEFAULT true,
  	"intro" varchar,
  	"variant" "enum_services_blocks_hero_variant" DEFAULT 'split',
  	"alignment" "enum_services_blocks_hero_alignment" DEFAULT 'left',
  	"media_id" integer,
  	"video_id" integer,
  	"primary_cta_type" "enum_services_blocks_hero_primary_cta_type" DEFAULT 'reference',
  	"primary_cta_new_tab" boolean,
  	"primary_cta_url" varchar,
  	"primary_cta_label" varchar,
  	"secondary_cta_type" "enum_services_blocks_hero_secondary_cta_type" DEFAULT 'reference',
  	"secondary_cta_new_tab" boolean,
  	"secondary_cta_url" varchar,
  	"secondary_cta_label" varchar,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "services_blocks_rich_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"content" jsonb,
  	"width" "enum_services_blocks_rich_text_width" DEFAULT 'prose',
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "services_blocks_text_image" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"body" jsonb,
  	"media_id" integer,
  	"image_position" "enum_services_blocks_text_image_image_position" DEFAULT 'right',
  	"cta_type" "enum_services_blocks_text_image_cta_type" DEFAULT 'reference',
  	"cta_new_tab" boolean,
  	"cta_url" varchar,
  	"cta_label" varchar,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "services_blocks_feature_list_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"icon" "enum_services_blocks_feature_list_items_icon",
  	"image_id" integer,
  	"link_type" "enum_services_blocks_feature_list_items_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar
  );
  
  CREATE TABLE "services_blocks_feature_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" jsonb,
  	"columns" "enum_services_blocks_feature_list_columns" DEFAULT '3',
  	"side_image_id" integer,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "services_blocks_service_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"mode" "enum_services_blocks_service_cards_mode" DEFAULT 'group',
  	"group_id" integer,
  	"limit" numeric DEFAULT 24,
  	"variant" "enum_services_blocks_service_cards_variant" DEFAULT 'cards',
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "services_blocks_portfolio_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"mode" "enum_services_blocks_portfolio_grid_mode" DEFAULT 'recent',
  	"limit" numeric DEFAULT 6,
  	"show_filters" boolean DEFAULT false,
  	"view_all_label" varchar,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "services_blocks_gallery_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"media_id" integer,
  	"caption" varchar
  );
  
  CREATE TABLE "services_blocks_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"variant" "enum_services_blocks_gallery_variant" DEFAULT 'grid',
  	"lightbox" boolean DEFAULT true,
  	"initial_count" numeric DEFAULT 12,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "services_blocks_logo_cloud" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"mode" "enum_services_blocks_logo_cloud_mode" DEFAULT 'featured',
  	"limit" numeric DEFAULT 30,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "services_blocks_testimonials" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"variant" "enum_services_blocks_testimonials_variant" DEFAULT 'grid',
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "services_blocks_stats_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"unit" varchar,
  	"label" varchar,
  	"source" varchar,
  	"verified" boolean DEFAULT false
  );
  
  CREATE TABLE "services_blocks_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "services_blocks_process_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"media_id" integer
  );
  
  CREATE TABLE "services_blocks_process" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "services_blocks_faq_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" jsonb
  );
  
  CREATE TABLE "services_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar DEFAULT 'Frequently asked questions',
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "services_blocks_video_embed" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"source" "enum_services_blocks_video_embed_source" DEFAULT 'upload',
  	"video_id" integer,
  	"url" varchar,
  	"title" varchar,
  	"poster_id" integer,
  	"caption" varchar,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "services_blocks_article_feed" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"mode" "enum_services_blocks_article_feed_mode" DEFAULT 'recent',
  	"category_id" integer,
  	"service_id" integer,
  	"display_type" "enum_services_blocks_article_feed_display_type" DEFAULT 'all',
  	"limit" numeric DEFAULT 3,
  	"paginate" boolean,
  	"show_category_filter" boolean,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "services_blocks_enquiry_form" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar DEFAULT 'Request a quote',
  	"intro" varchar,
  	"form_id" integer,
  	"show_contact_details" boolean DEFAULT true,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "services_blocks_contact_details" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar DEFAULT 'Contact details',
  	"intro" varchar,
  	"show_hours" boolean DEFAULT true,
  	"show_whats_app" boolean DEFAULT true,
  	"show_map" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "services_blocks_cta_buttons" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_services_blocks_cta_buttons_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum_services_blocks_cta_buttons_link_appearance" DEFAULT 'primary'
  );
  
  CREATE TABLE "services_blocks_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"text" varchar,
  	"show_contact_shortcuts" boolean,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "services_blocks_team_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "services_blocks_comparison_table_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar
  );
  
  CREATE TABLE "services_blocks_comparison_table_rows_cells" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar
  );
  
  CREATE TABLE "services_blocks_comparison_table_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "services_blocks_comparison_table" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"caption" varchar,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "services_blocks_download_card" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"summary" varchar,
  	"file_id" integer,
  	"cta_label" varchar DEFAULT 'Download',
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "services_blocks_related_content" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar DEFAULT 'Related',
  	"mode" "enum_services_blocks_related_content_mode" DEFAULT 'auto',
  	"limit" numeric DEFAULT 3,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "services_blocks_image_quote" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"media_id" integer,
  	"quote" varchar,
  	"author" varchar,
  	"source" varchar,
  	"caption" varchar,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "services_blocks_campaign_details_formats" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar
  );
  
  CREATE TABLE "services_blocks_campaign_details_deliverables" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar
  );
  
  CREATE TABLE "services_blocks_campaign_details" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"objective" varchar,
  	"locations" varchar,
  	"execution" jsonb,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "services_blocks_divider" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"style" "enum_services_blocks_divider_style" DEFAULT 'line',
  	"size" "enum_services_blocks_divider_size" DEFAULT 'md',
  	"block_name" varchar
  );
  
  CREATE TABLE "services" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"navigation_label" varchar,
  	"summary" varchar,
  	"cover_image_id" integer,
  	"meta_title" varchar,
  	"meta_description" varchar,
  	"meta_image_id" integer,
  	"meta_noindex" boolean,
  	"meta_nofollow" boolean,
  	"meta_canonical_override" varchar,
  	"meta_og_title" varchar,
  	"meta_og_description" varchar,
  	"group_id" integer,
  	"order" numeric DEFAULT 100,
  	"slug" varchar,
  	"path" varchar,
  	"path_key" varchar,
  	"published_at" timestamp(3) with time zone,
  	"created_by_id" integer,
  	"source_source_url" varchar,
  	"source_source_key" varchar,
  	"source_source_hash" varchar,
  	"source_import_checksum" varchar,
  	"source_imported_at" timestamp(3) with time zone,
  	"source_editorial_status" "enum_services_source_editorial_status" DEFAULT 'migrated',
  	"source_review_notes" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_services_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "services_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"services_id" integer,
  	"posts_id" integer,
  	"case_studies_id" integer,
  	"clients_id" integer,
  	"testimonials_id" integer,
  	"team_id" integer
  );
  
  CREATE TABLE "_services_v_version_formats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_services_v_version_deliverables" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_services_v_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"use_as_page_heading" boolean DEFAULT true,
  	"intro" varchar,
  	"variant" "enum__services_v_blocks_hero_variant" DEFAULT 'split',
  	"alignment" "enum__services_v_blocks_hero_alignment" DEFAULT 'left',
  	"media_id" integer,
  	"video_id" integer,
  	"primary_cta_type" "enum__services_v_blocks_hero_primary_cta_type" DEFAULT 'reference',
  	"primary_cta_new_tab" boolean,
  	"primary_cta_url" varchar,
  	"primary_cta_label" varchar,
  	"secondary_cta_type" "enum__services_v_blocks_hero_secondary_cta_type" DEFAULT 'reference',
  	"secondary_cta_new_tab" boolean,
  	"secondary_cta_url" varchar,
  	"secondary_cta_label" varchar,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_services_v_blocks_rich_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"content" jsonb,
  	"width" "enum__services_v_blocks_rich_text_width" DEFAULT 'prose',
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_services_v_blocks_text_image" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"body" jsonb,
  	"media_id" integer,
  	"image_position" "enum__services_v_blocks_text_image_image_position" DEFAULT 'right',
  	"cta_type" "enum__services_v_blocks_text_image_cta_type" DEFAULT 'reference',
  	"cta_new_tab" boolean,
  	"cta_url" varchar,
  	"cta_label" varchar,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_services_v_blocks_feature_list_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"icon" "enum__services_v_blocks_feature_list_items_icon",
  	"image_id" integer,
  	"link_type" "enum__services_v_blocks_feature_list_items_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_services_v_blocks_feature_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" jsonb,
  	"columns" "enum__services_v_blocks_feature_list_columns" DEFAULT '3',
  	"side_image_id" integer,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_services_v_blocks_service_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"mode" "enum__services_v_blocks_service_cards_mode" DEFAULT 'group',
  	"group_id" integer,
  	"limit" numeric DEFAULT 24,
  	"variant" "enum__services_v_blocks_service_cards_variant" DEFAULT 'cards',
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_services_v_blocks_portfolio_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"mode" "enum__services_v_blocks_portfolio_grid_mode" DEFAULT 'recent',
  	"limit" numeric DEFAULT 6,
  	"show_filters" boolean DEFAULT false,
  	"view_all_label" varchar,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_services_v_blocks_gallery_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"media_id" integer,
  	"caption" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_services_v_blocks_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"variant" "enum__services_v_blocks_gallery_variant" DEFAULT 'grid',
  	"lightbox" boolean DEFAULT true,
  	"initial_count" numeric DEFAULT 12,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_services_v_blocks_logo_cloud" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"mode" "enum__services_v_blocks_logo_cloud_mode" DEFAULT 'featured',
  	"limit" numeric DEFAULT 30,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_services_v_blocks_testimonials" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"variant" "enum__services_v_blocks_testimonials_variant" DEFAULT 'grid',
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_services_v_blocks_stats_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"unit" varchar,
  	"label" varchar,
  	"source" varchar,
  	"verified" boolean DEFAULT false,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_services_v_blocks_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_services_v_blocks_process_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"media_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_services_v_blocks_process" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_services_v_blocks_faq_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" jsonb,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_services_v_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar DEFAULT 'Frequently asked questions',
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_services_v_blocks_video_embed" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"source" "enum__services_v_blocks_video_embed_source" DEFAULT 'upload',
  	"video_id" integer,
  	"url" varchar,
  	"title" varchar,
  	"poster_id" integer,
  	"caption" varchar,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_services_v_blocks_article_feed" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"mode" "enum__services_v_blocks_article_feed_mode" DEFAULT 'recent',
  	"category_id" integer,
  	"service_id" integer,
  	"display_type" "enum__services_v_blocks_article_feed_display_type" DEFAULT 'all',
  	"limit" numeric DEFAULT 3,
  	"paginate" boolean,
  	"show_category_filter" boolean,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_services_v_blocks_enquiry_form" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar DEFAULT 'Request a quote',
  	"intro" varchar,
  	"form_id" integer,
  	"show_contact_details" boolean DEFAULT true,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_services_v_blocks_contact_details" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar DEFAULT 'Contact details',
  	"intro" varchar,
  	"show_hours" boolean DEFAULT true,
  	"show_whats_app" boolean DEFAULT true,
  	"show_map" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_services_v_blocks_cta_buttons" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"link_type" "enum__services_v_blocks_cta_buttons_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum__services_v_blocks_cta_buttons_link_appearance" DEFAULT 'primary',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_services_v_blocks_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"text" varchar,
  	"show_contact_shortcuts" boolean,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_services_v_blocks_team_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_services_v_blocks_comparison_table_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_services_v_blocks_comparison_table_rows_cells" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_services_v_blocks_comparison_table_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_services_v_blocks_comparison_table" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"caption" varchar,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_services_v_blocks_download_card" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"summary" varchar,
  	"file_id" integer,
  	"cta_label" varchar DEFAULT 'Download',
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_services_v_blocks_related_content" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar DEFAULT 'Related',
  	"mode" "enum__services_v_blocks_related_content_mode" DEFAULT 'auto',
  	"limit" numeric DEFAULT 3,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_services_v_blocks_image_quote" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"media_id" integer,
  	"quote" varchar,
  	"author" varchar,
  	"source" varchar,
  	"caption" varchar,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_services_v_blocks_campaign_details_formats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_services_v_blocks_campaign_details_deliverables" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_services_v_blocks_campaign_details" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"objective" varchar,
  	"locations" varchar,
  	"execution" jsonb,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_services_v_blocks_divider" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"style" "enum__services_v_blocks_divider_style" DEFAULT 'line',
  	"size" "enum__services_v_blocks_divider_size" DEFAULT 'md',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_services_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_navigation_label" varchar,
  	"version_summary" varchar,
  	"version_cover_image_id" integer,
  	"version_meta_title" varchar,
  	"version_meta_description" varchar,
  	"version_meta_image_id" integer,
  	"version_meta_noindex" boolean,
  	"version_meta_nofollow" boolean,
  	"version_meta_canonical_override" varchar,
  	"version_meta_og_title" varchar,
  	"version_meta_og_description" varchar,
  	"version_group_id" integer,
  	"version_order" numeric DEFAULT 100,
  	"version_slug" varchar,
  	"version_path" varchar,
  	"version_path_key" varchar,
  	"version_published_at" timestamp(3) with time zone,
  	"version_created_by_id" integer,
  	"version_source_source_url" varchar,
  	"version_source_source_key" varchar,
  	"version_source_source_hash" varchar,
  	"version_source_import_checksum" varchar,
  	"version_source_imported_at" timestamp(3) with time zone,
  	"version_source_editorial_status" "enum__services_v_version_source_editorial_status" DEFAULT 'migrated',
  	"version_source_review_notes" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__services_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "_services_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"services_id" integer,
  	"posts_id" integer,
  	"case_studies_id" integer,
  	"clients_id" integer,
  	"testimonials_id" integer,
  	"team_id" integer
  );
  
  CREATE TABLE "service_groups" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"key" varchar NOT NULL,
  	"description" varchar,
  	"parent_id" integer,
  	"order" numeric DEFAULT 100,
  	"icon" "enum_service_groups_icon",
  	"image_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "service_groups_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"services_id" integer,
  	"pages_id" integer
  );
  
  CREATE TABLE "posts_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"use_as_page_heading" boolean DEFAULT true,
  	"intro" varchar,
  	"variant" "enum_posts_blocks_hero_variant" DEFAULT 'split',
  	"alignment" "enum_posts_blocks_hero_alignment" DEFAULT 'left',
  	"media_id" integer,
  	"video_id" integer,
  	"primary_cta_type" "enum_posts_blocks_hero_primary_cta_type" DEFAULT 'reference',
  	"primary_cta_new_tab" boolean,
  	"primary_cta_url" varchar,
  	"primary_cta_label" varchar,
  	"secondary_cta_type" "enum_posts_blocks_hero_secondary_cta_type" DEFAULT 'reference',
  	"secondary_cta_new_tab" boolean,
  	"secondary_cta_url" varchar,
  	"secondary_cta_label" varchar,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "posts_blocks_rich_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"content" jsonb,
  	"width" "enum_posts_blocks_rich_text_width" DEFAULT 'prose',
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "posts_blocks_text_image" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"body" jsonb,
  	"media_id" integer,
  	"image_position" "enum_posts_blocks_text_image_image_position" DEFAULT 'right',
  	"cta_type" "enum_posts_blocks_text_image_cta_type" DEFAULT 'reference',
  	"cta_new_tab" boolean,
  	"cta_url" varchar,
  	"cta_label" varchar,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "posts_blocks_feature_list_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"icon" "enum_posts_blocks_feature_list_items_icon",
  	"image_id" integer,
  	"link_type" "enum_posts_blocks_feature_list_items_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar
  );
  
  CREATE TABLE "posts_blocks_feature_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" jsonb,
  	"columns" "enum_posts_blocks_feature_list_columns" DEFAULT '3',
  	"side_image_id" integer,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "posts_blocks_service_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"mode" "enum_posts_blocks_service_cards_mode" DEFAULT 'group',
  	"group_id" integer,
  	"limit" numeric DEFAULT 24,
  	"variant" "enum_posts_blocks_service_cards_variant" DEFAULT 'cards',
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "posts_blocks_portfolio_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"mode" "enum_posts_blocks_portfolio_grid_mode" DEFAULT 'recent',
  	"limit" numeric DEFAULT 6,
  	"show_filters" boolean DEFAULT false,
  	"view_all_label" varchar,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "posts_blocks_gallery_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"media_id" integer,
  	"caption" varchar
  );
  
  CREATE TABLE "posts_blocks_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"variant" "enum_posts_blocks_gallery_variant" DEFAULT 'grid',
  	"lightbox" boolean DEFAULT true,
  	"initial_count" numeric DEFAULT 12,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "posts_blocks_logo_cloud" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"mode" "enum_posts_blocks_logo_cloud_mode" DEFAULT 'featured',
  	"limit" numeric DEFAULT 30,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "posts_blocks_testimonials" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"variant" "enum_posts_blocks_testimonials_variant" DEFAULT 'grid',
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "posts_blocks_stats_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"unit" varchar,
  	"label" varchar,
  	"source" varchar,
  	"verified" boolean DEFAULT false
  );
  
  CREATE TABLE "posts_blocks_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "posts_blocks_process_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"media_id" integer
  );
  
  CREATE TABLE "posts_blocks_process" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "posts_blocks_faq_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" jsonb
  );
  
  CREATE TABLE "posts_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar DEFAULT 'Frequently asked questions',
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "posts_blocks_video_embed" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"source" "enum_posts_blocks_video_embed_source" DEFAULT 'upload',
  	"video_id" integer,
  	"url" varchar,
  	"title" varchar,
  	"poster_id" integer,
  	"caption" varchar,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "posts_blocks_article_feed" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"mode" "enum_posts_blocks_article_feed_mode" DEFAULT 'recent',
  	"category_id" integer,
  	"service_id" integer,
  	"display_type" "enum_posts_blocks_article_feed_display_type" DEFAULT 'all',
  	"limit" numeric DEFAULT 3,
  	"paginate" boolean,
  	"show_category_filter" boolean,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "posts_blocks_enquiry_form" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar DEFAULT 'Request a quote',
  	"intro" varchar,
  	"form_id" integer,
  	"show_contact_details" boolean DEFAULT true,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "posts_blocks_contact_details" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar DEFAULT 'Contact details',
  	"intro" varchar,
  	"show_hours" boolean DEFAULT true,
  	"show_whats_app" boolean DEFAULT true,
  	"show_map" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "posts_blocks_cta_buttons" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_posts_blocks_cta_buttons_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum_posts_blocks_cta_buttons_link_appearance" DEFAULT 'primary'
  );
  
  CREATE TABLE "posts_blocks_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"text" varchar,
  	"show_contact_shortcuts" boolean,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "posts_blocks_team_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "posts_blocks_comparison_table_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar
  );
  
  CREATE TABLE "posts_blocks_comparison_table_rows_cells" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar
  );
  
  CREATE TABLE "posts_blocks_comparison_table_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "posts_blocks_comparison_table" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"caption" varchar,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "posts_blocks_download_card" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"summary" varchar,
  	"file_id" integer,
  	"cta_label" varchar DEFAULT 'Download',
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "posts_blocks_related_content" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar DEFAULT 'Related',
  	"mode" "enum_posts_blocks_related_content_mode" DEFAULT 'auto',
  	"limit" numeric DEFAULT 3,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "posts_blocks_image_quote" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"media_id" integer,
  	"quote" varchar,
  	"author" varchar,
  	"source" varchar,
  	"caption" varchar,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "posts_blocks_campaign_details_formats" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar
  );
  
  CREATE TABLE "posts_blocks_campaign_details_deliverables" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar
  );
  
  CREATE TABLE "posts_blocks_campaign_details" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"objective" varchar,
  	"locations" varchar,
  	"execution" jsonb,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "posts_blocks_divider" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"style" "enum_posts_blocks_divider_style" DEFAULT 'line',
  	"size" "enum_posts_blocks_divider_size" DEFAULT 'md',
  	"block_name" varchar
  );
  
  CREATE TABLE "posts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"excerpt" varchar,
  	"cover_image_id" integer,
  	"body" jsonb,
  	"client_id" integer,
  	"meta_title" varchar,
  	"meta_description" varchar,
  	"meta_image_id" integer,
  	"meta_noindex" boolean,
  	"meta_nofollow" boolean,
  	"meta_canonical_override" varchar,
  	"meta_og_title" varchar,
  	"meta_og_description" varchar,
  	"display_type" "enum_posts_display_type" DEFAULT 'insight',
  	"author_id" integer,
  	"published_at" timestamp(3) with time zone,
  	"content_updated_at" timestamp(3) with time zone,
  	"slug" varchar,
  	"path" varchar,
  	"path_key" varchar,
  	"created_by_id" integer,
  	"source_source_url" varchar,
  	"source_source_key" varchar,
  	"source_source_hash" varchar,
  	"source_import_checksum" varchar,
  	"source_imported_at" timestamp(3) with time zone,
  	"source_editorial_status" "enum_posts_source_editorial_status" DEFAULT 'migrated',
  	"source_review_notes" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_posts_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "posts_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"services_id" integer,
  	"posts_id" integer,
  	"case_studies_id" integer,
  	"clients_id" integer,
  	"testimonials_id" integer,
  	"team_id" integer,
  	"categories_id" integer
  );
  
  CREATE TABLE "_posts_v_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"use_as_page_heading" boolean DEFAULT true,
  	"intro" varchar,
  	"variant" "enum__posts_v_blocks_hero_variant" DEFAULT 'split',
  	"alignment" "enum__posts_v_blocks_hero_alignment" DEFAULT 'left',
  	"media_id" integer,
  	"video_id" integer,
  	"primary_cta_type" "enum__posts_v_blocks_hero_primary_cta_type" DEFAULT 'reference',
  	"primary_cta_new_tab" boolean,
  	"primary_cta_url" varchar,
  	"primary_cta_label" varchar,
  	"secondary_cta_type" "enum__posts_v_blocks_hero_secondary_cta_type" DEFAULT 'reference',
  	"secondary_cta_new_tab" boolean,
  	"secondary_cta_url" varchar,
  	"secondary_cta_label" varchar,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_rich_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"content" jsonb,
  	"width" "enum__posts_v_blocks_rich_text_width" DEFAULT 'prose',
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_text_image" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"body" jsonb,
  	"media_id" integer,
  	"image_position" "enum__posts_v_blocks_text_image_image_position" DEFAULT 'right',
  	"cta_type" "enum__posts_v_blocks_text_image_cta_type" DEFAULT 'reference',
  	"cta_new_tab" boolean,
  	"cta_url" varchar,
  	"cta_label" varchar,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_feature_list_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"icon" "enum__posts_v_blocks_feature_list_items_icon",
  	"image_id" integer,
  	"link_type" "enum__posts_v_blocks_feature_list_items_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_feature_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" jsonb,
  	"columns" "enum__posts_v_blocks_feature_list_columns" DEFAULT '3',
  	"side_image_id" integer,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_service_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"mode" "enum__posts_v_blocks_service_cards_mode" DEFAULT 'group',
  	"group_id" integer,
  	"limit" numeric DEFAULT 24,
  	"variant" "enum__posts_v_blocks_service_cards_variant" DEFAULT 'cards',
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_portfolio_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"mode" "enum__posts_v_blocks_portfolio_grid_mode" DEFAULT 'recent',
  	"limit" numeric DEFAULT 6,
  	"show_filters" boolean DEFAULT false,
  	"view_all_label" varchar,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_gallery_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"media_id" integer,
  	"caption" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"variant" "enum__posts_v_blocks_gallery_variant" DEFAULT 'grid',
  	"lightbox" boolean DEFAULT true,
  	"initial_count" numeric DEFAULT 12,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_logo_cloud" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"mode" "enum__posts_v_blocks_logo_cloud_mode" DEFAULT 'featured',
  	"limit" numeric DEFAULT 30,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_testimonials" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"variant" "enum__posts_v_blocks_testimonials_variant" DEFAULT 'grid',
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_stats_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"unit" varchar,
  	"label" varchar,
  	"source" varchar,
  	"verified" boolean DEFAULT false,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_process_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"media_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_process" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_faq_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" jsonb,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar DEFAULT 'Frequently asked questions',
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_video_embed" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"source" "enum__posts_v_blocks_video_embed_source" DEFAULT 'upload',
  	"video_id" integer,
  	"url" varchar,
  	"title" varchar,
  	"poster_id" integer,
  	"caption" varchar,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_article_feed" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"mode" "enum__posts_v_blocks_article_feed_mode" DEFAULT 'recent',
  	"category_id" integer,
  	"service_id" integer,
  	"display_type" "enum__posts_v_blocks_article_feed_display_type" DEFAULT 'all',
  	"limit" numeric DEFAULT 3,
  	"paginate" boolean,
  	"show_category_filter" boolean,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_enquiry_form" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar DEFAULT 'Request a quote',
  	"intro" varchar,
  	"form_id" integer,
  	"show_contact_details" boolean DEFAULT true,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_contact_details" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar DEFAULT 'Contact details',
  	"intro" varchar,
  	"show_hours" boolean DEFAULT true,
  	"show_whats_app" boolean DEFAULT true,
  	"show_map" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_cta_buttons" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"link_type" "enum__posts_v_blocks_cta_buttons_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum__posts_v_blocks_cta_buttons_link_appearance" DEFAULT 'primary',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"text" varchar,
  	"show_contact_shortcuts" boolean,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_team_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_comparison_table_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_comparison_table_rows_cells" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_comparison_table_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_comparison_table" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"caption" varchar,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_download_card" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"summary" varchar,
  	"file_id" integer,
  	"cta_label" varchar DEFAULT 'Download',
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_related_content" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar DEFAULT 'Related',
  	"mode" "enum__posts_v_blocks_related_content_mode" DEFAULT 'auto',
  	"limit" numeric DEFAULT 3,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_image_quote" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"media_id" integer,
  	"quote" varchar,
  	"author" varchar,
  	"source" varchar,
  	"caption" varchar,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_campaign_details_formats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_campaign_details_deliverables" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_campaign_details" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"objective" varchar,
  	"locations" varchar,
  	"execution" jsonb,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_divider" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"style" "enum__posts_v_blocks_divider_style" DEFAULT 'line',
  	"size" "enum__posts_v_blocks_divider_size" DEFAULT 'md',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_excerpt" varchar,
  	"version_cover_image_id" integer,
  	"version_body" jsonb,
  	"version_client_id" integer,
  	"version_meta_title" varchar,
  	"version_meta_description" varchar,
  	"version_meta_image_id" integer,
  	"version_meta_noindex" boolean,
  	"version_meta_nofollow" boolean,
  	"version_meta_canonical_override" varchar,
  	"version_meta_og_title" varchar,
  	"version_meta_og_description" varchar,
  	"version_display_type" "enum__posts_v_version_display_type" DEFAULT 'insight',
  	"version_author_id" integer,
  	"version_published_at" timestamp(3) with time zone,
  	"version_content_updated_at" timestamp(3) with time zone,
  	"version_slug" varchar,
  	"version_path" varchar,
  	"version_path_key" varchar,
  	"version_created_by_id" integer,
  	"version_source_source_url" varchar,
  	"version_source_source_key" varchar,
  	"version_source_source_hash" varchar,
  	"version_source_import_checksum" varchar,
  	"version_source_imported_at" timestamp(3) with time zone,
  	"version_source_editorial_status" "enum__posts_v_version_source_editorial_status" DEFAULT 'migrated',
  	"version_source_review_notes" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__posts_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "_posts_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"services_id" integer,
  	"posts_id" integer,
  	"case_studies_id" integer,
  	"clients_id" integer,
  	"testimonials_id" integer,
  	"team_id" integer,
  	"categories_id" integer
  );
  
  CREATE TABLE "case_studies_deliverables" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar
  );
  
  CREATE TABLE "case_studies_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"media_id" integer,
  	"caption" varchar
  );
  
  CREATE TABLE "case_studies_metrics" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"measurement_note" varchar,
  	"approved" boolean DEFAULT false
  );
  
  CREATE TABLE "case_studies_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"use_as_page_heading" boolean DEFAULT true,
  	"intro" varchar,
  	"variant" "enum_case_studies_blocks_hero_variant" DEFAULT 'split',
  	"alignment" "enum_case_studies_blocks_hero_alignment" DEFAULT 'left',
  	"media_id" integer,
  	"video_id" integer,
  	"primary_cta_type" "enum_case_studies_blocks_hero_primary_cta_type" DEFAULT 'reference',
  	"primary_cta_new_tab" boolean,
  	"primary_cta_url" varchar,
  	"primary_cta_label" varchar,
  	"secondary_cta_type" "enum_case_studies_blocks_hero_secondary_cta_type" DEFAULT 'reference',
  	"secondary_cta_new_tab" boolean,
  	"secondary_cta_url" varchar,
  	"secondary_cta_label" varchar,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "case_studies_blocks_rich_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"content" jsonb,
  	"width" "enum_case_studies_blocks_rich_text_width" DEFAULT 'prose',
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "case_studies_blocks_text_image" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"body" jsonb,
  	"media_id" integer,
  	"image_position" "enum_case_studies_blocks_text_image_image_position" DEFAULT 'right',
  	"cta_type" "enum_case_studies_blocks_text_image_cta_type" DEFAULT 'reference',
  	"cta_new_tab" boolean,
  	"cta_url" varchar,
  	"cta_label" varchar,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "case_studies_blocks_feature_list_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"icon" "enum_case_studies_blocks_feature_list_items_icon",
  	"image_id" integer,
  	"link_type" "enum_case_studies_blocks_feature_list_items_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar
  );
  
  CREATE TABLE "case_studies_blocks_feature_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" jsonb,
  	"columns" "enum_case_studies_blocks_feature_list_columns" DEFAULT '3',
  	"side_image_id" integer,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "case_studies_blocks_service_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"mode" "enum_case_studies_blocks_service_cards_mode" DEFAULT 'group',
  	"group_id" integer,
  	"limit" numeric DEFAULT 24,
  	"variant" "enum_case_studies_blocks_service_cards_variant" DEFAULT 'cards',
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "case_studies_blocks_portfolio_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"mode" "enum_case_studies_blocks_portfolio_grid_mode" DEFAULT 'recent',
  	"limit" numeric DEFAULT 6,
  	"show_filters" boolean DEFAULT false,
  	"view_all_label" varchar,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "case_studies_blocks_gallery_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"media_id" integer,
  	"caption" varchar
  );
  
  CREATE TABLE "case_studies_blocks_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"variant" "enum_case_studies_blocks_gallery_variant" DEFAULT 'grid',
  	"lightbox" boolean DEFAULT true,
  	"initial_count" numeric DEFAULT 12,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "case_studies_blocks_logo_cloud" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"mode" "enum_case_studies_blocks_logo_cloud_mode" DEFAULT 'featured',
  	"limit" numeric DEFAULT 30,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "case_studies_blocks_testimonials" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"variant" "enum_case_studies_blocks_testimonials_variant" DEFAULT 'grid',
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "case_studies_blocks_stats_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"unit" varchar,
  	"label" varchar,
  	"source" varchar,
  	"verified" boolean DEFAULT false
  );
  
  CREATE TABLE "case_studies_blocks_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "case_studies_blocks_process_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"media_id" integer
  );
  
  CREATE TABLE "case_studies_blocks_process" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "case_studies_blocks_faq_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" jsonb
  );
  
  CREATE TABLE "case_studies_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar DEFAULT 'Frequently asked questions',
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "case_studies_blocks_video_embed" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"source" "enum_case_studies_blocks_video_embed_source" DEFAULT 'upload',
  	"video_id" integer,
  	"url" varchar,
  	"title" varchar,
  	"poster_id" integer,
  	"caption" varchar,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "case_studies_blocks_article_feed" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"mode" "enum_case_studies_blocks_article_feed_mode" DEFAULT 'recent',
  	"category_id" integer,
  	"service_id" integer,
  	"display_type" "enum_case_studies_blocks_article_feed_display_type" DEFAULT 'all',
  	"limit" numeric DEFAULT 3,
  	"paginate" boolean,
  	"show_category_filter" boolean,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "case_studies_blocks_enquiry_form" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar DEFAULT 'Request a quote',
  	"intro" varchar,
  	"form_id" integer,
  	"show_contact_details" boolean DEFAULT true,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "case_studies_blocks_contact_details" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar DEFAULT 'Contact details',
  	"intro" varchar,
  	"show_hours" boolean DEFAULT true,
  	"show_whats_app" boolean DEFAULT true,
  	"show_map" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "case_studies_blocks_cta_buttons" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_case_studies_blocks_cta_buttons_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum_case_studies_blocks_cta_buttons_link_appearance" DEFAULT 'primary'
  );
  
  CREATE TABLE "case_studies_blocks_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"text" varchar,
  	"show_contact_shortcuts" boolean,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "case_studies_blocks_team_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "case_studies_blocks_comparison_table_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar
  );
  
  CREATE TABLE "case_studies_blocks_comparison_table_rows_cells" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar
  );
  
  CREATE TABLE "case_studies_blocks_comparison_table_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "case_studies_blocks_comparison_table" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"caption" varchar,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "case_studies_blocks_download_card" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"summary" varchar,
  	"file_id" integer,
  	"cta_label" varchar DEFAULT 'Download',
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "case_studies_blocks_related_content" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar DEFAULT 'Related',
  	"mode" "enum_case_studies_blocks_related_content_mode" DEFAULT 'auto',
  	"limit" numeric DEFAULT 3,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "case_studies_blocks_image_quote" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"media_id" integer,
  	"quote" varchar,
  	"author" varchar,
  	"source" varchar,
  	"caption" varchar,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "case_studies_blocks_campaign_details_formats" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar
  );
  
  CREATE TABLE "case_studies_blocks_campaign_details_deliverables" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar
  );
  
  CREATE TABLE "case_studies_blocks_campaign_details" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"objective" varchar,
  	"locations" varchar,
  	"execution" jsonb,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "case_studies_blocks_divider" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"style" "enum_case_studies_blocks_divider_style" DEFAULT 'line',
  	"size" "enum_case_studies_blocks_divider_size" DEFAULT 'md',
  	"block_name" varchar
  );
  
  CREATE TABLE "case_studies" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"summary" varchar,
  	"cover_image_id" integer,
  	"client_id" integer,
  	"location" varchar,
  	"start_date" timestamp(3) with time zone,
  	"end_date" timestamp(3) with time zone,
  	"project_type_id" integer,
  	"objective" jsonb,
  	"solution" jsonb,
  	"execution" jsonb,
  	"meta_title" varchar,
  	"meta_description" varchar,
  	"meta_image_id" integer,
  	"meta_noindex" boolean,
  	"meta_nofollow" boolean,
  	"meta_canonical_override" varchar,
  	"meta_og_title" varchar,
  	"meta_og_description" varchar,
  	"slug" varchar,
  	"path" varchar,
  	"path_key" varchar,
  	"published_at" timestamp(3) with time zone,
  	"created_by_id" integer,
  	"source_source_url" varchar,
  	"source_source_key" varchar,
  	"source_source_hash" varchar,
  	"source_import_checksum" varchar,
  	"source_imported_at" timestamp(3) with time zone,
  	"source_editorial_status" "enum_case_studies_source_editorial_status" DEFAULT 'migrated',
  	"source_review_notes" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_case_studies_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "case_studies_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"services_id" integer,
  	"posts_id" integer,
  	"case_studies_id" integer,
  	"clients_id" integer,
  	"testimonials_id" integer,
  	"team_id" integer
  );
  
  CREATE TABLE "_case_studies_v_version_deliverables" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_case_studies_v_version_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"media_id" integer,
  	"caption" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_case_studies_v_version_metrics" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"measurement_note" varchar,
  	"approved" boolean DEFAULT false,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_case_studies_v_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"use_as_page_heading" boolean DEFAULT true,
  	"intro" varchar,
  	"variant" "enum__case_studies_v_blocks_hero_variant" DEFAULT 'split',
  	"alignment" "enum__case_studies_v_blocks_hero_alignment" DEFAULT 'left',
  	"media_id" integer,
  	"video_id" integer,
  	"primary_cta_type" "enum__case_studies_v_blocks_hero_primary_cta_type" DEFAULT 'reference',
  	"primary_cta_new_tab" boolean,
  	"primary_cta_url" varchar,
  	"primary_cta_label" varchar,
  	"secondary_cta_type" "enum__case_studies_v_blocks_hero_secondary_cta_type" DEFAULT 'reference',
  	"secondary_cta_new_tab" boolean,
  	"secondary_cta_url" varchar,
  	"secondary_cta_label" varchar,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_case_studies_v_blocks_rich_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"content" jsonb,
  	"width" "enum__case_studies_v_blocks_rich_text_width" DEFAULT 'prose',
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_case_studies_v_blocks_text_image" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"body" jsonb,
  	"media_id" integer,
  	"image_position" "enum__case_studies_v_blocks_text_image_image_position" DEFAULT 'right',
  	"cta_type" "enum__case_studies_v_blocks_text_image_cta_type" DEFAULT 'reference',
  	"cta_new_tab" boolean,
  	"cta_url" varchar,
  	"cta_label" varchar,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_case_studies_v_blocks_feature_list_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"icon" "enum__case_studies_v_blocks_feature_list_items_icon",
  	"image_id" integer,
  	"link_type" "enum__case_studies_v_blocks_feature_list_items_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_case_studies_v_blocks_feature_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" jsonb,
  	"columns" "enum__case_studies_v_blocks_feature_list_columns" DEFAULT '3',
  	"side_image_id" integer,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_case_studies_v_blocks_service_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"mode" "enum__case_studies_v_blocks_service_cards_mode" DEFAULT 'group',
  	"group_id" integer,
  	"limit" numeric DEFAULT 24,
  	"variant" "enum__case_studies_v_blocks_service_cards_variant" DEFAULT 'cards',
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_case_studies_v_blocks_portfolio_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"mode" "enum__case_studies_v_blocks_portfolio_grid_mode" DEFAULT 'recent',
  	"limit" numeric DEFAULT 6,
  	"show_filters" boolean DEFAULT false,
  	"view_all_label" varchar,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_case_studies_v_blocks_gallery_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"media_id" integer,
  	"caption" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_case_studies_v_blocks_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"variant" "enum__case_studies_v_blocks_gallery_variant" DEFAULT 'grid',
  	"lightbox" boolean DEFAULT true,
  	"initial_count" numeric DEFAULT 12,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_case_studies_v_blocks_logo_cloud" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"mode" "enum__case_studies_v_blocks_logo_cloud_mode" DEFAULT 'featured',
  	"limit" numeric DEFAULT 30,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_case_studies_v_blocks_testimonials" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"variant" "enum__case_studies_v_blocks_testimonials_variant" DEFAULT 'grid',
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_case_studies_v_blocks_stats_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"unit" varchar,
  	"label" varchar,
  	"source" varchar,
  	"verified" boolean DEFAULT false,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_case_studies_v_blocks_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_case_studies_v_blocks_process_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"media_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_case_studies_v_blocks_process" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_case_studies_v_blocks_faq_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" jsonb,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_case_studies_v_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar DEFAULT 'Frequently asked questions',
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_case_studies_v_blocks_video_embed" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"source" "enum__case_studies_v_blocks_video_embed_source" DEFAULT 'upload',
  	"video_id" integer,
  	"url" varchar,
  	"title" varchar,
  	"poster_id" integer,
  	"caption" varchar,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_case_studies_v_blocks_article_feed" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"mode" "enum__case_studies_v_blocks_article_feed_mode" DEFAULT 'recent',
  	"category_id" integer,
  	"service_id" integer,
  	"display_type" "enum__case_studies_v_blocks_article_feed_display_type" DEFAULT 'all',
  	"limit" numeric DEFAULT 3,
  	"paginate" boolean,
  	"show_category_filter" boolean,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_case_studies_v_blocks_enquiry_form" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar DEFAULT 'Request a quote',
  	"intro" varchar,
  	"form_id" integer,
  	"show_contact_details" boolean DEFAULT true,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_case_studies_v_blocks_contact_details" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar DEFAULT 'Contact details',
  	"intro" varchar,
  	"show_hours" boolean DEFAULT true,
  	"show_whats_app" boolean DEFAULT true,
  	"show_map" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_case_studies_v_blocks_cta_buttons" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"link_type" "enum__case_studies_v_blocks_cta_buttons_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum__case_studies_v_blocks_cta_buttons_link_appearance" DEFAULT 'primary',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_case_studies_v_blocks_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"text" varchar,
  	"show_contact_shortcuts" boolean,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_case_studies_v_blocks_team_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_case_studies_v_blocks_comparison_table_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_case_studies_v_blocks_comparison_table_rows_cells" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_case_studies_v_blocks_comparison_table_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_case_studies_v_blocks_comparison_table" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"caption" varchar,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_case_studies_v_blocks_download_card" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"summary" varchar,
  	"file_id" integer,
  	"cta_label" varchar DEFAULT 'Download',
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_case_studies_v_blocks_related_content" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar DEFAULT 'Related',
  	"mode" "enum__case_studies_v_blocks_related_content_mode" DEFAULT 'auto',
  	"limit" numeric DEFAULT 3,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_case_studies_v_blocks_image_quote" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"media_id" integer,
  	"quote" varchar,
  	"author" varchar,
  	"source" varchar,
  	"caption" varchar,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_case_studies_v_blocks_campaign_details_formats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_case_studies_v_blocks_campaign_details_deliverables" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_case_studies_v_blocks_campaign_details" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"objective" varchar,
  	"locations" varchar,
  	"execution" jsonb,
  	"settings_anchor_id" varchar,
  	"settings_background" "bg" DEFAULT 'default',
  	"settings_spacing" "sp" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_case_studies_v_blocks_divider" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"style" "enum__case_studies_v_blocks_divider_style" DEFAULT 'line',
  	"size" "enum__case_studies_v_blocks_divider_size" DEFAULT 'md',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_case_studies_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_summary" varchar,
  	"version_cover_image_id" integer,
  	"version_client_id" integer,
  	"version_location" varchar,
  	"version_start_date" timestamp(3) with time zone,
  	"version_end_date" timestamp(3) with time zone,
  	"version_project_type_id" integer,
  	"version_objective" jsonb,
  	"version_solution" jsonb,
  	"version_execution" jsonb,
  	"version_meta_title" varchar,
  	"version_meta_description" varchar,
  	"version_meta_image_id" integer,
  	"version_meta_noindex" boolean,
  	"version_meta_nofollow" boolean,
  	"version_meta_canonical_override" varchar,
  	"version_meta_og_title" varchar,
  	"version_meta_og_description" varchar,
  	"version_slug" varchar,
  	"version_path" varchar,
  	"version_path_key" varchar,
  	"version_published_at" timestamp(3) with time zone,
  	"version_created_by_id" integer,
  	"version_source_source_url" varchar,
  	"version_source_source_key" varchar,
  	"version_source_source_hash" varchar,
  	"version_source_import_checksum" varchar,
  	"version_source_imported_at" timestamp(3) with time zone,
  	"version_source_editorial_status" "enum__case_studies_v_version_source_editorial_status" DEFAULT 'migrated',
  	"version_source_review_notes" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__case_studies_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "_case_studies_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"services_id" integer,
  	"posts_id" integer,
  	"case_studies_id" integer,
  	"clients_id" integer,
  	"testimonials_id" integer,
  	"team_id" integer
  );
  
  CREATE TABLE "categories" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"key" varchar NOT NULL,
  	"type" "enum_categories_type" DEFAULT 'blog' NOT NULL,
  	"description" varchar,
  	"order" numeric DEFAULT 100,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "media" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"alt" varchar,
  	"decorative" boolean,
  	"caption" varchar,
  	"credit" varchar,
  	"rights" "enum_media_rights" DEFAULT 'unverified',
  	"rights_notes" varchar,
  	"source_url" varchar,
  	"sha256" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"url" varchar,
  	"thumbnail_u_r_l" varchar,
  	"filename" varchar,
  	"mime_type" varchar,
  	"filesize" numeric,
  	"width" numeric,
  	"height" numeric,
  	"focal_x" numeric,
  	"focal_y" numeric,
  	"sizes_thumbnail_url" varchar,
  	"sizes_thumbnail_width" numeric,
  	"sizes_thumbnail_height" numeric,
  	"sizes_thumbnail_mime_type" varchar,
  	"sizes_thumbnail_filesize" numeric,
  	"sizes_thumbnail_filename" varchar,
  	"sizes_card_url" varchar,
  	"sizes_card_width" numeric,
  	"sizes_card_height" numeric,
  	"sizes_card_mime_type" varchar,
  	"sizes_card_filesize" numeric,
  	"sizes_card_filename" varchar,
  	"sizes_feature_url" varchar,
  	"sizes_feature_width" numeric,
  	"sizes_feature_height" numeric,
  	"sizes_feature_mime_type" varchar,
  	"sizes_feature_filesize" numeric,
  	"sizes_feature_filename" varchar,
  	"sizes_hero_url" varchar,
  	"sizes_hero_width" numeric,
  	"sizes_hero_height" numeric,
  	"sizes_hero_mime_type" varchar,
  	"sizes_hero_filesize" numeric,
  	"sizes_hero_filename" varchar
  );
  
  CREATE TABLE "clients" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"logo_id" integer,
  	"website" varchar,
  	"industry_id" integer,
  	"approval_status" "enum_clients_approval_status" DEFAULT 'pending' NOT NULL,
  	"usage_notes" varchar,
  	"featured" boolean DEFAULT false,
  	"order" numeric DEFAULT 100,
  	"source_source_url" varchar,
  	"source_source_key" varchar,
  	"source_source_hash" varchar,
  	"source_import_checksum" varchar,
  	"source_imported_at" timestamp(3) with time zone,
  	"source_editorial_status" "enum_clients_source_editorial_status" DEFAULT 'migrated',
  	"source_review_notes" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "testimonials" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"quote" varchar NOT NULL,
  	"attribution_name" varchar NOT NULL,
  	"company" varchar,
  	"role" varchar,
  	"client_id" integer,
  	"related_service_id" integer,
  	"evidence" varchar,
  	"approval_status" "enum_testimonials_approval_status" DEFAULT 'pending' NOT NULL,
  	"order" numeric DEFAULT 100,
  	"source_source_url" varchar,
  	"source_source_key" varchar,
  	"source_source_hash" varchar,
  	"source_import_checksum" varchar,
  	"source_imported_at" timestamp(3) with time zone,
  	"source_editorial_status" "enum_testimonials_source_editorial_status" DEFAULT 'migrated',
  	"source_review_notes" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "team_social_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"platform" "enum_team_social_links_platform",
  	"url" varchar NOT NULL
  );
  
  CREATE TABLE "team" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"position" varchar,
  	"bio" jsonb,
  	"headshot_id" integer,
  	"approval_status" "enum_team_approval_status" DEFAULT 'pending' NOT NULL,
  	"order" numeric DEFAULT 100,
  	"source_source_url" varchar,
  	"source_source_key" varchar,
  	"source_source_hash" varchar,
  	"source_import_checksum" varchar,
  	"source_imported_at" timestamp(3) with time zone,
  	"source_editorial_status" "enum_team_source_editorial_status" DEFAULT 'migrated',
  	"source_review_notes" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "forms_fields_options" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar
  );
  
  CREATE TABLE "forms_fields" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" "enum_forms_fields_name" NOT NULL,
  	"label" varchar NOT NULL,
  	"required" boolean,
  	"width" "enum_forms_fields_width" DEFAULT 'full',
  	"placeholder" varchar
  );
  
  CREATE TABLE "forms_routing_email_recipients" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"email" varchar NOT NULL
  );
  
  CREATE TABLE "forms" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"key" varchar NOT NULL,
  	"submit_label" varchar DEFAULT 'Send enquiry',
  	"confirmation_message" jsonb NOT NULL,
  	"consent_text" varchar,
  	"consent_version" varchar DEFAULT 'v1',
  	"routing_webhook_enabled" boolean,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "forms_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"services_id" integer
  );
  
  CREATE TABLE "form_submissions" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"lead_id" varchar NOT NULL,
  	"dedupe_key" varchar NOT NULL,
  	"status" "enum_form_submissions_status" DEFAULT 'new',
  	"delivery_state" "enum_form_submissions_delivery_state" DEFAULT 'pending',
  	"internal_notes" varchar,
  	"form_id" integer,
  	"name" varchar,
  	"company" varchar,
  	"email" varchar,
  	"phone" varchar,
  	"service_label" varchar,
  	"service_id" integer,
  	"budget" varchar,
  	"timeline" varchar,
  	"message" varchar,
  	"consent_given" boolean,
  	"consent_version" varchar,
  	"consent_at" timestamp(3) with time zone,
  	"source_path" varchar,
  	"referrer" varchar,
  	"cta_location" varchar,
  	"utm_source" varchar,
  	"utm_medium" varchar,
  	"utm_campaign" varchar,
  	"utm_term" varchar,
  	"utm_content" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "delivery_jobs" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"submission_id" integer NOT NULL,
  	"channel" "enum_delivery_jobs_channel" NOT NULL,
  	"status" "enum_delivery_jobs_status" DEFAULT 'pending',
  	"attempts" numeric DEFAULT 0,
  	"next_attempt_at" timestamp(3) with time zone,
  	"last_error" varchar,
  	"delivered_at" timestamp(3) with time zone,
  	"dedupe_key" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "redirects" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"from" varchar NOT NULL,
  	"from_key" varchar,
  	"to_type" "enum_redirects_to_type" DEFAULT 'reference',
  	"to_path" varchar,
  	"reason" "enum_redirects_reason" DEFAULT 'manual',
  	"active" boolean DEFAULT true,
  	"notes" varchar,
  	"last_checked_at" timestamp(3) with time zone,
  	"last_check_result" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "redirects_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"services_id" integer,
  	"posts_id" integer,
  	"case_studies_id" integer
  );
  
  CREATE TABLE "route_registry" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"path" varchar NOT NULL,
  	"normalized_key" varchar NOT NULL,
  	"owner_collection" varchar NOT NULL,
  	"owner_id" varchar NOT NULL,
  	"title" varchar,
  	"published" boolean DEFAULT false,
  	"noindex" boolean DEFAULT false,
  	"last_modified" timestamp(3) with time zone,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "route_registry_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"services_id" integer,
  	"posts_id" integer,
  	"case_studies_id" integer
  );
  
  CREATE TABLE "migration_records" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"source_key" varchar NOT NULL,
  	"source_url" varchar,
  	"content_type" varchar,
  	"destination_collection" varchar,
  	"destination_id" varchar,
  	"destination_path" varchar,
  	"status" "enum_migration_records_status",
  	"source_hash" varchar,
  	"import_checksum" varchar,
  	"editorial_flags" jsonb,
  	"decision" varchar,
  	"error" varchar,
  	"last_run_at" timestamp(3) with time zone,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "users_roles" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum_users_roles",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "users_sessions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"created_at" timestamp(3) with time zone,
  	"expires_at" timestamp(3) with time zone NOT NULL
  );
  
  CREATE TABLE "users" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"active" boolean DEFAULT true,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"email" varchar NOT NULL,
  	"reset_password_token" varchar,
  	"reset_password_expiration" timestamp(3) with time zone,
  	"salt" varchar,
  	"hash" varchar,
  	"reset_password_requested_at" timestamp(3) with time zone,
  	"login_attempts" numeric DEFAULT 0,
  	"lock_until" timestamp(3) with time zone
  );
  
  CREATE TABLE "payload_kv" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar NOT NULL,
  	"data" jsonb NOT NULL
  );
  
  CREATE TABLE "payload_jobs_log" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"executed_at" timestamp(3) with time zone NOT NULL,
  	"completed_at" timestamp(3) with time zone NOT NULL,
  	"task_slug" "enum_payload_jobs_log_task_slug" NOT NULL,
  	"task_i_d" varchar NOT NULL,
  	"input" jsonb,
  	"output" jsonb,
  	"state" "enum_payload_jobs_log_state" NOT NULL,
  	"error" jsonb
  );
  
  CREATE TABLE "payload_jobs" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"input" jsonb,
  	"completed_at" timestamp(3) with time zone,
  	"total_tried" numeric DEFAULT 0,
  	"has_error" boolean DEFAULT false,
  	"error" jsonb,
  	"task_slug" "enum_payload_jobs_task_slug",
  	"queue" varchar DEFAULT 'default',
  	"wait_until" timestamp(3) with time zone,
  	"processing" boolean DEFAULT false,
  	"meta" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"global_slug" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"services_id" integer,
  	"service_groups_id" integer,
  	"posts_id" integer,
  	"case_studies_id" integer,
  	"categories_id" integer,
  	"media_id" integer,
  	"clients_id" integer,
  	"testimonials_id" integer,
  	"team_id" integer,
  	"forms_id" integer,
  	"form_submissions_id" integer,
  	"delivery_jobs_id" integer,
  	"redirects_id" integer,
  	"route_registry_id" integer,
  	"migration_records_id" integer,
  	"users_id" integer
  );
  
  CREATE TABLE "payload_preferences" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar,
  	"value" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_preferences_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer
  );
  
  CREATE TABLE "payload_migrations" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"batch" numeric,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "header_nav_items_groups_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_header_nav_items_groups_links_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar
  );
  
  CREATE TABLE "header_nav_items_groups" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"heading_link_type" "enum_header_nav_items_groups_heading_link_type" DEFAULT 'reference',
  	"heading_link_new_tab" boolean,
  	"heading_link_url" varchar,
  	"heading_link_label" varchar
  );
  
  CREATE TABLE "header_nav_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"kind" "enum_header_nav_items_kind" DEFAULT 'link',
  	"link_type" "enum_header_nav_items_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar
  );
  
  CREATE TABLE "header" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"quote_cta_type" "enum_header_quote_cta_type" DEFAULT 'reference',
  	"quote_cta_new_tab" boolean,
  	"quote_cta_url" varchar,
  	"quote_cta_label" varchar,
  	"show_contact_shortcuts" boolean DEFAULT true,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "header_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"services_id" integer,
  	"posts_id" integer,
  	"case_studies_id" integer
  );
  
  CREATE TABLE "footer_columns_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_footer_columns_links_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar NOT NULL
  );
  
  CREATE TABLE "footer_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar NOT NULL
  );
  
  CREATE TABLE "footer_legal_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_footer_legal_links_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar NOT NULL
  );
  
  CREATE TABLE "footer" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"headline" varchar,
  	"tagline" varchar,
  	"copyright" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "footer_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"services_id" integer,
  	"posts_id" integer,
  	"case_studies_id" integer
  );
  
  CREATE TABLE "site_settings_hours" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"value" varchar NOT NULL
  );
  
  CREATE TABLE "site_settings_markets_served" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL
  );
  
  CREATE TABLE "site_settings_social_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"platform" "enum_site_settings_social_links_platform" NOT NULL,
  	"url" varchar NOT NULL
  );
  
  CREATE TABLE "site_settings" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"site_name" varchar NOT NULL,
  	"legal_name" varchar,
  	"tagline" varchar,
  	"description" varchar,
  	"logo_id" integer,
  	"logo_on_dark_id" integer,
  	"founding_year" numeric,
  	"phone" varchar,
  	"phone_display" varchar,
  	"whatsapp" varchar,
  	"whatsapp_message" varchar,
  	"email" varchar,
  	"address_street" varchar,
  	"address_locality" varchar,
  	"address_region" varchar,
  	"address_postal_code" varchar,
  	"address_country" varchar DEFAULT 'IN',
  	"address_map_query" varchar,
  	"corporate_profile_id" integer,
  	"schema_type" "enum_site_settings_schema_type" DEFAULT 'Organization',
  	"verification_notes" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "seo_settings" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title_suffix" varchar DEFAULT ' | AD Vantage',
  	"default_title" varchar,
  	"default_description" varchar,
  	"default_og_image_id" integer,
  	"allow_indexing" boolean DEFAULT false,
  	"analytics_mode" "enum_seo_settings_analytics_mode" DEFAULT 'none',
  	"gtm_id" varchar,
  	"ga4_id" varchar,
  	"require_consent" boolean DEFAULT true,
  	"google_site_verification" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "payload_jobs_stats" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"stats" jsonb,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  ALTER TABLE "pages_blocks_hero" ADD CONSTRAINT "pages_blocks_hero_media_id_media_id_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_hero" ADD CONSTRAINT "pages_blocks_hero_video_id_media_id_fk" FOREIGN KEY ("video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_hero" ADD CONSTRAINT "pages_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_rich_text" ADD CONSTRAINT "pages_blocks_rich_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_text_image" ADD CONSTRAINT "pages_blocks_text_image_media_id_media_id_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_text_image" ADD CONSTRAINT "pages_blocks_text_image_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_feature_list_items" ADD CONSTRAINT "pages_blocks_feature_list_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_feature_list_items" ADD CONSTRAINT "pages_blocks_feature_list_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_feature_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_feature_list" ADD CONSTRAINT "pages_blocks_feature_list_side_image_id_media_id_fk" FOREIGN KEY ("side_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_feature_list" ADD CONSTRAINT "pages_blocks_feature_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_service_cards" ADD CONSTRAINT "pages_blocks_service_cards_group_id_service_groups_id_fk" FOREIGN KEY ("group_id") REFERENCES "public"."service_groups"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_service_cards" ADD CONSTRAINT "pages_blocks_service_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_portfolio_grid" ADD CONSTRAINT "pages_blocks_portfolio_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_gallery_images" ADD CONSTRAINT "pages_blocks_gallery_images_media_id_media_id_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_gallery_images" ADD CONSTRAINT "pages_blocks_gallery_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_gallery"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_gallery" ADD CONSTRAINT "pages_blocks_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_logo_cloud" ADD CONSTRAINT "pages_blocks_logo_cloud_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_testimonials" ADD CONSTRAINT "pages_blocks_testimonials_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_stats_items" ADD CONSTRAINT "pages_blocks_stats_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_stats"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_stats" ADD CONSTRAINT "pages_blocks_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_process_steps" ADD CONSTRAINT "pages_blocks_process_steps_media_id_media_id_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_process_steps" ADD CONSTRAINT "pages_blocks_process_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_process"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_process" ADD CONSTRAINT "pages_blocks_process_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_faq_items" ADD CONSTRAINT "pages_blocks_faq_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_faq" ADD CONSTRAINT "pages_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_video_embed" ADD CONSTRAINT "pages_blocks_video_embed_video_id_media_id_fk" FOREIGN KEY ("video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_video_embed" ADD CONSTRAINT "pages_blocks_video_embed_poster_id_media_id_fk" FOREIGN KEY ("poster_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_video_embed" ADD CONSTRAINT "pages_blocks_video_embed_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_article_feed" ADD CONSTRAINT "pages_blocks_article_feed_category_id_categories_id_fk" FOREIGN KEY ("category_id") REFERENCES "public"."categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_article_feed" ADD CONSTRAINT "pages_blocks_article_feed_service_id_services_id_fk" FOREIGN KEY ("service_id") REFERENCES "public"."services"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_article_feed" ADD CONSTRAINT "pages_blocks_article_feed_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_enquiry_form" ADD CONSTRAINT "pages_blocks_enquiry_form_form_id_forms_id_fk" FOREIGN KEY ("form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_enquiry_form" ADD CONSTRAINT "pages_blocks_enquiry_form_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_contact_details" ADD CONSTRAINT "pages_blocks_contact_details_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_cta_buttons" ADD CONSTRAINT "pages_blocks_cta_buttons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_cta"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_cta" ADD CONSTRAINT "pages_blocks_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_team_grid" ADD CONSTRAINT "pages_blocks_team_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_comparison_table_columns" ADD CONSTRAINT "pages_blocks_comparison_table_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_comparison_table"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_comparison_table_rows_cells" ADD CONSTRAINT "pages_blocks_comparison_table_rows_cells_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_comparison_table_rows"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_comparison_table_rows" ADD CONSTRAINT "pages_blocks_comparison_table_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_comparison_table"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_comparison_table" ADD CONSTRAINT "pages_blocks_comparison_table_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_download_card" ADD CONSTRAINT "pages_blocks_download_card_file_id_media_id_fk" FOREIGN KEY ("file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_download_card" ADD CONSTRAINT "pages_blocks_download_card_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_related_content" ADD CONSTRAINT "pages_blocks_related_content_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_image_quote" ADD CONSTRAINT "pages_blocks_image_quote_media_id_media_id_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_image_quote" ADD CONSTRAINT "pages_blocks_image_quote_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_campaign_details_formats" ADD CONSTRAINT "pages_blocks_campaign_details_formats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_campaign_details"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_campaign_details_deliverables" ADD CONSTRAINT "pages_blocks_campaign_details_deliverables_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_campaign_details"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_campaign_details" ADD CONSTRAINT "pages_blocks_campaign_details_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_divider" ADD CONSTRAINT "pages_blocks_divider_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages" ADD CONSTRAINT "pages_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages" ADD CONSTRAINT "pages_parent_id_pages_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages" ADD CONSTRAINT "pages_created_by_id_users_id_fk" FOREIGN KEY ("created_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_case_studies_fk" FOREIGN KEY ("case_studies_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_clients_fk" FOREIGN KEY ("clients_id") REFERENCES "public"."clients"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_testimonials_fk" FOREIGN KEY ("testimonials_id") REFERENCES "public"."testimonials"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_team_fk" FOREIGN KEY ("team_id") REFERENCES "public"."team"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_hero" ADD CONSTRAINT "_pages_v_blocks_hero_media_id_media_id_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_hero" ADD CONSTRAINT "_pages_v_blocks_hero_video_id_media_id_fk" FOREIGN KEY ("video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_hero" ADD CONSTRAINT "_pages_v_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_rich_text" ADD CONSTRAINT "_pages_v_blocks_rich_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_text_image" ADD CONSTRAINT "_pages_v_blocks_text_image_media_id_media_id_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_text_image" ADD CONSTRAINT "_pages_v_blocks_text_image_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_feature_list_items" ADD CONSTRAINT "_pages_v_blocks_feature_list_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_feature_list_items" ADD CONSTRAINT "_pages_v_blocks_feature_list_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_feature_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_feature_list" ADD CONSTRAINT "_pages_v_blocks_feature_list_side_image_id_media_id_fk" FOREIGN KEY ("side_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_feature_list" ADD CONSTRAINT "_pages_v_blocks_feature_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_service_cards" ADD CONSTRAINT "_pages_v_blocks_service_cards_group_id_service_groups_id_fk" FOREIGN KEY ("group_id") REFERENCES "public"."service_groups"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_service_cards" ADD CONSTRAINT "_pages_v_blocks_service_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_portfolio_grid" ADD CONSTRAINT "_pages_v_blocks_portfolio_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_gallery_images" ADD CONSTRAINT "_pages_v_blocks_gallery_images_media_id_media_id_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_gallery_images" ADD CONSTRAINT "_pages_v_blocks_gallery_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_gallery"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_gallery" ADD CONSTRAINT "_pages_v_blocks_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_logo_cloud" ADD CONSTRAINT "_pages_v_blocks_logo_cloud_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_testimonials" ADD CONSTRAINT "_pages_v_blocks_testimonials_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_stats_items" ADD CONSTRAINT "_pages_v_blocks_stats_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_stats"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_stats" ADD CONSTRAINT "_pages_v_blocks_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_process_steps" ADD CONSTRAINT "_pages_v_blocks_process_steps_media_id_media_id_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_process_steps" ADD CONSTRAINT "_pages_v_blocks_process_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_process"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_process" ADD CONSTRAINT "_pages_v_blocks_process_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_faq_items" ADD CONSTRAINT "_pages_v_blocks_faq_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_faq" ADD CONSTRAINT "_pages_v_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_video_embed" ADD CONSTRAINT "_pages_v_blocks_video_embed_video_id_media_id_fk" FOREIGN KEY ("video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_video_embed" ADD CONSTRAINT "_pages_v_blocks_video_embed_poster_id_media_id_fk" FOREIGN KEY ("poster_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_video_embed" ADD CONSTRAINT "_pages_v_blocks_video_embed_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_article_feed" ADD CONSTRAINT "_pages_v_blocks_article_feed_category_id_categories_id_fk" FOREIGN KEY ("category_id") REFERENCES "public"."categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_article_feed" ADD CONSTRAINT "_pages_v_blocks_article_feed_service_id_services_id_fk" FOREIGN KEY ("service_id") REFERENCES "public"."services"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_article_feed" ADD CONSTRAINT "_pages_v_blocks_article_feed_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_enquiry_form" ADD CONSTRAINT "_pages_v_blocks_enquiry_form_form_id_forms_id_fk" FOREIGN KEY ("form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_enquiry_form" ADD CONSTRAINT "_pages_v_blocks_enquiry_form_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_contact_details" ADD CONSTRAINT "_pages_v_blocks_contact_details_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_cta_buttons" ADD CONSTRAINT "_pages_v_blocks_cta_buttons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_cta"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_cta" ADD CONSTRAINT "_pages_v_blocks_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_team_grid" ADD CONSTRAINT "_pages_v_blocks_team_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_comparison_table_columns" ADD CONSTRAINT "_pages_v_blocks_comparison_table_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_comparison_table"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_comparison_table_rows_cells" ADD CONSTRAINT "_pages_v_blocks_comparison_table_rows_cells_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_comparison_table_rows"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_comparison_table_rows" ADD CONSTRAINT "_pages_v_blocks_comparison_table_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_comparison_table"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_comparison_table" ADD CONSTRAINT "_pages_v_blocks_comparison_table_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_download_card" ADD CONSTRAINT "_pages_v_blocks_download_card_file_id_media_id_fk" FOREIGN KEY ("file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_download_card" ADD CONSTRAINT "_pages_v_blocks_download_card_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_related_content" ADD CONSTRAINT "_pages_v_blocks_related_content_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_image_quote" ADD CONSTRAINT "_pages_v_blocks_image_quote_media_id_media_id_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_image_quote" ADD CONSTRAINT "_pages_v_blocks_image_quote_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_campaign_details_formats" ADD CONSTRAINT "_pages_v_blocks_campaign_details_formats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_campaign_details"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_campaign_details_deliverables" ADD CONSTRAINT "_pages_v_blocks_campaign_details_deliverables_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_campaign_details"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_campaign_details" ADD CONSTRAINT "_pages_v_blocks_campaign_details_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_divider" ADD CONSTRAINT "_pages_v_blocks_divider_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v" ADD CONSTRAINT "_pages_v_parent_id_pages_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v" ADD CONSTRAINT "_pages_v_version_meta_image_id_media_id_fk" FOREIGN KEY ("version_meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v" ADD CONSTRAINT "_pages_v_version_parent_id_pages_id_fk" FOREIGN KEY ("version_parent_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v" ADD CONSTRAINT "_pages_v_version_created_by_id_users_id_fk" FOREIGN KEY ("version_created_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_case_studies_fk" FOREIGN KEY ("case_studies_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_clients_fk" FOREIGN KEY ("clients_id") REFERENCES "public"."clients"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_testimonials_fk" FOREIGN KEY ("testimonials_id") REFERENCES "public"."testimonials"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_team_fk" FOREIGN KEY ("team_id") REFERENCES "public"."team"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_formats" ADD CONSTRAINT "services_formats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_deliverables" ADD CONSTRAINT "services_deliverables_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_hero" ADD CONSTRAINT "services_blocks_hero_media_id_media_id_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "services_blocks_hero" ADD CONSTRAINT "services_blocks_hero_video_id_media_id_fk" FOREIGN KEY ("video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "services_blocks_hero" ADD CONSTRAINT "services_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_rich_text" ADD CONSTRAINT "services_blocks_rich_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_text_image" ADD CONSTRAINT "services_blocks_text_image_media_id_media_id_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "services_blocks_text_image" ADD CONSTRAINT "services_blocks_text_image_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_feature_list_items" ADD CONSTRAINT "services_blocks_feature_list_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "services_blocks_feature_list_items" ADD CONSTRAINT "services_blocks_feature_list_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_blocks_feature_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_feature_list" ADD CONSTRAINT "services_blocks_feature_list_side_image_id_media_id_fk" FOREIGN KEY ("side_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "services_blocks_feature_list" ADD CONSTRAINT "services_blocks_feature_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_service_cards" ADD CONSTRAINT "services_blocks_service_cards_group_id_service_groups_id_fk" FOREIGN KEY ("group_id") REFERENCES "public"."service_groups"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "services_blocks_service_cards" ADD CONSTRAINT "services_blocks_service_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_portfolio_grid" ADD CONSTRAINT "services_blocks_portfolio_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_gallery_images" ADD CONSTRAINT "services_blocks_gallery_images_media_id_media_id_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "services_blocks_gallery_images" ADD CONSTRAINT "services_blocks_gallery_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_blocks_gallery"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_gallery" ADD CONSTRAINT "services_blocks_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_logo_cloud" ADD CONSTRAINT "services_blocks_logo_cloud_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_testimonials" ADD CONSTRAINT "services_blocks_testimonials_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_stats_items" ADD CONSTRAINT "services_blocks_stats_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_blocks_stats"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_stats" ADD CONSTRAINT "services_blocks_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_process_steps" ADD CONSTRAINT "services_blocks_process_steps_media_id_media_id_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "services_blocks_process_steps" ADD CONSTRAINT "services_blocks_process_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_blocks_process"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_process" ADD CONSTRAINT "services_blocks_process_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_faq_items" ADD CONSTRAINT "services_blocks_faq_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_blocks_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_faq" ADD CONSTRAINT "services_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_video_embed" ADD CONSTRAINT "services_blocks_video_embed_video_id_media_id_fk" FOREIGN KEY ("video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "services_blocks_video_embed" ADD CONSTRAINT "services_blocks_video_embed_poster_id_media_id_fk" FOREIGN KEY ("poster_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "services_blocks_video_embed" ADD CONSTRAINT "services_blocks_video_embed_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_article_feed" ADD CONSTRAINT "services_blocks_article_feed_category_id_categories_id_fk" FOREIGN KEY ("category_id") REFERENCES "public"."categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "services_blocks_article_feed" ADD CONSTRAINT "services_blocks_article_feed_service_id_services_id_fk" FOREIGN KEY ("service_id") REFERENCES "public"."services"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "services_blocks_article_feed" ADD CONSTRAINT "services_blocks_article_feed_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_enquiry_form" ADD CONSTRAINT "services_blocks_enquiry_form_form_id_forms_id_fk" FOREIGN KEY ("form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "services_blocks_enquiry_form" ADD CONSTRAINT "services_blocks_enquiry_form_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_contact_details" ADD CONSTRAINT "services_blocks_contact_details_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_cta_buttons" ADD CONSTRAINT "services_blocks_cta_buttons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_blocks_cta"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_cta" ADD CONSTRAINT "services_blocks_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_team_grid" ADD CONSTRAINT "services_blocks_team_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_comparison_table_columns" ADD CONSTRAINT "services_blocks_comparison_table_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_blocks_comparison_table"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_comparison_table_rows_cells" ADD CONSTRAINT "services_blocks_comparison_table_rows_cells_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_blocks_comparison_table_rows"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_comparison_table_rows" ADD CONSTRAINT "services_blocks_comparison_table_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_blocks_comparison_table"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_comparison_table" ADD CONSTRAINT "services_blocks_comparison_table_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_download_card" ADD CONSTRAINT "services_blocks_download_card_file_id_media_id_fk" FOREIGN KEY ("file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "services_blocks_download_card" ADD CONSTRAINT "services_blocks_download_card_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_related_content" ADD CONSTRAINT "services_blocks_related_content_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_image_quote" ADD CONSTRAINT "services_blocks_image_quote_media_id_media_id_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "services_blocks_image_quote" ADD CONSTRAINT "services_blocks_image_quote_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_campaign_details_formats" ADD CONSTRAINT "services_blocks_campaign_details_formats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_blocks_campaign_details"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_campaign_details_deliverables" ADD CONSTRAINT "services_blocks_campaign_details_deliverables_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_blocks_campaign_details"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_campaign_details" ADD CONSTRAINT "services_blocks_campaign_details_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_divider" ADD CONSTRAINT "services_blocks_divider_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services" ADD CONSTRAINT "services_cover_image_id_media_id_fk" FOREIGN KEY ("cover_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "services" ADD CONSTRAINT "services_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "services" ADD CONSTRAINT "services_group_id_service_groups_id_fk" FOREIGN KEY ("group_id") REFERENCES "public"."service_groups"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "services" ADD CONSTRAINT "services_created_by_id_users_id_fk" FOREIGN KEY ("created_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "services_rels" ADD CONSTRAINT "services_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_rels" ADD CONSTRAINT "services_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_rels" ADD CONSTRAINT "services_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_rels" ADD CONSTRAINT "services_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_rels" ADD CONSTRAINT "services_rels_case_studies_fk" FOREIGN KEY ("case_studies_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_rels" ADD CONSTRAINT "services_rels_clients_fk" FOREIGN KEY ("clients_id") REFERENCES "public"."clients"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_rels" ADD CONSTRAINT "services_rels_testimonials_fk" FOREIGN KEY ("testimonials_id") REFERENCES "public"."testimonials"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_rels" ADD CONSTRAINT "services_rels_team_fk" FOREIGN KEY ("team_id") REFERENCES "public"."team"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_version_formats" ADD CONSTRAINT "_services_v_version_formats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_version_deliverables" ADD CONSTRAINT "_services_v_version_deliverables_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_hero" ADD CONSTRAINT "_services_v_blocks_hero_media_id_media_id_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_hero" ADD CONSTRAINT "_services_v_blocks_hero_video_id_media_id_fk" FOREIGN KEY ("video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_hero" ADD CONSTRAINT "_services_v_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_rich_text" ADD CONSTRAINT "_services_v_blocks_rich_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_text_image" ADD CONSTRAINT "_services_v_blocks_text_image_media_id_media_id_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_text_image" ADD CONSTRAINT "_services_v_blocks_text_image_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_feature_list_items" ADD CONSTRAINT "_services_v_blocks_feature_list_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_feature_list_items" ADD CONSTRAINT "_services_v_blocks_feature_list_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v_blocks_feature_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_feature_list" ADD CONSTRAINT "_services_v_blocks_feature_list_side_image_id_media_id_fk" FOREIGN KEY ("side_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_feature_list" ADD CONSTRAINT "_services_v_blocks_feature_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_service_cards" ADD CONSTRAINT "_services_v_blocks_service_cards_group_id_service_groups_id_fk" FOREIGN KEY ("group_id") REFERENCES "public"."service_groups"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_service_cards" ADD CONSTRAINT "_services_v_blocks_service_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_portfolio_grid" ADD CONSTRAINT "_services_v_blocks_portfolio_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_gallery_images" ADD CONSTRAINT "_services_v_blocks_gallery_images_media_id_media_id_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_gallery_images" ADD CONSTRAINT "_services_v_blocks_gallery_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v_blocks_gallery"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_gallery" ADD CONSTRAINT "_services_v_blocks_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_logo_cloud" ADD CONSTRAINT "_services_v_blocks_logo_cloud_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_testimonials" ADD CONSTRAINT "_services_v_blocks_testimonials_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_stats_items" ADD CONSTRAINT "_services_v_blocks_stats_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v_blocks_stats"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_stats" ADD CONSTRAINT "_services_v_blocks_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_process_steps" ADD CONSTRAINT "_services_v_blocks_process_steps_media_id_media_id_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_process_steps" ADD CONSTRAINT "_services_v_blocks_process_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v_blocks_process"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_process" ADD CONSTRAINT "_services_v_blocks_process_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_faq_items" ADD CONSTRAINT "_services_v_blocks_faq_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v_blocks_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_faq" ADD CONSTRAINT "_services_v_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_video_embed" ADD CONSTRAINT "_services_v_blocks_video_embed_video_id_media_id_fk" FOREIGN KEY ("video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_video_embed" ADD CONSTRAINT "_services_v_blocks_video_embed_poster_id_media_id_fk" FOREIGN KEY ("poster_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_video_embed" ADD CONSTRAINT "_services_v_blocks_video_embed_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_article_feed" ADD CONSTRAINT "_services_v_blocks_article_feed_category_id_categories_id_fk" FOREIGN KEY ("category_id") REFERENCES "public"."categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_article_feed" ADD CONSTRAINT "_services_v_blocks_article_feed_service_id_services_id_fk" FOREIGN KEY ("service_id") REFERENCES "public"."services"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_article_feed" ADD CONSTRAINT "_services_v_blocks_article_feed_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_enquiry_form" ADD CONSTRAINT "_services_v_blocks_enquiry_form_form_id_forms_id_fk" FOREIGN KEY ("form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_enquiry_form" ADD CONSTRAINT "_services_v_blocks_enquiry_form_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_contact_details" ADD CONSTRAINT "_services_v_blocks_contact_details_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_cta_buttons" ADD CONSTRAINT "_services_v_blocks_cta_buttons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v_blocks_cta"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_cta" ADD CONSTRAINT "_services_v_blocks_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_team_grid" ADD CONSTRAINT "_services_v_blocks_team_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_comparison_table_columns" ADD CONSTRAINT "_services_v_blocks_comparison_table_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v_blocks_comparison_table"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_comparison_table_rows_cells" ADD CONSTRAINT "_services_v_blocks_comparison_table_rows_cells_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v_blocks_comparison_table_rows"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_comparison_table_rows" ADD CONSTRAINT "_services_v_blocks_comparison_table_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v_blocks_comparison_table"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_comparison_table" ADD CONSTRAINT "_services_v_blocks_comparison_table_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_download_card" ADD CONSTRAINT "_services_v_blocks_download_card_file_id_media_id_fk" FOREIGN KEY ("file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_download_card" ADD CONSTRAINT "_services_v_blocks_download_card_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_related_content" ADD CONSTRAINT "_services_v_blocks_related_content_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_image_quote" ADD CONSTRAINT "_services_v_blocks_image_quote_media_id_media_id_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_image_quote" ADD CONSTRAINT "_services_v_blocks_image_quote_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_campaign_details_formats" ADD CONSTRAINT "_services_v_blocks_campaign_details_formats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v_blocks_campaign_details"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_campaign_details_deliverables" ADD CONSTRAINT "_services_v_blocks_campaign_details_deliverables_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v_blocks_campaign_details"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_campaign_details" ADD CONSTRAINT "_services_v_blocks_campaign_details_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_divider" ADD CONSTRAINT "_services_v_blocks_divider_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v" ADD CONSTRAINT "_services_v_parent_id_services_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."services"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_services_v" ADD CONSTRAINT "_services_v_version_cover_image_id_media_id_fk" FOREIGN KEY ("version_cover_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_services_v" ADD CONSTRAINT "_services_v_version_meta_image_id_media_id_fk" FOREIGN KEY ("version_meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_services_v" ADD CONSTRAINT "_services_v_version_group_id_service_groups_id_fk" FOREIGN KEY ("version_group_id") REFERENCES "public"."service_groups"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_services_v" ADD CONSTRAINT "_services_v_version_created_by_id_users_id_fk" FOREIGN KEY ("version_created_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_services_v_rels" ADD CONSTRAINT "_services_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_rels" ADD CONSTRAINT "_services_v_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_rels" ADD CONSTRAINT "_services_v_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_rels" ADD CONSTRAINT "_services_v_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_rels" ADD CONSTRAINT "_services_v_rels_case_studies_fk" FOREIGN KEY ("case_studies_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_rels" ADD CONSTRAINT "_services_v_rels_clients_fk" FOREIGN KEY ("clients_id") REFERENCES "public"."clients"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_rels" ADD CONSTRAINT "_services_v_rels_testimonials_fk" FOREIGN KEY ("testimonials_id") REFERENCES "public"."testimonials"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_rels" ADD CONSTRAINT "_services_v_rels_team_fk" FOREIGN KEY ("team_id") REFERENCES "public"."team"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "service_groups" ADD CONSTRAINT "service_groups_parent_id_service_groups_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."service_groups"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "service_groups" ADD CONSTRAINT "service_groups_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "service_groups_rels" ADD CONSTRAINT "service_groups_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."service_groups"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "service_groups_rels" ADD CONSTRAINT "service_groups_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "service_groups_rels" ADD CONSTRAINT "service_groups_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_hero" ADD CONSTRAINT "posts_blocks_hero_media_id_media_id_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts_blocks_hero" ADD CONSTRAINT "posts_blocks_hero_video_id_media_id_fk" FOREIGN KEY ("video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts_blocks_hero" ADD CONSTRAINT "posts_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_rich_text" ADD CONSTRAINT "posts_blocks_rich_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_text_image" ADD CONSTRAINT "posts_blocks_text_image_media_id_media_id_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts_blocks_text_image" ADD CONSTRAINT "posts_blocks_text_image_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_feature_list_items" ADD CONSTRAINT "posts_blocks_feature_list_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts_blocks_feature_list_items" ADD CONSTRAINT "posts_blocks_feature_list_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_feature_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_feature_list" ADD CONSTRAINT "posts_blocks_feature_list_side_image_id_media_id_fk" FOREIGN KEY ("side_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts_blocks_feature_list" ADD CONSTRAINT "posts_blocks_feature_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_service_cards" ADD CONSTRAINT "posts_blocks_service_cards_group_id_service_groups_id_fk" FOREIGN KEY ("group_id") REFERENCES "public"."service_groups"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts_blocks_service_cards" ADD CONSTRAINT "posts_blocks_service_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_portfolio_grid" ADD CONSTRAINT "posts_blocks_portfolio_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_gallery_images" ADD CONSTRAINT "posts_blocks_gallery_images_media_id_media_id_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts_blocks_gallery_images" ADD CONSTRAINT "posts_blocks_gallery_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_gallery"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_gallery" ADD CONSTRAINT "posts_blocks_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_logo_cloud" ADD CONSTRAINT "posts_blocks_logo_cloud_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_testimonials" ADD CONSTRAINT "posts_blocks_testimonials_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_stats_items" ADD CONSTRAINT "posts_blocks_stats_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_stats"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_stats" ADD CONSTRAINT "posts_blocks_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_process_steps" ADD CONSTRAINT "posts_blocks_process_steps_media_id_media_id_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts_blocks_process_steps" ADD CONSTRAINT "posts_blocks_process_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_process"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_process" ADD CONSTRAINT "posts_blocks_process_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_faq_items" ADD CONSTRAINT "posts_blocks_faq_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_faq" ADD CONSTRAINT "posts_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_video_embed" ADD CONSTRAINT "posts_blocks_video_embed_video_id_media_id_fk" FOREIGN KEY ("video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts_blocks_video_embed" ADD CONSTRAINT "posts_blocks_video_embed_poster_id_media_id_fk" FOREIGN KEY ("poster_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts_blocks_video_embed" ADD CONSTRAINT "posts_blocks_video_embed_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_article_feed" ADD CONSTRAINT "posts_blocks_article_feed_category_id_categories_id_fk" FOREIGN KEY ("category_id") REFERENCES "public"."categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts_blocks_article_feed" ADD CONSTRAINT "posts_blocks_article_feed_service_id_services_id_fk" FOREIGN KEY ("service_id") REFERENCES "public"."services"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts_blocks_article_feed" ADD CONSTRAINT "posts_blocks_article_feed_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_enquiry_form" ADD CONSTRAINT "posts_blocks_enquiry_form_form_id_forms_id_fk" FOREIGN KEY ("form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts_blocks_enquiry_form" ADD CONSTRAINT "posts_blocks_enquiry_form_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_contact_details" ADD CONSTRAINT "posts_blocks_contact_details_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_cta_buttons" ADD CONSTRAINT "posts_blocks_cta_buttons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_cta"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_cta" ADD CONSTRAINT "posts_blocks_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_team_grid" ADD CONSTRAINT "posts_blocks_team_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_comparison_table_columns" ADD CONSTRAINT "posts_blocks_comparison_table_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_comparison_table"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_comparison_table_rows_cells" ADD CONSTRAINT "posts_blocks_comparison_table_rows_cells_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_comparison_table_rows"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_comparison_table_rows" ADD CONSTRAINT "posts_blocks_comparison_table_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_comparison_table"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_comparison_table" ADD CONSTRAINT "posts_blocks_comparison_table_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_download_card" ADD CONSTRAINT "posts_blocks_download_card_file_id_media_id_fk" FOREIGN KEY ("file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts_blocks_download_card" ADD CONSTRAINT "posts_blocks_download_card_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_related_content" ADD CONSTRAINT "posts_blocks_related_content_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_image_quote" ADD CONSTRAINT "posts_blocks_image_quote_media_id_media_id_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts_blocks_image_quote" ADD CONSTRAINT "posts_blocks_image_quote_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_campaign_details_formats" ADD CONSTRAINT "posts_blocks_campaign_details_formats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_campaign_details"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_campaign_details_deliverables" ADD CONSTRAINT "posts_blocks_campaign_details_deliverables_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_campaign_details"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_campaign_details" ADD CONSTRAINT "posts_blocks_campaign_details_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_divider" ADD CONSTRAINT "posts_blocks_divider_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts" ADD CONSTRAINT "posts_cover_image_id_media_id_fk" FOREIGN KEY ("cover_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts" ADD CONSTRAINT "posts_client_id_clients_id_fk" FOREIGN KEY ("client_id") REFERENCES "public"."clients"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts" ADD CONSTRAINT "posts_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts" ADD CONSTRAINT "posts_author_id_team_id_fk" FOREIGN KEY ("author_id") REFERENCES "public"."team"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts" ADD CONSTRAINT "posts_created_by_id_users_id_fk" FOREIGN KEY ("created_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts_rels" ADD CONSTRAINT "posts_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_rels" ADD CONSTRAINT "posts_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_rels" ADD CONSTRAINT "posts_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_rels" ADD CONSTRAINT "posts_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_rels" ADD CONSTRAINT "posts_rels_case_studies_fk" FOREIGN KEY ("case_studies_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_rels" ADD CONSTRAINT "posts_rels_clients_fk" FOREIGN KEY ("clients_id") REFERENCES "public"."clients"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_rels" ADD CONSTRAINT "posts_rels_testimonials_fk" FOREIGN KEY ("testimonials_id") REFERENCES "public"."testimonials"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_rels" ADD CONSTRAINT "posts_rels_team_fk" FOREIGN KEY ("team_id") REFERENCES "public"."team"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_rels" ADD CONSTRAINT "posts_rels_categories_fk" FOREIGN KEY ("categories_id") REFERENCES "public"."categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_hero" ADD CONSTRAINT "_posts_v_blocks_hero_media_id_media_id_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_hero" ADD CONSTRAINT "_posts_v_blocks_hero_video_id_media_id_fk" FOREIGN KEY ("video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_hero" ADD CONSTRAINT "_posts_v_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_rich_text" ADD CONSTRAINT "_posts_v_blocks_rich_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_text_image" ADD CONSTRAINT "_posts_v_blocks_text_image_media_id_media_id_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_text_image" ADD CONSTRAINT "_posts_v_blocks_text_image_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_feature_list_items" ADD CONSTRAINT "_posts_v_blocks_feature_list_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_feature_list_items" ADD CONSTRAINT "_posts_v_blocks_feature_list_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_feature_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_feature_list" ADD CONSTRAINT "_posts_v_blocks_feature_list_side_image_id_media_id_fk" FOREIGN KEY ("side_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_feature_list" ADD CONSTRAINT "_posts_v_blocks_feature_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_service_cards" ADD CONSTRAINT "_posts_v_blocks_service_cards_group_id_service_groups_id_fk" FOREIGN KEY ("group_id") REFERENCES "public"."service_groups"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_service_cards" ADD CONSTRAINT "_posts_v_blocks_service_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_portfolio_grid" ADD CONSTRAINT "_posts_v_blocks_portfolio_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_gallery_images" ADD CONSTRAINT "_posts_v_blocks_gallery_images_media_id_media_id_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_gallery_images" ADD CONSTRAINT "_posts_v_blocks_gallery_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_gallery"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_gallery" ADD CONSTRAINT "_posts_v_blocks_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_logo_cloud" ADD CONSTRAINT "_posts_v_blocks_logo_cloud_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_testimonials" ADD CONSTRAINT "_posts_v_blocks_testimonials_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_stats_items" ADD CONSTRAINT "_posts_v_blocks_stats_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_stats"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_stats" ADD CONSTRAINT "_posts_v_blocks_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_process_steps" ADD CONSTRAINT "_posts_v_blocks_process_steps_media_id_media_id_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_process_steps" ADD CONSTRAINT "_posts_v_blocks_process_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_process"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_process" ADD CONSTRAINT "_posts_v_blocks_process_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_faq_items" ADD CONSTRAINT "_posts_v_blocks_faq_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_faq" ADD CONSTRAINT "_posts_v_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_video_embed" ADD CONSTRAINT "_posts_v_blocks_video_embed_video_id_media_id_fk" FOREIGN KEY ("video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_video_embed" ADD CONSTRAINT "_posts_v_blocks_video_embed_poster_id_media_id_fk" FOREIGN KEY ("poster_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_video_embed" ADD CONSTRAINT "_posts_v_blocks_video_embed_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_article_feed" ADD CONSTRAINT "_posts_v_blocks_article_feed_category_id_categories_id_fk" FOREIGN KEY ("category_id") REFERENCES "public"."categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_article_feed" ADD CONSTRAINT "_posts_v_blocks_article_feed_service_id_services_id_fk" FOREIGN KEY ("service_id") REFERENCES "public"."services"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_article_feed" ADD CONSTRAINT "_posts_v_blocks_article_feed_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_enquiry_form" ADD CONSTRAINT "_posts_v_blocks_enquiry_form_form_id_forms_id_fk" FOREIGN KEY ("form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_enquiry_form" ADD CONSTRAINT "_posts_v_blocks_enquiry_form_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_contact_details" ADD CONSTRAINT "_posts_v_blocks_contact_details_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_cta_buttons" ADD CONSTRAINT "_posts_v_blocks_cta_buttons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_cta"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_cta" ADD CONSTRAINT "_posts_v_blocks_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_team_grid" ADD CONSTRAINT "_posts_v_blocks_team_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_comparison_table_columns" ADD CONSTRAINT "_posts_v_blocks_comparison_table_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_comparison_table"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_comparison_table_rows_cells" ADD CONSTRAINT "_posts_v_blocks_comparison_table_rows_cells_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_comparison_table_rows"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_comparison_table_rows" ADD CONSTRAINT "_posts_v_blocks_comparison_table_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_comparison_table"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_comparison_table" ADD CONSTRAINT "_posts_v_blocks_comparison_table_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_download_card" ADD CONSTRAINT "_posts_v_blocks_download_card_file_id_media_id_fk" FOREIGN KEY ("file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_download_card" ADD CONSTRAINT "_posts_v_blocks_download_card_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_related_content" ADD CONSTRAINT "_posts_v_blocks_related_content_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_image_quote" ADD CONSTRAINT "_posts_v_blocks_image_quote_media_id_media_id_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_image_quote" ADD CONSTRAINT "_posts_v_blocks_image_quote_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_campaign_details_formats" ADD CONSTRAINT "_posts_v_blocks_campaign_details_formats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_campaign_details"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_campaign_details_deliverables" ADD CONSTRAINT "_posts_v_blocks_campaign_details_deliverables_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_campaign_details"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_campaign_details" ADD CONSTRAINT "_posts_v_blocks_campaign_details_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_divider" ADD CONSTRAINT "_posts_v_blocks_divider_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v" ADD CONSTRAINT "_posts_v_parent_id_posts_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."posts"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v" ADD CONSTRAINT "_posts_v_version_cover_image_id_media_id_fk" FOREIGN KEY ("version_cover_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v" ADD CONSTRAINT "_posts_v_version_client_id_clients_id_fk" FOREIGN KEY ("version_client_id") REFERENCES "public"."clients"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v" ADD CONSTRAINT "_posts_v_version_meta_image_id_media_id_fk" FOREIGN KEY ("version_meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v" ADD CONSTRAINT "_posts_v_version_author_id_team_id_fk" FOREIGN KEY ("version_author_id") REFERENCES "public"."team"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v" ADD CONSTRAINT "_posts_v_version_created_by_id_users_id_fk" FOREIGN KEY ("version_created_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v_rels" ADD CONSTRAINT "_posts_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_rels" ADD CONSTRAINT "_posts_v_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_rels" ADD CONSTRAINT "_posts_v_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_rels" ADD CONSTRAINT "_posts_v_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_rels" ADD CONSTRAINT "_posts_v_rels_case_studies_fk" FOREIGN KEY ("case_studies_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_rels" ADD CONSTRAINT "_posts_v_rels_clients_fk" FOREIGN KEY ("clients_id") REFERENCES "public"."clients"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_rels" ADD CONSTRAINT "_posts_v_rels_testimonials_fk" FOREIGN KEY ("testimonials_id") REFERENCES "public"."testimonials"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_rels" ADD CONSTRAINT "_posts_v_rels_team_fk" FOREIGN KEY ("team_id") REFERENCES "public"."team"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_rels" ADD CONSTRAINT "_posts_v_rels_categories_fk" FOREIGN KEY ("categories_id") REFERENCES "public"."categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "case_studies_deliverables" ADD CONSTRAINT "case_studies_deliverables_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "case_studies_gallery" ADD CONSTRAINT "case_studies_gallery_media_id_media_id_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "case_studies_gallery" ADD CONSTRAINT "case_studies_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "case_studies_metrics" ADD CONSTRAINT "case_studies_metrics_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "case_studies_blocks_hero" ADD CONSTRAINT "case_studies_blocks_hero_media_id_media_id_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "case_studies_blocks_hero" ADD CONSTRAINT "case_studies_blocks_hero_video_id_media_id_fk" FOREIGN KEY ("video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "case_studies_blocks_hero" ADD CONSTRAINT "case_studies_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "case_studies_blocks_rich_text" ADD CONSTRAINT "case_studies_blocks_rich_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "case_studies_blocks_text_image" ADD CONSTRAINT "case_studies_blocks_text_image_media_id_media_id_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "case_studies_blocks_text_image" ADD CONSTRAINT "case_studies_blocks_text_image_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "case_studies_blocks_feature_list_items" ADD CONSTRAINT "case_studies_blocks_feature_list_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "case_studies_blocks_feature_list_items" ADD CONSTRAINT "case_studies_blocks_feature_list_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."case_studies_blocks_feature_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "case_studies_blocks_feature_list" ADD CONSTRAINT "case_studies_blocks_feature_list_side_image_id_media_id_fk" FOREIGN KEY ("side_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "case_studies_blocks_feature_list" ADD CONSTRAINT "case_studies_blocks_feature_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "case_studies_blocks_service_cards" ADD CONSTRAINT "case_studies_blocks_service_cards_group_id_service_groups_id_fk" FOREIGN KEY ("group_id") REFERENCES "public"."service_groups"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "case_studies_blocks_service_cards" ADD CONSTRAINT "case_studies_blocks_service_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "case_studies_blocks_portfolio_grid" ADD CONSTRAINT "case_studies_blocks_portfolio_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "case_studies_blocks_gallery_images" ADD CONSTRAINT "case_studies_blocks_gallery_images_media_id_media_id_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "case_studies_blocks_gallery_images" ADD CONSTRAINT "case_studies_blocks_gallery_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."case_studies_blocks_gallery"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "case_studies_blocks_gallery" ADD CONSTRAINT "case_studies_blocks_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "case_studies_blocks_logo_cloud" ADD CONSTRAINT "case_studies_blocks_logo_cloud_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "case_studies_blocks_testimonials" ADD CONSTRAINT "case_studies_blocks_testimonials_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "case_studies_blocks_stats_items" ADD CONSTRAINT "case_studies_blocks_stats_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."case_studies_blocks_stats"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "case_studies_blocks_stats" ADD CONSTRAINT "case_studies_blocks_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "case_studies_blocks_process_steps" ADD CONSTRAINT "case_studies_blocks_process_steps_media_id_media_id_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "case_studies_blocks_process_steps" ADD CONSTRAINT "case_studies_blocks_process_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."case_studies_blocks_process"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "case_studies_blocks_process" ADD CONSTRAINT "case_studies_blocks_process_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "case_studies_blocks_faq_items" ADD CONSTRAINT "case_studies_blocks_faq_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."case_studies_blocks_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "case_studies_blocks_faq" ADD CONSTRAINT "case_studies_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "case_studies_blocks_video_embed" ADD CONSTRAINT "case_studies_blocks_video_embed_video_id_media_id_fk" FOREIGN KEY ("video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "case_studies_blocks_video_embed" ADD CONSTRAINT "case_studies_blocks_video_embed_poster_id_media_id_fk" FOREIGN KEY ("poster_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "case_studies_blocks_video_embed" ADD CONSTRAINT "case_studies_blocks_video_embed_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "case_studies_blocks_article_feed" ADD CONSTRAINT "case_studies_blocks_article_feed_category_id_categories_id_fk" FOREIGN KEY ("category_id") REFERENCES "public"."categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "case_studies_blocks_article_feed" ADD CONSTRAINT "case_studies_blocks_article_feed_service_id_services_id_fk" FOREIGN KEY ("service_id") REFERENCES "public"."services"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "case_studies_blocks_article_feed" ADD CONSTRAINT "case_studies_blocks_article_feed_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "case_studies_blocks_enquiry_form" ADD CONSTRAINT "case_studies_blocks_enquiry_form_form_id_forms_id_fk" FOREIGN KEY ("form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "case_studies_blocks_enquiry_form" ADD CONSTRAINT "case_studies_blocks_enquiry_form_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "case_studies_blocks_contact_details" ADD CONSTRAINT "case_studies_blocks_contact_details_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "case_studies_blocks_cta_buttons" ADD CONSTRAINT "case_studies_blocks_cta_buttons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."case_studies_blocks_cta"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "case_studies_blocks_cta" ADD CONSTRAINT "case_studies_blocks_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "case_studies_blocks_team_grid" ADD CONSTRAINT "case_studies_blocks_team_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "case_studies_blocks_comparison_table_columns" ADD CONSTRAINT "case_studies_blocks_comparison_table_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."case_studies_blocks_comparison_table"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "case_studies_blocks_comparison_table_rows_cells" ADD CONSTRAINT "case_studies_blocks_comparison_table_rows_cells_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."case_studies_blocks_comparison_table_rows"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "case_studies_blocks_comparison_table_rows" ADD CONSTRAINT "case_studies_blocks_comparison_table_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."case_studies_blocks_comparison_table"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "case_studies_blocks_comparison_table" ADD CONSTRAINT "case_studies_blocks_comparison_table_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "case_studies_blocks_download_card" ADD CONSTRAINT "case_studies_blocks_download_card_file_id_media_id_fk" FOREIGN KEY ("file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "case_studies_blocks_download_card" ADD CONSTRAINT "case_studies_blocks_download_card_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "case_studies_blocks_related_content" ADD CONSTRAINT "case_studies_blocks_related_content_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "case_studies_blocks_image_quote" ADD CONSTRAINT "case_studies_blocks_image_quote_media_id_media_id_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "case_studies_blocks_image_quote" ADD CONSTRAINT "case_studies_blocks_image_quote_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "case_studies_blocks_campaign_details_formats" ADD CONSTRAINT "case_studies_blocks_campaign_details_formats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."case_studies_blocks_campaign_details"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "case_studies_blocks_campaign_details_deliverables" ADD CONSTRAINT "case_studies_blocks_campaign_details_deliverables_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."case_studies_blocks_campaign_details"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "case_studies_blocks_campaign_details" ADD CONSTRAINT "case_studies_blocks_campaign_details_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "case_studies_blocks_divider" ADD CONSTRAINT "case_studies_blocks_divider_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "case_studies" ADD CONSTRAINT "case_studies_cover_image_id_media_id_fk" FOREIGN KEY ("cover_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "case_studies" ADD CONSTRAINT "case_studies_client_id_clients_id_fk" FOREIGN KEY ("client_id") REFERENCES "public"."clients"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "case_studies" ADD CONSTRAINT "case_studies_project_type_id_categories_id_fk" FOREIGN KEY ("project_type_id") REFERENCES "public"."categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "case_studies" ADD CONSTRAINT "case_studies_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "case_studies" ADD CONSTRAINT "case_studies_created_by_id_users_id_fk" FOREIGN KEY ("created_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "case_studies_rels" ADD CONSTRAINT "case_studies_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "case_studies_rels" ADD CONSTRAINT "case_studies_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "case_studies_rels" ADD CONSTRAINT "case_studies_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "case_studies_rels" ADD CONSTRAINT "case_studies_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "case_studies_rels" ADD CONSTRAINT "case_studies_rels_case_studies_fk" FOREIGN KEY ("case_studies_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "case_studies_rels" ADD CONSTRAINT "case_studies_rels_clients_fk" FOREIGN KEY ("clients_id") REFERENCES "public"."clients"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "case_studies_rels" ADD CONSTRAINT "case_studies_rels_testimonials_fk" FOREIGN KEY ("testimonials_id") REFERENCES "public"."testimonials"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "case_studies_rels" ADD CONSTRAINT "case_studies_rels_team_fk" FOREIGN KEY ("team_id") REFERENCES "public"."team"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_case_studies_v_version_deliverables" ADD CONSTRAINT "_case_studies_v_version_deliverables_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_case_studies_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_case_studies_v_version_gallery" ADD CONSTRAINT "_case_studies_v_version_gallery_media_id_media_id_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_case_studies_v_version_gallery" ADD CONSTRAINT "_case_studies_v_version_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_case_studies_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_case_studies_v_version_metrics" ADD CONSTRAINT "_case_studies_v_version_metrics_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_case_studies_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_case_studies_v_blocks_hero" ADD CONSTRAINT "_case_studies_v_blocks_hero_media_id_media_id_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_case_studies_v_blocks_hero" ADD CONSTRAINT "_case_studies_v_blocks_hero_video_id_media_id_fk" FOREIGN KEY ("video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_case_studies_v_blocks_hero" ADD CONSTRAINT "_case_studies_v_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_case_studies_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_case_studies_v_blocks_rich_text" ADD CONSTRAINT "_case_studies_v_blocks_rich_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_case_studies_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_case_studies_v_blocks_text_image" ADD CONSTRAINT "_case_studies_v_blocks_text_image_media_id_media_id_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_case_studies_v_blocks_text_image" ADD CONSTRAINT "_case_studies_v_blocks_text_image_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_case_studies_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_case_studies_v_blocks_feature_list_items" ADD CONSTRAINT "_case_studies_v_blocks_feature_list_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_case_studies_v_blocks_feature_list_items" ADD CONSTRAINT "_case_studies_v_blocks_feature_list_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_case_studies_v_blocks_feature_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_case_studies_v_blocks_feature_list" ADD CONSTRAINT "_case_studies_v_blocks_feature_list_side_image_id_media_id_fk" FOREIGN KEY ("side_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_case_studies_v_blocks_feature_list" ADD CONSTRAINT "_case_studies_v_blocks_feature_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_case_studies_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_case_studies_v_blocks_service_cards" ADD CONSTRAINT "_case_studies_v_blocks_service_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_case_studies_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_case_studies_v_blocks_service_cards" ADD CONSTRAINT "_case_studies_v_blocks_service_cards_group_id_servi_26e7f927_fk" FOREIGN KEY ("group_id") REFERENCES "public"."service_groups"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_case_studies_v_blocks_portfolio_grid" ADD CONSTRAINT "_case_studies_v_blocks_portfolio_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_case_studies_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_case_studies_v_blocks_gallery_images" ADD CONSTRAINT "_case_studies_v_blocks_gallery_images_media_id_media_id_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_case_studies_v_blocks_gallery_images" ADD CONSTRAINT "_case_studies_v_blocks_gallery_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_case_studies_v_blocks_gallery"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_case_studies_v_blocks_gallery" ADD CONSTRAINT "_case_studies_v_blocks_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_case_studies_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_case_studies_v_blocks_logo_cloud" ADD CONSTRAINT "_case_studies_v_blocks_logo_cloud_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_case_studies_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_case_studies_v_blocks_testimonials" ADD CONSTRAINT "_case_studies_v_blocks_testimonials_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_case_studies_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_case_studies_v_blocks_stats_items" ADD CONSTRAINT "_case_studies_v_blocks_stats_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_case_studies_v_blocks_stats"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_case_studies_v_blocks_stats" ADD CONSTRAINT "_case_studies_v_blocks_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_case_studies_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_case_studies_v_blocks_process_steps" ADD CONSTRAINT "_case_studies_v_blocks_process_steps_media_id_media_id_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_case_studies_v_blocks_process_steps" ADD CONSTRAINT "_case_studies_v_blocks_process_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_case_studies_v_blocks_process"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_case_studies_v_blocks_process" ADD CONSTRAINT "_case_studies_v_blocks_process_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_case_studies_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_case_studies_v_blocks_faq_items" ADD CONSTRAINT "_case_studies_v_blocks_faq_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_case_studies_v_blocks_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_case_studies_v_blocks_faq" ADD CONSTRAINT "_case_studies_v_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_case_studies_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_case_studies_v_blocks_video_embed" ADD CONSTRAINT "_case_studies_v_blocks_video_embed_video_id_media_id_fk" FOREIGN KEY ("video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_case_studies_v_blocks_video_embed" ADD CONSTRAINT "_case_studies_v_blocks_video_embed_poster_id_media_id_fk" FOREIGN KEY ("poster_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_case_studies_v_blocks_video_embed" ADD CONSTRAINT "_case_studies_v_blocks_video_embed_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_case_studies_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_case_studies_v_blocks_article_feed" ADD CONSTRAINT "_case_studies_v_blocks_article_feed_service_id_services_id_fk" FOREIGN KEY ("service_id") REFERENCES "public"."services"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_case_studies_v_blocks_article_feed" ADD CONSTRAINT "_case_studies_v_blocks_article_feed_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_case_studies_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_case_studies_v_blocks_article_feed" ADD CONSTRAINT "_case_studies_v_blocks_article_feed_category_id_cat_c5d59e38_fk" FOREIGN KEY ("category_id") REFERENCES "public"."categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_case_studies_v_blocks_enquiry_form" ADD CONSTRAINT "_case_studies_v_blocks_enquiry_form_form_id_forms_id_fk" FOREIGN KEY ("form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_case_studies_v_blocks_enquiry_form" ADD CONSTRAINT "_case_studies_v_blocks_enquiry_form_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_case_studies_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_case_studies_v_blocks_contact_details" ADD CONSTRAINT "_case_studies_v_blocks_contact_details_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_case_studies_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_case_studies_v_blocks_cta_buttons" ADD CONSTRAINT "_case_studies_v_blocks_cta_buttons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_case_studies_v_blocks_cta"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_case_studies_v_blocks_cta" ADD CONSTRAINT "_case_studies_v_blocks_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_case_studies_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_case_studies_v_blocks_team_grid" ADD CONSTRAINT "_case_studies_v_blocks_team_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_case_studies_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_case_studies_v_blocks_comparison_table_columns" ADD CONSTRAINT "_case_studies_v_blocks_comparison_table_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_case_studies_v_blocks_comparison_table"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_case_studies_v_blocks_comparison_table_rows_cells" ADD CONSTRAINT "_case_studies_v_blocks_comparison_table_rows_cells_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_case_studies_v_blocks_comparison_table_rows"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_case_studies_v_blocks_comparison_table_rows" ADD CONSTRAINT "_case_studies_v_blocks_comparison_table_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_case_studies_v_blocks_comparison_table"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_case_studies_v_blocks_comparison_table" ADD CONSTRAINT "_case_studies_v_blocks_comparison_table_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_case_studies_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_case_studies_v_blocks_download_card" ADD CONSTRAINT "_case_studies_v_blocks_download_card_file_id_media_id_fk" FOREIGN KEY ("file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_case_studies_v_blocks_download_card" ADD CONSTRAINT "_case_studies_v_blocks_download_card_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_case_studies_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_case_studies_v_blocks_related_content" ADD CONSTRAINT "_case_studies_v_blocks_related_content_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_case_studies_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_case_studies_v_blocks_image_quote" ADD CONSTRAINT "_case_studies_v_blocks_image_quote_media_id_media_id_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_case_studies_v_blocks_image_quote" ADD CONSTRAINT "_case_studies_v_blocks_image_quote_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_case_studies_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_case_studies_v_blocks_campaign_details_formats" ADD CONSTRAINT "_case_studies_v_blocks_campaign_details_formats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_case_studies_v_blocks_campaign_details"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_case_studies_v_blocks_campaign_details_deliverables" ADD CONSTRAINT "_case_studies_v_blocks_campaign_details_deliverable_29759a24_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_case_studies_v_blocks_campaign_details"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_case_studies_v_blocks_campaign_details" ADD CONSTRAINT "_case_studies_v_blocks_campaign_details_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_case_studies_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_case_studies_v_blocks_divider" ADD CONSTRAINT "_case_studies_v_blocks_divider_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_case_studies_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_case_studies_v" ADD CONSTRAINT "_case_studies_v_parent_id_case_studies_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."case_studies"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_case_studies_v" ADD CONSTRAINT "_case_studies_v_version_cover_image_id_media_id_fk" FOREIGN KEY ("version_cover_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_case_studies_v" ADD CONSTRAINT "_case_studies_v_version_client_id_clients_id_fk" FOREIGN KEY ("version_client_id") REFERENCES "public"."clients"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_case_studies_v" ADD CONSTRAINT "_case_studies_v_version_project_type_id_categories_id_fk" FOREIGN KEY ("version_project_type_id") REFERENCES "public"."categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_case_studies_v" ADD CONSTRAINT "_case_studies_v_version_meta_image_id_media_id_fk" FOREIGN KEY ("version_meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_case_studies_v" ADD CONSTRAINT "_case_studies_v_version_created_by_id_users_id_fk" FOREIGN KEY ("version_created_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_case_studies_v_rels" ADD CONSTRAINT "_case_studies_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_case_studies_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_case_studies_v_rels" ADD CONSTRAINT "_case_studies_v_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_case_studies_v_rels" ADD CONSTRAINT "_case_studies_v_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_case_studies_v_rels" ADD CONSTRAINT "_case_studies_v_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_case_studies_v_rels" ADD CONSTRAINT "_case_studies_v_rels_case_studies_fk" FOREIGN KEY ("case_studies_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_case_studies_v_rels" ADD CONSTRAINT "_case_studies_v_rels_clients_fk" FOREIGN KEY ("clients_id") REFERENCES "public"."clients"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_case_studies_v_rels" ADD CONSTRAINT "_case_studies_v_rels_testimonials_fk" FOREIGN KEY ("testimonials_id") REFERENCES "public"."testimonials"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_case_studies_v_rels" ADD CONSTRAINT "_case_studies_v_rels_team_fk" FOREIGN KEY ("team_id") REFERENCES "public"."team"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "clients" ADD CONSTRAINT "clients_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "clients" ADD CONSTRAINT "clients_industry_id_categories_id_fk" FOREIGN KEY ("industry_id") REFERENCES "public"."categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "testimonials" ADD CONSTRAINT "testimonials_client_id_clients_id_fk" FOREIGN KEY ("client_id") REFERENCES "public"."clients"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "testimonials" ADD CONSTRAINT "testimonials_related_service_id_services_id_fk" FOREIGN KEY ("related_service_id") REFERENCES "public"."services"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "team_social_links" ADD CONSTRAINT "team_social_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."team"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "team" ADD CONSTRAINT "team_headshot_id_media_id_fk" FOREIGN KEY ("headshot_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "forms_fields_options" ADD CONSTRAINT "forms_fields_options_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms_fields"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_fields" ADD CONSTRAINT "forms_fields_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_routing_email_recipients" ADD CONSTRAINT "forms_routing_email_recipients_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_rels" ADD CONSTRAINT "forms_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."forms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_rels" ADD CONSTRAINT "forms_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "form_submissions" ADD CONSTRAINT "form_submissions_form_id_forms_id_fk" FOREIGN KEY ("form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "form_submissions" ADD CONSTRAINT "form_submissions_service_id_services_id_fk" FOREIGN KEY ("service_id") REFERENCES "public"."services"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "delivery_jobs" ADD CONSTRAINT "delivery_jobs_submission_id_form_submissions_id_fk" FOREIGN KEY ("submission_id") REFERENCES "public"."form_submissions"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "redirects_rels" ADD CONSTRAINT "redirects_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."redirects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "redirects_rels" ADD CONSTRAINT "redirects_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "redirects_rels" ADD CONSTRAINT "redirects_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "redirects_rels" ADD CONSTRAINT "redirects_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "redirects_rels" ADD CONSTRAINT "redirects_rels_case_studies_fk" FOREIGN KEY ("case_studies_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "route_registry_rels" ADD CONSTRAINT "route_registry_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."route_registry"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "route_registry_rels" ADD CONSTRAINT "route_registry_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "route_registry_rels" ADD CONSTRAINT "route_registry_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "route_registry_rels" ADD CONSTRAINT "route_registry_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "route_registry_rels" ADD CONSTRAINT "route_registry_rels_case_studies_fk" FOREIGN KEY ("case_studies_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "users_roles" ADD CONSTRAINT "users_roles_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "users_sessions" ADD CONSTRAINT "users_sessions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_jobs_log" ADD CONSTRAINT "payload_jobs_log_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."payload_jobs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_locked_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_service_groups_fk" FOREIGN KEY ("service_groups_id") REFERENCES "public"."service_groups"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_case_studies_fk" FOREIGN KEY ("case_studies_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_categories_fk" FOREIGN KEY ("categories_id") REFERENCES "public"."categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_clients_fk" FOREIGN KEY ("clients_id") REFERENCES "public"."clients"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_testimonials_fk" FOREIGN KEY ("testimonials_id") REFERENCES "public"."testimonials"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_team_fk" FOREIGN KEY ("team_id") REFERENCES "public"."team"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_forms_fk" FOREIGN KEY ("forms_id") REFERENCES "public"."forms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_form_submissions_fk" FOREIGN KEY ("form_submissions_id") REFERENCES "public"."form_submissions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_delivery_jobs_fk" FOREIGN KEY ("delivery_jobs_id") REFERENCES "public"."delivery_jobs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_redirects_fk" FOREIGN KEY ("redirects_id") REFERENCES "public"."redirects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_route_registry_fk" FOREIGN KEY ("route_registry_id") REFERENCES "public"."route_registry"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_migration_records_fk" FOREIGN KEY ("migration_records_id") REFERENCES "public"."migration_records"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_preferences"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header_nav_items_groups_links" ADD CONSTRAINT "header_nav_items_groups_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."header_nav_items_groups"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header_nav_items_groups" ADD CONSTRAINT "header_nav_items_groups_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."header_nav_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header_nav_items" ADD CONSTRAINT "header_nav_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."header"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header_rels" ADD CONSTRAINT "header_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."header"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header_rels" ADD CONSTRAINT "header_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header_rels" ADD CONSTRAINT "header_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header_rels" ADD CONSTRAINT "header_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header_rels" ADD CONSTRAINT "header_rels_case_studies_fk" FOREIGN KEY ("case_studies_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_columns_links" ADD CONSTRAINT "footer_columns_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer_columns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_columns" ADD CONSTRAINT "footer_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_legal_links" ADD CONSTRAINT "footer_legal_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_rels" ADD CONSTRAINT "footer_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."footer"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_rels" ADD CONSTRAINT "footer_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_rels" ADD CONSTRAINT "footer_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_rels" ADD CONSTRAINT "footer_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_rels" ADD CONSTRAINT "footer_rels_case_studies_fk" FOREIGN KEY ("case_studies_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_hours" ADD CONSTRAINT "site_settings_hours_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_markets_served" ADD CONSTRAINT "site_settings_markets_served_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_social_links" ADD CONSTRAINT "site_settings_social_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings" ADD CONSTRAINT "site_settings_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "site_settings" ADD CONSTRAINT "site_settings_logo_on_dark_id_media_id_fk" FOREIGN KEY ("logo_on_dark_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "site_settings" ADD CONSTRAINT "site_settings_corporate_profile_id_media_id_fk" FOREIGN KEY ("corporate_profile_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "seo_settings" ADD CONSTRAINT "seo_settings_default_og_image_id_media_id_fk" FOREIGN KEY ("default_og_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "pages_blocks_hero_order_idx" ON "pages_blocks_hero" USING btree ("_order");
  CREATE INDEX "pages_blocks_hero_parent_id_idx" ON "pages_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_hero_path_idx" ON "pages_blocks_hero" USING btree ("_path");
  CREATE INDEX "pages_blocks_hero_media_idx" ON "pages_blocks_hero" USING btree ("media_id");
  CREATE INDEX "pages_blocks_hero_video_idx" ON "pages_blocks_hero" USING btree ("video_id");
  CREATE INDEX "pages_blocks_rich_text_order_idx" ON "pages_blocks_rich_text" USING btree ("_order");
  CREATE INDEX "pages_blocks_rich_text_parent_id_idx" ON "pages_blocks_rich_text" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_rich_text_path_idx" ON "pages_blocks_rich_text" USING btree ("_path");
  CREATE INDEX "pages_blocks_text_image_order_idx" ON "pages_blocks_text_image" USING btree ("_order");
  CREATE INDEX "pages_blocks_text_image_parent_id_idx" ON "pages_blocks_text_image" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_text_image_path_idx" ON "pages_blocks_text_image" USING btree ("_path");
  CREATE INDEX "pages_blocks_text_image_media_idx" ON "pages_blocks_text_image" USING btree ("media_id");
  CREATE INDEX "pages_blocks_feature_list_items_order_idx" ON "pages_blocks_feature_list_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_feature_list_items_parent_id_idx" ON "pages_blocks_feature_list_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_feature_list_items_image_idx" ON "pages_blocks_feature_list_items" USING btree ("image_id");
  CREATE INDEX "pages_blocks_feature_list_order_idx" ON "pages_blocks_feature_list" USING btree ("_order");
  CREATE INDEX "pages_blocks_feature_list_parent_id_idx" ON "pages_blocks_feature_list" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_feature_list_path_idx" ON "pages_blocks_feature_list" USING btree ("_path");
  CREATE INDEX "pages_blocks_feature_list_side_image_idx" ON "pages_blocks_feature_list" USING btree ("side_image_id");
  CREATE INDEX "pages_blocks_service_cards_order_idx" ON "pages_blocks_service_cards" USING btree ("_order");
  CREATE INDEX "pages_blocks_service_cards_parent_id_idx" ON "pages_blocks_service_cards" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_service_cards_path_idx" ON "pages_blocks_service_cards" USING btree ("_path");
  CREATE INDEX "pages_blocks_service_cards_group_idx" ON "pages_blocks_service_cards" USING btree ("group_id");
  CREATE INDEX "pages_blocks_portfolio_grid_order_idx" ON "pages_blocks_portfolio_grid" USING btree ("_order");
  CREATE INDEX "pages_blocks_portfolio_grid_parent_id_idx" ON "pages_blocks_portfolio_grid" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_portfolio_grid_path_idx" ON "pages_blocks_portfolio_grid" USING btree ("_path");
  CREATE INDEX "pages_blocks_gallery_images_order_idx" ON "pages_blocks_gallery_images" USING btree ("_order");
  CREATE INDEX "pages_blocks_gallery_images_parent_id_idx" ON "pages_blocks_gallery_images" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_gallery_images_media_idx" ON "pages_blocks_gallery_images" USING btree ("media_id");
  CREATE INDEX "pages_blocks_gallery_order_idx" ON "pages_blocks_gallery" USING btree ("_order");
  CREATE INDEX "pages_blocks_gallery_parent_id_idx" ON "pages_blocks_gallery" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_gallery_path_idx" ON "pages_blocks_gallery" USING btree ("_path");
  CREATE INDEX "pages_blocks_logo_cloud_order_idx" ON "pages_blocks_logo_cloud" USING btree ("_order");
  CREATE INDEX "pages_blocks_logo_cloud_parent_id_idx" ON "pages_blocks_logo_cloud" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_logo_cloud_path_idx" ON "pages_blocks_logo_cloud" USING btree ("_path");
  CREATE INDEX "pages_blocks_testimonials_order_idx" ON "pages_blocks_testimonials" USING btree ("_order");
  CREATE INDEX "pages_blocks_testimonials_parent_id_idx" ON "pages_blocks_testimonials" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_testimonials_path_idx" ON "pages_blocks_testimonials" USING btree ("_path");
  CREATE INDEX "pages_blocks_stats_items_order_idx" ON "pages_blocks_stats_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_stats_items_parent_id_idx" ON "pages_blocks_stats_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_stats_order_idx" ON "pages_blocks_stats" USING btree ("_order");
  CREATE INDEX "pages_blocks_stats_parent_id_idx" ON "pages_blocks_stats" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_stats_path_idx" ON "pages_blocks_stats" USING btree ("_path");
  CREATE INDEX "pages_blocks_process_steps_order_idx" ON "pages_blocks_process_steps" USING btree ("_order");
  CREATE INDEX "pages_blocks_process_steps_parent_id_idx" ON "pages_blocks_process_steps" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_process_steps_media_idx" ON "pages_blocks_process_steps" USING btree ("media_id");
  CREATE INDEX "pages_blocks_process_order_idx" ON "pages_blocks_process" USING btree ("_order");
  CREATE INDEX "pages_blocks_process_parent_id_idx" ON "pages_blocks_process" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_process_path_idx" ON "pages_blocks_process" USING btree ("_path");
  CREATE INDEX "pages_blocks_faq_items_order_idx" ON "pages_blocks_faq_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_faq_items_parent_id_idx" ON "pages_blocks_faq_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_faq_order_idx" ON "pages_blocks_faq" USING btree ("_order");
  CREATE INDEX "pages_blocks_faq_parent_id_idx" ON "pages_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_faq_path_idx" ON "pages_blocks_faq" USING btree ("_path");
  CREATE INDEX "pages_blocks_video_embed_order_idx" ON "pages_blocks_video_embed" USING btree ("_order");
  CREATE INDEX "pages_blocks_video_embed_parent_id_idx" ON "pages_blocks_video_embed" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_video_embed_path_idx" ON "pages_blocks_video_embed" USING btree ("_path");
  CREATE INDEX "pages_blocks_video_embed_video_idx" ON "pages_blocks_video_embed" USING btree ("video_id");
  CREATE INDEX "pages_blocks_video_embed_poster_idx" ON "pages_blocks_video_embed" USING btree ("poster_id");
  CREATE INDEX "pages_blocks_article_feed_order_idx" ON "pages_blocks_article_feed" USING btree ("_order");
  CREATE INDEX "pages_blocks_article_feed_parent_id_idx" ON "pages_blocks_article_feed" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_article_feed_path_idx" ON "pages_blocks_article_feed" USING btree ("_path");
  CREATE INDEX "pages_blocks_article_feed_category_idx" ON "pages_blocks_article_feed" USING btree ("category_id");
  CREATE INDEX "pages_blocks_article_feed_service_idx" ON "pages_blocks_article_feed" USING btree ("service_id");
  CREATE INDEX "pages_blocks_enquiry_form_order_idx" ON "pages_blocks_enquiry_form" USING btree ("_order");
  CREATE INDEX "pages_blocks_enquiry_form_parent_id_idx" ON "pages_blocks_enquiry_form" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_enquiry_form_path_idx" ON "pages_blocks_enquiry_form" USING btree ("_path");
  CREATE INDEX "pages_blocks_enquiry_form_form_idx" ON "pages_blocks_enquiry_form" USING btree ("form_id");
  CREATE INDEX "pages_blocks_contact_details_order_idx" ON "pages_blocks_contact_details" USING btree ("_order");
  CREATE INDEX "pages_blocks_contact_details_parent_id_idx" ON "pages_blocks_contact_details" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_contact_details_path_idx" ON "pages_blocks_contact_details" USING btree ("_path");
  CREATE INDEX "pages_blocks_cta_buttons_order_idx" ON "pages_blocks_cta_buttons" USING btree ("_order");
  CREATE INDEX "pages_blocks_cta_buttons_parent_id_idx" ON "pages_blocks_cta_buttons" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_cta_order_idx" ON "pages_blocks_cta" USING btree ("_order");
  CREATE INDEX "pages_blocks_cta_parent_id_idx" ON "pages_blocks_cta" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_cta_path_idx" ON "pages_blocks_cta" USING btree ("_path");
  CREATE INDEX "pages_blocks_team_grid_order_idx" ON "pages_blocks_team_grid" USING btree ("_order");
  CREATE INDEX "pages_blocks_team_grid_parent_id_idx" ON "pages_blocks_team_grid" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_team_grid_path_idx" ON "pages_blocks_team_grid" USING btree ("_path");
  CREATE INDEX "pages_blocks_comparison_table_columns_order_idx" ON "pages_blocks_comparison_table_columns" USING btree ("_order");
  CREATE INDEX "pages_blocks_comparison_table_columns_parent_id_idx" ON "pages_blocks_comparison_table_columns" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_comparison_table_rows_cells_order_idx" ON "pages_blocks_comparison_table_rows_cells" USING btree ("_order");
  CREATE INDEX "pages_blocks_comparison_table_rows_cells_parent_id_idx" ON "pages_blocks_comparison_table_rows_cells" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_comparison_table_rows_order_idx" ON "pages_blocks_comparison_table_rows" USING btree ("_order");
  CREATE INDEX "pages_blocks_comparison_table_rows_parent_id_idx" ON "pages_blocks_comparison_table_rows" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_comparison_table_order_idx" ON "pages_blocks_comparison_table" USING btree ("_order");
  CREATE INDEX "pages_blocks_comparison_table_parent_id_idx" ON "pages_blocks_comparison_table" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_comparison_table_path_idx" ON "pages_blocks_comparison_table" USING btree ("_path");
  CREATE INDEX "pages_blocks_download_card_order_idx" ON "pages_blocks_download_card" USING btree ("_order");
  CREATE INDEX "pages_blocks_download_card_parent_id_idx" ON "pages_blocks_download_card" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_download_card_path_idx" ON "pages_blocks_download_card" USING btree ("_path");
  CREATE INDEX "pages_blocks_download_card_file_idx" ON "pages_blocks_download_card" USING btree ("file_id");
  CREATE INDEX "pages_blocks_related_content_order_idx" ON "pages_blocks_related_content" USING btree ("_order");
  CREATE INDEX "pages_blocks_related_content_parent_id_idx" ON "pages_blocks_related_content" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_related_content_path_idx" ON "pages_blocks_related_content" USING btree ("_path");
  CREATE INDEX "pages_blocks_image_quote_order_idx" ON "pages_blocks_image_quote" USING btree ("_order");
  CREATE INDEX "pages_blocks_image_quote_parent_id_idx" ON "pages_blocks_image_quote" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_image_quote_path_idx" ON "pages_blocks_image_quote" USING btree ("_path");
  CREATE INDEX "pages_blocks_image_quote_media_idx" ON "pages_blocks_image_quote" USING btree ("media_id");
  CREATE INDEX "pages_blocks_campaign_details_formats_order_idx" ON "pages_blocks_campaign_details_formats" USING btree ("_order");
  CREATE INDEX "pages_blocks_campaign_details_formats_parent_id_idx" ON "pages_blocks_campaign_details_formats" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_campaign_details_deliverables_order_idx" ON "pages_blocks_campaign_details_deliverables" USING btree ("_order");
  CREATE INDEX "pages_blocks_campaign_details_deliverables_parent_id_idx" ON "pages_blocks_campaign_details_deliverables" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_campaign_details_order_idx" ON "pages_blocks_campaign_details" USING btree ("_order");
  CREATE INDEX "pages_blocks_campaign_details_parent_id_idx" ON "pages_blocks_campaign_details" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_campaign_details_path_idx" ON "pages_blocks_campaign_details" USING btree ("_path");
  CREATE INDEX "pages_blocks_divider_order_idx" ON "pages_blocks_divider" USING btree ("_order");
  CREATE INDEX "pages_blocks_divider_parent_id_idx" ON "pages_blocks_divider" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_divider_path_idx" ON "pages_blocks_divider" USING btree ("_path");
  CREATE INDEX "pages_meta_meta_image_idx" ON "pages" USING btree ("meta_image_id");
  CREATE INDEX "pages_parent_idx" ON "pages" USING btree ("parent_id");
  CREATE INDEX "pages_slug_idx" ON "pages" USING btree ("slug");
  CREATE INDEX "pages_path_idx" ON "pages" USING btree ("path");
  CREATE INDEX "pages_path_key_idx" ON "pages" USING btree ("path_key");
  CREATE INDEX "pages_published_at_idx" ON "pages" USING btree ("published_at");
  CREATE INDEX "pages_created_by_idx" ON "pages" USING btree ("created_by_id");
  CREATE INDEX "pages_source_source_source_key_idx" ON "pages" USING btree ("source_source_key");
  CREATE INDEX "pages_updated_at_idx" ON "pages" USING btree ("updated_at");
  CREATE INDEX "pages_created_at_idx" ON "pages" USING btree ("created_at");
  CREATE INDEX "pages__status_idx" ON "pages" USING btree ("_status");
  CREATE INDEX "pages_rels_order_idx" ON "pages_rels" USING btree ("order");
  CREATE INDEX "pages_rels_parent_idx" ON "pages_rels" USING btree ("parent_id");
  CREATE INDEX "pages_rels_path_idx" ON "pages_rels" USING btree ("path");
  CREATE INDEX "pages_rels_pages_id_idx" ON "pages_rels" USING btree ("pages_id");
  CREATE INDEX "pages_rels_services_id_idx" ON "pages_rels" USING btree ("services_id");
  CREATE INDEX "pages_rels_posts_id_idx" ON "pages_rels" USING btree ("posts_id");
  CREATE INDEX "pages_rels_case_studies_id_idx" ON "pages_rels" USING btree ("case_studies_id");
  CREATE INDEX "pages_rels_clients_id_idx" ON "pages_rels" USING btree ("clients_id");
  CREATE INDEX "pages_rels_testimonials_id_idx" ON "pages_rels" USING btree ("testimonials_id");
  CREATE INDEX "pages_rels_team_id_idx" ON "pages_rels" USING btree ("team_id");
  CREATE INDEX "_pages_v_blocks_hero_order_idx" ON "_pages_v_blocks_hero" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_hero_parent_id_idx" ON "_pages_v_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_hero_path_idx" ON "_pages_v_blocks_hero" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_hero_media_idx" ON "_pages_v_blocks_hero" USING btree ("media_id");
  CREATE INDEX "_pages_v_blocks_hero_video_idx" ON "_pages_v_blocks_hero" USING btree ("video_id");
  CREATE INDEX "_pages_v_blocks_rich_text_order_idx" ON "_pages_v_blocks_rich_text" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_rich_text_parent_id_idx" ON "_pages_v_blocks_rich_text" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_rich_text_path_idx" ON "_pages_v_blocks_rich_text" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_text_image_order_idx" ON "_pages_v_blocks_text_image" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_text_image_parent_id_idx" ON "_pages_v_blocks_text_image" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_text_image_path_idx" ON "_pages_v_blocks_text_image" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_text_image_media_idx" ON "_pages_v_blocks_text_image" USING btree ("media_id");
  CREATE INDEX "_pages_v_blocks_feature_list_items_order_idx" ON "_pages_v_blocks_feature_list_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_feature_list_items_parent_id_idx" ON "_pages_v_blocks_feature_list_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_feature_list_items_image_idx" ON "_pages_v_blocks_feature_list_items" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_feature_list_order_idx" ON "_pages_v_blocks_feature_list" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_feature_list_parent_id_idx" ON "_pages_v_blocks_feature_list" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_feature_list_path_idx" ON "_pages_v_blocks_feature_list" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_feature_list_side_image_idx" ON "_pages_v_blocks_feature_list" USING btree ("side_image_id");
  CREATE INDEX "_pages_v_blocks_service_cards_order_idx" ON "_pages_v_blocks_service_cards" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_service_cards_parent_id_idx" ON "_pages_v_blocks_service_cards" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_service_cards_path_idx" ON "_pages_v_blocks_service_cards" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_service_cards_group_idx" ON "_pages_v_blocks_service_cards" USING btree ("group_id");
  CREATE INDEX "_pages_v_blocks_portfolio_grid_order_idx" ON "_pages_v_blocks_portfolio_grid" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_portfolio_grid_parent_id_idx" ON "_pages_v_blocks_portfolio_grid" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_portfolio_grid_path_idx" ON "_pages_v_blocks_portfolio_grid" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_gallery_images_order_idx" ON "_pages_v_blocks_gallery_images" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_gallery_images_parent_id_idx" ON "_pages_v_blocks_gallery_images" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_gallery_images_media_idx" ON "_pages_v_blocks_gallery_images" USING btree ("media_id");
  CREATE INDEX "_pages_v_blocks_gallery_order_idx" ON "_pages_v_blocks_gallery" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_gallery_parent_id_idx" ON "_pages_v_blocks_gallery" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_gallery_path_idx" ON "_pages_v_blocks_gallery" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_logo_cloud_order_idx" ON "_pages_v_blocks_logo_cloud" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_logo_cloud_parent_id_idx" ON "_pages_v_blocks_logo_cloud" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_logo_cloud_path_idx" ON "_pages_v_blocks_logo_cloud" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_testimonials_order_idx" ON "_pages_v_blocks_testimonials" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_testimonials_parent_id_idx" ON "_pages_v_blocks_testimonials" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_testimonials_path_idx" ON "_pages_v_blocks_testimonials" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_stats_items_order_idx" ON "_pages_v_blocks_stats_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_stats_items_parent_id_idx" ON "_pages_v_blocks_stats_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_stats_order_idx" ON "_pages_v_blocks_stats" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_stats_parent_id_idx" ON "_pages_v_blocks_stats" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_stats_path_idx" ON "_pages_v_blocks_stats" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_process_steps_order_idx" ON "_pages_v_blocks_process_steps" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_process_steps_parent_id_idx" ON "_pages_v_blocks_process_steps" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_process_steps_media_idx" ON "_pages_v_blocks_process_steps" USING btree ("media_id");
  CREATE INDEX "_pages_v_blocks_process_order_idx" ON "_pages_v_blocks_process" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_process_parent_id_idx" ON "_pages_v_blocks_process" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_process_path_idx" ON "_pages_v_blocks_process" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_faq_items_order_idx" ON "_pages_v_blocks_faq_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_faq_items_parent_id_idx" ON "_pages_v_blocks_faq_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_faq_order_idx" ON "_pages_v_blocks_faq" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_faq_parent_id_idx" ON "_pages_v_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_faq_path_idx" ON "_pages_v_blocks_faq" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_video_embed_order_idx" ON "_pages_v_blocks_video_embed" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_video_embed_parent_id_idx" ON "_pages_v_blocks_video_embed" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_video_embed_path_idx" ON "_pages_v_blocks_video_embed" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_video_embed_video_idx" ON "_pages_v_blocks_video_embed" USING btree ("video_id");
  CREATE INDEX "_pages_v_blocks_video_embed_poster_idx" ON "_pages_v_blocks_video_embed" USING btree ("poster_id");
  CREATE INDEX "_pages_v_blocks_article_feed_order_idx" ON "_pages_v_blocks_article_feed" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_article_feed_parent_id_idx" ON "_pages_v_blocks_article_feed" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_article_feed_path_idx" ON "_pages_v_blocks_article_feed" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_article_feed_category_idx" ON "_pages_v_blocks_article_feed" USING btree ("category_id");
  CREATE INDEX "_pages_v_blocks_article_feed_service_idx" ON "_pages_v_blocks_article_feed" USING btree ("service_id");
  CREATE INDEX "_pages_v_blocks_enquiry_form_order_idx" ON "_pages_v_blocks_enquiry_form" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_enquiry_form_parent_id_idx" ON "_pages_v_blocks_enquiry_form" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_enquiry_form_path_idx" ON "_pages_v_blocks_enquiry_form" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_enquiry_form_form_idx" ON "_pages_v_blocks_enquiry_form" USING btree ("form_id");
  CREATE INDEX "_pages_v_blocks_contact_details_order_idx" ON "_pages_v_blocks_contact_details" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_contact_details_parent_id_idx" ON "_pages_v_blocks_contact_details" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_contact_details_path_idx" ON "_pages_v_blocks_contact_details" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_cta_buttons_order_idx" ON "_pages_v_blocks_cta_buttons" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_cta_buttons_parent_id_idx" ON "_pages_v_blocks_cta_buttons" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_cta_order_idx" ON "_pages_v_blocks_cta" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_cta_parent_id_idx" ON "_pages_v_blocks_cta" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_cta_path_idx" ON "_pages_v_blocks_cta" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_team_grid_order_idx" ON "_pages_v_blocks_team_grid" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_team_grid_parent_id_idx" ON "_pages_v_blocks_team_grid" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_team_grid_path_idx" ON "_pages_v_blocks_team_grid" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_comparison_table_columns_order_idx" ON "_pages_v_blocks_comparison_table_columns" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_comparison_table_columns_parent_id_idx" ON "_pages_v_blocks_comparison_table_columns" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_comparison_table_rows_cells_order_idx" ON "_pages_v_blocks_comparison_table_rows_cells" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_comparison_table_rows_cells_parent_id_idx" ON "_pages_v_blocks_comparison_table_rows_cells" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_comparison_table_rows_order_idx" ON "_pages_v_blocks_comparison_table_rows" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_comparison_table_rows_parent_id_idx" ON "_pages_v_blocks_comparison_table_rows" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_comparison_table_order_idx" ON "_pages_v_blocks_comparison_table" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_comparison_table_parent_id_idx" ON "_pages_v_blocks_comparison_table" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_comparison_table_path_idx" ON "_pages_v_blocks_comparison_table" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_download_card_order_idx" ON "_pages_v_blocks_download_card" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_download_card_parent_id_idx" ON "_pages_v_blocks_download_card" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_download_card_path_idx" ON "_pages_v_blocks_download_card" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_download_card_file_idx" ON "_pages_v_blocks_download_card" USING btree ("file_id");
  CREATE INDEX "_pages_v_blocks_related_content_order_idx" ON "_pages_v_blocks_related_content" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_related_content_parent_id_idx" ON "_pages_v_blocks_related_content" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_related_content_path_idx" ON "_pages_v_blocks_related_content" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_image_quote_order_idx" ON "_pages_v_blocks_image_quote" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_image_quote_parent_id_idx" ON "_pages_v_blocks_image_quote" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_image_quote_path_idx" ON "_pages_v_blocks_image_quote" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_image_quote_media_idx" ON "_pages_v_blocks_image_quote" USING btree ("media_id");
  CREATE INDEX "_pages_v_blocks_campaign_details_formats_order_idx" ON "_pages_v_blocks_campaign_details_formats" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_campaign_details_formats_parent_id_idx" ON "_pages_v_blocks_campaign_details_formats" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_campaign_details_deliverables_order_idx" ON "_pages_v_blocks_campaign_details_deliverables" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_campaign_details_deliverables_parent_id_idx" ON "_pages_v_blocks_campaign_details_deliverables" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_campaign_details_order_idx" ON "_pages_v_blocks_campaign_details" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_campaign_details_parent_id_idx" ON "_pages_v_blocks_campaign_details" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_campaign_details_path_idx" ON "_pages_v_blocks_campaign_details" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_divider_order_idx" ON "_pages_v_blocks_divider" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_divider_parent_id_idx" ON "_pages_v_blocks_divider" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_divider_path_idx" ON "_pages_v_blocks_divider" USING btree ("_path");
  CREATE INDEX "_pages_v_parent_idx" ON "_pages_v" USING btree ("parent_id");
  CREATE INDEX "_pages_v_version_meta_version_meta_image_idx" ON "_pages_v" USING btree ("version_meta_image_id");
  CREATE INDEX "_pages_v_version_version_parent_idx" ON "_pages_v" USING btree ("version_parent_id");
  CREATE INDEX "_pages_v_version_version_slug_idx" ON "_pages_v" USING btree ("version_slug");
  CREATE INDEX "_pages_v_version_version_path_idx" ON "_pages_v" USING btree ("version_path");
  CREATE INDEX "_pages_v_version_version_path_key_idx" ON "_pages_v" USING btree ("version_path_key");
  CREATE INDEX "_pages_v_version_version_published_at_idx" ON "_pages_v" USING btree ("version_published_at");
  CREATE INDEX "_pages_v_version_version_created_by_idx" ON "_pages_v" USING btree ("version_created_by_id");
  CREATE INDEX "_pages_v_version_source_version_source_source_key_idx" ON "_pages_v" USING btree ("version_source_source_key");
  CREATE INDEX "_pages_v_version_version_updated_at_idx" ON "_pages_v" USING btree ("version_updated_at");
  CREATE INDEX "_pages_v_version_version_created_at_idx" ON "_pages_v" USING btree ("version_created_at");
  CREATE INDEX "_pages_v_version_version__status_idx" ON "_pages_v" USING btree ("version__status");
  CREATE INDEX "_pages_v_created_at_idx" ON "_pages_v" USING btree ("created_at");
  CREATE INDEX "_pages_v_updated_at_idx" ON "_pages_v" USING btree ("updated_at");
  CREATE INDEX "_pages_v_latest_idx" ON "_pages_v" USING btree ("latest");
  CREATE INDEX "_pages_v_autosave_idx" ON "_pages_v" USING btree ("autosave");
  CREATE INDEX "_pages_v_rels_order_idx" ON "_pages_v_rels" USING btree ("order");
  CREATE INDEX "_pages_v_rels_parent_idx" ON "_pages_v_rels" USING btree ("parent_id");
  CREATE INDEX "_pages_v_rels_path_idx" ON "_pages_v_rels" USING btree ("path");
  CREATE INDEX "_pages_v_rels_pages_id_idx" ON "_pages_v_rels" USING btree ("pages_id");
  CREATE INDEX "_pages_v_rels_services_id_idx" ON "_pages_v_rels" USING btree ("services_id");
  CREATE INDEX "_pages_v_rels_posts_id_idx" ON "_pages_v_rels" USING btree ("posts_id");
  CREATE INDEX "_pages_v_rels_case_studies_id_idx" ON "_pages_v_rels" USING btree ("case_studies_id");
  CREATE INDEX "_pages_v_rels_clients_id_idx" ON "_pages_v_rels" USING btree ("clients_id");
  CREATE INDEX "_pages_v_rels_testimonials_id_idx" ON "_pages_v_rels" USING btree ("testimonials_id");
  CREATE INDEX "_pages_v_rels_team_id_idx" ON "_pages_v_rels" USING btree ("team_id");
  CREATE INDEX "services_formats_order_idx" ON "services_formats" USING btree ("_order");
  CREATE INDEX "services_formats_parent_id_idx" ON "services_formats" USING btree ("_parent_id");
  CREATE INDEX "services_deliverables_order_idx" ON "services_deliverables" USING btree ("_order");
  CREATE INDEX "services_deliverables_parent_id_idx" ON "services_deliverables" USING btree ("_parent_id");
  CREATE INDEX "services_blocks_hero_order_idx" ON "services_blocks_hero" USING btree ("_order");
  CREATE INDEX "services_blocks_hero_parent_id_idx" ON "services_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "services_blocks_hero_path_idx" ON "services_blocks_hero" USING btree ("_path");
  CREATE INDEX "services_blocks_hero_media_idx" ON "services_blocks_hero" USING btree ("media_id");
  CREATE INDEX "services_blocks_hero_video_idx" ON "services_blocks_hero" USING btree ("video_id");
  CREATE INDEX "services_blocks_rich_text_order_idx" ON "services_blocks_rich_text" USING btree ("_order");
  CREATE INDEX "services_blocks_rich_text_parent_id_idx" ON "services_blocks_rich_text" USING btree ("_parent_id");
  CREATE INDEX "services_blocks_rich_text_path_idx" ON "services_blocks_rich_text" USING btree ("_path");
  CREATE INDEX "services_blocks_text_image_order_idx" ON "services_blocks_text_image" USING btree ("_order");
  CREATE INDEX "services_blocks_text_image_parent_id_idx" ON "services_blocks_text_image" USING btree ("_parent_id");
  CREATE INDEX "services_blocks_text_image_path_idx" ON "services_blocks_text_image" USING btree ("_path");
  CREATE INDEX "services_blocks_text_image_media_idx" ON "services_blocks_text_image" USING btree ("media_id");
  CREATE INDEX "services_blocks_feature_list_items_order_idx" ON "services_blocks_feature_list_items" USING btree ("_order");
  CREATE INDEX "services_blocks_feature_list_items_parent_id_idx" ON "services_blocks_feature_list_items" USING btree ("_parent_id");
  CREATE INDEX "services_blocks_feature_list_items_image_idx" ON "services_blocks_feature_list_items" USING btree ("image_id");
  CREATE INDEX "services_blocks_feature_list_order_idx" ON "services_blocks_feature_list" USING btree ("_order");
  CREATE INDEX "services_blocks_feature_list_parent_id_idx" ON "services_blocks_feature_list" USING btree ("_parent_id");
  CREATE INDEX "services_blocks_feature_list_path_idx" ON "services_blocks_feature_list" USING btree ("_path");
  CREATE INDEX "services_blocks_feature_list_side_image_idx" ON "services_blocks_feature_list" USING btree ("side_image_id");
  CREATE INDEX "services_blocks_service_cards_order_idx" ON "services_blocks_service_cards" USING btree ("_order");
  CREATE INDEX "services_blocks_service_cards_parent_id_idx" ON "services_blocks_service_cards" USING btree ("_parent_id");
  CREATE INDEX "services_blocks_service_cards_path_idx" ON "services_blocks_service_cards" USING btree ("_path");
  CREATE INDEX "services_blocks_service_cards_group_idx" ON "services_blocks_service_cards" USING btree ("group_id");
  CREATE INDEX "services_blocks_portfolio_grid_order_idx" ON "services_blocks_portfolio_grid" USING btree ("_order");
  CREATE INDEX "services_blocks_portfolio_grid_parent_id_idx" ON "services_blocks_portfolio_grid" USING btree ("_parent_id");
  CREATE INDEX "services_blocks_portfolio_grid_path_idx" ON "services_blocks_portfolio_grid" USING btree ("_path");
  CREATE INDEX "services_blocks_gallery_images_order_idx" ON "services_blocks_gallery_images" USING btree ("_order");
  CREATE INDEX "services_blocks_gallery_images_parent_id_idx" ON "services_blocks_gallery_images" USING btree ("_parent_id");
  CREATE INDEX "services_blocks_gallery_images_media_idx" ON "services_blocks_gallery_images" USING btree ("media_id");
  CREATE INDEX "services_blocks_gallery_order_idx" ON "services_blocks_gallery" USING btree ("_order");
  CREATE INDEX "services_blocks_gallery_parent_id_idx" ON "services_blocks_gallery" USING btree ("_parent_id");
  CREATE INDEX "services_blocks_gallery_path_idx" ON "services_blocks_gallery" USING btree ("_path");
  CREATE INDEX "services_blocks_logo_cloud_order_idx" ON "services_blocks_logo_cloud" USING btree ("_order");
  CREATE INDEX "services_blocks_logo_cloud_parent_id_idx" ON "services_blocks_logo_cloud" USING btree ("_parent_id");
  CREATE INDEX "services_blocks_logo_cloud_path_idx" ON "services_blocks_logo_cloud" USING btree ("_path");
  CREATE INDEX "services_blocks_testimonials_order_idx" ON "services_blocks_testimonials" USING btree ("_order");
  CREATE INDEX "services_blocks_testimonials_parent_id_idx" ON "services_blocks_testimonials" USING btree ("_parent_id");
  CREATE INDEX "services_blocks_testimonials_path_idx" ON "services_blocks_testimonials" USING btree ("_path");
  CREATE INDEX "services_blocks_stats_items_order_idx" ON "services_blocks_stats_items" USING btree ("_order");
  CREATE INDEX "services_blocks_stats_items_parent_id_idx" ON "services_blocks_stats_items" USING btree ("_parent_id");
  CREATE INDEX "services_blocks_stats_order_idx" ON "services_blocks_stats" USING btree ("_order");
  CREATE INDEX "services_blocks_stats_parent_id_idx" ON "services_blocks_stats" USING btree ("_parent_id");
  CREATE INDEX "services_blocks_stats_path_idx" ON "services_blocks_stats" USING btree ("_path");
  CREATE INDEX "services_blocks_process_steps_order_idx" ON "services_blocks_process_steps" USING btree ("_order");
  CREATE INDEX "services_blocks_process_steps_parent_id_idx" ON "services_blocks_process_steps" USING btree ("_parent_id");
  CREATE INDEX "services_blocks_process_steps_media_idx" ON "services_blocks_process_steps" USING btree ("media_id");
  CREATE INDEX "services_blocks_process_order_idx" ON "services_blocks_process" USING btree ("_order");
  CREATE INDEX "services_blocks_process_parent_id_idx" ON "services_blocks_process" USING btree ("_parent_id");
  CREATE INDEX "services_blocks_process_path_idx" ON "services_blocks_process" USING btree ("_path");
  CREATE INDEX "services_blocks_faq_items_order_idx" ON "services_blocks_faq_items" USING btree ("_order");
  CREATE INDEX "services_blocks_faq_items_parent_id_idx" ON "services_blocks_faq_items" USING btree ("_parent_id");
  CREATE INDEX "services_blocks_faq_order_idx" ON "services_blocks_faq" USING btree ("_order");
  CREATE INDEX "services_blocks_faq_parent_id_idx" ON "services_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "services_blocks_faq_path_idx" ON "services_blocks_faq" USING btree ("_path");
  CREATE INDEX "services_blocks_video_embed_order_idx" ON "services_blocks_video_embed" USING btree ("_order");
  CREATE INDEX "services_blocks_video_embed_parent_id_idx" ON "services_blocks_video_embed" USING btree ("_parent_id");
  CREATE INDEX "services_blocks_video_embed_path_idx" ON "services_blocks_video_embed" USING btree ("_path");
  CREATE INDEX "services_blocks_video_embed_video_idx" ON "services_blocks_video_embed" USING btree ("video_id");
  CREATE INDEX "services_blocks_video_embed_poster_idx" ON "services_blocks_video_embed" USING btree ("poster_id");
  CREATE INDEX "services_blocks_article_feed_order_idx" ON "services_blocks_article_feed" USING btree ("_order");
  CREATE INDEX "services_blocks_article_feed_parent_id_idx" ON "services_blocks_article_feed" USING btree ("_parent_id");
  CREATE INDEX "services_blocks_article_feed_path_idx" ON "services_blocks_article_feed" USING btree ("_path");
  CREATE INDEX "services_blocks_article_feed_category_idx" ON "services_blocks_article_feed" USING btree ("category_id");
  CREATE INDEX "services_blocks_article_feed_service_idx" ON "services_blocks_article_feed" USING btree ("service_id");
  CREATE INDEX "services_blocks_enquiry_form_order_idx" ON "services_blocks_enquiry_form" USING btree ("_order");
  CREATE INDEX "services_blocks_enquiry_form_parent_id_idx" ON "services_blocks_enquiry_form" USING btree ("_parent_id");
  CREATE INDEX "services_blocks_enquiry_form_path_idx" ON "services_blocks_enquiry_form" USING btree ("_path");
  CREATE INDEX "services_blocks_enquiry_form_form_idx" ON "services_blocks_enquiry_form" USING btree ("form_id");
  CREATE INDEX "services_blocks_contact_details_order_idx" ON "services_blocks_contact_details" USING btree ("_order");
  CREATE INDEX "services_blocks_contact_details_parent_id_idx" ON "services_blocks_contact_details" USING btree ("_parent_id");
  CREATE INDEX "services_blocks_contact_details_path_idx" ON "services_blocks_contact_details" USING btree ("_path");
  CREATE INDEX "services_blocks_cta_buttons_order_idx" ON "services_blocks_cta_buttons" USING btree ("_order");
  CREATE INDEX "services_blocks_cta_buttons_parent_id_idx" ON "services_blocks_cta_buttons" USING btree ("_parent_id");
  CREATE INDEX "services_blocks_cta_order_idx" ON "services_blocks_cta" USING btree ("_order");
  CREATE INDEX "services_blocks_cta_parent_id_idx" ON "services_blocks_cta" USING btree ("_parent_id");
  CREATE INDEX "services_blocks_cta_path_idx" ON "services_blocks_cta" USING btree ("_path");
  CREATE INDEX "services_blocks_team_grid_order_idx" ON "services_blocks_team_grid" USING btree ("_order");
  CREATE INDEX "services_blocks_team_grid_parent_id_idx" ON "services_blocks_team_grid" USING btree ("_parent_id");
  CREATE INDEX "services_blocks_team_grid_path_idx" ON "services_blocks_team_grid" USING btree ("_path");
  CREATE INDEX "services_blocks_comparison_table_columns_order_idx" ON "services_blocks_comparison_table_columns" USING btree ("_order");
  CREATE INDEX "services_blocks_comparison_table_columns_parent_id_idx" ON "services_blocks_comparison_table_columns" USING btree ("_parent_id");
  CREATE INDEX "services_blocks_comparison_table_rows_cells_order_idx" ON "services_blocks_comparison_table_rows_cells" USING btree ("_order");
  CREATE INDEX "services_blocks_comparison_table_rows_cells_parent_id_idx" ON "services_blocks_comparison_table_rows_cells" USING btree ("_parent_id");
  CREATE INDEX "services_blocks_comparison_table_rows_order_idx" ON "services_blocks_comparison_table_rows" USING btree ("_order");
  CREATE INDEX "services_blocks_comparison_table_rows_parent_id_idx" ON "services_blocks_comparison_table_rows" USING btree ("_parent_id");
  CREATE INDEX "services_blocks_comparison_table_order_idx" ON "services_blocks_comparison_table" USING btree ("_order");
  CREATE INDEX "services_blocks_comparison_table_parent_id_idx" ON "services_blocks_comparison_table" USING btree ("_parent_id");
  CREATE INDEX "services_blocks_comparison_table_path_idx" ON "services_blocks_comparison_table" USING btree ("_path");
  CREATE INDEX "services_blocks_download_card_order_idx" ON "services_blocks_download_card" USING btree ("_order");
  CREATE INDEX "services_blocks_download_card_parent_id_idx" ON "services_blocks_download_card" USING btree ("_parent_id");
  CREATE INDEX "services_blocks_download_card_path_idx" ON "services_blocks_download_card" USING btree ("_path");
  CREATE INDEX "services_blocks_download_card_file_idx" ON "services_blocks_download_card" USING btree ("file_id");
  CREATE INDEX "services_blocks_related_content_order_idx" ON "services_blocks_related_content" USING btree ("_order");
  CREATE INDEX "services_blocks_related_content_parent_id_idx" ON "services_blocks_related_content" USING btree ("_parent_id");
  CREATE INDEX "services_blocks_related_content_path_idx" ON "services_blocks_related_content" USING btree ("_path");
  CREATE INDEX "services_blocks_image_quote_order_idx" ON "services_blocks_image_quote" USING btree ("_order");
  CREATE INDEX "services_blocks_image_quote_parent_id_idx" ON "services_blocks_image_quote" USING btree ("_parent_id");
  CREATE INDEX "services_blocks_image_quote_path_idx" ON "services_blocks_image_quote" USING btree ("_path");
  CREATE INDEX "services_blocks_image_quote_media_idx" ON "services_blocks_image_quote" USING btree ("media_id");
  CREATE INDEX "services_blocks_campaign_details_formats_order_idx" ON "services_blocks_campaign_details_formats" USING btree ("_order");
  CREATE INDEX "services_blocks_campaign_details_formats_parent_id_idx" ON "services_blocks_campaign_details_formats" USING btree ("_parent_id");
  CREATE INDEX "services_blocks_campaign_details_deliverables_order_idx" ON "services_blocks_campaign_details_deliverables" USING btree ("_order");
  CREATE INDEX "services_blocks_campaign_details_deliverables_parent_id_idx" ON "services_blocks_campaign_details_deliverables" USING btree ("_parent_id");
  CREATE INDEX "services_blocks_campaign_details_order_idx" ON "services_blocks_campaign_details" USING btree ("_order");
  CREATE INDEX "services_blocks_campaign_details_parent_id_idx" ON "services_blocks_campaign_details" USING btree ("_parent_id");
  CREATE INDEX "services_blocks_campaign_details_path_idx" ON "services_blocks_campaign_details" USING btree ("_path");
  CREATE INDEX "services_blocks_divider_order_idx" ON "services_blocks_divider" USING btree ("_order");
  CREATE INDEX "services_blocks_divider_parent_id_idx" ON "services_blocks_divider" USING btree ("_parent_id");
  CREATE INDEX "services_blocks_divider_path_idx" ON "services_blocks_divider" USING btree ("_path");
  CREATE INDEX "services_cover_image_idx" ON "services" USING btree ("cover_image_id");
  CREATE INDEX "services_meta_meta_image_idx" ON "services" USING btree ("meta_image_id");
  CREATE INDEX "services_group_idx" ON "services" USING btree ("group_id");
  CREATE INDEX "services_slug_idx" ON "services" USING btree ("slug");
  CREATE INDEX "services_path_idx" ON "services" USING btree ("path");
  CREATE INDEX "services_path_key_idx" ON "services" USING btree ("path_key");
  CREATE INDEX "services_published_at_idx" ON "services" USING btree ("published_at");
  CREATE INDEX "services_created_by_idx" ON "services" USING btree ("created_by_id");
  CREATE INDEX "services_source_source_source_key_idx" ON "services" USING btree ("source_source_key");
  CREATE INDEX "services_updated_at_idx" ON "services" USING btree ("updated_at");
  CREATE INDEX "services_created_at_idx" ON "services" USING btree ("created_at");
  CREATE INDEX "services__status_idx" ON "services" USING btree ("_status");
  CREATE INDEX "services_rels_order_idx" ON "services_rels" USING btree ("order");
  CREATE INDEX "services_rels_parent_idx" ON "services_rels" USING btree ("parent_id");
  CREATE INDEX "services_rels_path_idx" ON "services_rels" USING btree ("path");
  CREATE INDEX "services_rels_pages_id_idx" ON "services_rels" USING btree ("pages_id");
  CREATE INDEX "services_rels_services_id_idx" ON "services_rels" USING btree ("services_id");
  CREATE INDEX "services_rels_posts_id_idx" ON "services_rels" USING btree ("posts_id");
  CREATE INDEX "services_rels_case_studies_id_idx" ON "services_rels" USING btree ("case_studies_id");
  CREATE INDEX "services_rels_clients_id_idx" ON "services_rels" USING btree ("clients_id");
  CREATE INDEX "services_rels_testimonials_id_idx" ON "services_rels" USING btree ("testimonials_id");
  CREATE INDEX "services_rels_team_id_idx" ON "services_rels" USING btree ("team_id");
  CREATE INDEX "_services_v_version_formats_order_idx" ON "_services_v_version_formats" USING btree ("_order");
  CREATE INDEX "_services_v_version_formats_parent_id_idx" ON "_services_v_version_formats" USING btree ("_parent_id");
  CREATE INDEX "_services_v_version_deliverables_order_idx" ON "_services_v_version_deliverables" USING btree ("_order");
  CREATE INDEX "_services_v_version_deliverables_parent_id_idx" ON "_services_v_version_deliverables" USING btree ("_parent_id");
  CREATE INDEX "_services_v_blocks_hero_order_idx" ON "_services_v_blocks_hero" USING btree ("_order");
  CREATE INDEX "_services_v_blocks_hero_parent_id_idx" ON "_services_v_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "_services_v_blocks_hero_path_idx" ON "_services_v_blocks_hero" USING btree ("_path");
  CREATE INDEX "_services_v_blocks_hero_media_idx" ON "_services_v_blocks_hero" USING btree ("media_id");
  CREATE INDEX "_services_v_blocks_hero_video_idx" ON "_services_v_blocks_hero" USING btree ("video_id");
  CREATE INDEX "_services_v_blocks_rich_text_order_idx" ON "_services_v_blocks_rich_text" USING btree ("_order");
  CREATE INDEX "_services_v_blocks_rich_text_parent_id_idx" ON "_services_v_blocks_rich_text" USING btree ("_parent_id");
  CREATE INDEX "_services_v_blocks_rich_text_path_idx" ON "_services_v_blocks_rich_text" USING btree ("_path");
  CREATE INDEX "_services_v_blocks_text_image_order_idx" ON "_services_v_blocks_text_image" USING btree ("_order");
  CREATE INDEX "_services_v_blocks_text_image_parent_id_idx" ON "_services_v_blocks_text_image" USING btree ("_parent_id");
  CREATE INDEX "_services_v_blocks_text_image_path_idx" ON "_services_v_blocks_text_image" USING btree ("_path");
  CREATE INDEX "_services_v_blocks_text_image_media_idx" ON "_services_v_blocks_text_image" USING btree ("media_id");
  CREATE INDEX "_services_v_blocks_feature_list_items_order_idx" ON "_services_v_blocks_feature_list_items" USING btree ("_order");
  CREATE INDEX "_services_v_blocks_feature_list_items_parent_id_idx" ON "_services_v_blocks_feature_list_items" USING btree ("_parent_id");
  CREATE INDEX "_services_v_blocks_feature_list_items_image_idx" ON "_services_v_blocks_feature_list_items" USING btree ("image_id");
  CREATE INDEX "_services_v_blocks_feature_list_order_idx" ON "_services_v_blocks_feature_list" USING btree ("_order");
  CREATE INDEX "_services_v_blocks_feature_list_parent_id_idx" ON "_services_v_blocks_feature_list" USING btree ("_parent_id");
  CREATE INDEX "_services_v_blocks_feature_list_path_idx" ON "_services_v_blocks_feature_list" USING btree ("_path");
  CREATE INDEX "_services_v_blocks_feature_list_side_image_idx" ON "_services_v_blocks_feature_list" USING btree ("side_image_id");
  CREATE INDEX "_services_v_blocks_service_cards_order_idx" ON "_services_v_blocks_service_cards" USING btree ("_order");
  CREATE INDEX "_services_v_blocks_service_cards_parent_id_idx" ON "_services_v_blocks_service_cards" USING btree ("_parent_id");
  CREATE INDEX "_services_v_blocks_service_cards_path_idx" ON "_services_v_blocks_service_cards" USING btree ("_path");
  CREATE INDEX "_services_v_blocks_service_cards_group_idx" ON "_services_v_blocks_service_cards" USING btree ("group_id");
  CREATE INDEX "_services_v_blocks_portfolio_grid_order_idx" ON "_services_v_blocks_portfolio_grid" USING btree ("_order");
  CREATE INDEX "_services_v_blocks_portfolio_grid_parent_id_idx" ON "_services_v_blocks_portfolio_grid" USING btree ("_parent_id");
  CREATE INDEX "_services_v_blocks_portfolio_grid_path_idx" ON "_services_v_blocks_portfolio_grid" USING btree ("_path");
  CREATE INDEX "_services_v_blocks_gallery_images_order_idx" ON "_services_v_blocks_gallery_images" USING btree ("_order");
  CREATE INDEX "_services_v_blocks_gallery_images_parent_id_idx" ON "_services_v_blocks_gallery_images" USING btree ("_parent_id");
  CREATE INDEX "_services_v_blocks_gallery_images_media_idx" ON "_services_v_blocks_gallery_images" USING btree ("media_id");
  CREATE INDEX "_services_v_blocks_gallery_order_idx" ON "_services_v_blocks_gallery" USING btree ("_order");
  CREATE INDEX "_services_v_blocks_gallery_parent_id_idx" ON "_services_v_blocks_gallery" USING btree ("_parent_id");
  CREATE INDEX "_services_v_blocks_gallery_path_idx" ON "_services_v_blocks_gallery" USING btree ("_path");
  CREATE INDEX "_services_v_blocks_logo_cloud_order_idx" ON "_services_v_blocks_logo_cloud" USING btree ("_order");
  CREATE INDEX "_services_v_blocks_logo_cloud_parent_id_idx" ON "_services_v_blocks_logo_cloud" USING btree ("_parent_id");
  CREATE INDEX "_services_v_blocks_logo_cloud_path_idx" ON "_services_v_blocks_logo_cloud" USING btree ("_path");
  CREATE INDEX "_services_v_blocks_testimonials_order_idx" ON "_services_v_blocks_testimonials" USING btree ("_order");
  CREATE INDEX "_services_v_blocks_testimonials_parent_id_idx" ON "_services_v_blocks_testimonials" USING btree ("_parent_id");
  CREATE INDEX "_services_v_blocks_testimonials_path_idx" ON "_services_v_blocks_testimonials" USING btree ("_path");
  CREATE INDEX "_services_v_blocks_stats_items_order_idx" ON "_services_v_blocks_stats_items" USING btree ("_order");
  CREATE INDEX "_services_v_blocks_stats_items_parent_id_idx" ON "_services_v_blocks_stats_items" USING btree ("_parent_id");
  CREATE INDEX "_services_v_blocks_stats_order_idx" ON "_services_v_blocks_stats" USING btree ("_order");
  CREATE INDEX "_services_v_blocks_stats_parent_id_idx" ON "_services_v_blocks_stats" USING btree ("_parent_id");
  CREATE INDEX "_services_v_blocks_stats_path_idx" ON "_services_v_blocks_stats" USING btree ("_path");
  CREATE INDEX "_services_v_blocks_process_steps_order_idx" ON "_services_v_blocks_process_steps" USING btree ("_order");
  CREATE INDEX "_services_v_blocks_process_steps_parent_id_idx" ON "_services_v_blocks_process_steps" USING btree ("_parent_id");
  CREATE INDEX "_services_v_blocks_process_steps_media_idx" ON "_services_v_blocks_process_steps" USING btree ("media_id");
  CREATE INDEX "_services_v_blocks_process_order_idx" ON "_services_v_blocks_process" USING btree ("_order");
  CREATE INDEX "_services_v_blocks_process_parent_id_idx" ON "_services_v_blocks_process" USING btree ("_parent_id");
  CREATE INDEX "_services_v_blocks_process_path_idx" ON "_services_v_blocks_process" USING btree ("_path");
  CREATE INDEX "_services_v_blocks_faq_items_order_idx" ON "_services_v_blocks_faq_items" USING btree ("_order");
  CREATE INDEX "_services_v_blocks_faq_items_parent_id_idx" ON "_services_v_blocks_faq_items" USING btree ("_parent_id");
  CREATE INDEX "_services_v_blocks_faq_order_idx" ON "_services_v_blocks_faq" USING btree ("_order");
  CREATE INDEX "_services_v_blocks_faq_parent_id_idx" ON "_services_v_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "_services_v_blocks_faq_path_idx" ON "_services_v_blocks_faq" USING btree ("_path");
  CREATE INDEX "_services_v_blocks_video_embed_order_idx" ON "_services_v_blocks_video_embed" USING btree ("_order");
  CREATE INDEX "_services_v_blocks_video_embed_parent_id_idx" ON "_services_v_blocks_video_embed" USING btree ("_parent_id");
  CREATE INDEX "_services_v_blocks_video_embed_path_idx" ON "_services_v_blocks_video_embed" USING btree ("_path");
  CREATE INDEX "_services_v_blocks_video_embed_video_idx" ON "_services_v_blocks_video_embed" USING btree ("video_id");
  CREATE INDEX "_services_v_blocks_video_embed_poster_idx" ON "_services_v_blocks_video_embed" USING btree ("poster_id");
  CREATE INDEX "_services_v_blocks_article_feed_order_idx" ON "_services_v_blocks_article_feed" USING btree ("_order");
  CREATE INDEX "_services_v_blocks_article_feed_parent_id_idx" ON "_services_v_blocks_article_feed" USING btree ("_parent_id");
  CREATE INDEX "_services_v_blocks_article_feed_path_idx" ON "_services_v_blocks_article_feed" USING btree ("_path");
  CREATE INDEX "_services_v_blocks_article_feed_category_idx" ON "_services_v_blocks_article_feed" USING btree ("category_id");
  CREATE INDEX "_services_v_blocks_article_feed_service_idx" ON "_services_v_blocks_article_feed" USING btree ("service_id");
  CREATE INDEX "_services_v_blocks_enquiry_form_order_idx" ON "_services_v_blocks_enquiry_form" USING btree ("_order");
  CREATE INDEX "_services_v_blocks_enquiry_form_parent_id_idx" ON "_services_v_blocks_enquiry_form" USING btree ("_parent_id");
  CREATE INDEX "_services_v_blocks_enquiry_form_path_idx" ON "_services_v_blocks_enquiry_form" USING btree ("_path");
  CREATE INDEX "_services_v_blocks_enquiry_form_form_idx" ON "_services_v_blocks_enquiry_form" USING btree ("form_id");
  CREATE INDEX "_services_v_blocks_contact_details_order_idx" ON "_services_v_blocks_contact_details" USING btree ("_order");
  CREATE INDEX "_services_v_blocks_contact_details_parent_id_idx" ON "_services_v_blocks_contact_details" USING btree ("_parent_id");
  CREATE INDEX "_services_v_blocks_contact_details_path_idx" ON "_services_v_blocks_contact_details" USING btree ("_path");
  CREATE INDEX "_services_v_blocks_cta_buttons_order_idx" ON "_services_v_blocks_cta_buttons" USING btree ("_order");
  CREATE INDEX "_services_v_blocks_cta_buttons_parent_id_idx" ON "_services_v_blocks_cta_buttons" USING btree ("_parent_id");
  CREATE INDEX "_services_v_blocks_cta_order_idx" ON "_services_v_blocks_cta" USING btree ("_order");
  CREATE INDEX "_services_v_blocks_cta_parent_id_idx" ON "_services_v_blocks_cta" USING btree ("_parent_id");
  CREATE INDEX "_services_v_blocks_cta_path_idx" ON "_services_v_blocks_cta" USING btree ("_path");
  CREATE INDEX "_services_v_blocks_team_grid_order_idx" ON "_services_v_blocks_team_grid" USING btree ("_order");
  CREATE INDEX "_services_v_blocks_team_grid_parent_id_idx" ON "_services_v_blocks_team_grid" USING btree ("_parent_id");
  CREATE INDEX "_services_v_blocks_team_grid_path_idx" ON "_services_v_blocks_team_grid" USING btree ("_path");
  CREATE INDEX "_services_v_blocks_comparison_table_columns_order_idx" ON "_services_v_blocks_comparison_table_columns" USING btree ("_order");
  CREATE INDEX "_services_v_blocks_comparison_table_columns_parent_id_idx" ON "_services_v_blocks_comparison_table_columns" USING btree ("_parent_id");
  CREATE INDEX "_services_v_blocks_comparison_table_rows_cells_order_idx" ON "_services_v_blocks_comparison_table_rows_cells" USING btree ("_order");
  CREATE INDEX "_services_v_blocks_comparison_table_rows_cells_parent_id_idx" ON "_services_v_blocks_comparison_table_rows_cells" USING btree ("_parent_id");
  CREATE INDEX "_services_v_blocks_comparison_table_rows_order_idx" ON "_services_v_blocks_comparison_table_rows" USING btree ("_order");
  CREATE INDEX "_services_v_blocks_comparison_table_rows_parent_id_idx" ON "_services_v_blocks_comparison_table_rows" USING btree ("_parent_id");
  CREATE INDEX "_services_v_blocks_comparison_table_order_idx" ON "_services_v_blocks_comparison_table" USING btree ("_order");
  CREATE INDEX "_services_v_blocks_comparison_table_parent_id_idx" ON "_services_v_blocks_comparison_table" USING btree ("_parent_id");
  CREATE INDEX "_services_v_blocks_comparison_table_path_idx" ON "_services_v_blocks_comparison_table" USING btree ("_path");
  CREATE INDEX "_services_v_blocks_download_card_order_idx" ON "_services_v_blocks_download_card" USING btree ("_order");
  CREATE INDEX "_services_v_blocks_download_card_parent_id_idx" ON "_services_v_blocks_download_card" USING btree ("_parent_id");
  CREATE INDEX "_services_v_blocks_download_card_path_idx" ON "_services_v_blocks_download_card" USING btree ("_path");
  CREATE INDEX "_services_v_blocks_download_card_file_idx" ON "_services_v_blocks_download_card" USING btree ("file_id");
  CREATE INDEX "_services_v_blocks_related_content_order_idx" ON "_services_v_blocks_related_content" USING btree ("_order");
  CREATE INDEX "_services_v_blocks_related_content_parent_id_idx" ON "_services_v_blocks_related_content" USING btree ("_parent_id");
  CREATE INDEX "_services_v_blocks_related_content_path_idx" ON "_services_v_blocks_related_content" USING btree ("_path");
  CREATE INDEX "_services_v_blocks_image_quote_order_idx" ON "_services_v_blocks_image_quote" USING btree ("_order");
  CREATE INDEX "_services_v_blocks_image_quote_parent_id_idx" ON "_services_v_blocks_image_quote" USING btree ("_parent_id");
  CREATE INDEX "_services_v_blocks_image_quote_path_idx" ON "_services_v_blocks_image_quote" USING btree ("_path");
  CREATE INDEX "_services_v_blocks_image_quote_media_idx" ON "_services_v_blocks_image_quote" USING btree ("media_id");
  CREATE INDEX "_services_v_blocks_campaign_details_formats_order_idx" ON "_services_v_blocks_campaign_details_formats" USING btree ("_order");
  CREATE INDEX "_services_v_blocks_campaign_details_formats_parent_id_idx" ON "_services_v_blocks_campaign_details_formats" USING btree ("_parent_id");
  CREATE INDEX "_services_v_blocks_campaign_details_deliverables_order_idx" ON "_services_v_blocks_campaign_details_deliverables" USING btree ("_order");
  CREATE INDEX "_services_v_blocks_campaign_details_deliverables_parent_id_idx" ON "_services_v_blocks_campaign_details_deliverables" USING btree ("_parent_id");
  CREATE INDEX "_services_v_blocks_campaign_details_order_idx" ON "_services_v_blocks_campaign_details" USING btree ("_order");
  CREATE INDEX "_services_v_blocks_campaign_details_parent_id_idx" ON "_services_v_blocks_campaign_details" USING btree ("_parent_id");
  CREATE INDEX "_services_v_blocks_campaign_details_path_idx" ON "_services_v_blocks_campaign_details" USING btree ("_path");
  CREATE INDEX "_services_v_blocks_divider_order_idx" ON "_services_v_blocks_divider" USING btree ("_order");
  CREATE INDEX "_services_v_blocks_divider_parent_id_idx" ON "_services_v_blocks_divider" USING btree ("_parent_id");
  CREATE INDEX "_services_v_blocks_divider_path_idx" ON "_services_v_blocks_divider" USING btree ("_path");
  CREATE INDEX "_services_v_parent_idx" ON "_services_v" USING btree ("parent_id");
  CREATE INDEX "_services_v_version_version_cover_image_idx" ON "_services_v" USING btree ("version_cover_image_id");
  CREATE INDEX "_services_v_version_meta_version_meta_image_idx" ON "_services_v" USING btree ("version_meta_image_id");
  CREATE INDEX "_services_v_version_version_group_idx" ON "_services_v" USING btree ("version_group_id");
  CREATE INDEX "_services_v_version_version_slug_idx" ON "_services_v" USING btree ("version_slug");
  CREATE INDEX "_services_v_version_version_path_idx" ON "_services_v" USING btree ("version_path");
  CREATE INDEX "_services_v_version_version_path_key_idx" ON "_services_v" USING btree ("version_path_key");
  CREATE INDEX "_services_v_version_version_published_at_idx" ON "_services_v" USING btree ("version_published_at");
  CREATE INDEX "_services_v_version_version_created_by_idx" ON "_services_v" USING btree ("version_created_by_id");
  CREATE INDEX "_services_v_version_source_version_source_source_key_idx" ON "_services_v" USING btree ("version_source_source_key");
  CREATE INDEX "_services_v_version_version_updated_at_idx" ON "_services_v" USING btree ("version_updated_at");
  CREATE INDEX "_services_v_version_version_created_at_idx" ON "_services_v" USING btree ("version_created_at");
  CREATE INDEX "_services_v_version_version__status_idx" ON "_services_v" USING btree ("version__status");
  CREATE INDEX "_services_v_created_at_idx" ON "_services_v" USING btree ("created_at");
  CREATE INDEX "_services_v_updated_at_idx" ON "_services_v" USING btree ("updated_at");
  CREATE INDEX "_services_v_latest_idx" ON "_services_v" USING btree ("latest");
  CREATE INDEX "_services_v_autosave_idx" ON "_services_v" USING btree ("autosave");
  CREATE INDEX "_services_v_rels_order_idx" ON "_services_v_rels" USING btree ("order");
  CREATE INDEX "_services_v_rels_parent_idx" ON "_services_v_rels" USING btree ("parent_id");
  CREATE INDEX "_services_v_rels_path_idx" ON "_services_v_rels" USING btree ("path");
  CREATE INDEX "_services_v_rels_pages_id_idx" ON "_services_v_rels" USING btree ("pages_id");
  CREATE INDEX "_services_v_rels_services_id_idx" ON "_services_v_rels" USING btree ("services_id");
  CREATE INDEX "_services_v_rels_posts_id_idx" ON "_services_v_rels" USING btree ("posts_id");
  CREATE INDEX "_services_v_rels_case_studies_id_idx" ON "_services_v_rels" USING btree ("case_studies_id");
  CREATE INDEX "_services_v_rels_clients_id_idx" ON "_services_v_rels" USING btree ("clients_id");
  CREATE INDEX "_services_v_rels_testimonials_id_idx" ON "_services_v_rels" USING btree ("testimonials_id");
  CREATE INDEX "_services_v_rels_team_id_idx" ON "_services_v_rels" USING btree ("team_id");
  CREATE UNIQUE INDEX "service_groups_key_idx" ON "service_groups" USING btree ("key");
  CREATE INDEX "service_groups_parent_idx" ON "service_groups" USING btree ("parent_id");
  CREATE INDEX "service_groups_image_idx" ON "service_groups" USING btree ("image_id");
  CREATE INDEX "service_groups_updated_at_idx" ON "service_groups" USING btree ("updated_at");
  CREATE INDEX "service_groups_created_at_idx" ON "service_groups" USING btree ("created_at");
  CREATE INDEX "service_groups_rels_order_idx" ON "service_groups_rels" USING btree ("order");
  CREATE INDEX "service_groups_rels_parent_idx" ON "service_groups_rels" USING btree ("parent_id");
  CREATE INDEX "service_groups_rels_path_idx" ON "service_groups_rels" USING btree ("path");
  CREATE INDEX "service_groups_rels_services_id_idx" ON "service_groups_rels" USING btree ("services_id");
  CREATE INDEX "service_groups_rels_pages_id_idx" ON "service_groups_rels" USING btree ("pages_id");
  CREATE INDEX "posts_blocks_hero_order_idx" ON "posts_blocks_hero" USING btree ("_order");
  CREATE INDEX "posts_blocks_hero_parent_id_idx" ON "posts_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_hero_path_idx" ON "posts_blocks_hero" USING btree ("_path");
  CREATE INDEX "posts_blocks_hero_media_idx" ON "posts_blocks_hero" USING btree ("media_id");
  CREATE INDEX "posts_blocks_hero_video_idx" ON "posts_blocks_hero" USING btree ("video_id");
  CREATE INDEX "posts_blocks_rich_text_order_idx" ON "posts_blocks_rich_text" USING btree ("_order");
  CREATE INDEX "posts_blocks_rich_text_parent_id_idx" ON "posts_blocks_rich_text" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_rich_text_path_idx" ON "posts_blocks_rich_text" USING btree ("_path");
  CREATE INDEX "posts_blocks_text_image_order_idx" ON "posts_blocks_text_image" USING btree ("_order");
  CREATE INDEX "posts_blocks_text_image_parent_id_idx" ON "posts_blocks_text_image" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_text_image_path_idx" ON "posts_blocks_text_image" USING btree ("_path");
  CREATE INDEX "posts_blocks_text_image_media_idx" ON "posts_blocks_text_image" USING btree ("media_id");
  CREATE INDEX "posts_blocks_feature_list_items_order_idx" ON "posts_blocks_feature_list_items" USING btree ("_order");
  CREATE INDEX "posts_blocks_feature_list_items_parent_id_idx" ON "posts_blocks_feature_list_items" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_feature_list_items_image_idx" ON "posts_blocks_feature_list_items" USING btree ("image_id");
  CREATE INDEX "posts_blocks_feature_list_order_idx" ON "posts_blocks_feature_list" USING btree ("_order");
  CREATE INDEX "posts_blocks_feature_list_parent_id_idx" ON "posts_blocks_feature_list" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_feature_list_path_idx" ON "posts_blocks_feature_list" USING btree ("_path");
  CREATE INDEX "posts_blocks_feature_list_side_image_idx" ON "posts_blocks_feature_list" USING btree ("side_image_id");
  CREATE INDEX "posts_blocks_service_cards_order_idx" ON "posts_blocks_service_cards" USING btree ("_order");
  CREATE INDEX "posts_blocks_service_cards_parent_id_idx" ON "posts_blocks_service_cards" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_service_cards_path_idx" ON "posts_blocks_service_cards" USING btree ("_path");
  CREATE INDEX "posts_blocks_service_cards_group_idx" ON "posts_blocks_service_cards" USING btree ("group_id");
  CREATE INDEX "posts_blocks_portfolio_grid_order_idx" ON "posts_blocks_portfolio_grid" USING btree ("_order");
  CREATE INDEX "posts_blocks_portfolio_grid_parent_id_idx" ON "posts_blocks_portfolio_grid" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_portfolio_grid_path_idx" ON "posts_blocks_portfolio_grid" USING btree ("_path");
  CREATE INDEX "posts_blocks_gallery_images_order_idx" ON "posts_blocks_gallery_images" USING btree ("_order");
  CREATE INDEX "posts_blocks_gallery_images_parent_id_idx" ON "posts_blocks_gallery_images" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_gallery_images_media_idx" ON "posts_blocks_gallery_images" USING btree ("media_id");
  CREATE INDEX "posts_blocks_gallery_order_idx" ON "posts_blocks_gallery" USING btree ("_order");
  CREATE INDEX "posts_blocks_gallery_parent_id_idx" ON "posts_blocks_gallery" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_gallery_path_idx" ON "posts_blocks_gallery" USING btree ("_path");
  CREATE INDEX "posts_blocks_logo_cloud_order_idx" ON "posts_blocks_logo_cloud" USING btree ("_order");
  CREATE INDEX "posts_blocks_logo_cloud_parent_id_idx" ON "posts_blocks_logo_cloud" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_logo_cloud_path_idx" ON "posts_blocks_logo_cloud" USING btree ("_path");
  CREATE INDEX "posts_blocks_testimonials_order_idx" ON "posts_blocks_testimonials" USING btree ("_order");
  CREATE INDEX "posts_blocks_testimonials_parent_id_idx" ON "posts_blocks_testimonials" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_testimonials_path_idx" ON "posts_blocks_testimonials" USING btree ("_path");
  CREATE INDEX "posts_blocks_stats_items_order_idx" ON "posts_blocks_stats_items" USING btree ("_order");
  CREATE INDEX "posts_blocks_stats_items_parent_id_idx" ON "posts_blocks_stats_items" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_stats_order_idx" ON "posts_blocks_stats" USING btree ("_order");
  CREATE INDEX "posts_blocks_stats_parent_id_idx" ON "posts_blocks_stats" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_stats_path_idx" ON "posts_blocks_stats" USING btree ("_path");
  CREATE INDEX "posts_blocks_process_steps_order_idx" ON "posts_blocks_process_steps" USING btree ("_order");
  CREATE INDEX "posts_blocks_process_steps_parent_id_idx" ON "posts_blocks_process_steps" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_process_steps_media_idx" ON "posts_blocks_process_steps" USING btree ("media_id");
  CREATE INDEX "posts_blocks_process_order_idx" ON "posts_blocks_process" USING btree ("_order");
  CREATE INDEX "posts_blocks_process_parent_id_idx" ON "posts_blocks_process" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_process_path_idx" ON "posts_blocks_process" USING btree ("_path");
  CREATE INDEX "posts_blocks_faq_items_order_idx" ON "posts_blocks_faq_items" USING btree ("_order");
  CREATE INDEX "posts_blocks_faq_items_parent_id_idx" ON "posts_blocks_faq_items" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_faq_order_idx" ON "posts_blocks_faq" USING btree ("_order");
  CREATE INDEX "posts_blocks_faq_parent_id_idx" ON "posts_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_faq_path_idx" ON "posts_blocks_faq" USING btree ("_path");
  CREATE INDEX "posts_blocks_video_embed_order_idx" ON "posts_blocks_video_embed" USING btree ("_order");
  CREATE INDEX "posts_blocks_video_embed_parent_id_idx" ON "posts_blocks_video_embed" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_video_embed_path_idx" ON "posts_blocks_video_embed" USING btree ("_path");
  CREATE INDEX "posts_blocks_video_embed_video_idx" ON "posts_blocks_video_embed" USING btree ("video_id");
  CREATE INDEX "posts_blocks_video_embed_poster_idx" ON "posts_blocks_video_embed" USING btree ("poster_id");
  CREATE INDEX "posts_blocks_article_feed_order_idx" ON "posts_blocks_article_feed" USING btree ("_order");
  CREATE INDEX "posts_blocks_article_feed_parent_id_idx" ON "posts_blocks_article_feed" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_article_feed_path_idx" ON "posts_blocks_article_feed" USING btree ("_path");
  CREATE INDEX "posts_blocks_article_feed_category_idx" ON "posts_blocks_article_feed" USING btree ("category_id");
  CREATE INDEX "posts_blocks_article_feed_service_idx" ON "posts_blocks_article_feed" USING btree ("service_id");
  CREATE INDEX "posts_blocks_enquiry_form_order_idx" ON "posts_blocks_enquiry_form" USING btree ("_order");
  CREATE INDEX "posts_blocks_enquiry_form_parent_id_idx" ON "posts_blocks_enquiry_form" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_enquiry_form_path_idx" ON "posts_blocks_enquiry_form" USING btree ("_path");
  CREATE INDEX "posts_blocks_enquiry_form_form_idx" ON "posts_blocks_enquiry_form" USING btree ("form_id");
  CREATE INDEX "posts_blocks_contact_details_order_idx" ON "posts_blocks_contact_details" USING btree ("_order");
  CREATE INDEX "posts_blocks_contact_details_parent_id_idx" ON "posts_blocks_contact_details" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_contact_details_path_idx" ON "posts_blocks_contact_details" USING btree ("_path");
  CREATE INDEX "posts_blocks_cta_buttons_order_idx" ON "posts_blocks_cta_buttons" USING btree ("_order");
  CREATE INDEX "posts_blocks_cta_buttons_parent_id_idx" ON "posts_blocks_cta_buttons" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_cta_order_idx" ON "posts_blocks_cta" USING btree ("_order");
  CREATE INDEX "posts_blocks_cta_parent_id_idx" ON "posts_blocks_cta" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_cta_path_idx" ON "posts_blocks_cta" USING btree ("_path");
  CREATE INDEX "posts_blocks_team_grid_order_idx" ON "posts_blocks_team_grid" USING btree ("_order");
  CREATE INDEX "posts_blocks_team_grid_parent_id_idx" ON "posts_blocks_team_grid" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_team_grid_path_idx" ON "posts_blocks_team_grid" USING btree ("_path");
  CREATE INDEX "posts_blocks_comparison_table_columns_order_idx" ON "posts_blocks_comparison_table_columns" USING btree ("_order");
  CREATE INDEX "posts_blocks_comparison_table_columns_parent_id_idx" ON "posts_blocks_comparison_table_columns" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_comparison_table_rows_cells_order_idx" ON "posts_blocks_comparison_table_rows_cells" USING btree ("_order");
  CREATE INDEX "posts_blocks_comparison_table_rows_cells_parent_id_idx" ON "posts_blocks_comparison_table_rows_cells" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_comparison_table_rows_order_idx" ON "posts_blocks_comparison_table_rows" USING btree ("_order");
  CREATE INDEX "posts_blocks_comparison_table_rows_parent_id_idx" ON "posts_blocks_comparison_table_rows" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_comparison_table_order_idx" ON "posts_blocks_comparison_table" USING btree ("_order");
  CREATE INDEX "posts_blocks_comparison_table_parent_id_idx" ON "posts_blocks_comparison_table" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_comparison_table_path_idx" ON "posts_blocks_comparison_table" USING btree ("_path");
  CREATE INDEX "posts_blocks_download_card_order_idx" ON "posts_blocks_download_card" USING btree ("_order");
  CREATE INDEX "posts_blocks_download_card_parent_id_idx" ON "posts_blocks_download_card" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_download_card_path_idx" ON "posts_blocks_download_card" USING btree ("_path");
  CREATE INDEX "posts_blocks_download_card_file_idx" ON "posts_blocks_download_card" USING btree ("file_id");
  CREATE INDEX "posts_blocks_related_content_order_idx" ON "posts_blocks_related_content" USING btree ("_order");
  CREATE INDEX "posts_blocks_related_content_parent_id_idx" ON "posts_blocks_related_content" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_related_content_path_idx" ON "posts_blocks_related_content" USING btree ("_path");
  CREATE INDEX "posts_blocks_image_quote_order_idx" ON "posts_blocks_image_quote" USING btree ("_order");
  CREATE INDEX "posts_blocks_image_quote_parent_id_idx" ON "posts_blocks_image_quote" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_image_quote_path_idx" ON "posts_blocks_image_quote" USING btree ("_path");
  CREATE INDEX "posts_blocks_image_quote_media_idx" ON "posts_blocks_image_quote" USING btree ("media_id");
  CREATE INDEX "posts_blocks_campaign_details_formats_order_idx" ON "posts_blocks_campaign_details_formats" USING btree ("_order");
  CREATE INDEX "posts_blocks_campaign_details_formats_parent_id_idx" ON "posts_blocks_campaign_details_formats" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_campaign_details_deliverables_order_idx" ON "posts_blocks_campaign_details_deliverables" USING btree ("_order");
  CREATE INDEX "posts_blocks_campaign_details_deliverables_parent_id_idx" ON "posts_blocks_campaign_details_deliverables" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_campaign_details_order_idx" ON "posts_blocks_campaign_details" USING btree ("_order");
  CREATE INDEX "posts_blocks_campaign_details_parent_id_idx" ON "posts_blocks_campaign_details" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_campaign_details_path_idx" ON "posts_blocks_campaign_details" USING btree ("_path");
  CREATE INDEX "posts_blocks_divider_order_idx" ON "posts_blocks_divider" USING btree ("_order");
  CREATE INDEX "posts_blocks_divider_parent_id_idx" ON "posts_blocks_divider" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_divider_path_idx" ON "posts_blocks_divider" USING btree ("_path");
  CREATE INDEX "posts_cover_image_idx" ON "posts" USING btree ("cover_image_id");
  CREATE INDEX "posts_client_idx" ON "posts" USING btree ("client_id");
  CREATE INDEX "posts_meta_meta_image_idx" ON "posts" USING btree ("meta_image_id");
  CREATE INDEX "posts_display_type_idx" ON "posts" USING btree ("display_type");
  CREATE INDEX "posts_author_idx" ON "posts" USING btree ("author_id");
  CREATE INDEX "posts_published_at_idx" ON "posts" USING btree ("published_at");
  CREATE INDEX "posts_slug_idx" ON "posts" USING btree ("slug");
  CREATE INDEX "posts_path_idx" ON "posts" USING btree ("path");
  CREATE INDEX "posts_path_key_idx" ON "posts" USING btree ("path_key");
  CREATE INDEX "posts_created_by_idx" ON "posts" USING btree ("created_by_id");
  CREATE INDEX "posts_source_source_source_key_idx" ON "posts" USING btree ("source_source_key");
  CREATE INDEX "posts_updated_at_idx" ON "posts" USING btree ("updated_at");
  CREATE INDEX "posts_created_at_idx" ON "posts" USING btree ("created_at");
  CREATE INDEX "posts__status_idx" ON "posts" USING btree ("_status");
  CREATE INDEX "posts_rels_order_idx" ON "posts_rels" USING btree ("order");
  CREATE INDEX "posts_rels_parent_idx" ON "posts_rels" USING btree ("parent_id");
  CREATE INDEX "posts_rels_path_idx" ON "posts_rels" USING btree ("path");
  CREATE INDEX "posts_rels_pages_id_idx" ON "posts_rels" USING btree ("pages_id");
  CREATE INDEX "posts_rels_services_id_idx" ON "posts_rels" USING btree ("services_id");
  CREATE INDEX "posts_rels_posts_id_idx" ON "posts_rels" USING btree ("posts_id");
  CREATE INDEX "posts_rels_case_studies_id_idx" ON "posts_rels" USING btree ("case_studies_id");
  CREATE INDEX "posts_rels_clients_id_idx" ON "posts_rels" USING btree ("clients_id");
  CREATE INDEX "posts_rels_testimonials_id_idx" ON "posts_rels" USING btree ("testimonials_id");
  CREATE INDEX "posts_rels_team_id_idx" ON "posts_rels" USING btree ("team_id");
  CREATE INDEX "posts_rels_categories_id_idx" ON "posts_rels" USING btree ("categories_id");
  CREATE INDEX "_posts_v_blocks_hero_order_idx" ON "_posts_v_blocks_hero" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_hero_parent_id_idx" ON "_posts_v_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_hero_path_idx" ON "_posts_v_blocks_hero" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_hero_media_idx" ON "_posts_v_blocks_hero" USING btree ("media_id");
  CREATE INDEX "_posts_v_blocks_hero_video_idx" ON "_posts_v_blocks_hero" USING btree ("video_id");
  CREATE INDEX "_posts_v_blocks_rich_text_order_idx" ON "_posts_v_blocks_rich_text" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_rich_text_parent_id_idx" ON "_posts_v_blocks_rich_text" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_rich_text_path_idx" ON "_posts_v_blocks_rich_text" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_text_image_order_idx" ON "_posts_v_blocks_text_image" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_text_image_parent_id_idx" ON "_posts_v_blocks_text_image" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_text_image_path_idx" ON "_posts_v_blocks_text_image" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_text_image_media_idx" ON "_posts_v_blocks_text_image" USING btree ("media_id");
  CREATE INDEX "_posts_v_blocks_feature_list_items_order_idx" ON "_posts_v_blocks_feature_list_items" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_feature_list_items_parent_id_idx" ON "_posts_v_blocks_feature_list_items" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_feature_list_items_image_idx" ON "_posts_v_blocks_feature_list_items" USING btree ("image_id");
  CREATE INDEX "_posts_v_blocks_feature_list_order_idx" ON "_posts_v_blocks_feature_list" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_feature_list_parent_id_idx" ON "_posts_v_blocks_feature_list" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_feature_list_path_idx" ON "_posts_v_blocks_feature_list" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_feature_list_side_image_idx" ON "_posts_v_blocks_feature_list" USING btree ("side_image_id");
  CREATE INDEX "_posts_v_blocks_service_cards_order_idx" ON "_posts_v_blocks_service_cards" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_service_cards_parent_id_idx" ON "_posts_v_blocks_service_cards" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_service_cards_path_idx" ON "_posts_v_blocks_service_cards" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_service_cards_group_idx" ON "_posts_v_blocks_service_cards" USING btree ("group_id");
  CREATE INDEX "_posts_v_blocks_portfolio_grid_order_idx" ON "_posts_v_blocks_portfolio_grid" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_portfolio_grid_parent_id_idx" ON "_posts_v_blocks_portfolio_grid" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_portfolio_grid_path_idx" ON "_posts_v_blocks_portfolio_grid" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_gallery_images_order_idx" ON "_posts_v_blocks_gallery_images" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_gallery_images_parent_id_idx" ON "_posts_v_blocks_gallery_images" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_gallery_images_media_idx" ON "_posts_v_blocks_gallery_images" USING btree ("media_id");
  CREATE INDEX "_posts_v_blocks_gallery_order_idx" ON "_posts_v_blocks_gallery" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_gallery_parent_id_idx" ON "_posts_v_blocks_gallery" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_gallery_path_idx" ON "_posts_v_blocks_gallery" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_logo_cloud_order_idx" ON "_posts_v_blocks_logo_cloud" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_logo_cloud_parent_id_idx" ON "_posts_v_blocks_logo_cloud" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_logo_cloud_path_idx" ON "_posts_v_blocks_logo_cloud" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_testimonials_order_idx" ON "_posts_v_blocks_testimonials" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_testimonials_parent_id_idx" ON "_posts_v_blocks_testimonials" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_testimonials_path_idx" ON "_posts_v_blocks_testimonials" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_stats_items_order_idx" ON "_posts_v_blocks_stats_items" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_stats_items_parent_id_idx" ON "_posts_v_blocks_stats_items" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_stats_order_idx" ON "_posts_v_blocks_stats" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_stats_parent_id_idx" ON "_posts_v_blocks_stats" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_stats_path_idx" ON "_posts_v_blocks_stats" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_process_steps_order_idx" ON "_posts_v_blocks_process_steps" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_process_steps_parent_id_idx" ON "_posts_v_blocks_process_steps" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_process_steps_media_idx" ON "_posts_v_blocks_process_steps" USING btree ("media_id");
  CREATE INDEX "_posts_v_blocks_process_order_idx" ON "_posts_v_blocks_process" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_process_parent_id_idx" ON "_posts_v_blocks_process" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_process_path_idx" ON "_posts_v_blocks_process" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_faq_items_order_idx" ON "_posts_v_blocks_faq_items" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_faq_items_parent_id_idx" ON "_posts_v_blocks_faq_items" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_faq_order_idx" ON "_posts_v_blocks_faq" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_faq_parent_id_idx" ON "_posts_v_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_faq_path_idx" ON "_posts_v_blocks_faq" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_video_embed_order_idx" ON "_posts_v_blocks_video_embed" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_video_embed_parent_id_idx" ON "_posts_v_blocks_video_embed" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_video_embed_path_idx" ON "_posts_v_blocks_video_embed" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_video_embed_video_idx" ON "_posts_v_blocks_video_embed" USING btree ("video_id");
  CREATE INDEX "_posts_v_blocks_video_embed_poster_idx" ON "_posts_v_blocks_video_embed" USING btree ("poster_id");
  CREATE INDEX "_posts_v_blocks_article_feed_order_idx" ON "_posts_v_blocks_article_feed" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_article_feed_parent_id_idx" ON "_posts_v_blocks_article_feed" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_article_feed_path_idx" ON "_posts_v_blocks_article_feed" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_article_feed_category_idx" ON "_posts_v_blocks_article_feed" USING btree ("category_id");
  CREATE INDEX "_posts_v_blocks_article_feed_service_idx" ON "_posts_v_blocks_article_feed" USING btree ("service_id");
  CREATE INDEX "_posts_v_blocks_enquiry_form_order_idx" ON "_posts_v_blocks_enquiry_form" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_enquiry_form_parent_id_idx" ON "_posts_v_blocks_enquiry_form" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_enquiry_form_path_idx" ON "_posts_v_blocks_enquiry_form" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_enquiry_form_form_idx" ON "_posts_v_blocks_enquiry_form" USING btree ("form_id");
  CREATE INDEX "_posts_v_blocks_contact_details_order_idx" ON "_posts_v_blocks_contact_details" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_contact_details_parent_id_idx" ON "_posts_v_blocks_contact_details" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_contact_details_path_idx" ON "_posts_v_blocks_contact_details" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_cta_buttons_order_idx" ON "_posts_v_blocks_cta_buttons" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_cta_buttons_parent_id_idx" ON "_posts_v_blocks_cta_buttons" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_cta_order_idx" ON "_posts_v_blocks_cta" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_cta_parent_id_idx" ON "_posts_v_blocks_cta" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_cta_path_idx" ON "_posts_v_blocks_cta" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_team_grid_order_idx" ON "_posts_v_blocks_team_grid" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_team_grid_parent_id_idx" ON "_posts_v_blocks_team_grid" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_team_grid_path_idx" ON "_posts_v_blocks_team_grid" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_comparison_table_columns_order_idx" ON "_posts_v_blocks_comparison_table_columns" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_comparison_table_columns_parent_id_idx" ON "_posts_v_blocks_comparison_table_columns" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_comparison_table_rows_cells_order_idx" ON "_posts_v_blocks_comparison_table_rows_cells" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_comparison_table_rows_cells_parent_id_idx" ON "_posts_v_blocks_comparison_table_rows_cells" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_comparison_table_rows_order_idx" ON "_posts_v_blocks_comparison_table_rows" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_comparison_table_rows_parent_id_idx" ON "_posts_v_blocks_comparison_table_rows" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_comparison_table_order_idx" ON "_posts_v_blocks_comparison_table" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_comparison_table_parent_id_idx" ON "_posts_v_blocks_comparison_table" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_comparison_table_path_idx" ON "_posts_v_blocks_comparison_table" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_download_card_order_idx" ON "_posts_v_blocks_download_card" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_download_card_parent_id_idx" ON "_posts_v_blocks_download_card" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_download_card_path_idx" ON "_posts_v_blocks_download_card" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_download_card_file_idx" ON "_posts_v_blocks_download_card" USING btree ("file_id");
  CREATE INDEX "_posts_v_blocks_related_content_order_idx" ON "_posts_v_blocks_related_content" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_related_content_parent_id_idx" ON "_posts_v_blocks_related_content" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_related_content_path_idx" ON "_posts_v_blocks_related_content" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_image_quote_order_idx" ON "_posts_v_blocks_image_quote" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_image_quote_parent_id_idx" ON "_posts_v_blocks_image_quote" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_image_quote_path_idx" ON "_posts_v_blocks_image_quote" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_image_quote_media_idx" ON "_posts_v_blocks_image_quote" USING btree ("media_id");
  CREATE INDEX "_posts_v_blocks_campaign_details_formats_order_idx" ON "_posts_v_blocks_campaign_details_formats" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_campaign_details_formats_parent_id_idx" ON "_posts_v_blocks_campaign_details_formats" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_campaign_details_deliverables_order_idx" ON "_posts_v_blocks_campaign_details_deliverables" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_campaign_details_deliverables_parent_id_idx" ON "_posts_v_blocks_campaign_details_deliverables" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_campaign_details_order_idx" ON "_posts_v_blocks_campaign_details" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_campaign_details_parent_id_idx" ON "_posts_v_blocks_campaign_details" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_campaign_details_path_idx" ON "_posts_v_blocks_campaign_details" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_divider_order_idx" ON "_posts_v_blocks_divider" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_divider_parent_id_idx" ON "_posts_v_blocks_divider" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_divider_path_idx" ON "_posts_v_blocks_divider" USING btree ("_path");
  CREATE INDEX "_posts_v_parent_idx" ON "_posts_v" USING btree ("parent_id");
  CREATE INDEX "_posts_v_version_version_cover_image_idx" ON "_posts_v" USING btree ("version_cover_image_id");
  CREATE INDEX "_posts_v_version_version_client_idx" ON "_posts_v" USING btree ("version_client_id");
  CREATE INDEX "_posts_v_version_meta_version_meta_image_idx" ON "_posts_v" USING btree ("version_meta_image_id");
  CREATE INDEX "_posts_v_version_version_display_type_idx" ON "_posts_v" USING btree ("version_display_type");
  CREATE INDEX "_posts_v_version_version_author_idx" ON "_posts_v" USING btree ("version_author_id");
  CREATE INDEX "_posts_v_version_version_published_at_idx" ON "_posts_v" USING btree ("version_published_at");
  CREATE INDEX "_posts_v_version_version_slug_idx" ON "_posts_v" USING btree ("version_slug");
  CREATE INDEX "_posts_v_version_version_path_idx" ON "_posts_v" USING btree ("version_path");
  CREATE INDEX "_posts_v_version_version_path_key_idx" ON "_posts_v" USING btree ("version_path_key");
  CREATE INDEX "_posts_v_version_version_created_by_idx" ON "_posts_v" USING btree ("version_created_by_id");
  CREATE INDEX "_posts_v_version_source_version_source_source_key_idx" ON "_posts_v" USING btree ("version_source_source_key");
  CREATE INDEX "_posts_v_version_version_updated_at_idx" ON "_posts_v" USING btree ("version_updated_at");
  CREATE INDEX "_posts_v_version_version_created_at_idx" ON "_posts_v" USING btree ("version_created_at");
  CREATE INDEX "_posts_v_version_version__status_idx" ON "_posts_v" USING btree ("version__status");
  CREATE INDEX "_posts_v_created_at_idx" ON "_posts_v" USING btree ("created_at");
  CREATE INDEX "_posts_v_updated_at_idx" ON "_posts_v" USING btree ("updated_at");
  CREATE INDEX "_posts_v_latest_idx" ON "_posts_v" USING btree ("latest");
  CREATE INDEX "_posts_v_autosave_idx" ON "_posts_v" USING btree ("autosave");
  CREATE INDEX "_posts_v_rels_order_idx" ON "_posts_v_rels" USING btree ("order");
  CREATE INDEX "_posts_v_rels_parent_idx" ON "_posts_v_rels" USING btree ("parent_id");
  CREATE INDEX "_posts_v_rels_path_idx" ON "_posts_v_rels" USING btree ("path");
  CREATE INDEX "_posts_v_rels_pages_id_idx" ON "_posts_v_rels" USING btree ("pages_id");
  CREATE INDEX "_posts_v_rels_services_id_idx" ON "_posts_v_rels" USING btree ("services_id");
  CREATE INDEX "_posts_v_rels_posts_id_idx" ON "_posts_v_rels" USING btree ("posts_id");
  CREATE INDEX "_posts_v_rels_case_studies_id_idx" ON "_posts_v_rels" USING btree ("case_studies_id");
  CREATE INDEX "_posts_v_rels_clients_id_idx" ON "_posts_v_rels" USING btree ("clients_id");
  CREATE INDEX "_posts_v_rels_testimonials_id_idx" ON "_posts_v_rels" USING btree ("testimonials_id");
  CREATE INDEX "_posts_v_rels_team_id_idx" ON "_posts_v_rels" USING btree ("team_id");
  CREATE INDEX "_posts_v_rels_categories_id_idx" ON "_posts_v_rels" USING btree ("categories_id");
  CREATE INDEX "case_studies_deliverables_order_idx" ON "case_studies_deliverables" USING btree ("_order");
  CREATE INDEX "case_studies_deliverables_parent_id_idx" ON "case_studies_deliverables" USING btree ("_parent_id");
  CREATE INDEX "case_studies_gallery_order_idx" ON "case_studies_gallery" USING btree ("_order");
  CREATE INDEX "case_studies_gallery_parent_id_idx" ON "case_studies_gallery" USING btree ("_parent_id");
  CREATE INDEX "case_studies_gallery_media_idx" ON "case_studies_gallery" USING btree ("media_id");
  CREATE INDEX "case_studies_metrics_order_idx" ON "case_studies_metrics" USING btree ("_order");
  CREATE INDEX "case_studies_metrics_parent_id_idx" ON "case_studies_metrics" USING btree ("_parent_id");
  CREATE INDEX "case_studies_blocks_hero_order_idx" ON "case_studies_blocks_hero" USING btree ("_order");
  CREATE INDEX "case_studies_blocks_hero_parent_id_idx" ON "case_studies_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "case_studies_blocks_hero_path_idx" ON "case_studies_blocks_hero" USING btree ("_path");
  CREATE INDEX "case_studies_blocks_hero_media_idx" ON "case_studies_blocks_hero" USING btree ("media_id");
  CREATE INDEX "case_studies_blocks_hero_video_idx" ON "case_studies_blocks_hero" USING btree ("video_id");
  CREATE INDEX "case_studies_blocks_rich_text_order_idx" ON "case_studies_blocks_rich_text" USING btree ("_order");
  CREATE INDEX "case_studies_blocks_rich_text_parent_id_idx" ON "case_studies_blocks_rich_text" USING btree ("_parent_id");
  CREATE INDEX "case_studies_blocks_rich_text_path_idx" ON "case_studies_blocks_rich_text" USING btree ("_path");
  CREATE INDEX "case_studies_blocks_text_image_order_idx" ON "case_studies_blocks_text_image" USING btree ("_order");
  CREATE INDEX "case_studies_blocks_text_image_parent_id_idx" ON "case_studies_blocks_text_image" USING btree ("_parent_id");
  CREATE INDEX "case_studies_blocks_text_image_path_idx" ON "case_studies_blocks_text_image" USING btree ("_path");
  CREATE INDEX "case_studies_blocks_text_image_media_idx" ON "case_studies_blocks_text_image" USING btree ("media_id");
  CREATE INDEX "case_studies_blocks_feature_list_items_order_idx" ON "case_studies_blocks_feature_list_items" USING btree ("_order");
  CREATE INDEX "case_studies_blocks_feature_list_items_parent_id_idx" ON "case_studies_blocks_feature_list_items" USING btree ("_parent_id");
  CREATE INDEX "case_studies_blocks_feature_list_items_image_idx" ON "case_studies_blocks_feature_list_items" USING btree ("image_id");
  CREATE INDEX "case_studies_blocks_feature_list_order_idx" ON "case_studies_blocks_feature_list" USING btree ("_order");
  CREATE INDEX "case_studies_blocks_feature_list_parent_id_idx" ON "case_studies_blocks_feature_list" USING btree ("_parent_id");
  CREATE INDEX "case_studies_blocks_feature_list_path_idx" ON "case_studies_blocks_feature_list" USING btree ("_path");
  CREATE INDEX "case_studies_blocks_feature_list_side_image_idx" ON "case_studies_blocks_feature_list" USING btree ("side_image_id");
  CREATE INDEX "case_studies_blocks_service_cards_order_idx" ON "case_studies_blocks_service_cards" USING btree ("_order");
  CREATE INDEX "case_studies_blocks_service_cards_parent_id_idx" ON "case_studies_blocks_service_cards" USING btree ("_parent_id");
  CREATE INDEX "case_studies_blocks_service_cards_path_idx" ON "case_studies_blocks_service_cards" USING btree ("_path");
  CREATE INDEX "case_studies_blocks_service_cards_group_idx" ON "case_studies_blocks_service_cards" USING btree ("group_id");
  CREATE INDEX "case_studies_blocks_portfolio_grid_order_idx" ON "case_studies_blocks_portfolio_grid" USING btree ("_order");
  CREATE INDEX "case_studies_blocks_portfolio_grid_parent_id_idx" ON "case_studies_blocks_portfolio_grid" USING btree ("_parent_id");
  CREATE INDEX "case_studies_blocks_portfolio_grid_path_idx" ON "case_studies_blocks_portfolio_grid" USING btree ("_path");
  CREATE INDEX "case_studies_blocks_gallery_images_order_idx" ON "case_studies_blocks_gallery_images" USING btree ("_order");
  CREATE INDEX "case_studies_blocks_gallery_images_parent_id_idx" ON "case_studies_blocks_gallery_images" USING btree ("_parent_id");
  CREATE INDEX "case_studies_blocks_gallery_images_media_idx" ON "case_studies_blocks_gallery_images" USING btree ("media_id");
  CREATE INDEX "case_studies_blocks_gallery_order_idx" ON "case_studies_blocks_gallery" USING btree ("_order");
  CREATE INDEX "case_studies_blocks_gallery_parent_id_idx" ON "case_studies_blocks_gallery" USING btree ("_parent_id");
  CREATE INDEX "case_studies_blocks_gallery_path_idx" ON "case_studies_blocks_gallery" USING btree ("_path");
  CREATE INDEX "case_studies_blocks_logo_cloud_order_idx" ON "case_studies_blocks_logo_cloud" USING btree ("_order");
  CREATE INDEX "case_studies_blocks_logo_cloud_parent_id_idx" ON "case_studies_blocks_logo_cloud" USING btree ("_parent_id");
  CREATE INDEX "case_studies_blocks_logo_cloud_path_idx" ON "case_studies_blocks_logo_cloud" USING btree ("_path");
  CREATE INDEX "case_studies_blocks_testimonials_order_idx" ON "case_studies_blocks_testimonials" USING btree ("_order");
  CREATE INDEX "case_studies_blocks_testimonials_parent_id_idx" ON "case_studies_blocks_testimonials" USING btree ("_parent_id");
  CREATE INDEX "case_studies_blocks_testimonials_path_idx" ON "case_studies_blocks_testimonials" USING btree ("_path");
  CREATE INDEX "case_studies_blocks_stats_items_order_idx" ON "case_studies_blocks_stats_items" USING btree ("_order");
  CREATE INDEX "case_studies_blocks_stats_items_parent_id_idx" ON "case_studies_blocks_stats_items" USING btree ("_parent_id");
  CREATE INDEX "case_studies_blocks_stats_order_idx" ON "case_studies_blocks_stats" USING btree ("_order");
  CREATE INDEX "case_studies_blocks_stats_parent_id_idx" ON "case_studies_blocks_stats" USING btree ("_parent_id");
  CREATE INDEX "case_studies_blocks_stats_path_idx" ON "case_studies_blocks_stats" USING btree ("_path");
  CREATE INDEX "case_studies_blocks_process_steps_order_idx" ON "case_studies_blocks_process_steps" USING btree ("_order");
  CREATE INDEX "case_studies_blocks_process_steps_parent_id_idx" ON "case_studies_blocks_process_steps" USING btree ("_parent_id");
  CREATE INDEX "case_studies_blocks_process_steps_media_idx" ON "case_studies_blocks_process_steps" USING btree ("media_id");
  CREATE INDEX "case_studies_blocks_process_order_idx" ON "case_studies_blocks_process" USING btree ("_order");
  CREATE INDEX "case_studies_blocks_process_parent_id_idx" ON "case_studies_blocks_process" USING btree ("_parent_id");
  CREATE INDEX "case_studies_blocks_process_path_idx" ON "case_studies_blocks_process" USING btree ("_path");
  CREATE INDEX "case_studies_blocks_faq_items_order_idx" ON "case_studies_blocks_faq_items" USING btree ("_order");
  CREATE INDEX "case_studies_blocks_faq_items_parent_id_idx" ON "case_studies_blocks_faq_items" USING btree ("_parent_id");
  CREATE INDEX "case_studies_blocks_faq_order_idx" ON "case_studies_blocks_faq" USING btree ("_order");
  CREATE INDEX "case_studies_blocks_faq_parent_id_idx" ON "case_studies_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "case_studies_blocks_faq_path_idx" ON "case_studies_blocks_faq" USING btree ("_path");
  CREATE INDEX "case_studies_blocks_video_embed_order_idx" ON "case_studies_blocks_video_embed" USING btree ("_order");
  CREATE INDEX "case_studies_blocks_video_embed_parent_id_idx" ON "case_studies_blocks_video_embed" USING btree ("_parent_id");
  CREATE INDEX "case_studies_blocks_video_embed_path_idx" ON "case_studies_blocks_video_embed" USING btree ("_path");
  CREATE INDEX "case_studies_blocks_video_embed_video_idx" ON "case_studies_blocks_video_embed" USING btree ("video_id");
  CREATE INDEX "case_studies_blocks_video_embed_poster_idx" ON "case_studies_blocks_video_embed" USING btree ("poster_id");
  CREATE INDEX "case_studies_blocks_article_feed_order_idx" ON "case_studies_blocks_article_feed" USING btree ("_order");
  CREATE INDEX "case_studies_blocks_article_feed_parent_id_idx" ON "case_studies_blocks_article_feed" USING btree ("_parent_id");
  CREATE INDEX "case_studies_blocks_article_feed_path_idx" ON "case_studies_blocks_article_feed" USING btree ("_path");
  CREATE INDEX "case_studies_blocks_article_feed_category_idx" ON "case_studies_blocks_article_feed" USING btree ("category_id");
  CREATE INDEX "case_studies_blocks_article_feed_service_idx" ON "case_studies_blocks_article_feed" USING btree ("service_id");
  CREATE INDEX "case_studies_blocks_enquiry_form_order_idx" ON "case_studies_blocks_enquiry_form" USING btree ("_order");
  CREATE INDEX "case_studies_blocks_enquiry_form_parent_id_idx" ON "case_studies_blocks_enquiry_form" USING btree ("_parent_id");
  CREATE INDEX "case_studies_blocks_enquiry_form_path_idx" ON "case_studies_blocks_enquiry_form" USING btree ("_path");
  CREATE INDEX "case_studies_blocks_enquiry_form_form_idx" ON "case_studies_blocks_enquiry_form" USING btree ("form_id");
  CREATE INDEX "case_studies_blocks_contact_details_order_idx" ON "case_studies_blocks_contact_details" USING btree ("_order");
  CREATE INDEX "case_studies_blocks_contact_details_parent_id_idx" ON "case_studies_blocks_contact_details" USING btree ("_parent_id");
  CREATE INDEX "case_studies_blocks_contact_details_path_idx" ON "case_studies_blocks_contact_details" USING btree ("_path");
  CREATE INDEX "case_studies_blocks_cta_buttons_order_idx" ON "case_studies_blocks_cta_buttons" USING btree ("_order");
  CREATE INDEX "case_studies_blocks_cta_buttons_parent_id_idx" ON "case_studies_blocks_cta_buttons" USING btree ("_parent_id");
  CREATE INDEX "case_studies_blocks_cta_order_idx" ON "case_studies_blocks_cta" USING btree ("_order");
  CREATE INDEX "case_studies_blocks_cta_parent_id_idx" ON "case_studies_blocks_cta" USING btree ("_parent_id");
  CREATE INDEX "case_studies_blocks_cta_path_idx" ON "case_studies_blocks_cta" USING btree ("_path");
  CREATE INDEX "case_studies_blocks_team_grid_order_idx" ON "case_studies_blocks_team_grid" USING btree ("_order");
  CREATE INDEX "case_studies_blocks_team_grid_parent_id_idx" ON "case_studies_blocks_team_grid" USING btree ("_parent_id");
  CREATE INDEX "case_studies_blocks_team_grid_path_idx" ON "case_studies_blocks_team_grid" USING btree ("_path");
  CREATE INDEX "case_studies_blocks_comparison_table_columns_order_idx" ON "case_studies_blocks_comparison_table_columns" USING btree ("_order");
  CREATE INDEX "case_studies_blocks_comparison_table_columns_parent_id_idx" ON "case_studies_blocks_comparison_table_columns" USING btree ("_parent_id");
  CREATE INDEX "case_studies_blocks_comparison_table_rows_cells_order_idx" ON "case_studies_blocks_comparison_table_rows_cells" USING btree ("_order");
  CREATE INDEX "case_studies_blocks_comparison_table_rows_cells_parent_id_idx" ON "case_studies_blocks_comparison_table_rows_cells" USING btree ("_parent_id");
  CREATE INDEX "case_studies_blocks_comparison_table_rows_order_idx" ON "case_studies_blocks_comparison_table_rows" USING btree ("_order");
  CREATE INDEX "case_studies_blocks_comparison_table_rows_parent_id_idx" ON "case_studies_blocks_comparison_table_rows" USING btree ("_parent_id");
  CREATE INDEX "case_studies_blocks_comparison_table_order_idx" ON "case_studies_blocks_comparison_table" USING btree ("_order");
  CREATE INDEX "case_studies_blocks_comparison_table_parent_id_idx" ON "case_studies_blocks_comparison_table" USING btree ("_parent_id");
  CREATE INDEX "case_studies_blocks_comparison_table_path_idx" ON "case_studies_blocks_comparison_table" USING btree ("_path");
  CREATE INDEX "case_studies_blocks_download_card_order_idx" ON "case_studies_blocks_download_card" USING btree ("_order");
  CREATE INDEX "case_studies_blocks_download_card_parent_id_idx" ON "case_studies_blocks_download_card" USING btree ("_parent_id");
  CREATE INDEX "case_studies_blocks_download_card_path_idx" ON "case_studies_blocks_download_card" USING btree ("_path");
  CREATE INDEX "case_studies_blocks_download_card_file_idx" ON "case_studies_blocks_download_card" USING btree ("file_id");
  CREATE INDEX "case_studies_blocks_related_content_order_idx" ON "case_studies_blocks_related_content" USING btree ("_order");
  CREATE INDEX "case_studies_blocks_related_content_parent_id_idx" ON "case_studies_blocks_related_content" USING btree ("_parent_id");
  CREATE INDEX "case_studies_blocks_related_content_path_idx" ON "case_studies_blocks_related_content" USING btree ("_path");
  CREATE INDEX "case_studies_blocks_image_quote_order_idx" ON "case_studies_blocks_image_quote" USING btree ("_order");
  CREATE INDEX "case_studies_blocks_image_quote_parent_id_idx" ON "case_studies_blocks_image_quote" USING btree ("_parent_id");
  CREATE INDEX "case_studies_blocks_image_quote_path_idx" ON "case_studies_blocks_image_quote" USING btree ("_path");
  CREATE INDEX "case_studies_blocks_image_quote_media_idx" ON "case_studies_blocks_image_quote" USING btree ("media_id");
  CREATE INDEX "case_studies_blocks_campaign_details_formats_order_idx" ON "case_studies_blocks_campaign_details_formats" USING btree ("_order");
  CREATE INDEX "case_studies_blocks_campaign_details_formats_parent_id_idx" ON "case_studies_blocks_campaign_details_formats" USING btree ("_parent_id");
  CREATE INDEX "case_studies_blocks_campaign_details_deliverables_order_idx" ON "case_studies_blocks_campaign_details_deliverables" USING btree ("_order");
  CREATE INDEX "case_studies_blocks_campaign_details_deliverables_parent_id_idx" ON "case_studies_blocks_campaign_details_deliverables" USING btree ("_parent_id");
  CREATE INDEX "case_studies_blocks_campaign_details_order_idx" ON "case_studies_blocks_campaign_details" USING btree ("_order");
  CREATE INDEX "case_studies_blocks_campaign_details_parent_id_idx" ON "case_studies_blocks_campaign_details" USING btree ("_parent_id");
  CREATE INDEX "case_studies_blocks_campaign_details_path_idx" ON "case_studies_blocks_campaign_details" USING btree ("_path");
  CREATE INDEX "case_studies_blocks_divider_order_idx" ON "case_studies_blocks_divider" USING btree ("_order");
  CREATE INDEX "case_studies_blocks_divider_parent_id_idx" ON "case_studies_blocks_divider" USING btree ("_parent_id");
  CREATE INDEX "case_studies_blocks_divider_path_idx" ON "case_studies_blocks_divider" USING btree ("_path");
  CREATE INDEX "case_studies_cover_image_idx" ON "case_studies" USING btree ("cover_image_id");
  CREATE INDEX "case_studies_client_idx" ON "case_studies" USING btree ("client_id");
  CREATE INDEX "case_studies_project_type_idx" ON "case_studies" USING btree ("project_type_id");
  CREATE INDEX "case_studies_meta_meta_image_idx" ON "case_studies" USING btree ("meta_image_id");
  CREATE INDEX "case_studies_slug_idx" ON "case_studies" USING btree ("slug");
  CREATE INDEX "case_studies_path_idx" ON "case_studies" USING btree ("path");
  CREATE INDEX "case_studies_path_key_idx" ON "case_studies" USING btree ("path_key");
  CREATE INDEX "case_studies_published_at_idx" ON "case_studies" USING btree ("published_at");
  CREATE INDEX "case_studies_created_by_idx" ON "case_studies" USING btree ("created_by_id");
  CREATE INDEX "case_studies_source_source_source_key_idx" ON "case_studies" USING btree ("source_source_key");
  CREATE INDEX "case_studies_updated_at_idx" ON "case_studies" USING btree ("updated_at");
  CREATE INDEX "case_studies_created_at_idx" ON "case_studies" USING btree ("created_at");
  CREATE INDEX "case_studies__status_idx" ON "case_studies" USING btree ("_status");
  CREATE INDEX "case_studies_rels_order_idx" ON "case_studies_rels" USING btree ("order");
  CREATE INDEX "case_studies_rels_parent_idx" ON "case_studies_rels" USING btree ("parent_id");
  CREATE INDEX "case_studies_rels_path_idx" ON "case_studies_rels" USING btree ("path");
  CREATE INDEX "case_studies_rels_pages_id_idx" ON "case_studies_rels" USING btree ("pages_id");
  CREATE INDEX "case_studies_rels_services_id_idx" ON "case_studies_rels" USING btree ("services_id");
  CREATE INDEX "case_studies_rels_posts_id_idx" ON "case_studies_rels" USING btree ("posts_id");
  CREATE INDEX "case_studies_rels_case_studies_id_idx" ON "case_studies_rels" USING btree ("case_studies_id");
  CREATE INDEX "case_studies_rels_clients_id_idx" ON "case_studies_rels" USING btree ("clients_id");
  CREATE INDEX "case_studies_rels_testimonials_id_idx" ON "case_studies_rels" USING btree ("testimonials_id");
  CREATE INDEX "case_studies_rels_team_id_idx" ON "case_studies_rels" USING btree ("team_id");
  CREATE INDEX "_case_studies_v_version_deliverables_order_idx" ON "_case_studies_v_version_deliverables" USING btree ("_order");
  CREATE INDEX "_case_studies_v_version_deliverables_parent_id_idx" ON "_case_studies_v_version_deliverables" USING btree ("_parent_id");
  CREATE INDEX "_case_studies_v_version_gallery_order_idx" ON "_case_studies_v_version_gallery" USING btree ("_order");
  CREATE INDEX "_case_studies_v_version_gallery_parent_id_idx" ON "_case_studies_v_version_gallery" USING btree ("_parent_id");
  CREATE INDEX "_case_studies_v_version_gallery_media_idx" ON "_case_studies_v_version_gallery" USING btree ("media_id");
  CREATE INDEX "_case_studies_v_version_metrics_order_idx" ON "_case_studies_v_version_metrics" USING btree ("_order");
  CREATE INDEX "_case_studies_v_version_metrics_parent_id_idx" ON "_case_studies_v_version_metrics" USING btree ("_parent_id");
  CREATE INDEX "_case_studies_v_blocks_hero_order_idx" ON "_case_studies_v_blocks_hero" USING btree ("_order");
  CREATE INDEX "_case_studies_v_blocks_hero_parent_id_idx" ON "_case_studies_v_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "_case_studies_v_blocks_hero_path_idx" ON "_case_studies_v_blocks_hero" USING btree ("_path");
  CREATE INDEX "_case_studies_v_blocks_hero_media_idx" ON "_case_studies_v_blocks_hero" USING btree ("media_id");
  CREATE INDEX "_case_studies_v_blocks_hero_video_idx" ON "_case_studies_v_blocks_hero" USING btree ("video_id");
  CREATE INDEX "_case_studies_v_blocks_rich_text_order_idx" ON "_case_studies_v_blocks_rich_text" USING btree ("_order");
  CREATE INDEX "_case_studies_v_blocks_rich_text_parent_id_idx" ON "_case_studies_v_blocks_rich_text" USING btree ("_parent_id");
  CREATE INDEX "_case_studies_v_blocks_rich_text_path_idx" ON "_case_studies_v_blocks_rich_text" USING btree ("_path");
  CREATE INDEX "_case_studies_v_blocks_text_image_order_idx" ON "_case_studies_v_blocks_text_image" USING btree ("_order");
  CREATE INDEX "_case_studies_v_blocks_text_image_parent_id_idx" ON "_case_studies_v_blocks_text_image" USING btree ("_parent_id");
  CREATE INDEX "_case_studies_v_blocks_text_image_path_idx" ON "_case_studies_v_blocks_text_image" USING btree ("_path");
  CREATE INDEX "_case_studies_v_blocks_text_image_media_idx" ON "_case_studies_v_blocks_text_image" USING btree ("media_id");
  CREATE INDEX "_case_studies_v_blocks_feature_list_items_order_idx" ON "_case_studies_v_blocks_feature_list_items" USING btree ("_order");
  CREATE INDEX "_case_studies_v_blocks_feature_list_items_parent_id_idx" ON "_case_studies_v_blocks_feature_list_items" USING btree ("_parent_id");
  CREATE INDEX "_case_studies_v_blocks_feature_list_items_image_idx" ON "_case_studies_v_blocks_feature_list_items" USING btree ("image_id");
  CREATE INDEX "_case_studies_v_blocks_feature_list_order_idx" ON "_case_studies_v_blocks_feature_list" USING btree ("_order");
  CREATE INDEX "_case_studies_v_blocks_feature_list_parent_id_idx" ON "_case_studies_v_blocks_feature_list" USING btree ("_parent_id");
  CREATE INDEX "_case_studies_v_blocks_feature_list_path_idx" ON "_case_studies_v_blocks_feature_list" USING btree ("_path");
  CREATE INDEX "_case_studies_v_blocks_feature_list_side_image_idx" ON "_case_studies_v_blocks_feature_list" USING btree ("side_image_id");
  CREATE INDEX "_case_studies_v_blocks_service_cards_order_idx" ON "_case_studies_v_blocks_service_cards" USING btree ("_order");
  CREATE INDEX "_case_studies_v_blocks_service_cards_parent_id_idx" ON "_case_studies_v_blocks_service_cards" USING btree ("_parent_id");
  CREATE INDEX "_case_studies_v_blocks_service_cards_path_idx" ON "_case_studies_v_blocks_service_cards" USING btree ("_path");
  CREATE INDEX "_case_studies_v_blocks_service_cards_group_idx" ON "_case_studies_v_blocks_service_cards" USING btree ("group_id");
  CREATE INDEX "_case_studies_v_blocks_portfolio_grid_order_idx" ON "_case_studies_v_blocks_portfolio_grid" USING btree ("_order");
  CREATE INDEX "_case_studies_v_blocks_portfolio_grid_parent_id_idx" ON "_case_studies_v_blocks_portfolio_grid" USING btree ("_parent_id");
  CREATE INDEX "_case_studies_v_blocks_portfolio_grid_path_idx" ON "_case_studies_v_blocks_portfolio_grid" USING btree ("_path");
  CREATE INDEX "_case_studies_v_blocks_gallery_images_order_idx" ON "_case_studies_v_blocks_gallery_images" USING btree ("_order");
  CREATE INDEX "_case_studies_v_blocks_gallery_images_parent_id_idx" ON "_case_studies_v_blocks_gallery_images" USING btree ("_parent_id");
  CREATE INDEX "_case_studies_v_blocks_gallery_images_media_idx" ON "_case_studies_v_blocks_gallery_images" USING btree ("media_id");
  CREATE INDEX "_case_studies_v_blocks_gallery_order_idx" ON "_case_studies_v_blocks_gallery" USING btree ("_order");
  CREATE INDEX "_case_studies_v_blocks_gallery_parent_id_idx" ON "_case_studies_v_blocks_gallery" USING btree ("_parent_id");
  CREATE INDEX "_case_studies_v_blocks_gallery_path_idx" ON "_case_studies_v_blocks_gallery" USING btree ("_path");
  CREATE INDEX "_case_studies_v_blocks_logo_cloud_order_idx" ON "_case_studies_v_blocks_logo_cloud" USING btree ("_order");
  CREATE INDEX "_case_studies_v_blocks_logo_cloud_parent_id_idx" ON "_case_studies_v_blocks_logo_cloud" USING btree ("_parent_id");
  CREATE INDEX "_case_studies_v_blocks_logo_cloud_path_idx" ON "_case_studies_v_blocks_logo_cloud" USING btree ("_path");
  CREATE INDEX "_case_studies_v_blocks_testimonials_order_idx" ON "_case_studies_v_blocks_testimonials" USING btree ("_order");
  CREATE INDEX "_case_studies_v_blocks_testimonials_parent_id_idx" ON "_case_studies_v_blocks_testimonials" USING btree ("_parent_id");
  CREATE INDEX "_case_studies_v_blocks_testimonials_path_idx" ON "_case_studies_v_blocks_testimonials" USING btree ("_path");
  CREATE INDEX "_case_studies_v_blocks_stats_items_order_idx" ON "_case_studies_v_blocks_stats_items" USING btree ("_order");
  CREATE INDEX "_case_studies_v_blocks_stats_items_parent_id_idx" ON "_case_studies_v_blocks_stats_items" USING btree ("_parent_id");
  CREATE INDEX "_case_studies_v_blocks_stats_order_idx" ON "_case_studies_v_blocks_stats" USING btree ("_order");
  CREATE INDEX "_case_studies_v_blocks_stats_parent_id_idx" ON "_case_studies_v_blocks_stats" USING btree ("_parent_id");
  CREATE INDEX "_case_studies_v_blocks_stats_path_idx" ON "_case_studies_v_blocks_stats" USING btree ("_path");
  CREATE INDEX "_case_studies_v_blocks_process_steps_order_idx" ON "_case_studies_v_blocks_process_steps" USING btree ("_order");
  CREATE INDEX "_case_studies_v_blocks_process_steps_parent_id_idx" ON "_case_studies_v_blocks_process_steps" USING btree ("_parent_id");
  CREATE INDEX "_case_studies_v_blocks_process_steps_media_idx" ON "_case_studies_v_blocks_process_steps" USING btree ("media_id");
  CREATE INDEX "_case_studies_v_blocks_process_order_idx" ON "_case_studies_v_blocks_process" USING btree ("_order");
  CREATE INDEX "_case_studies_v_blocks_process_parent_id_idx" ON "_case_studies_v_blocks_process" USING btree ("_parent_id");
  CREATE INDEX "_case_studies_v_blocks_process_path_idx" ON "_case_studies_v_blocks_process" USING btree ("_path");
  CREATE INDEX "_case_studies_v_blocks_faq_items_order_idx" ON "_case_studies_v_blocks_faq_items" USING btree ("_order");
  CREATE INDEX "_case_studies_v_blocks_faq_items_parent_id_idx" ON "_case_studies_v_blocks_faq_items" USING btree ("_parent_id");
  CREATE INDEX "_case_studies_v_blocks_faq_order_idx" ON "_case_studies_v_blocks_faq" USING btree ("_order");
  CREATE INDEX "_case_studies_v_blocks_faq_parent_id_idx" ON "_case_studies_v_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "_case_studies_v_blocks_faq_path_idx" ON "_case_studies_v_blocks_faq" USING btree ("_path");
  CREATE INDEX "_case_studies_v_blocks_video_embed_order_idx" ON "_case_studies_v_blocks_video_embed" USING btree ("_order");
  CREATE INDEX "_case_studies_v_blocks_video_embed_parent_id_idx" ON "_case_studies_v_blocks_video_embed" USING btree ("_parent_id");
  CREATE INDEX "_case_studies_v_blocks_video_embed_path_idx" ON "_case_studies_v_blocks_video_embed" USING btree ("_path");
  CREATE INDEX "_case_studies_v_blocks_video_embed_video_idx" ON "_case_studies_v_blocks_video_embed" USING btree ("video_id");
  CREATE INDEX "_case_studies_v_blocks_video_embed_poster_idx" ON "_case_studies_v_blocks_video_embed" USING btree ("poster_id");
  CREATE INDEX "_case_studies_v_blocks_article_feed_order_idx" ON "_case_studies_v_blocks_article_feed" USING btree ("_order");
  CREATE INDEX "_case_studies_v_blocks_article_feed_parent_id_idx" ON "_case_studies_v_blocks_article_feed" USING btree ("_parent_id");
  CREATE INDEX "_case_studies_v_blocks_article_feed_path_idx" ON "_case_studies_v_blocks_article_feed" USING btree ("_path");
  CREATE INDEX "_case_studies_v_blocks_article_feed_category_idx" ON "_case_studies_v_blocks_article_feed" USING btree ("category_id");
  CREATE INDEX "_case_studies_v_blocks_article_feed_service_idx" ON "_case_studies_v_blocks_article_feed" USING btree ("service_id");
  CREATE INDEX "_case_studies_v_blocks_enquiry_form_order_idx" ON "_case_studies_v_blocks_enquiry_form" USING btree ("_order");
  CREATE INDEX "_case_studies_v_blocks_enquiry_form_parent_id_idx" ON "_case_studies_v_blocks_enquiry_form" USING btree ("_parent_id");
  CREATE INDEX "_case_studies_v_blocks_enquiry_form_path_idx" ON "_case_studies_v_blocks_enquiry_form" USING btree ("_path");
  CREATE INDEX "_case_studies_v_blocks_enquiry_form_form_idx" ON "_case_studies_v_blocks_enquiry_form" USING btree ("form_id");
  CREATE INDEX "_case_studies_v_blocks_contact_details_order_idx" ON "_case_studies_v_blocks_contact_details" USING btree ("_order");
  CREATE INDEX "_case_studies_v_blocks_contact_details_parent_id_idx" ON "_case_studies_v_blocks_contact_details" USING btree ("_parent_id");
  CREATE INDEX "_case_studies_v_blocks_contact_details_path_idx" ON "_case_studies_v_blocks_contact_details" USING btree ("_path");
  CREATE INDEX "_case_studies_v_blocks_cta_buttons_order_idx" ON "_case_studies_v_blocks_cta_buttons" USING btree ("_order");
  CREATE INDEX "_case_studies_v_blocks_cta_buttons_parent_id_idx" ON "_case_studies_v_blocks_cta_buttons" USING btree ("_parent_id");
  CREATE INDEX "_case_studies_v_blocks_cta_order_idx" ON "_case_studies_v_blocks_cta" USING btree ("_order");
  CREATE INDEX "_case_studies_v_blocks_cta_parent_id_idx" ON "_case_studies_v_blocks_cta" USING btree ("_parent_id");
  CREATE INDEX "_case_studies_v_blocks_cta_path_idx" ON "_case_studies_v_blocks_cta" USING btree ("_path");
  CREATE INDEX "_case_studies_v_blocks_team_grid_order_idx" ON "_case_studies_v_blocks_team_grid" USING btree ("_order");
  CREATE INDEX "_case_studies_v_blocks_team_grid_parent_id_idx" ON "_case_studies_v_blocks_team_grid" USING btree ("_parent_id");
  CREATE INDEX "_case_studies_v_blocks_team_grid_path_idx" ON "_case_studies_v_blocks_team_grid" USING btree ("_path");
  CREATE INDEX "_case_studies_v_blocks_comparison_table_columns_order_idx" ON "_case_studies_v_blocks_comparison_table_columns" USING btree ("_order");
  CREATE INDEX "_case_studies_v_blocks_comparison_table_columns_parent_id_idx" ON "_case_studies_v_blocks_comparison_table_columns" USING btree ("_parent_id");
  CREATE INDEX "_case_studies_v_blocks_comparison_table_rows_cells_order_idx" ON "_case_studies_v_blocks_comparison_table_rows_cells" USING btree ("_order");
  CREATE INDEX "_case_studies_v_blocks_comparison_table_rows_cells_461b1c84_idx" ON "_case_studies_v_blocks_comparison_table_rows_cells" USING btree ("_parent_id");
  CREATE INDEX "_case_studies_v_blocks_comparison_table_rows_order_idx" ON "_case_studies_v_blocks_comparison_table_rows" USING btree ("_order");
  CREATE INDEX "_case_studies_v_blocks_comparison_table_rows_parent_id_idx" ON "_case_studies_v_blocks_comparison_table_rows" USING btree ("_parent_id");
  CREATE INDEX "_case_studies_v_blocks_comparison_table_order_idx" ON "_case_studies_v_blocks_comparison_table" USING btree ("_order");
  CREATE INDEX "_case_studies_v_blocks_comparison_table_parent_id_idx" ON "_case_studies_v_blocks_comparison_table" USING btree ("_parent_id");
  CREATE INDEX "_case_studies_v_blocks_comparison_table_path_idx" ON "_case_studies_v_blocks_comparison_table" USING btree ("_path");
  CREATE INDEX "_case_studies_v_blocks_download_card_order_idx" ON "_case_studies_v_blocks_download_card" USING btree ("_order");
  CREATE INDEX "_case_studies_v_blocks_download_card_parent_id_idx" ON "_case_studies_v_blocks_download_card" USING btree ("_parent_id");
  CREATE INDEX "_case_studies_v_blocks_download_card_path_idx" ON "_case_studies_v_blocks_download_card" USING btree ("_path");
  CREATE INDEX "_case_studies_v_blocks_download_card_file_idx" ON "_case_studies_v_blocks_download_card" USING btree ("file_id");
  CREATE INDEX "_case_studies_v_blocks_related_content_order_idx" ON "_case_studies_v_blocks_related_content" USING btree ("_order");
  CREATE INDEX "_case_studies_v_blocks_related_content_parent_id_idx" ON "_case_studies_v_blocks_related_content" USING btree ("_parent_id");
  CREATE INDEX "_case_studies_v_blocks_related_content_path_idx" ON "_case_studies_v_blocks_related_content" USING btree ("_path");
  CREATE INDEX "_case_studies_v_blocks_image_quote_order_idx" ON "_case_studies_v_blocks_image_quote" USING btree ("_order");
  CREATE INDEX "_case_studies_v_blocks_image_quote_parent_id_idx" ON "_case_studies_v_blocks_image_quote" USING btree ("_parent_id");
  CREATE INDEX "_case_studies_v_blocks_image_quote_path_idx" ON "_case_studies_v_blocks_image_quote" USING btree ("_path");
  CREATE INDEX "_case_studies_v_blocks_image_quote_media_idx" ON "_case_studies_v_blocks_image_quote" USING btree ("media_id");
  CREATE INDEX "_case_studies_v_blocks_campaign_details_formats_order_idx" ON "_case_studies_v_blocks_campaign_details_formats" USING btree ("_order");
  CREATE INDEX "_case_studies_v_blocks_campaign_details_formats_parent_id_idx" ON "_case_studies_v_blocks_campaign_details_formats" USING btree ("_parent_id");
  CREATE INDEX "_case_studies_v_blocks_campaign_details_deliverables_order_idx" ON "_case_studies_v_blocks_campaign_details_deliverables" USING btree ("_order");
  CREATE INDEX "_case_studies_v_blocks_campaign_details_deliverabl_f583304a_idx" ON "_case_studies_v_blocks_campaign_details_deliverables" USING btree ("_parent_id");
  CREATE INDEX "_case_studies_v_blocks_campaign_details_order_idx" ON "_case_studies_v_blocks_campaign_details" USING btree ("_order");
  CREATE INDEX "_case_studies_v_blocks_campaign_details_parent_id_idx" ON "_case_studies_v_blocks_campaign_details" USING btree ("_parent_id");
  CREATE INDEX "_case_studies_v_blocks_campaign_details_path_idx" ON "_case_studies_v_blocks_campaign_details" USING btree ("_path");
  CREATE INDEX "_case_studies_v_blocks_divider_order_idx" ON "_case_studies_v_blocks_divider" USING btree ("_order");
  CREATE INDEX "_case_studies_v_blocks_divider_parent_id_idx" ON "_case_studies_v_blocks_divider" USING btree ("_parent_id");
  CREATE INDEX "_case_studies_v_blocks_divider_path_idx" ON "_case_studies_v_blocks_divider" USING btree ("_path");
  CREATE INDEX "_case_studies_v_parent_idx" ON "_case_studies_v" USING btree ("parent_id");
  CREATE INDEX "_case_studies_v_version_version_cover_image_idx" ON "_case_studies_v" USING btree ("version_cover_image_id");
  CREATE INDEX "_case_studies_v_version_version_client_idx" ON "_case_studies_v" USING btree ("version_client_id");
  CREATE INDEX "_case_studies_v_version_version_project_type_idx" ON "_case_studies_v" USING btree ("version_project_type_id");
  CREATE INDEX "_case_studies_v_version_meta_version_meta_image_idx" ON "_case_studies_v" USING btree ("version_meta_image_id");
  CREATE INDEX "_case_studies_v_version_version_slug_idx" ON "_case_studies_v" USING btree ("version_slug");
  CREATE INDEX "_case_studies_v_version_version_path_idx" ON "_case_studies_v" USING btree ("version_path");
  CREATE INDEX "_case_studies_v_version_version_path_key_idx" ON "_case_studies_v" USING btree ("version_path_key");
  CREATE INDEX "_case_studies_v_version_version_published_at_idx" ON "_case_studies_v" USING btree ("version_published_at");
  CREATE INDEX "_case_studies_v_version_version_created_by_idx" ON "_case_studies_v" USING btree ("version_created_by_id");
  CREATE INDEX "_case_studies_v_version_source_version_source_source_key_idx" ON "_case_studies_v" USING btree ("version_source_source_key");
  CREATE INDEX "_case_studies_v_version_version_updated_at_idx" ON "_case_studies_v" USING btree ("version_updated_at");
  CREATE INDEX "_case_studies_v_version_version_created_at_idx" ON "_case_studies_v" USING btree ("version_created_at");
  CREATE INDEX "_case_studies_v_version_version__status_idx" ON "_case_studies_v" USING btree ("version__status");
  CREATE INDEX "_case_studies_v_created_at_idx" ON "_case_studies_v" USING btree ("created_at");
  CREATE INDEX "_case_studies_v_updated_at_idx" ON "_case_studies_v" USING btree ("updated_at");
  CREATE INDEX "_case_studies_v_latest_idx" ON "_case_studies_v" USING btree ("latest");
  CREATE INDEX "_case_studies_v_autosave_idx" ON "_case_studies_v" USING btree ("autosave");
  CREATE INDEX "_case_studies_v_rels_order_idx" ON "_case_studies_v_rels" USING btree ("order");
  CREATE INDEX "_case_studies_v_rels_parent_idx" ON "_case_studies_v_rels" USING btree ("parent_id");
  CREATE INDEX "_case_studies_v_rels_path_idx" ON "_case_studies_v_rels" USING btree ("path");
  CREATE INDEX "_case_studies_v_rels_pages_id_idx" ON "_case_studies_v_rels" USING btree ("pages_id");
  CREATE INDEX "_case_studies_v_rels_services_id_idx" ON "_case_studies_v_rels" USING btree ("services_id");
  CREATE INDEX "_case_studies_v_rels_posts_id_idx" ON "_case_studies_v_rels" USING btree ("posts_id");
  CREATE INDEX "_case_studies_v_rels_case_studies_id_idx" ON "_case_studies_v_rels" USING btree ("case_studies_id");
  CREATE INDEX "_case_studies_v_rels_clients_id_idx" ON "_case_studies_v_rels" USING btree ("clients_id");
  CREATE INDEX "_case_studies_v_rels_testimonials_id_idx" ON "_case_studies_v_rels" USING btree ("testimonials_id");
  CREATE INDEX "_case_studies_v_rels_team_id_idx" ON "_case_studies_v_rels" USING btree ("team_id");
  CREATE UNIQUE INDEX "categories_key_idx" ON "categories" USING btree ("key");
  CREATE INDEX "categories_updated_at_idx" ON "categories" USING btree ("updated_at");
  CREATE INDEX "categories_created_at_idx" ON "categories" USING btree ("created_at");
  CREATE INDEX "media_sha256_idx" ON "media" USING btree ("sha256");
  CREATE INDEX "media_updated_at_idx" ON "media" USING btree ("updated_at");
  CREATE INDEX "media_created_at_idx" ON "media" USING btree ("created_at");
  CREATE UNIQUE INDEX "media_filename_idx" ON "media" USING btree ("filename");
  CREATE INDEX "media_sizes_thumbnail_sizes_thumbnail_filename_idx" ON "media" USING btree ("sizes_thumbnail_filename");
  CREATE INDEX "media_sizes_card_sizes_card_filename_idx" ON "media" USING btree ("sizes_card_filename");
  CREATE INDEX "media_sizes_feature_sizes_feature_filename_idx" ON "media" USING btree ("sizes_feature_filename");
  CREATE INDEX "media_sizes_hero_sizes_hero_filename_idx" ON "media" USING btree ("sizes_hero_filename");
  CREATE INDEX "clients_logo_idx" ON "clients" USING btree ("logo_id");
  CREATE INDEX "clients_industry_idx" ON "clients" USING btree ("industry_id");
  CREATE INDEX "clients_approval_status_idx" ON "clients" USING btree ("approval_status");
  CREATE INDEX "clients_source_source_source_key_idx" ON "clients" USING btree ("source_source_key");
  CREATE INDEX "clients_updated_at_idx" ON "clients" USING btree ("updated_at");
  CREATE INDEX "clients_created_at_idx" ON "clients" USING btree ("created_at");
  CREATE INDEX "testimonials_client_idx" ON "testimonials" USING btree ("client_id");
  CREATE INDEX "testimonials_related_service_idx" ON "testimonials" USING btree ("related_service_id");
  CREATE INDEX "testimonials_approval_status_idx" ON "testimonials" USING btree ("approval_status");
  CREATE INDEX "testimonials_source_source_source_key_idx" ON "testimonials" USING btree ("source_source_key");
  CREATE INDEX "testimonials_updated_at_idx" ON "testimonials" USING btree ("updated_at");
  CREATE INDEX "testimonials_created_at_idx" ON "testimonials" USING btree ("created_at");
  CREATE INDEX "team_social_links_order_idx" ON "team_social_links" USING btree ("_order");
  CREATE INDEX "team_social_links_parent_id_idx" ON "team_social_links" USING btree ("_parent_id");
  CREATE INDEX "team_headshot_idx" ON "team" USING btree ("headshot_id");
  CREATE INDEX "team_approval_status_idx" ON "team" USING btree ("approval_status");
  CREATE INDEX "team_source_source_source_key_idx" ON "team" USING btree ("source_source_key");
  CREATE INDEX "team_updated_at_idx" ON "team" USING btree ("updated_at");
  CREATE INDEX "team_created_at_idx" ON "team" USING btree ("created_at");
  CREATE INDEX "forms_fields_options_order_idx" ON "forms_fields_options" USING btree ("_order");
  CREATE INDEX "forms_fields_options_parent_id_idx" ON "forms_fields_options" USING btree ("_parent_id");
  CREATE INDEX "forms_fields_order_idx" ON "forms_fields" USING btree ("_order");
  CREATE INDEX "forms_fields_parent_id_idx" ON "forms_fields" USING btree ("_parent_id");
  CREATE INDEX "forms_routing_email_recipients_order_idx" ON "forms_routing_email_recipients" USING btree ("_order");
  CREATE INDEX "forms_routing_email_recipients_parent_id_idx" ON "forms_routing_email_recipients" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "forms_key_idx" ON "forms" USING btree ("key");
  CREATE INDEX "forms_updated_at_idx" ON "forms" USING btree ("updated_at");
  CREATE INDEX "forms_created_at_idx" ON "forms" USING btree ("created_at");
  CREATE INDEX "forms_rels_order_idx" ON "forms_rels" USING btree ("order");
  CREATE INDEX "forms_rels_parent_idx" ON "forms_rels" USING btree ("parent_id");
  CREATE INDEX "forms_rels_path_idx" ON "forms_rels" USING btree ("path");
  CREATE INDEX "forms_rels_services_id_idx" ON "forms_rels" USING btree ("services_id");
  CREATE UNIQUE INDEX "form_submissions_lead_id_idx" ON "form_submissions" USING btree ("lead_id");
  CREATE UNIQUE INDEX "form_submissions_dedupe_key_idx" ON "form_submissions" USING btree ("dedupe_key");
  CREATE INDEX "form_submissions_status_idx" ON "form_submissions" USING btree ("status");
  CREATE INDEX "form_submissions_delivery_state_idx" ON "form_submissions" USING btree ("delivery_state");
  CREATE INDEX "form_submissions_form_idx" ON "form_submissions" USING btree ("form_id");
  CREATE INDEX "form_submissions_service_idx" ON "form_submissions" USING btree ("service_id");
  CREATE INDEX "form_submissions_updated_at_idx" ON "form_submissions" USING btree ("updated_at");
  CREATE INDEX "form_submissions_created_at_idx" ON "form_submissions" USING btree ("created_at");
  CREATE INDEX "delivery_jobs_submission_idx" ON "delivery_jobs" USING btree ("submission_id");
  CREATE INDEX "delivery_jobs_status_idx" ON "delivery_jobs" USING btree ("status");
  CREATE INDEX "delivery_jobs_next_attempt_at_idx" ON "delivery_jobs" USING btree ("next_attempt_at");
  CREATE UNIQUE INDEX "delivery_jobs_dedupe_key_idx" ON "delivery_jobs" USING btree ("dedupe_key");
  CREATE INDEX "delivery_jobs_updated_at_idx" ON "delivery_jobs" USING btree ("updated_at");
  CREATE INDEX "delivery_jobs_created_at_idx" ON "delivery_jobs" USING btree ("created_at");
  CREATE UNIQUE INDEX "redirects_from_key_idx" ON "redirects" USING btree ("from_key");
  CREATE INDEX "redirects_updated_at_idx" ON "redirects" USING btree ("updated_at");
  CREATE INDEX "redirects_created_at_idx" ON "redirects" USING btree ("created_at");
  CREATE INDEX "redirects_rels_order_idx" ON "redirects_rels" USING btree ("order");
  CREATE INDEX "redirects_rels_parent_idx" ON "redirects_rels" USING btree ("parent_id");
  CREATE INDEX "redirects_rels_path_idx" ON "redirects_rels" USING btree ("path");
  CREATE INDEX "redirects_rels_pages_id_idx" ON "redirects_rels" USING btree ("pages_id");
  CREATE INDEX "redirects_rels_services_id_idx" ON "redirects_rels" USING btree ("services_id");
  CREATE INDEX "redirects_rels_posts_id_idx" ON "redirects_rels" USING btree ("posts_id");
  CREATE INDEX "redirects_rels_case_studies_id_idx" ON "redirects_rels" USING btree ("case_studies_id");
  CREATE UNIQUE INDEX "route_registry_normalized_key_idx" ON "route_registry" USING btree ("normalized_key");
  CREATE INDEX "route_registry_owner_collection_idx" ON "route_registry" USING btree ("owner_collection");
  CREATE INDEX "route_registry_owner_id_idx" ON "route_registry" USING btree ("owner_id");
  CREATE INDEX "route_registry_published_idx" ON "route_registry" USING btree ("published");
  CREATE INDEX "route_registry_updated_at_idx" ON "route_registry" USING btree ("updated_at");
  CREATE INDEX "route_registry_created_at_idx" ON "route_registry" USING btree ("created_at");
  CREATE INDEX "route_registry_rels_order_idx" ON "route_registry_rels" USING btree ("order");
  CREATE INDEX "route_registry_rels_parent_idx" ON "route_registry_rels" USING btree ("parent_id");
  CREATE INDEX "route_registry_rels_path_idx" ON "route_registry_rels" USING btree ("path");
  CREATE INDEX "route_registry_rels_pages_id_idx" ON "route_registry_rels" USING btree ("pages_id");
  CREATE INDEX "route_registry_rels_services_id_idx" ON "route_registry_rels" USING btree ("services_id");
  CREATE INDEX "route_registry_rels_posts_id_idx" ON "route_registry_rels" USING btree ("posts_id");
  CREATE INDEX "route_registry_rels_case_studies_id_idx" ON "route_registry_rels" USING btree ("case_studies_id");
  CREATE UNIQUE INDEX "migration_records_source_key_idx" ON "migration_records" USING btree ("source_key");
  CREATE INDEX "migration_records_updated_at_idx" ON "migration_records" USING btree ("updated_at");
  CREATE INDEX "migration_records_created_at_idx" ON "migration_records" USING btree ("created_at");
  CREATE INDEX "users_roles_order_idx" ON "users_roles" USING btree ("order");
  CREATE INDEX "users_roles_parent_idx" ON "users_roles" USING btree ("parent_id");
  CREATE INDEX "users_sessions_order_idx" ON "users_sessions" USING btree ("_order");
  CREATE INDEX "users_sessions_parent_id_idx" ON "users_sessions" USING btree ("_parent_id");
  CREATE INDEX "users_updated_at_idx" ON "users" USING btree ("updated_at");
  CREATE INDEX "users_created_at_idx" ON "users" USING btree ("created_at");
  CREATE UNIQUE INDEX "users_email_idx" ON "users" USING btree ("email");
  CREATE UNIQUE INDEX "payload_kv_key_idx" ON "payload_kv" USING btree ("key");
  CREATE INDEX "payload_jobs_log_order_idx" ON "payload_jobs_log" USING btree ("_order");
  CREATE INDEX "payload_jobs_log_parent_id_idx" ON "payload_jobs_log" USING btree ("_parent_id");
  CREATE INDEX "payload_jobs_completed_at_idx" ON "payload_jobs" USING btree ("completed_at");
  CREATE INDEX "payload_jobs_total_tried_idx" ON "payload_jobs" USING btree ("total_tried");
  CREATE INDEX "payload_jobs_has_error_idx" ON "payload_jobs" USING btree ("has_error");
  CREATE INDEX "payload_jobs_task_slug_idx" ON "payload_jobs" USING btree ("task_slug");
  CREATE INDEX "payload_jobs_queue_idx" ON "payload_jobs" USING btree ("queue");
  CREATE INDEX "payload_jobs_wait_until_idx" ON "payload_jobs" USING btree ("wait_until");
  CREATE INDEX "payload_jobs_processing_idx" ON "payload_jobs" USING btree ("processing");
  CREATE INDEX "payload_jobs_updated_at_idx" ON "payload_jobs" USING btree ("updated_at");
  CREATE INDEX "payload_jobs_created_at_idx" ON "payload_jobs" USING btree ("created_at");
  CREATE INDEX "payload_locked_documents_global_slug_idx" ON "payload_locked_documents" USING btree ("global_slug");
  CREATE INDEX "payload_locked_documents_updated_at_idx" ON "payload_locked_documents" USING btree ("updated_at");
  CREATE INDEX "payload_locked_documents_created_at_idx" ON "payload_locked_documents" USING btree ("created_at");
  CREATE INDEX "payload_locked_documents_rels_order_idx" ON "payload_locked_documents_rels" USING btree ("order");
  CREATE INDEX "payload_locked_documents_rels_parent_idx" ON "payload_locked_documents_rels" USING btree ("parent_id");
  CREATE INDEX "payload_locked_documents_rels_path_idx" ON "payload_locked_documents_rels" USING btree ("path");
  CREATE INDEX "payload_locked_documents_rels_pages_id_idx" ON "payload_locked_documents_rels" USING btree ("pages_id");
  CREATE INDEX "payload_locked_documents_rels_services_id_idx" ON "payload_locked_documents_rels" USING btree ("services_id");
  CREATE INDEX "payload_locked_documents_rels_service_groups_id_idx" ON "payload_locked_documents_rels" USING btree ("service_groups_id");
  CREATE INDEX "payload_locked_documents_rels_posts_id_idx" ON "payload_locked_documents_rels" USING btree ("posts_id");
  CREATE INDEX "payload_locked_documents_rels_case_studies_id_idx" ON "payload_locked_documents_rels" USING btree ("case_studies_id");
  CREATE INDEX "payload_locked_documents_rels_categories_id_idx" ON "payload_locked_documents_rels" USING btree ("categories_id");
  CREATE INDEX "payload_locked_documents_rels_media_id_idx" ON "payload_locked_documents_rels" USING btree ("media_id");
  CREATE INDEX "payload_locked_documents_rels_clients_id_idx" ON "payload_locked_documents_rels" USING btree ("clients_id");
  CREATE INDEX "payload_locked_documents_rels_testimonials_id_idx" ON "payload_locked_documents_rels" USING btree ("testimonials_id");
  CREATE INDEX "payload_locked_documents_rels_team_id_idx" ON "payload_locked_documents_rels" USING btree ("team_id");
  CREATE INDEX "payload_locked_documents_rels_forms_id_idx" ON "payload_locked_documents_rels" USING btree ("forms_id");
  CREATE INDEX "payload_locked_documents_rels_form_submissions_id_idx" ON "payload_locked_documents_rels" USING btree ("form_submissions_id");
  CREATE INDEX "payload_locked_documents_rels_delivery_jobs_id_idx" ON "payload_locked_documents_rels" USING btree ("delivery_jobs_id");
  CREATE INDEX "payload_locked_documents_rels_redirects_id_idx" ON "payload_locked_documents_rels" USING btree ("redirects_id");
  CREATE INDEX "payload_locked_documents_rels_route_registry_id_idx" ON "payload_locked_documents_rels" USING btree ("route_registry_id");
  CREATE INDEX "payload_locked_documents_rels_migration_records_id_idx" ON "payload_locked_documents_rels" USING btree ("migration_records_id");
  CREATE INDEX "payload_locked_documents_rels_users_id_idx" ON "payload_locked_documents_rels" USING btree ("users_id");
  CREATE INDEX "payload_preferences_key_idx" ON "payload_preferences" USING btree ("key");
  CREATE INDEX "payload_preferences_updated_at_idx" ON "payload_preferences" USING btree ("updated_at");
  CREATE INDEX "payload_preferences_created_at_idx" ON "payload_preferences" USING btree ("created_at");
  CREATE INDEX "payload_preferences_rels_order_idx" ON "payload_preferences_rels" USING btree ("order");
  CREATE INDEX "payload_preferences_rels_parent_idx" ON "payload_preferences_rels" USING btree ("parent_id");
  CREATE INDEX "payload_preferences_rels_path_idx" ON "payload_preferences_rels" USING btree ("path");
  CREATE INDEX "payload_preferences_rels_users_id_idx" ON "payload_preferences_rels" USING btree ("users_id");
  CREATE INDEX "payload_migrations_updated_at_idx" ON "payload_migrations" USING btree ("updated_at");
  CREATE INDEX "payload_migrations_created_at_idx" ON "payload_migrations" USING btree ("created_at");
  CREATE INDEX "header_nav_items_groups_links_order_idx" ON "header_nav_items_groups_links" USING btree ("_order");
  CREATE INDEX "header_nav_items_groups_links_parent_id_idx" ON "header_nav_items_groups_links" USING btree ("_parent_id");
  CREATE INDEX "header_nav_items_groups_order_idx" ON "header_nav_items_groups" USING btree ("_order");
  CREATE INDEX "header_nav_items_groups_parent_id_idx" ON "header_nav_items_groups" USING btree ("_parent_id");
  CREATE INDEX "header_nav_items_order_idx" ON "header_nav_items" USING btree ("_order");
  CREATE INDEX "header_nav_items_parent_id_idx" ON "header_nav_items" USING btree ("_parent_id");
  CREATE INDEX "header_rels_order_idx" ON "header_rels" USING btree ("order");
  CREATE INDEX "header_rels_parent_idx" ON "header_rels" USING btree ("parent_id");
  CREATE INDEX "header_rels_path_idx" ON "header_rels" USING btree ("path");
  CREATE INDEX "header_rels_pages_id_idx" ON "header_rels" USING btree ("pages_id");
  CREATE INDEX "header_rels_services_id_idx" ON "header_rels" USING btree ("services_id");
  CREATE INDEX "header_rels_posts_id_idx" ON "header_rels" USING btree ("posts_id");
  CREATE INDEX "header_rels_case_studies_id_idx" ON "header_rels" USING btree ("case_studies_id");
  CREATE INDEX "footer_columns_links_order_idx" ON "footer_columns_links" USING btree ("_order");
  CREATE INDEX "footer_columns_links_parent_id_idx" ON "footer_columns_links" USING btree ("_parent_id");
  CREATE INDEX "footer_columns_order_idx" ON "footer_columns" USING btree ("_order");
  CREATE INDEX "footer_columns_parent_id_idx" ON "footer_columns" USING btree ("_parent_id");
  CREATE INDEX "footer_legal_links_order_idx" ON "footer_legal_links" USING btree ("_order");
  CREATE INDEX "footer_legal_links_parent_id_idx" ON "footer_legal_links" USING btree ("_parent_id");
  CREATE INDEX "footer_rels_order_idx" ON "footer_rels" USING btree ("order");
  CREATE INDEX "footer_rels_parent_idx" ON "footer_rels" USING btree ("parent_id");
  CREATE INDEX "footer_rels_path_idx" ON "footer_rels" USING btree ("path");
  CREATE INDEX "footer_rels_pages_id_idx" ON "footer_rels" USING btree ("pages_id");
  CREATE INDEX "footer_rels_services_id_idx" ON "footer_rels" USING btree ("services_id");
  CREATE INDEX "footer_rels_posts_id_idx" ON "footer_rels" USING btree ("posts_id");
  CREATE INDEX "footer_rels_case_studies_id_idx" ON "footer_rels" USING btree ("case_studies_id");
  CREATE INDEX "site_settings_hours_order_idx" ON "site_settings_hours" USING btree ("_order");
  CREATE INDEX "site_settings_hours_parent_id_idx" ON "site_settings_hours" USING btree ("_parent_id");
  CREATE INDEX "site_settings_markets_served_order_idx" ON "site_settings_markets_served" USING btree ("_order");
  CREATE INDEX "site_settings_markets_served_parent_id_idx" ON "site_settings_markets_served" USING btree ("_parent_id");
  CREATE INDEX "site_settings_social_links_order_idx" ON "site_settings_social_links" USING btree ("_order");
  CREATE INDEX "site_settings_social_links_parent_id_idx" ON "site_settings_social_links" USING btree ("_parent_id");
  CREATE INDEX "site_settings_logo_idx" ON "site_settings" USING btree ("logo_id");
  CREATE INDEX "site_settings_logo_on_dark_idx" ON "site_settings" USING btree ("logo_on_dark_id");
  CREATE INDEX "site_settings_corporate_profile_idx" ON "site_settings" USING btree ("corporate_profile_id");
  CREATE INDEX "seo_settings_default_og_image_idx" ON "seo_settings" USING btree ("default_og_image_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "pages_blocks_hero" CASCADE;
  DROP TABLE "pages_blocks_rich_text" CASCADE;
  DROP TABLE "pages_blocks_text_image" CASCADE;
  DROP TABLE "pages_blocks_feature_list_items" CASCADE;
  DROP TABLE "pages_blocks_feature_list" CASCADE;
  DROP TABLE "pages_blocks_service_cards" CASCADE;
  DROP TABLE "pages_blocks_portfolio_grid" CASCADE;
  DROP TABLE "pages_blocks_gallery_images" CASCADE;
  DROP TABLE "pages_blocks_gallery" CASCADE;
  DROP TABLE "pages_blocks_logo_cloud" CASCADE;
  DROP TABLE "pages_blocks_testimonials" CASCADE;
  DROP TABLE "pages_blocks_stats_items" CASCADE;
  DROP TABLE "pages_blocks_stats" CASCADE;
  DROP TABLE "pages_blocks_process_steps" CASCADE;
  DROP TABLE "pages_blocks_process" CASCADE;
  DROP TABLE "pages_blocks_faq_items" CASCADE;
  DROP TABLE "pages_blocks_faq" CASCADE;
  DROP TABLE "pages_blocks_video_embed" CASCADE;
  DROP TABLE "pages_blocks_article_feed" CASCADE;
  DROP TABLE "pages_blocks_enquiry_form" CASCADE;
  DROP TABLE "pages_blocks_contact_details" CASCADE;
  DROP TABLE "pages_blocks_cta_buttons" CASCADE;
  DROP TABLE "pages_blocks_cta" CASCADE;
  DROP TABLE "pages_blocks_team_grid" CASCADE;
  DROP TABLE "pages_blocks_comparison_table_columns" CASCADE;
  DROP TABLE "pages_blocks_comparison_table_rows_cells" CASCADE;
  DROP TABLE "pages_blocks_comparison_table_rows" CASCADE;
  DROP TABLE "pages_blocks_comparison_table" CASCADE;
  DROP TABLE "pages_blocks_download_card" CASCADE;
  DROP TABLE "pages_blocks_related_content" CASCADE;
  DROP TABLE "pages_blocks_image_quote" CASCADE;
  DROP TABLE "pages_blocks_campaign_details_formats" CASCADE;
  DROP TABLE "pages_blocks_campaign_details_deliverables" CASCADE;
  DROP TABLE "pages_blocks_campaign_details" CASCADE;
  DROP TABLE "pages_blocks_divider" CASCADE;
  DROP TABLE "pages" CASCADE;
  DROP TABLE "pages_rels" CASCADE;
  DROP TABLE "_pages_v_blocks_hero" CASCADE;
  DROP TABLE "_pages_v_blocks_rich_text" CASCADE;
  DROP TABLE "_pages_v_blocks_text_image" CASCADE;
  DROP TABLE "_pages_v_blocks_feature_list_items" CASCADE;
  DROP TABLE "_pages_v_blocks_feature_list" CASCADE;
  DROP TABLE "_pages_v_blocks_service_cards" CASCADE;
  DROP TABLE "_pages_v_blocks_portfolio_grid" CASCADE;
  DROP TABLE "_pages_v_blocks_gallery_images" CASCADE;
  DROP TABLE "_pages_v_blocks_gallery" CASCADE;
  DROP TABLE "_pages_v_blocks_logo_cloud" CASCADE;
  DROP TABLE "_pages_v_blocks_testimonials" CASCADE;
  DROP TABLE "_pages_v_blocks_stats_items" CASCADE;
  DROP TABLE "_pages_v_blocks_stats" CASCADE;
  DROP TABLE "_pages_v_blocks_process_steps" CASCADE;
  DROP TABLE "_pages_v_blocks_process" CASCADE;
  DROP TABLE "_pages_v_blocks_faq_items" CASCADE;
  DROP TABLE "_pages_v_blocks_faq" CASCADE;
  DROP TABLE "_pages_v_blocks_video_embed" CASCADE;
  DROP TABLE "_pages_v_blocks_article_feed" CASCADE;
  DROP TABLE "_pages_v_blocks_enquiry_form" CASCADE;
  DROP TABLE "_pages_v_blocks_contact_details" CASCADE;
  DROP TABLE "_pages_v_blocks_cta_buttons" CASCADE;
  DROP TABLE "_pages_v_blocks_cta" CASCADE;
  DROP TABLE "_pages_v_blocks_team_grid" CASCADE;
  DROP TABLE "_pages_v_blocks_comparison_table_columns" CASCADE;
  DROP TABLE "_pages_v_blocks_comparison_table_rows_cells" CASCADE;
  DROP TABLE "_pages_v_blocks_comparison_table_rows" CASCADE;
  DROP TABLE "_pages_v_blocks_comparison_table" CASCADE;
  DROP TABLE "_pages_v_blocks_download_card" CASCADE;
  DROP TABLE "_pages_v_blocks_related_content" CASCADE;
  DROP TABLE "_pages_v_blocks_image_quote" CASCADE;
  DROP TABLE "_pages_v_blocks_campaign_details_formats" CASCADE;
  DROP TABLE "_pages_v_blocks_campaign_details_deliverables" CASCADE;
  DROP TABLE "_pages_v_blocks_campaign_details" CASCADE;
  DROP TABLE "_pages_v_blocks_divider" CASCADE;
  DROP TABLE "_pages_v" CASCADE;
  DROP TABLE "_pages_v_rels" CASCADE;
  DROP TABLE "services_formats" CASCADE;
  DROP TABLE "services_deliverables" CASCADE;
  DROP TABLE "services_blocks_hero" CASCADE;
  DROP TABLE "services_blocks_rich_text" CASCADE;
  DROP TABLE "services_blocks_text_image" CASCADE;
  DROP TABLE "services_blocks_feature_list_items" CASCADE;
  DROP TABLE "services_blocks_feature_list" CASCADE;
  DROP TABLE "services_blocks_service_cards" CASCADE;
  DROP TABLE "services_blocks_portfolio_grid" CASCADE;
  DROP TABLE "services_blocks_gallery_images" CASCADE;
  DROP TABLE "services_blocks_gallery" CASCADE;
  DROP TABLE "services_blocks_logo_cloud" CASCADE;
  DROP TABLE "services_blocks_testimonials" CASCADE;
  DROP TABLE "services_blocks_stats_items" CASCADE;
  DROP TABLE "services_blocks_stats" CASCADE;
  DROP TABLE "services_blocks_process_steps" CASCADE;
  DROP TABLE "services_blocks_process" CASCADE;
  DROP TABLE "services_blocks_faq_items" CASCADE;
  DROP TABLE "services_blocks_faq" CASCADE;
  DROP TABLE "services_blocks_video_embed" CASCADE;
  DROP TABLE "services_blocks_article_feed" CASCADE;
  DROP TABLE "services_blocks_enquiry_form" CASCADE;
  DROP TABLE "services_blocks_contact_details" CASCADE;
  DROP TABLE "services_blocks_cta_buttons" CASCADE;
  DROP TABLE "services_blocks_cta" CASCADE;
  DROP TABLE "services_blocks_team_grid" CASCADE;
  DROP TABLE "services_blocks_comparison_table_columns" CASCADE;
  DROP TABLE "services_blocks_comparison_table_rows_cells" CASCADE;
  DROP TABLE "services_blocks_comparison_table_rows" CASCADE;
  DROP TABLE "services_blocks_comparison_table" CASCADE;
  DROP TABLE "services_blocks_download_card" CASCADE;
  DROP TABLE "services_blocks_related_content" CASCADE;
  DROP TABLE "services_blocks_image_quote" CASCADE;
  DROP TABLE "services_blocks_campaign_details_formats" CASCADE;
  DROP TABLE "services_blocks_campaign_details_deliverables" CASCADE;
  DROP TABLE "services_blocks_campaign_details" CASCADE;
  DROP TABLE "services_blocks_divider" CASCADE;
  DROP TABLE "services" CASCADE;
  DROP TABLE "services_rels" CASCADE;
  DROP TABLE "_services_v_version_formats" CASCADE;
  DROP TABLE "_services_v_version_deliverables" CASCADE;
  DROP TABLE "_services_v_blocks_hero" CASCADE;
  DROP TABLE "_services_v_blocks_rich_text" CASCADE;
  DROP TABLE "_services_v_blocks_text_image" CASCADE;
  DROP TABLE "_services_v_blocks_feature_list_items" CASCADE;
  DROP TABLE "_services_v_blocks_feature_list" CASCADE;
  DROP TABLE "_services_v_blocks_service_cards" CASCADE;
  DROP TABLE "_services_v_blocks_portfolio_grid" CASCADE;
  DROP TABLE "_services_v_blocks_gallery_images" CASCADE;
  DROP TABLE "_services_v_blocks_gallery" CASCADE;
  DROP TABLE "_services_v_blocks_logo_cloud" CASCADE;
  DROP TABLE "_services_v_blocks_testimonials" CASCADE;
  DROP TABLE "_services_v_blocks_stats_items" CASCADE;
  DROP TABLE "_services_v_blocks_stats" CASCADE;
  DROP TABLE "_services_v_blocks_process_steps" CASCADE;
  DROP TABLE "_services_v_blocks_process" CASCADE;
  DROP TABLE "_services_v_blocks_faq_items" CASCADE;
  DROP TABLE "_services_v_blocks_faq" CASCADE;
  DROP TABLE "_services_v_blocks_video_embed" CASCADE;
  DROP TABLE "_services_v_blocks_article_feed" CASCADE;
  DROP TABLE "_services_v_blocks_enquiry_form" CASCADE;
  DROP TABLE "_services_v_blocks_contact_details" CASCADE;
  DROP TABLE "_services_v_blocks_cta_buttons" CASCADE;
  DROP TABLE "_services_v_blocks_cta" CASCADE;
  DROP TABLE "_services_v_blocks_team_grid" CASCADE;
  DROP TABLE "_services_v_blocks_comparison_table_columns" CASCADE;
  DROP TABLE "_services_v_blocks_comparison_table_rows_cells" CASCADE;
  DROP TABLE "_services_v_blocks_comparison_table_rows" CASCADE;
  DROP TABLE "_services_v_blocks_comparison_table" CASCADE;
  DROP TABLE "_services_v_blocks_download_card" CASCADE;
  DROP TABLE "_services_v_blocks_related_content" CASCADE;
  DROP TABLE "_services_v_blocks_image_quote" CASCADE;
  DROP TABLE "_services_v_blocks_campaign_details_formats" CASCADE;
  DROP TABLE "_services_v_blocks_campaign_details_deliverables" CASCADE;
  DROP TABLE "_services_v_blocks_campaign_details" CASCADE;
  DROP TABLE "_services_v_blocks_divider" CASCADE;
  DROP TABLE "_services_v" CASCADE;
  DROP TABLE "_services_v_rels" CASCADE;
  DROP TABLE "service_groups" CASCADE;
  DROP TABLE "service_groups_rels" CASCADE;
  DROP TABLE "posts_blocks_hero" CASCADE;
  DROP TABLE "posts_blocks_rich_text" CASCADE;
  DROP TABLE "posts_blocks_text_image" CASCADE;
  DROP TABLE "posts_blocks_feature_list_items" CASCADE;
  DROP TABLE "posts_blocks_feature_list" CASCADE;
  DROP TABLE "posts_blocks_service_cards" CASCADE;
  DROP TABLE "posts_blocks_portfolio_grid" CASCADE;
  DROP TABLE "posts_blocks_gallery_images" CASCADE;
  DROP TABLE "posts_blocks_gallery" CASCADE;
  DROP TABLE "posts_blocks_logo_cloud" CASCADE;
  DROP TABLE "posts_blocks_testimonials" CASCADE;
  DROP TABLE "posts_blocks_stats_items" CASCADE;
  DROP TABLE "posts_blocks_stats" CASCADE;
  DROP TABLE "posts_blocks_process_steps" CASCADE;
  DROP TABLE "posts_blocks_process" CASCADE;
  DROP TABLE "posts_blocks_faq_items" CASCADE;
  DROP TABLE "posts_blocks_faq" CASCADE;
  DROP TABLE "posts_blocks_video_embed" CASCADE;
  DROP TABLE "posts_blocks_article_feed" CASCADE;
  DROP TABLE "posts_blocks_enquiry_form" CASCADE;
  DROP TABLE "posts_blocks_contact_details" CASCADE;
  DROP TABLE "posts_blocks_cta_buttons" CASCADE;
  DROP TABLE "posts_blocks_cta" CASCADE;
  DROP TABLE "posts_blocks_team_grid" CASCADE;
  DROP TABLE "posts_blocks_comparison_table_columns" CASCADE;
  DROP TABLE "posts_blocks_comparison_table_rows_cells" CASCADE;
  DROP TABLE "posts_blocks_comparison_table_rows" CASCADE;
  DROP TABLE "posts_blocks_comparison_table" CASCADE;
  DROP TABLE "posts_blocks_download_card" CASCADE;
  DROP TABLE "posts_blocks_related_content" CASCADE;
  DROP TABLE "posts_blocks_image_quote" CASCADE;
  DROP TABLE "posts_blocks_campaign_details_formats" CASCADE;
  DROP TABLE "posts_blocks_campaign_details_deliverables" CASCADE;
  DROP TABLE "posts_blocks_campaign_details" CASCADE;
  DROP TABLE "posts_blocks_divider" CASCADE;
  DROP TABLE "posts" CASCADE;
  DROP TABLE "posts_rels" CASCADE;
  DROP TABLE "_posts_v_blocks_hero" CASCADE;
  DROP TABLE "_posts_v_blocks_rich_text" CASCADE;
  DROP TABLE "_posts_v_blocks_text_image" CASCADE;
  DROP TABLE "_posts_v_blocks_feature_list_items" CASCADE;
  DROP TABLE "_posts_v_blocks_feature_list" CASCADE;
  DROP TABLE "_posts_v_blocks_service_cards" CASCADE;
  DROP TABLE "_posts_v_blocks_portfolio_grid" CASCADE;
  DROP TABLE "_posts_v_blocks_gallery_images" CASCADE;
  DROP TABLE "_posts_v_blocks_gallery" CASCADE;
  DROP TABLE "_posts_v_blocks_logo_cloud" CASCADE;
  DROP TABLE "_posts_v_blocks_testimonials" CASCADE;
  DROP TABLE "_posts_v_blocks_stats_items" CASCADE;
  DROP TABLE "_posts_v_blocks_stats" CASCADE;
  DROP TABLE "_posts_v_blocks_process_steps" CASCADE;
  DROP TABLE "_posts_v_blocks_process" CASCADE;
  DROP TABLE "_posts_v_blocks_faq_items" CASCADE;
  DROP TABLE "_posts_v_blocks_faq" CASCADE;
  DROP TABLE "_posts_v_blocks_video_embed" CASCADE;
  DROP TABLE "_posts_v_blocks_article_feed" CASCADE;
  DROP TABLE "_posts_v_blocks_enquiry_form" CASCADE;
  DROP TABLE "_posts_v_blocks_contact_details" CASCADE;
  DROP TABLE "_posts_v_blocks_cta_buttons" CASCADE;
  DROP TABLE "_posts_v_blocks_cta" CASCADE;
  DROP TABLE "_posts_v_blocks_team_grid" CASCADE;
  DROP TABLE "_posts_v_blocks_comparison_table_columns" CASCADE;
  DROP TABLE "_posts_v_blocks_comparison_table_rows_cells" CASCADE;
  DROP TABLE "_posts_v_blocks_comparison_table_rows" CASCADE;
  DROP TABLE "_posts_v_blocks_comparison_table" CASCADE;
  DROP TABLE "_posts_v_blocks_download_card" CASCADE;
  DROP TABLE "_posts_v_blocks_related_content" CASCADE;
  DROP TABLE "_posts_v_blocks_image_quote" CASCADE;
  DROP TABLE "_posts_v_blocks_campaign_details_formats" CASCADE;
  DROP TABLE "_posts_v_blocks_campaign_details_deliverables" CASCADE;
  DROP TABLE "_posts_v_blocks_campaign_details" CASCADE;
  DROP TABLE "_posts_v_blocks_divider" CASCADE;
  DROP TABLE "_posts_v" CASCADE;
  DROP TABLE "_posts_v_rels" CASCADE;
  DROP TABLE "case_studies_deliverables" CASCADE;
  DROP TABLE "case_studies_gallery" CASCADE;
  DROP TABLE "case_studies_metrics" CASCADE;
  DROP TABLE "case_studies_blocks_hero" CASCADE;
  DROP TABLE "case_studies_blocks_rich_text" CASCADE;
  DROP TABLE "case_studies_blocks_text_image" CASCADE;
  DROP TABLE "case_studies_blocks_feature_list_items" CASCADE;
  DROP TABLE "case_studies_blocks_feature_list" CASCADE;
  DROP TABLE "case_studies_blocks_service_cards" CASCADE;
  DROP TABLE "case_studies_blocks_portfolio_grid" CASCADE;
  DROP TABLE "case_studies_blocks_gallery_images" CASCADE;
  DROP TABLE "case_studies_blocks_gallery" CASCADE;
  DROP TABLE "case_studies_blocks_logo_cloud" CASCADE;
  DROP TABLE "case_studies_blocks_testimonials" CASCADE;
  DROP TABLE "case_studies_blocks_stats_items" CASCADE;
  DROP TABLE "case_studies_blocks_stats" CASCADE;
  DROP TABLE "case_studies_blocks_process_steps" CASCADE;
  DROP TABLE "case_studies_blocks_process" CASCADE;
  DROP TABLE "case_studies_blocks_faq_items" CASCADE;
  DROP TABLE "case_studies_blocks_faq" CASCADE;
  DROP TABLE "case_studies_blocks_video_embed" CASCADE;
  DROP TABLE "case_studies_blocks_article_feed" CASCADE;
  DROP TABLE "case_studies_blocks_enquiry_form" CASCADE;
  DROP TABLE "case_studies_blocks_contact_details" CASCADE;
  DROP TABLE "case_studies_blocks_cta_buttons" CASCADE;
  DROP TABLE "case_studies_blocks_cta" CASCADE;
  DROP TABLE "case_studies_blocks_team_grid" CASCADE;
  DROP TABLE "case_studies_blocks_comparison_table_columns" CASCADE;
  DROP TABLE "case_studies_blocks_comparison_table_rows_cells" CASCADE;
  DROP TABLE "case_studies_blocks_comparison_table_rows" CASCADE;
  DROP TABLE "case_studies_blocks_comparison_table" CASCADE;
  DROP TABLE "case_studies_blocks_download_card" CASCADE;
  DROP TABLE "case_studies_blocks_related_content" CASCADE;
  DROP TABLE "case_studies_blocks_image_quote" CASCADE;
  DROP TABLE "case_studies_blocks_campaign_details_formats" CASCADE;
  DROP TABLE "case_studies_blocks_campaign_details_deliverables" CASCADE;
  DROP TABLE "case_studies_blocks_campaign_details" CASCADE;
  DROP TABLE "case_studies_blocks_divider" CASCADE;
  DROP TABLE "case_studies" CASCADE;
  DROP TABLE "case_studies_rels" CASCADE;
  DROP TABLE "_case_studies_v_version_deliverables" CASCADE;
  DROP TABLE "_case_studies_v_version_gallery" CASCADE;
  DROP TABLE "_case_studies_v_version_metrics" CASCADE;
  DROP TABLE "_case_studies_v_blocks_hero" CASCADE;
  DROP TABLE "_case_studies_v_blocks_rich_text" CASCADE;
  DROP TABLE "_case_studies_v_blocks_text_image" CASCADE;
  DROP TABLE "_case_studies_v_blocks_feature_list_items" CASCADE;
  DROP TABLE "_case_studies_v_blocks_feature_list" CASCADE;
  DROP TABLE "_case_studies_v_blocks_service_cards" CASCADE;
  DROP TABLE "_case_studies_v_blocks_portfolio_grid" CASCADE;
  DROP TABLE "_case_studies_v_blocks_gallery_images" CASCADE;
  DROP TABLE "_case_studies_v_blocks_gallery" CASCADE;
  DROP TABLE "_case_studies_v_blocks_logo_cloud" CASCADE;
  DROP TABLE "_case_studies_v_blocks_testimonials" CASCADE;
  DROP TABLE "_case_studies_v_blocks_stats_items" CASCADE;
  DROP TABLE "_case_studies_v_blocks_stats" CASCADE;
  DROP TABLE "_case_studies_v_blocks_process_steps" CASCADE;
  DROP TABLE "_case_studies_v_blocks_process" CASCADE;
  DROP TABLE "_case_studies_v_blocks_faq_items" CASCADE;
  DROP TABLE "_case_studies_v_blocks_faq" CASCADE;
  DROP TABLE "_case_studies_v_blocks_video_embed" CASCADE;
  DROP TABLE "_case_studies_v_blocks_article_feed" CASCADE;
  DROP TABLE "_case_studies_v_blocks_enquiry_form" CASCADE;
  DROP TABLE "_case_studies_v_blocks_contact_details" CASCADE;
  DROP TABLE "_case_studies_v_blocks_cta_buttons" CASCADE;
  DROP TABLE "_case_studies_v_blocks_cta" CASCADE;
  DROP TABLE "_case_studies_v_blocks_team_grid" CASCADE;
  DROP TABLE "_case_studies_v_blocks_comparison_table_columns" CASCADE;
  DROP TABLE "_case_studies_v_blocks_comparison_table_rows_cells" CASCADE;
  DROP TABLE "_case_studies_v_blocks_comparison_table_rows" CASCADE;
  DROP TABLE "_case_studies_v_blocks_comparison_table" CASCADE;
  DROP TABLE "_case_studies_v_blocks_download_card" CASCADE;
  DROP TABLE "_case_studies_v_blocks_related_content" CASCADE;
  DROP TABLE "_case_studies_v_blocks_image_quote" CASCADE;
  DROP TABLE "_case_studies_v_blocks_campaign_details_formats" CASCADE;
  DROP TABLE "_case_studies_v_blocks_campaign_details_deliverables" CASCADE;
  DROP TABLE "_case_studies_v_blocks_campaign_details" CASCADE;
  DROP TABLE "_case_studies_v_blocks_divider" CASCADE;
  DROP TABLE "_case_studies_v" CASCADE;
  DROP TABLE "_case_studies_v_rels" CASCADE;
  DROP TABLE "categories" CASCADE;
  DROP TABLE "media" CASCADE;
  DROP TABLE "clients" CASCADE;
  DROP TABLE "testimonials" CASCADE;
  DROP TABLE "team_social_links" CASCADE;
  DROP TABLE "team" CASCADE;
  DROP TABLE "forms_fields_options" CASCADE;
  DROP TABLE "forms_fields" CASCADE;
  DROP TABLE "forms_routing_email_recipients" CASCADE;
  DROP TABLE "forms" CASCADE;
  DROP TABLE "forms_rels" CASCADE;
  DROP TABLE "form_submissions" CASCADE;
  DROP TABLE "delivery_jobs" CASCADE;
  DROP TABLE "redirects" CASCADE;
  DROP TABLE "redirects_rels" CASCADE;
  DROP TABLE "route_registry" CASCADE;
  DROP TABLE "route_registry_rels" CASCADE;
  DROP TABLE "migration_records" CASCADE;
  DROP TABLE "users_roles" CASCADE;
  DROP TABLE "users_sessions" CASCADE;
  DROP TABLE "users" CASCADE;
  DROP TABLE "payload_kv" CASCADE;
  DROP TABLE "payload_jobs_log" CASCADE;
  DROP TABLE "payload_jobs" CASCADE;
  DROP TABLE "payload_locked_documents" CASCADE;
  DROP TABLE "payload_locked_documents_rels" CASCADE;
  DROP TABLE "payload_preferences" CASCADE;
  DROP TABLE "payload_preferences_rels" CASCADE;
  DROP TABLE "payload_migrations" CASCADE;
  DROP TABLE "header_nav_items_groups_links" CASCADE;
  DROP TABLE "header_nav_items_groups" CASCADE;
  DROP TABLE "header_nav_items" CASCADE;
  DROP TABLE "header" CASCADE;
  DROP TABLE "header_rels" CASCADE;
  DROP TABLE "footer_columns_links" CASCADE;
  DROP TABLE "footer_columns" CASCADE;
  DROP TABLE "footer_legal_links" CASCADE;
  DROP TABLE "footer" CASCADE;
  DROP TABLE "footer_rels" CASCADE;
  DROP TABLE "site_settings_hours" CASCADE;
  DROP TABLE "site_settings_markets_served" CASCADE;
  DROP TABLE "site_settings_social_links" CASCADE;
  DROP TABLE "site_settings" CASCADE;
  DROP TABLE "seo_settings" CASCADE;
  DROP TABLE "payload_jobs_stats" CASCADE;
  DROP TYPE "public"."enum_pages_blocks_hero_variant";
  DROP TYPE "public"."enum_pages_blocks_hero_alignment";
  DROP TYPE "public"."enum_pages_blocks_hero_primary_cta_type";
  DROP TYPE "public"."enum_pages_blocks_hero_secondary_cta_type";
  DROP TYPE "public"."bg";
  DROP TYPE "public"."sp";
  DROP TYPE "public"."enum_pages_blocks_rich_text_width";
  DROP TYPE "public"."enum_pages_blocks_text_image_image_position";
  DROP TYPE "public"."enum_pages_blocks_text_image_cta_type";
  DROP TYPE "public"."enum_pages_blocks_feature_list_items_icon";
  DROP TYPE "public"."enum_pages_blocks_feature_list_items_link_type";
  DROP TYPE "public"."enum_pages_blocks_feature_list_columns";
  DROP TYPE "public"."enum_pages_blocks_service_cards_mode";
  DROP TYPE "public"."enum_pages_blocks_service_cards_variant";
  DROP TYPE "public"."enum_pages_blocks_portfolio_grid_mode";
  DROP TYPE "public"."enum_pages_blocks_gallery_variant";
  DROP TYPE "public"."enum_pages_blocks_logo_cloud_mode";
  DROP TYPE "public"."enum_pages_blocks_testimonials_variant";
  DROP TYPE "public"."enum_pages_blocks_video_embed_source";
  DROP TYPE "public"."enum_pages_blocks_article_feed_mode";
  DROP TYPE "public"."enum_pages_blocks_article_feed_display_type";
  DROP TYPE "public"."enum_pages_blocks_cta_buttons_link_type";
  DROP TYPE "public"."enum_pages_blocks_cta_buttons_link_appearance";
  DROP TYPE "public"."enum_pages_blocks_related_content_mode";
  DROP TYPE "public"."enum_pages_blocks_divider_style";
  DROP TYPE "public"."enum_pages_blocks_divider_size";
  DROP TYPE "public"."enum_pages_page_type";
  DROP TYPE "public"."enum_pages_source_editorial_status";
  DROP TYPE "public"."enum_pages_status";
  DROP TYPE "public"."enum__pages_v_blocks_hero_variant";
  DROP TYPE "public"."enum__pages_v_blocks_hero_alignment";
  DROP TYPE "public"."enum__pages_v_blocks_hero_primary_cta_type";
  DROP TYPE "public"."enum__pages_v_blocks_hero_secondary_cta_type";
  DROP TYPE "public"."enum__pages_v_blocks_rich_text_width";
  DROP TYPE "public"."enum__pages_v_blocks_text_image_image_position";
  DROP TYPE "public"."enum__pages_v_blocks_text_image_cta_type";
  DROP TYPE "public"."enum__pages_v_blocks_feature_list_items_icon";
  DROP TYPE "public"."enum__pages_v_blocks_feature_list_items_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_feature_list_columns";
  DROP TYPE "public"."enum__pages_v_blocks_service_cards_mode";
  DROP TYPE "public"."enum__pages_v_blocks_service_cards_variant";
  DROP TYPE "public"."enum__pages_v_blocks_portfolio_grid_mode";
  DROP TYPE "public"."enum__pages_v_blocks_gallery_variant";
  DROP TYPE "public"."enum__pages_v_blocks_logo_cloud_mode";
  DROP TYPE "public"."enum__pages_v_blocks_testimonials_variant";
  DROP TYPE "public"."enum__pages_v_blocks_video_embed_source";
  DROP TYPE "public"."enum__pages_v_blocks_article_feed_mode";
  DROP TYPE "public"."enum__pages_v_blocks_article_feed_display_type";
  DROP TYPE "public"."enum__pages_v_blocks_cta_buttons_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_cta_buttons_link_appearance";
  DROP TYPE "public"."enum__pages_v_blocks_related_content_mode";
  DROP TYPE "public"."enum__pages_v_blocks_divider_style";
  DROP TYPE "public"."enum__pages_v_blocks_divider_size";
  DROP TYPE "public"."enum__pages_v_version_page_type";
  DROP TYPE "public"."enum__pages_v_version_source_editorial_status";
  DROP TYPE "public"."enum__pages_v_version_status";
  DROP TYPE "public"."enum_services_blocks_hero_variant";
  DROP TYPE "public"."enum_services_blocks_hero_alignment";
  DROP TYPE "public"."enum_services_blocks_hero_primary_cta_type";
  DROP TYPE "public"."enum_services_blocks_hero_secondary_cta_type";
  DROP TYPE "public"."enum_services_blocks_rich_text_width";
  DROP TYPE "public"."enum_services_blocks_text_image_image_position";
  DROP TYPE "public"."enum_services_blocks_text_image_cta_type";
  DROP TYPE "public"."enum_services_blocks_feature_list_items_icon";
  DROP TYPE "public"."enum_services_blocks_feature_list_items_link_type";
  DROP TYPE "public"."enum_services_blocks_feature_list_columns";
  DROP TYPE "public"."enum_services_blocks_service_cards_mode";
  DROP TYPE "public"."enum_services_blocks_service_cards_variant";
  DROP TYPE "public"."enum_services_blocks_portfolio_grid_mode";
  DROP TYPE "public"."enum_services_blocks_gallery_variant";
  DROP TYPE "public"."enum_services_blocks_logo_cloud_mode";
  DROP TYPE "public"."enum_services_blocks_testimonials_variant";
  DROP TYPE "public"."enum_services_blocks_video_embed_source";
  DROP TYPE "public"."enum_services_blocks_article_feed_mode";
  DROP TYPE "public"."enum_services_blocks_article_feed_display_type";
  DROP TYPE "public"."enum_services_blocks_cta_buttons_link_type";
  DROP TYPE "public"."enum_services_blocks_cta_buttons_link_appearance";
  DROP TYPE "public"."enum_services_blocks_related_content_mode";
  DROP TYPE "public"."enum_services_blocks_divider_style";
  DROP TYPE "public"."enum_services_blocks_divider_size";
  DROP TYPE "public"."enum_services_source_editorial_status";
  DROP TYPE "public"."enum_services_status";
  DROP TYPE "public"."enum__services_v_blocks_hero_variant";
  DROP TYPE "public"."enum__services_v_blocks_hero_alignment";
  DROP TYPE "public"."enum__services_v_blocks_hero_primary_cta_type";
  DROP TYPE "public"."enum__services_v_blocks_hero_secondary_cta_type";
  DROP TYPE "public"."enum__services_v_blocks_rich_text_width";
  DROP TYPE "public"."enum__services_v_blocks_text_image_image_position";
  DROP TYPE "public"."enum__services_v_blocks_text_image_cta_type";
  DROP TYPE "public"."enum__services_v_blocks_feature_list_items_icon";
  DROP TYPE "public"."enum__services_v_blocks_feature_list_items_link_type";
  DROP TYPE "public"."enum__services_v_blocks_feature_list_columns";
  DROP TYPE "public"."enum__services_v_blocks_service_cards_mode";
  DROP TYPE "public"."enum__services_v_blocks_service_cards_variant";
  DROP TYPE "public"."enum__services_v_blocks_portfolio_grid_mode";
  DROP TYPE "public"."enum__services_v_blocks_gallery_variant";
  DROP TYPE "public"."enum__services_v_blocks_logo_cloud_mode";
  DROP TYPE "public"."enum__services_v_blocks_testimonials_variant";
  DROP TYPE "public"."enum__services_v_blocks_video_embed_source";
  DROP TYPE "public"."enum__services_v_blocks_article_feed_mode";
  DROP TYPE "public"."enum__services_v_blocks_article_feed_display_type";
  DROP TYPE "public"."enum__services_v_blocks_cta_buttons_link_type";
  DROP TYPE "public"."enum__services_v_blocks_cta_buttons_link_appearance";
  DROP TYPE "public"."enum__services_v_blocks_related_content_mode";
  DROP TYPE "public"."enum__services_v_blocks_divider_style";
  DROP TYPE "public"."enum__services_v_blocks_divider_size";
  DROP TYPE "public"."enum__services_v_version_source_editorial_status";
  DROP TYPE "public"."enum__services_v_version_status";
  DROP TYPE "public"."enum_service_groups_icon";
  DROP TYPE "public"."enum_posts_blocks_hero_variant";
  DROP TYPE "public"."enum_posts_blocks_hero_alignment";
  DROP TYPE "public"."enum_posts_blocks_hero_primary_cta_type";
  DROP TYPE "public"."enum_posts_blocks_hero_secondary_cta_type";
  DROP TYPE "public"."enum_posts_blocks_rich_text_width";
  DROP TYPE "public"."enum_posts_blocks_text_image_image_position";
  DROP TYPE "public"."enum_posts_blocks_text_image_cta_type";
  DROP TYPE "public"."enum_posts_blocks_feature_list_items_icon";
  DROP TYPE "public"."enum_posts_blocks_feature_list_items_link_type";
  DROP TYPE "public"."enum_posts_blocks_feature_list_columns";
  DROP TYPE "public"."enum_posts_blocks_service_cards_mode";
  DROP TYPE "public"."enum_posts_blocks_service_cards_variant";
  DROP TYPE "public"."enum_posts_blocks_portfolio_grid_mode";
  DROP TYPE "public"."enum_posts_blocks_gallery_variant";
  DROP TYPE "public"."enum_posts_blocks_logo_cloud_mode";
  DROP TYPE "public"."enum_posts_blocks_testimonials_variant";
  DROP TYPE "public"."enum_posts_blocks_video_embed_source";
  DROP TYPE "public"."enum_posts_blocks_article_feed_mode";
  DROP TYPE "public"."enum_posts_blocks_article_feed_display_type";
  DROP TYPE "public"."enum_posts_blocks_cta_buttons_link_type";
  DROP TYPE "public"."enum_posts_blocks_cta_buttons_link_appearance";
  DROP TYPE "public"."enum_posts_blocks_related_content_mode";
  DROP TYPE "public"."enum_posts_blocks_divider_style";
  DROP TYPE "public"."enum_posts_blocks_divider_size";
  DROP TYPE "public"."enum_posts_display_type";
  DROP TYPE "public"."enum_posts_source_editorial_status";
  DROP TYPE "public"."enum_posts_status";
  DROP TYPE "public"."enum__posts_v_blocks_hero_variant";
  DROP TYPE "public"."enum__posts_v_blocks_hero_alignment";
  DROP TYPE "public"."enum__posts_v_blocks_hero_primary_cta_type";
  DROP TYPE "public"."enum__posts_v_blocks_hero_secondary_cta_type";
  DROP TYPE "public"."enum__posts_v_blocks_rich_text_width";
  DROP TYPE "public"."enum__posts_v_blocks_text_image_image_position";
  DROP TYPE "public"."enum__posts_v_blocks_text_image_cta_type";
  DROP TYPE "public"."enum__posts_v_blocks_feature_list_items_icon";
  DROP TYPE "public"."enum__posts_v_blocks_feature_list_items_link_type";
  DROP TYPE "public"."enum__posts_v_blocks_feature_list_columns";
  DROP TYPE "public"."enum__posts_v_blocks_service_cards_mode";
  DROP TYPE "public"."enum__posts_v_blocks_service_cards_variant";
  DROP TYPE "public"."enum__posts_v_blocks_portfolio_grid_mode";
  DROP TYPE "public"."enum__posts_v_blocks_gallery_variant";
  DROP TYPE "public"."enum__posts_v_blocks_logo_cloud_mode";
  DROP TYPE "public"."enum__posts_v_blocks_testimonials_variant";
  DROP TYPE "public"."enum__posts_v_blocks_video_embed_source";
  DROP TYPE "public"."enum__posts_v_blocks_article_feed_mode";
  DROP TYPE "public"."enum__posts_v_blocks_article_feed_display_type";
  DROP TYPE "public"."enum__posts_v_blocks_cta_buttons_link_type";
  DROP TYPE "public"."enum__posts_v_blocks_cta_buttons_link_appearance";
  DROP TYPE "public"."enum__posts_v_blocks_related_content_mode";
  DROP TYPE "public"."enum__posts_v_blocks_divider_style";
  DROP TYPE "public"."enum__posts_v_blocks_divider_size";
  DROP TYPE "public"."enum__posts_v_version_display_type";
  DROP TYPE "public"."enum__posts_v_version_source_editorial_status";
  DROP TYPE "public"."enum__posts_v_version_status";
  DROP TYPE "public"."enum_case_studies_blocks_hero_variant";
  DROP TYPE "public"."enum_case_studies_blocks_hero_alignment";
  DROP TYPE "public"."enum_case_studies_blocks_hero_primary_cta_type";
  DROP TYPE "public"."enum_case_studies_blocks_hero_secondary_cta_type";
  DROP TYPE "public"."enum_case_studies_blocks_rich_text_width";
  DROP TYPE "public"."enum_case_studies_blocks_text_image_image_position";
  DROP TYPE "public"."enum_case_studies_blocks_text_image_cta_type";
  DROP TYPE "public"."enum_case_studies_blocks_feature_list_items_icon";
  DROP TYPE "public"."enum_case_studies_blocks_feature_list_items_link_type";
  DROP TYPE "public"."enum_case_studies_blocks_feature_list_columns";
  DROP TYPE "public"."enum_case_studies_blocks_service_cards_mode";
  DROP TYPE "public"."enum_case_studies_blocks_service_cards_variant";
  DROP TYPE "public"."enum_case_studies_blocks_portfolio_grid_mode";
  DROP TYPE "public"."enum_case_studies_blocks_gallery_variant";
  DROP TYPE "public"."enum_case_studies_blocks_logo_cloud_mode";
  DROP TYPE "public"."enum_case_studies_blocks_testimonials_variant";
  DROP TYPE "public"."enum_case_studies_blocks_video_embed_source";
  DROP TYPE "public"."enum_case_studies_blocks_article_feed_mode";
  DROP TYPE "public"."enum_case_studies_blocks_article_feed_display_type";
  DROP TYPE "public"."enum_case_studies_blocks_cta_buttons_link_type";
  DROP TYPE "public"."enum_case_studies_blocks_cta_buttons_link_appearance";
  DROP TYPE "public"."enum_case_studies_blocks_related_content_mode";
  DROP TYPE "public"."enum_case_studies_blocks_divider_style";
  DROP TYPE "public"."enum_case_studies_blocks_divider_size";
  DROP TYPE "public"."enum_case_studies_source_editorial_status";
  DROP TYPE "public"."enum_case_studies_status";
  DROP TYPE "public"."enum__case_studies_v_blocks_hero_variant";
  DROP TYPE "public"."enum__case_studies_v_blocks_hero_alignment";
  DROP TYPE "public"."enum__case_studies_v_blocks_hero_primary_cta_type";
  DROP TYPE "public"."enum__case_studies_v_blocks_hero_secondary_cta_type";
  DROP TYPE "public"."enum__case_studies_v_blocks_rich_text_width";
  DROP TYPE "public"."enum__case_studies_v_blocks_text_image_image_position";
  DROP TYPE "public"."enum__case_studies_v_blocks_text_image_cta_type";
  DROP TYPE "public"."enum__case_studies_v_blocks_feature_list_items_icon";
  DROP TYPE "public"."enum__case_studies_v_blocks_feature_list_items_link_type";
  DROP TYPE "public"."enum__case_studies_v_blocks_feature_list_columns";
  DROP TYPE "public"."enum__case_studies_v_blocks_service_cards_mode";
  DROP TYPE "public"."enum__case_studies_v_blocks_service_cards_variant";
  DROP TYPE "public"."enum__case_studies_v_blocks_portfolio_grid_mode";
  DROP TYPE "public"."enum__case_studies_v_blocks_gallery_variant";
  DROP TYPE "public"."enum__case_studies_v_blocks_logo_cloud_mode";
  DROP TYPE "public"."enum__case_studies_v_blocks_testimonials_variant";
  DROP TYPE "public"."enum__case_studies_v_blocks_video_embed_source";
  DROP TYPE "public"."enum__case_studies_v_blocks_article_feed_mode";
  DROP TYPE "public"."enum__case_studies_v_blocks_article_feed_display_type";
  DROP TYPE "public"."enum__case_studies_v_blocks_cta_buttons_link_type";
  DROP TYPE "public"."enum__case_studies_v_blocks_cta_buttons_link_appearance";
  DROP TYPE "public"."enum__case_studies_v_blocks_related_content_mode";
  DROP TYPE "public"."enum__case_studies_v_blocks_divider_style";
  DROP TYPE "public"."enum__case_studies_v_blocks_divider_size";
  DROP TYPE "public"."enum__case_studies_v_version_source_editorial_status";
  DROP TYPE "public"."enum__case_studies_v_version_status";
  DROP TYPE "public"."enum_categories_type";
  DROP TYPE "public"."enum_media_rights";
  DROP TYPE "public"."enum_clients_approval_status";
  DROP TYPE "public"."enum_clients_source_editorial_status";
  DROP TYPE "public"."enum_testimonials_approval_status";
  DROP TYPE "public"."enum_testimonials_source_editorial_status";
  DROP TYPE "public"."enum_team_social_links_platform";
  DROP TYPE "public"."enum_team_approval_status";
  DROP TYPE "public"."enum_team_source_editorial_status";
  DROP TYPE "public"."enum_forms_fields_name";
  DROP TYPE "public"."enum_forms_fields_width";
  DROP TYPE "public"."enum_form_submissions_status";
  DROP TYPE "public"."enum_form_submissions_delivery_state";
  DROP TYPE "public"."enum_delivery_jobs_channel";
  DROP TYPE "public"."enum_delivery_jobs_status";
  DROP TYPE "public"."enum_redirects_to_type";
  DROP TYPE "public"."enum_redirects_reason";
  DROP TYPE "public"."enum_migration_records_status";
  DROP TYPE "public"."enum_users_roles";
  DROP TYPE "public"."enum_payload_jobs_log_task_slug";
  DROP TYPE "public"."enum_payload_jobs_log_state";
  DROP TYPE "public"."enum_payload_jobs_task_slug";
  DROP TYPE "public"."enum_header_nav_items_groups_links_link_type";
  DROP TYPE "public"."enum_header_nav_items_groups_heading_link_type";
  DROP TYPE "public"."enum_header_nav_items_kind";
  DROP TYPE "public"."enum_header_nav_items_link_type";
  DROP TYPE "public"."enum_header_quote_cta_type";
  DROP TYPE "public"."enum_footer_columns_links_link_type";
  DROP TYPE "public"."enum_footer_legal_links_link_type";
  DROP TYPE "public"."enum_site_settings_social_links_platform";
  DROP TYPE "public"."enum_site_settings_schema_type";
  DROP TYPE "public"."enum_seo_settings_analytics_mode";`)
}
