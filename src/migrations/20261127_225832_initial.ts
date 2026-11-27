import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-sqlite'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.run(sql`CREATE TABLE \`pages_blocks_hero\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`headline_before\` text,
  	\`headline_highlight\` text,
  	\`headline_after\` text,
  	\`headline_break_before_highlight\` integer DEFAULT false,
  	\`headline_stop\` integer DEFAULT false,
  	\`headline_mark_shape\` text DEFAULT 'none',
  	\`headline_mark_colour\` text DEFAULT 'amber',
  	\`headline_mark_width\` numeric,
  	\`headline_mark_flatten\` numeric,
  	\`headline_mark_x\` numeric,
  	\`headline_mark_y\` numeric,
  	\`headline_mark_bold\` numeric,
  	\`subheading\` text,
  	\`primary_label\` text DEFAULT 'See our solutions',
  	\`primary_href\` text DEFAULT '/#solutions',
  	\`video_label\` text DEFAULT 'Watch video',
  	\`film_id\` integer,
  	\`film_poster_id\` integer,
  	\`block_name\` text,
  	FOREIGN KEY (\`film_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`film_poster_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_hero_order_idx\` ON \`pages_blocks_hero\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_hero_parent_id_idx\` ON \`pages_blocks_hero\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_hero_path_idx\` ON \`pages_blocks_hero\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_hero_film_idx\` ON \`pages_blocks_hero\` (\`film_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_hero_film_poster_idx\` ON \`pages_blocks_hero\` (\`film_poster_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_solutions\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`headline_before\` text,
  	\`headline_highlight\` text,
  	\`headline_after\` text,
  	\`headline_break_before_highlight\` integer DEFAULT false,
  	\`headline_stop\` integer DEFAULT false,
  	\`headline_mark_shape\` text DEFAULT 'none',
  	\`headline_mark_colour\` text DEFAULT 'amber',
  	\`headline_mark_width\` numeric,
  	\`headline_mark_flatten\` numeric,
  	\`headline_mark_x\` numeric,
  	\`headline_mark_y\` numeric,
  	\`headline_mark_bold\` numeric,
  	\`intro\` text,
  	\`cta_label\` text DEFAULT 'Contact Us',
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_solutions_order_idx\` ON \`pages_blocks_solutions\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_solutions_parent_id_idx\` ON \`pages_blocks_solutions\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_solutions_path_idx\` ON \`pages_blocks_solutions\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_products\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`headline_before\` text,
  	\`headline_highlight\` text,
  	\`headline_after\` text,
  	\`headline_break_before_highlight\` integer DEFAULT false,
  	\`headline_stop\` integer DEFAULT false,
  	\`headline_mark_shape\` text DEFAULT 'none',
  	\`headline_mark_colour\` text DEFAULT 'amber',
  	\`headline_mark_width\` numeric,
  	\`headline_mark_flatten\` numeric,
  	\`headline_mark_x\` numeric,
  	\`headline_mark_y\` numeric,
  	\`headline_mark_bold\` numeric,
  	\`intro\` text,
  	\`cta_label\` text DEFAULT 'Contact Us',
  	\`robots_title\` text,
  	\`robots_description\` text,
  	\`command_control_title\` text,
  	\`command_control_description\` text,
  	\`intelligence_layer_title\` text,
  	\`intelligence_layer_description\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_products_order_idx\` ON \`pages_blocks_products\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_products_parent_id_idx\` ON \`pages_blocks_products\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_products_path_idx\` ON \`pages_blocks_products\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_news\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`headline_before\` text,
  	\`headline_highlight\` text,
  	\`headline_after\` text,
  	\`headline_break_before_highlight\` integer DEFAULT false,
  	\`headline_stop\` integer DEFAULT false,
  	\`headline_mark_shape\` text DEFAULT 'none',
  	\`headline_mark_colour\` text DEFAULT 'amber',
  	\`headline_mark_width\` numeric,
  	\`headline_mark_flatten\` numeric,
  	\`headline_mark_x\` numeric,
  	\`headline_mark_y\` numeric,
  	\`headline_mark_bold\` numeric,
  	\`intro\` text,
  	\`button_label\` text DEFAULT 'All articles',
  	\`button_href\` text DEFAULT '#',
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_news_order_idx\` ON \`pages_blocks_news\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_news_parent_id_idx\` ON \`pages_blocks_news\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_news_path_idx\` ON \`pages_blocks_news\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_social\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`headline_before\` text,
  	\`headline_highlight\` text,
  	\`headline_after\` text,
  	\`headline_break_before_highlight\` integer DEFAULT false,
  	\`headline_stop\` integer DEFAULT false,
  	\`headline_mark_shape\` text DEFAULT 'none',
  	\`headline_mark_colour\` text DEFAULT 'amber',
  	\`headline_mark_width\` numeric,
  	\`headline_mark_flatten\` numeric,
  	\`headline_mark_x\` numeric,
  	\`headline_mark_y\` numeric,
  	\`headline_mark_bold\` numeric,
  	\`intro\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_social_order_idx\` ON \`pages_blocks_social\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_social_parent_id_idx\` ON \`pages_blocks_social\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_social_path_idx\` ON \`pages_blocks_social\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_contact\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`headline_before\` text,
  	\`headline_highlight\` text,
  	\`headline_after\` text,
  	\`headline_break_before_highlight\` integer DEFAULT false,
  	\`headline_stop\` integer DEFAULT false,
  	\`headline_mark_shape\` text DEFAULT 'none',
  	\`headline_mark_colour\` text DEFAULT 'amber',
  	\`headline_mark_width\` numeric,
  	\`headline_mark_flatten\` numeric,
  	\`headline_mark_x\` numeric,
  	\`headline_mark_y\` numeric,
  	\`headline_mark_bold\` numeric,
  	\`subheading\` text,
  	\`body\` text,
  	\`office_label\` text DEFAULT 'Head office',
  	\`office\` text DEFAULT 'Abu Dhabi',
  	\`submit_label\` text DEFAULT 'Send enquiry',
  	\`success_message\` text DEFAULT 'Thank you. Our team will be in touch shortly.',
  	\`error_message\` text DEFAULT 'Sorry, your enquiry could not be sent. Please try again.',
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_contact_order_idx\` ON \`pages_blocks_contact\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_contact_parent_id_idx\` ON \`pages_blocks_contact\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_contact_path_idx\` ON \`pages_blocks_contact\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_page_intro\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`headline_before\` text,
  	\`headline_highlight\` text,
  	\`headline_after\` text,
  	\`headline_break_before_highlight\` integer DEFAULT false,
  	\`headline_stop\` integer DEFAULT false,
  	\`headline_mark_shape\` text DEFAULT 'none',
  	\`headline_mark_colour\` text DEFAULT 'amber',
  	\`headline_mark_width\` numeric,
  	\`headline_mark_flatten\` numeric,
  	\`headline_mark_x\` numeric,
  	\`headline_mark_y\` numeric,
  	\`headline_mark_bold\` numeric,
  	\`lede\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_page_intro_order_idx\` ON \`pages_blocks_page_intro\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_page_intro_parent_id_idx\` ON \`pages_blocks_page_intro\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_page_intro_path_idx\` ON \`pages_blocks_page_intro\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_text_with_cards_cards\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`label\` text,
  	\`text\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages_blocks_text_with_cards\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_text_with_cards_cards_order_idx\` ON \`pages_blocks_text_with_cards_cards\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_text_with_cards_cards_parent_id_idx\` ON \`pages_blocks_text_with_cards_cards\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_text_with_cards\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`headline_before\` text,
  	\`headline_highlight\` text,
  	\`headline_after\` text,
  	\`headline_break_before_highlight\` integer DEFAULT false,
  	\`headline_stop\` integer DEFAULT false,
  	\`headline_mark_shape\` text DEFAULT 'none',
  	\`headline_mark_colour\` text DEFAULT 'amber',
  	\`headline_mark_width\` numeric,
  	\`headline_mark_flatten\` numeric,
  	\`headline_mark_x\` numeric,
  	\`headline_mark_y\` numeric,
  	\`headline_mark_bold\` numeric,
  	\`body\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_text_with_cards_order_idx\` ON \`pages_blocks_text_with_cards\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_text_with_cards_parent_id_idx\` ON \`pages_blocks_text_with_cards\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_text_with_cards_path_idx\` ON \`pages_blocks_text_with_cards\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_text_with_picture\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`headline_before\` text,
  	\`headline_highlight\` text,
  	\`headline_after\` text,
  	\`headline_break_before_highlight\` integer DEFAULT false,
  	\`headline_stop\` integer DEFAULT false,
  	\`headline_mark_shape\` text DEFAULT 'none',
  	\`headline_mark_colour\` text DEFAULT 'amber',
  	\`headline_mark_width\` numeric,
  	\`headline_mark_flatten\` numeric,
  	\`headline_mark_x\` numeric,
  	\`headline_mark_y\` numeric,
  	\`headline_mark_bold\` numeric,
  	\`body\` text,
  	\`image_id\` integer,
  	\`image_position\` text DEFAULT '50% 50%',
  	\`flip\` integer DEFAULT false,
  	\`block_name\` text,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_text_with_picture_order_idx\` ON \`pages_blocks_text_with_picture\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_text_with_picture_parent_id_idx\` ON \`pages_blocks_text_with_picture\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_text_with_picture_path_idx\` ON \`pages_blocks_text_with_picture\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_text_with_picture_image_idx\` ON \`pages_blocks_text_with_picture\` (\`image_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_team\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`hidden\` integer DEFAULT false,
  	\`headline_before\` text,
  	\`headline_highlight\` text,
  	\`headline_after\` text,
  	\`headline_break_before_highlight\` integer DEFAULT false,
  	\`headline_stop\` integer DEFAULT false,
  	\`headline_mark_shape\` text DEFAULT 'none',
  	\`headline_mark_colour\` text DEFAULT 'amber',
  	\`headline_mark_width\` numeric,
  	\`headline_mark_flatten\` numeric,
  	\`headline_mark_x\` numeric,
  	\`headline_mark_y\` numeric,
  	\`headline_mark_bold\` numeric,
  	\`body\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_team_order_idx\` ON \`pages_blocks_team\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_team_parent_id_idx\` ON \`pages_blocks_team\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_team_path_idx\` ON \`pages_blocks_team\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_careers\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`headline_before\` text,
  	\`headline_highlight\` text,
  	\`headline_after\` text,
  	\`headline_break_before_highlight\` integer DEFAULT false,
  	\`headline_stop\` integer DEFAULT false,
  	\`headline_mark_shape\` text DEFAULT 'none',
  	\`headline_mark_colour\` text DEFAULT 'amber',
  	\`headline_mark_width\` numeric,
  	\`headline_mark_flatten\` numeric,
  	\`headline_mark_x\` numeric,
  	\`headline_mark_y\` numeric,
  	\`headline_mark_bold\` numeric,
  	\`image_id\` integer,
  	\`image_position\` text DEFAULT '50% 50%',
  	\`job_board_url\` text,
  	\`job_board_label\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_careers_order_idx\` ON \`pages_blocks_careers\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_careers_parent_id_idx\` ON \`pages_blocks_careers\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_careers_path_idx\` ON \`pages_blocks_careers\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_careers_image_idx\` ON \`pages_blocks_careers\` (\`image_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_faq\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`headline_before\` text,
  	\`headline_highlight\` text,
  	\`headline_after\` text,
  	\`headline_break_before_highlight\` integer DEFAULT false,
  	\`headline_stop\` integer DEFAULT false,
  	\`headline_mark_shape\` text DEFAULT 'none',
  	\`headline_mark_colour\` text DEFAULT 'amber',
  	\`headline_mark_width\` numeric,
  	\`headline_mark_flatten\` numeric,
  	\`headline_mark_x\` numeric,
  	\`headline_mark_y\` numeric,
  	\`headline_mark_bold\` numeric,
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_faq_order_idx\` ON \`pages_blocks_faq\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_faq_parent_id_idx\` ON \`pages_blocks_faq\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_faq_path_idx\` ON \`pages_blocks_faq\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_rich_text\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`headline_before\` text,
  	\`headline_highlight\` text,
  	\`headline_after\` text,
  	\`headline_break_before_highlight\` integer DEFAULT false,
  	\`headline_stop\` integer DEFAULT false,
  	\`headline_mark_shape\` text DEFAULT 'none',
  	\`headline_mark_colour\` text DEFAULT 'amber',
  	\`headline_mark_width\` numeric,
  	\`headline_mark_flatten\` numeric,
  	\`headline_mark_x\` numeric,
  	\`headline_mark_y\` numeric,
  	\`headline_mark_bold\` numeric,
  	\`content\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_rich_text_order_idx\` ON \`pages_blocks_rich_text\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_rich_text_parent_id_idx\` ON \`pages_blocks_rich_text\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_rich_text_path_idx\` ON \`pages_blocks_rich_text\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`pages\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`slug\` text,
  	\`meta_title\` text,
  	\`meta_description\` text,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`_status\` text DEFAULT 'draft'
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`pages_slug_idx\` ON \`pages\` (\`slug\`);`)
  await db.run(sql`CREATE INDEX \`pages_updated_at_idx\` ON \`pages\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`pages_created_at_idx\` ON \`pages\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX \`pages__status_idx\` ON \`pages\` (\`_status\`);`)
  await db.run(sql`CREATE TABLE \`pages_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`solutions_id\` integer,
  	\`robots_id\` integer,
  	\`social_posts_id\` integer,
  	\`team_members_id\` integer,
  	\`faqs_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`solutions_id\`) REFERENCES \`solutions\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`robots_id\`) REFERENCES \`robots\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`social_posts_id\`) REFERENCES \`social_posts\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`team_members_id\`) REFERENCES \`team_members\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`faqs_id\`) REFERENCES \`faqs\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_rels_order_idx\` ON \`pages_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`pages_rels_parent_idx\` ON \`pages_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_rels_path_idx\` ON \`pages_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`pages_rels_solutions_id_idx\` ON \`pages_rels\` (\`solutions_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_rels_robots_id_idx\` ON \`pages_rels\` (\`robots_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_rels_social_posts_id_idx\` ON \`pages_rels\` (\`social_posts_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_rels_team_members_id_idx\` ON \`pages_rels\` (\`team_members_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_rels_faqs_id_idx\` ON \`pages_rels\` (\`faqs_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_hero\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`headline_before\` text,
  	\`headline_highlight\` text,
  	\`headline_after\` text,
  	\`headline_break_before_highlight\` integer DEFAULT false,
  	\`headline_stop\` integer DEFAULT false,
  	\`headline_mark_shape\` text DEFAULT 'none',
  	\`headline_mark_colour\` text DEFAULT 'amber',
  	\`headline_mark_width\` numeric,
  	\`headline_mark_flatten\` numeric,
  	\`headline_mark_x\` numeric,
  	\`headline_mark_y\` numeric,
  	\`headline_mark_bold\` numeric,
  	\`subheading\` text,
  	\`primary_label\` text DEFAULT 'See our solutions',
  	\`primary_href\` text DEFAULT '/#solutions',
  	\`video_label\` text DEFAULT 'Watch video',
  	\`film_id\` integer,
  	\`film_poster_id\` integer,
  	\`_uuid\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`film_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`film_poster_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_hero_order_idx\` ON \`_pages_v_blocks_hero\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_hero_parent_id_idx\` ON \`_pages_v_blocks_hero\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_hero_path_idx\` ON \`_pages_v_blocks_hero\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_hero_film_idx\` ON \`_pages_v_blocks_hero\` (\`film_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_hero_film_poster_idx\` ON \`_pages_v_blocks_hero\` (\`film_poster_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_solutions\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`headline_before\` text,
  	\`headline_highlight\` text,
  	\`headline_after\` text,
  	\`headline_break_before_highlight\` integer DEFAULT false,
  	\`headline_stop\` integer DEFAULT false,
  	\`headline_mark_shape\` text DEFAULT 'none',
  	\`headline_mark_colour\` text DEFAULT 'amber',
  	\`headline_mark_width\` numeric,
  	\`headline_mark_flatten\` numeric,
  	\`headline_mark_x\` numeric,
  	\`headline_mark_y\` numeric,
  	\`headline_mark_bold\` numeric,
  	\`intro\` text,
  	\`cta_label\` text DEFAULT 'Contact Us',
  	\`_uuid\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_solutions_order_idx\` ON \`_pages_v_blocks_solutions\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_solutions_parent_id_idx\` ON \`_pages_v_blocks_solutions\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_solutions_path_idx\` ON \`_pages_v_blocks_solutions\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_products\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`headline_before\` text,
  	\`headline_highlight\` text,
  	\`headline_after\` text,
  	\`headline_break_before_highlight\` integer DEFAULT false,
  	\`headline_stop\` integer DEFAULT false,
  	\`headline_mark_shape\` text DEFAULT 'none',
  	\`headline_mark_colour\` text DEFAULT 'amber',
  	\`headline_mark_width\` numeric,
  	\`headline_mark_flatten\` numeric,
  	\`headline_mark_x\` numeric,
  	\`headline_mark_y\` numeric,
  	\`headline_mark_bold\` numeric,
  	\`intro\` text,
  	\`cta_label\` text DEFAULT 'Contact Us',
  	\`robots_title\` text,
  	\`robots_description\` text,
  	\`command_control_title\` text,
  	\`command_control_description\` text,
  	\`intelligence_layer_title\` text,
  	\`intelligence_layer_description\` text,
  	\`_uuid\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_products_order_idx\` ON \`_pages_v_blocks_products\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_products_parent_id_idx\` ON \`_pages_v_blocks_products\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_products_path_idx\` ON \`_pages_v_blocks_products\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_news\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`headline_before\` text,
  	\`headline_highlight\` text,
  	\`headline_after\` text,
  	\`headline_break_before_highlight\` integer DEFAULT false,
  	\`headline_stop\` integer DEFAULT false,
  	\`headline_mark_shape\` text DEFAULT 'none',
  	\`headline_mark_colour\` text DEFAULT 'amber',
  	\`headline_mark_width\` numeric,
  	\`headline_mark_flatten\` numeric,
  	\`headline_mark_x\` numeric,
  	\`headline_mark_y\` numeric,
  	\`headline_mark_bold\` numeric,
  	\`intro\` text,
  	\`button_label\` text DEFAULT 'All articles',
  	\`button_href\` text DEFAULT '#',
  	\`_uuid\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_news_order_idx\` ON \`_pages_v_blocks_news\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_news_parent_id_idx\` ON \`_pages_v_blocks_news\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_news_path_idx\` ON \`_pages_v_blocks_news\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_social\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`headline_before\` text,
  	\`headline_highlight\` text,
  	\`headline_after\` text,
  	\`headline_break_before_highlight\` integer DEFAULT false,
  	\`headline_stop\` integer DEFAULT false,
  	\`headline_mark_shape\` text DEFAULT 'none',
  	\`headline_mark_colour\` text DEFAULT 'amber',
  	\`headline_mark_width\` numeric,
  	\`headline_mark_flatten\` numeric,
  	\`headline_mark_x\` numeric,
  	\`headline_mark_y\` numeric,
  	\`headline_mark_bold\` numeric,
  	\`intro\` text,
  	\`_uuid\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_social_order_idx\` ON \`_pages_v_blocks_social\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_social_parent_id_idx\` ON \`_pages_v_blocks_social\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_social_path_idx\` ON \`_pages_v_blocks_social\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_contact\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`headline_before\` text,
  	\`headline_highlight\` text,
  	\`headline_after\` text,
  	\`headline_break_before_highlight\` integer DEFAULT false,
  	\`headline_stop\` integer DEFAULT false,
  	\`headline_mark_shape\` text DEFAULT 'none',
  	\`headline_mark_colour\` text DEFAULT 'amber',
  	\`headline_mark_width\` numeric,
  	\`headline_mark_flatten\` numeric,
  	\`headline_mark_x\` numeric,
  	\`headline_mark_y\` numeric,
  	\`headline_mark_bold\` numeric,
  	\`subheading\` text,
  	\`body\` text,
  	\`office_label\` text DEFAULT 'Head office',
  	\`office\` text DEFAULT 'Abu Dhabi',
  	\`submit_label\` text DEFAULT 'Send enquiry',
  	\`success_message\` text DEFAULT 'Thank you. Our team will be in touch shortly.',
  	\`error_message\` text DEFAULT 'Sorry, your enquiry could not be sent. Please try again.',
  	\`_uuid\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_contact_order_idx\` ON \`_pages_v_blocks_contact\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_contact_parent_id_idx\` ON \`_pages_v_blocks_contact\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_contact_path_idx\` ON \`_pages_v_blocks_contact\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_page_intro\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`headline_before\` text,
  	\`headline_highlight\` text,
  	\`headline_after\` text,
  	\`headline_break_before_highlight\` integer DEFAULT false,
  	\`headline_stop\` integer DEFAULT false,
  	\`headline_mark_shape\` text DEFAULT 'none',
  	\`headline_mark_colour\` text DEFAULT 'amber',
  	\`headline_mark_width\` numeric,
  	\`headline_mark_flatten\` numeric,
  	\`headline_mark_x\` numeric,
  	\`headline_mark_y\` numeric,
  	\`headline_mark_bold\` numeric,
  	\`lede\` text,
  	\`_uuid\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_page_intro_order_idx\` ON \`_pages_v_blocks_page_intro\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_page_intro_parent_id_idx\` ON \`_pages_v_blocks_page_intro\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_page_intro_path_idx\` ON \`_pages_v_blocks_page_intro\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_text_with_cards_cards\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`label\` text,
  	\`text\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_blocks_text_with_cards\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_text_with_cards_cards_order_idx\` ON \`_pages_v_blocks_text_with_cards_cards\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_text_with_cards_cards_parent_id_idx\` ON \`_pages_v_blocks_text_with_cards_cards\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_text_with_cards\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`headline_before\` text,
  	\`headline_highlight\` text,
  	\`headline_after\` text,
  	\`headline_break_before_highlight\` integer DEFAULT false,
  	\`headline_stop\` integer DEFAULT false,
  	\`headline_mark_shape\` text DEFAULT 'none',
  	\`headline_mark_colour\` text DEFAULT 'amber',
  	\`headline_mark_width\` numeric,
  	\`headline_mark_flatten\` numeric,
  	\`headline_mark_x\` numeric,
  	\`headline_mark_y\` numeric,
  	\`headline_mark_bold\` numeric,
  	\`body\` text,
  	\`_uuid\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_text_with_cards_order_idx\` ON \`_pages_v_blocks_text_with_cards\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_text_with_cards_parent_id_idx\` ON \`_pages_v_blocks_text_with_cards\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_text_with_cards_path_idx\` ON \`_pages_v_blocks_text_with_cards\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_text_with_picture\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`headline_before\` text,
  	\`headline_highlight\` text,
  	\`headline_after\` text,
  	\`headline_break_before_highlight\` integer DEFAULT false,
  	\`headline_stop\` integer DEFAULT false,
  	\`headline_mark_shape\` text DEFAULT 'none',
  	\`headline_mark_colour\` text DEFAULT 'amber',
  	\`headline_mark_width\` numeric,
  	\`headline_mark_flatten\` numeric,
  	\`headline_mark_x\` numeric,
  	\`headline_mark_y\` numeric,
  	\`headline_mark_bold\` numeric,
  	\`body\` text,
  	\`image_id\` integer,
  	\`image_position\` text DEFAULT '50% 50%',
  	\`flip\` integer DEFAULT false,
  	\`_uuid\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_text_with_picture_order_idx\` ON \`_pages_v_blocks_text_with_picture\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_text_with_picture_parent_id_idx\` ON \`_pages_v_blocks_text_with_picture\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_text_with_picture_path_idx\` ON \`_pages_v_blocks_text_with_picture\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_text_with_picture_image_idx\` ON \`_pages_v_blocks_text_with_picture\` (\`image_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_team\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`hidden\` integer DEFAULT false,
  	\`headline_before\` text,
  	\`headline_highlight\` text,
  	\`headline_after\` text,
  	\`headline_break_before_highlight\` integer DEFAULT false,
  	\`headline_stop\` integer DEFAULT false,
  	\`headline_mark_shape\` text DEFAULT 'none',
  	\`headline_mark_colour\` text DEFAULT 'amber',
  	\`headline_mark_width\` numeric,
  	\`headline_mark_flatten\` numeric,
  	\`headline_mark_x\` numeric,
  	\`headline_mark_y\` numeric,
  	\`headline_mark_bold\` numeric,
  	\`body\` text,
  	\`_uuid\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_team_order_idx\` ON \`_pages_v_blocks_team\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_team_parent_id_idx\` ON \`_pages_v_blocks_team\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_team_path_idx\` ON \`_pages_v_blocks_team\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_careers\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`headline_before\` text,
  	\`headline_highlight\` text,
  	\`headline_after\` text,
  	\`headline_break_before_highlight\` integer DEFAULT false,
  	\`headline_stop\` integer DEFAULT false,
  	\`headline_mark_shape\` text DEFAULT 'none',
  	\`headline_mark_colour\` text DEFAULT 'amber',
  	\`headline_mark_width\` numeric,
  	\`headline_mark_flatten\` numeric,
  	\`headline_mark_x\` numeric,
  	\`headline_mark_y\` numeric,
  	\`headline_mark_bold\` numeric,
  	\`image_id\` integer,
  	\`image_position\` text DEFAULT '50% 50%',
  	\`job_board_url\` text,
  	\`job_board_label\` text,
  	\`_uuid\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_careers_order_idx\` ON \`_pages_v_blocks_careers\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_careers_parent_id_idx\` ON \`_pages_v_blocks_careers\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_careers_path_idx\` ON \`_pages_v_blocks_careers\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_careers_image_idx\` ON \`_pages_v_blocks_careers\` (\`image_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_faq\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`headline_before\` text,
  	\`headline_highlight\` text,
  	\`headline_after\` text,
  	\`headline_break_before_highlight\` integer DEFAULT false,
  	\`headline_stop\` integer DEFAULT false,
  	\`headline_mark_shape\` text DEFAULT 'none',
  	\`headline_mark_colour\` text DEFAULT 'amber',
  	\`headline_mark_width\` numeric,
  	\`headline_mark_flatten\` numeric,
  	\`headline_mark_x\` numeric,
  	\`headline_mark_y\` numeric,
  	\`headline_mark_bold\` numeric,
  	\`_uuid\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_faq_order_idx\` ON \`_pages_v_blocks_faq\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_faq_parent_id_idx\` ON \`_pages_v_blocks_faq\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_faq_path_idx\` ON \`_pages_v_blocks_faq\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_rich_text\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`headline_before\` text,
  	\`headline_highlight\` text,
  	\`headline_after\` text,
  	\`headline_break_before_highlight\` integer DEFAULT false,
  	\`headline_stop\` integer DEFAULT false,
  	\`headline_mark_shape\` text DEFAULT 'none',
  	\`headline_mark_colour\` text DEFAULT 'amber',
  	\`headline_mark_width\` numeric,
  	\`headline_mark_flatten\` numeric,
  	\`headline_mark_x\` numeric,
  	\`headline_mark_y\` numeric,
  	\`headline_mark_bold\` numeric,
  	\`content\` text,
  	\`_uuid\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_rich_text_order_idx\` ON \`_pages_v_blocks_rich_text\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_rich_text_parent_id_idx\` ON \`_pages_v_blocks_rich_text\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_rich_text_path_idx\` ON \`_pages_v_blocks_rich_text\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`parent_id\` integer,
  	\`version_title\` text,
  	\`version_slug\` text,
  	\`version_meta_title\` text,
  	\`version_meta_description\` text,
  	\`version_updated_at\` text,
  	\`version_created_at\` text,
  	\`version__status\` text DEFAULT 'draft',
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`latest\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_parent_idx\` ON \`_pages_v\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_version_version_slug_idx\` ON \`_pages_v\` (\`version_slug\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_version_version_updated_at_idx\` ON \`_pages_v\` (\`version_updated_at\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_version_version_created_at_idx\` ON \`_pages_v\` (\`version_created_at\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_version_version__status_idx\` ON \`_pages_v\` (\`version__status\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_created_at_idx\` ON \`_pages_v\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_updated_at_idx\` ON \`_pages_v\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_latest_idx\` ON \`_pages_v\` (\`latest\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`solutions_id\` integer,
  	\`robots_id\` integer,
  	\`social_posts_id\` integer,
  	\`team_members_id\` integer,
  	\`faqs_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`_pages_v\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`solutions_id\`) REFERENCES \`solutions\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`robots_id\`) REFERENCES \`robots\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`social_posts_id\`) REFERENCES \`social_posts\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`team_members_id\`) REFERENCES \`team_members\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`faqs_id\`) REFERENCES \`faqs\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_rels_order_idx\` ON \`_pages_v_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_rels_parent_idx\` ON \`_pages_v_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_rels_path_idx\` ON \`_pages_v_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_rels_solutions_id_idx\` ON \`_pages_v_rels\` (\`solutions_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_rels_robots_id_idx\` ON \`_pages_v_rels\` (\`robots_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_rels_social_posts_id_idx\` ON \`_pages_v_rels\` (\`social_posts_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_rels_team_members_id_idx\` ON \`_pages_v_rels\` (\`team_members_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_rels_faqs_id_idx\` ON \`_pages_v_rels\` (\`faqs_id\`);`)
  await db.run(sql`CREATE TABLE \`solutions\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_order\` text,
  	\`name\` text NOT NULL,
  	\`headline_before\` text,
  	\`headline_highlight\` text,
  	\`headline_after\` text,
  	\`headline_break_before_highlight\` integer DEFAULT false,
  	\`headline_stop\` integer DEFAULT false,
  	\`headline_mark_shape\` text DEFAULT 'none',
  	\`headline_mark_colour\` text DEFAULT 'amber',
  	\`headline_mark_width\` numeric,
  	\`headline_mark_flatten\` numeric,
  	\`headline_mark_x\` numeric,
  	\`headline_mark_y\` numeric,
  	\`headline_mark_bold\` numeric,
  	\`description\` text NOT NULL,
  	\`still_id\` integer NOT NULL,
  	\`film_id\` integer,
  	\`slug\` text NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	FOREIGN KEY (\`still_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`film_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX \`solutions__order_idx\` ON \`solutions\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`solutions_still_idx\` ON \`solutions\` (\`still_id\`);`)
  await db.run(sql`CREATE INDEX \`solutions_film_idx\` ON \`solutions\` (\`film_id\`);`)
  await db.run(sql`CREATE UNIQUE INDEX \`solutions_slug_idx\` ON \`solutions\` (\`slug\`);`)
  await db.run(sql`CREATE INDEX \`solutions_updated_at_idx\` ON \`solutions\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`solutions_created_at_idx\` ON \`solutions\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`robots\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_order\` text,
  	\`name\` text NOT NULL,
  	\`description\` text NOT NULL,
  	\`image_id\` integer NOT NULL,
  	\`film_id\` integer,
  	\`image_position\` text DEFAULT '50% 50%',
  	\`film_position\` text DEFAULT '50% 50%',
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`film_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX \`robots__order_idx\` ON \`robots\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`robots_image_idx\` ON \`robots\` (\`image_id\`);`)
  await db.run(sql`CREATE INDEX \`robots_film_idx\` ON \`robots\` (\`film_id\`);`)
  await db.run(sql`CREATE INDEX \`robots_updated_at_idx\` ON \`robots\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`robots_created_at_idx\` ON \`robots\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`news\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text NOT NULL,
  	\`summary\` text NOT NULL,
  	\`image_id\` integer NOT NULL,
  	\`image_position\` text DEFAULT '50% 50%',
  	\`external_url\` text,
  	\`content\` text,
  	\`published_at\` text NOT NULL,
  	\`featured\` integer DEFAULT false,
  	\`slug\` text NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX \`news_image_idx\` ON \`news\` (\`image_id\`);`)
  await db.run(sql`CREATE UNIQUE INDEX \`news_slug_idx\` ON \`news\` (\`slug\`);`)
  await db.run(sql`CREATE INDEX \`news_updated_at_idx\` ON \`news\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`news_created_at_idx\` ON \`news\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`social_posts\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_order\` text,
  	\`network\` text NOT NULL,
  	\`date_label\` text,
  	\`is_video\` integer DEFAULT false,
  	\`url\` text NOT NULL,
  	\`image_id\` integer NOT NULL,
  	\`text\` text NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX \`social_posts__order_idx\` ON \`social_posts\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`social_posts_image_idx\` ON \`social_posts\` (\`image_id\`);`)
  await db.run(sql`CREATE INDEX \`social_posts_updated_at_idx\` ON \`social_posts\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`social_posts_created_at_idx\` ON \`social_posts\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`faqs\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_order\` text,
  	\`question\` text NOT NULL,
  	\`answer\` text NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL
  );
  `)
  await db.run(sql`CREATE INDEX \`faqs__order_idx\` ON \`faqs\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`faqs_updated_at_idx\` ON \`faqs\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`faqs_created_at_idx\` ON \`faqs\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`team_members\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_order\` text,
  	\`role\` text NOT NULL,
  	\`name\` text,
  	\`photo_id\` integer NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	FOREIGN KEY (\`photo_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX \`team_members__order_idx\` ON \`team_members\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`team_members_photo_idx\` ON \`team_members\` (\`photo_id\`);`)
  await db.run(sql`CREATE INDEX \`team_members_updated_at_idx\` ON \`team_members\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`team_members_created_at_idx\` ON \`team_members\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`contact_submissions\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`name\` text NOT NULL,
  	\`email\` text NOT NULL,
  	\`status\` text DEFAULT 'new',
  	\`notification\` text,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL
  );
  `)
  await db.run(sql`CREATE INDEX \`contact_submissions_updated_at_idx\` ON \`contact_submissions\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`contact_submissions_created_at_idx\` ON \`contact_submissions\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`media\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`alt\` text,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`url\` text,
  	\`thumbnail_u_r_l\` text,
  	\`filename\` text,
  	\`mime_type\` text,
  	\`filesize\` numeric,
  	\`width\` numeric,
  	\`height\` numeric,
  	\`focal_x\` numeric,
  	\`focal_y\` numeric
  );
  `)
  await db.run(sql`CREATE INDEX \`media_updated_at_idx\` ON \`media\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`media_created_at_idx\` ON \`media\` (\`created_at\`);`)
  await db.run(sql`CREATE UNIQUE INDEX \`media_filename_idx\` ON \`media\` (\`filename\`);`)
  await db.run(sql`CREATE TABLE \`users_sessions\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`created_at\` text,
  	\`expires_at\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`users_sessions_order_idx\` ON \`users_sessions\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`users_sessions_parent_id_idx\` ON \`users_sessions\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`users\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`email\` text NOT NULL,
  	\`reset_password_token\` text,
  	\`reset_password_expiration\` text,
  	\`salt\` text,
  	\`hash\` text,
  	\`reset_password_requested_at\` text,
  	\`login_attempts\` numeric DEFAULT 0,
  	\`lock_until\` text
  );
  `)
  await db.run(sql`CREATE INDEX \`users_updated_at_idx\` ON \`users\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`users_created_at_idx\` ON \`users\` (\`created_at\`);`)
  await db.run(sql`CREATE UNIQUE INDEX \`users_email_idx\` ON \`users\` (\`email\`);`)
  await db.run(sql`CREATE TABLE \`payload_kv\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`key\` text NOT NULL,
  	\`data\` text NOT NULL
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`payload_kv_key_idx\` ON \`payload_kv\` (\`key\`);`)
  await db.run(sql`CREATE TABLE \`payload_locked_documents\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`global_slug\` text,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL
  );
  `)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_global_slug_idx\` ON \`payload_locked_documents\` (\`global_slug\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_updated_at_idx\` ON \`payload_locked_documents\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_created_at_idx\` ON \`payload_locked_documents\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`payload_locked_documents_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`pages_id\` integer,
  	\`solutions_id\` integer,
  	\`robots_id\` integer,
  	\`news_id\` integer,
  	\`social_posts_id\` integer,
  	\`faqs_id\` integer,
  	\`team_members_id\` integer,
  	\`contact_submissions_id\` integer,
  	\`media_id\` integer,
  	\`users_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`payload_locked_documents\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`pages_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`solutions_id\`) REFERENCES \`solutions\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`robots_id\`) REFERENCES \`robots\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`news_id\`) REFERENCES \`news\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`social_posts_id\`) REFERENCES \`social_posts\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`faqs_id\`) REFERENCES \`faqs\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`team_members_id\`) REFERENCES \`team_members\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`contact_submissions_id\`) REFERENCES \`contact_submissions\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`media_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`users_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_order_idx\` ON \`payload_locked_documents_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_parent_idx\` ON \`payload_locked_documents_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_path_idx\` ON \`payload_locked_documents_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_pages_id_idx\` ON \`payload_locked_documents_rels\` (\`pages_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_solutions_id_idx\` ON \`payload_locked_documents_rels\` (\`solutions_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_robots_id_idx\` ON \`payload_locked_documents_rels\` (\`robots_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_news_id_idx\` ON \`payload_locked_documents_rels\` (\`news_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_social_posts_id_idx\` ON \`payload_locked_documents_rels\` (\`social_posts_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_faqs_id_idx\` ON \`payload_locked_documents_rels\` (\`faqs_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_team_members_id_idx\` ON \`payload_locked_documents_rels\` (\`team_members_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_contact_submissions_id_idx\` ON \`payload_locked_documents_rels\` (\`contact_submissions_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_media_id_idx\` ON \`payload_locked_documents_rels\` (\`media_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_users_id_idx\` ON \`payload_locked_documents_rels\` (\`users_id\`);`)
  await db.run(sql`CREATE TABLE \`payload_preferences\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`key\` text,
  	\`value\` text,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL
  );
  `)
  await db.run(sql`CREATE INDEX \`payload_preferences_key_idx\` ON \`payload_preferences\` (\`key\`);`)
  await db.run(sql`CREATE INDEX \`payload_preferences_updated_at_idx\` ON \`payload_preferences\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`payload_preferences_created_at_idx\` ON \`payload_preferences\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`payload_preferences_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`users_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`payload_preferences\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`users_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`payload_preferences_rels_order_idx\` ON \`payload_preferences_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`payload_preferences_rels_parent_idx\` ON \`payload_preferences_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_preferences_rels_path_idx\` ON \`payload_preferences_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`payload_preferences_rels_users_id_idx\` ON \`payload_preferences_rels\` (\`users_id\`);`)
  await db.run(sql`CREATE TABLE \`payload_migrations\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`name\` text,
  	\`batch\` numeric,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL
  );
  `)
  await db.run(sql`CREATE INDEX \`payload_migrations_updated_at_idx\` ON \`payload_migrations\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`payload_migrations_created_at_idx\` ON \`payload_migrations\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`header_links\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`label\` text NOT NULL,
  	\`href\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`header\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`header_links_order_idx\` ON \`header_links\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`header_links_parent_id_idx\` ON \`header_links\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`header\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`cta_label\` text NOT NULL,
  	\`cta_href\` text NOT NULL,
  	\`updated_at\` text,
  	\`created_at\` text
  );
  `)
  await db.run(sql`CREATE TABLE \`footer_columns_links\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`label\` text NOT NULL,
  	\`href\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`footer_columns\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`footer_columns_links_order_idx\` ON \`footer_columns_links\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`footer_columns_links_parent_id_idx\` ON \`footer_columns_links\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`footer_columns\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`label\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`footer\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`footer_columns_order_idx\` ON \`footer_columns\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`footer_columns_parent_id_idx\` ON \`footer_columns\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`footer_social\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`network\` text NOT NULL,
  	\`href\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`footer\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`footer_social_order_idx\` ON \`footer_social\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`footer_social_parent_id_idx\` ON \`footer_social\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`footer_legal\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`label\` text NOT NULL,
  	\`href\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`footer\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`footer_legal_order_idx\` ON \`footer_legal\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`footer_legal_parent_id_idx\` ON \`footer_legal\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`footer\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`headline_before\` text,
  	\`headline_highlight\` text,
  	\`headline_after\` text,
  	\`headline_break_before_highlight\` integer DEFAULT false,
  	\`headline_stop\` integer DEFAULT false,
  	\`headline_mark_shape\` text DEFAULT 'none',
  	\`headline_mark_colour\` text DEFAULT 'amber',
  	\`headline_mark_width\` numeric,
  	\`headline_mark_flatten\` numeric,
  	\`headline_mark_x\` numeric,
  	\`headline_mark_y\` numeric,
  	\`headline_mark_bold\` numeric,
  	\`follow_label\` text DEFAULT 'Follow',
  	\`copyright\` text DEFAULT '© 2026. All rights reserved.',
  	\`updated_at\` text,
  	\`created_at\` text
  );
  `)
  await db.run(sql`CREATE TABLE \`enquiry_settings_recipients\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`email\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`enquiry_settings\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`enquiry_settings_recipients_order_idx\` ON \`enquiry_settings_recipients\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`enquiry_settings_recipients_parent_id_idx\` ON \`enquiry_settings_recipients\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`enquiry_settings\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`subject\` text DEFAULT 'New website enquiry',
  	\`updated_at\` text,
  	\`created_at\` text
  );
  `)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.run(sql`DROP TABLE \`pages_blocks_hero\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_solutions\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_products\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_news\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_social\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_contact\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_page_intro\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_text_with_cards_cards\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_text_with_cards\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_text_with_picture\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_team\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_careers\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_faq\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_rich_text\`;`)
  await db.run(sql`DROP TABLE \`pages\`;`)
  await db.run(sql`DROP TABLE \`pages_rels\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_hero\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_solutions\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_products\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_news\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_social\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_contact\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_page_intro\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_text_with_cards_cards\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_text_with_cards\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_text_with_picture\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_team\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_careers\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_faq\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_rich_text\`;`)
  await db.run(sql`DROP TABLE \`_pages_v\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_rels\`;`)
  await db.run(sql`DROP TABLE \`solutions\`;`)
  await db.run(sql`DROP TABLE \`robots\`;`)
  await db.run(sql`DROP TABLE \`news\`;`)
  await db.run(sql`DROP TABLE \`social_posts\`;`)
  await db.run(sql`DROP TABLE \`faqs\`;`)
  await db.run(sql`DROP TABLE \`team_members\`;`)
  await db.run(sql`DROP TABLE \`contact_submissions\`;`)
  await db.run(sql`DROP TABLE \`media\`;`)
  await db.run(sql`DROP TABLE \`users_sessions\`;`)
  await db.run(sql`DROP TABLE \`users\`;`)
  await db.run(sql`DROP TABLE \`payload_kv\`;`)
  await db.run(sql`DROP TABLE \`payload_locked_documents\`;`)
  await db.run(sql`DROP TABLE \`payload_locked_documents_rels\`;`)
  await db.run(sql`DROP TABLE \`payload_preferences\`;`)
  await db.run(sql`DROP TABLE \`payload_preferences_rels\`;`)
  await db.run(sql`DROP TABLE \`payload_migrations\`;`)
  await db.run(sql`DROP TABLE \`header_links\`;`)
  await db.run(sql`DROP TABLE \`header\`;`)
  await db.run(sql`DROP TABLE \`footer_columns_links\`;`)
  await db.run(sql`DROP TABLE \`footer_columns\`;`)
  await db.run(sql`DROP TABLE \`footer_social\`;`)
  await db.run(sql`DROP TABLE \`footer_legal\`;`)
  await db.run(sql`DROP TABLE \`footer\`;`)
  await db.run(sql`DROP TABLE \`enquiry_settings_recipients\`;`)
  await db.run(sql`DROP TABLE \`enquiry_settings\`;`)
}
