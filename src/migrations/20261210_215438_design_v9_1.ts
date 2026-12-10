import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-sqlite'

// Written by `pnpm migrate:create`, with one change by hand: the two new required columns (solutions.tagline and
// team_members.label) are given an empty default, because SQLite cannot add a required column to a table that has rows; and the
// footer's new office line is filled with its default, because the generated copy step read it from the old table, which has no such column.
export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.run(sql`CREATE TABLE \`pages_blocks_page_intro_buttons\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`label\` text,
  	\`href\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages_blocks_page_intro\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_page_intro_buttons_order_idx\` ON \`pages_blocks_page_intro_buttons\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_page_intro_buttons_parent_id_idx\` ON \`pages_blocks_page_intro_buttons\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_text_with_video\` (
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
  	\`video_poster_id\` integer,
  	\`flip\` integer DEFAULT false,
  	\`block_name\` text,
  	FOREIGN KEY (\`video_poster_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_text_with_video_order_idx\` ON \`pages_blocks_text_with_video\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_text_with_video_parent_id_idx\` ON \`pages_blocks_text_with_video\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_text_with_video_path_idx\` ON \`pages_blocks_text_with_video\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_text_with_video_video_poster_idx\` ON \`pages_blocks_text_with_video\` (\`video_poster_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_team_buttons\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`label\` text,
  	\`href\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages_blocks_team\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_team_buttons_order_idx\` ON \`pages_blocks_team_buttons\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_team_buttons_parent_id_idx\` ON \`pages_blocks_team_buttons\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_page_intro_buttons\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`label\` text,
  	\`href\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_blocks_page_intro\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_page_intro_buttons_order_idx\` ON \`_pages_v_blocks_page_intro_buttons\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_page_intro_buttons_parent_id_idx\` ON \`_pages_v_blocks_page_intro_buttons\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_text_with_video\` (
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
  	\`video_poster_id\` integer,
  	\`flip\` integer DEFAULT false,
  	\`_uuid\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`video_poster_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_text_with_video_order_idx\` ON \`_pages_v_blocks_text_with_video\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_text_with_video_parent_id_idx\` ON \`_pages_v_blocks_text_with_video\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_text_with_video_path_idx\` ON \`_pages_v_blocks_text_with_video\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_text_with_video_video_poster_idx\` ON \`_pages_v_blocks_text_with_video\` (\`video_poster_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_team_buttons\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`label\` text,
  	\`href\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_blocks_team\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_team_buttons_order_idx\` ON \`_pages_v_blocks_team_buttons\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_team_buttons_parent_id_idx\` ON \`_pages_v_blocks_team_buttons\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`header_links_dropdown\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`label\` text NOT NULL,
  	\`href\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`header_links\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`header_links_dropdown_order_idx\` ON \`header_links_dropdown\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`header_links_dropdown_parent_id_idx\` ON \`header_links_dropdown\` (\`_parent_id\`);`)
  await db.run(sql`DROP TABLE \`pages_blocks_text_with_cards_cards\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_text_with_cards\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_text_with_picture\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_careers\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_text_with_cards_cards\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_text_with_cards\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_text_with_picture\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_careers\`;`)
  await db.run(sql`DROP TABLE \`footer_legal\`;`)
  await db.run(sql`PRAGMA foreign_keys=OFF;`)
  await db.run(sql`CREATE TABLE \`__new_pages_blocks_hero\` (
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
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`INSERT INTO \`__new_pages_blocks_hero\`("_order", "_parent_id", "_path", "id", "headline_before", "headline_highlight", "headline_after", "headline_break_before_highlight", "headline_stop", "headline_mark_shape", "headline_mark_colour", "headline_mark_width", "headline_mark_flatten", "headline_mark_x", "headline_mark_y", "headline_mark_bold", "subheading", "primary_label", "primary_href", "block_name") SELECT "_order", "_parent_id", "_path", "id", "headline_before", "headline_highlight", "headline_after", "headline_break_before_highlight", "headline_stop", "headline_mark_shape", "headline_mark_colour", "headline_mark_width", "headline_mark_flatten", "headline_mark_x", "headline_mark_y", "headline_mark_bold", "subheading", "primary_label", "primary_href", "block_name" FROM \`pages_blocks_hero\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_hero\`;`)
  await db.run(sql`ALTER TABLE \`__new_pages_blocks_hero\` RENAME TO \`pages_blocks_hero\`;`)
  await db.run(sql`PRAGMA foreign_keys=ON;`)
  await db.run(sql`CREATE INDEX \`pages_blocks_hero_order_idx\` ON \`pages_blocks_hero\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_hero_parent_id_idx\` ON \`pages_blocks_hero\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_hero_path_idx\` ON \`pages_blocks_hero\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`__new__pages_v_blocks_hero\` (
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
  	\`_uuid\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`INSERT INTO \`__new__pages_v_blocks_hero\`("_order", "_parent_id", "_path", "id", "headline_before", "headline_highlight", "headline_after", "headline_break_before_highlight", "headline_stop", "headline_mark_shape", "headline_mark_colour", "headline_mark_width", "headline_mark_flatten", "headline_mark_x", "headline_mark_y", "headline_mark_bold", "subheading", "primary_label", "primary_href", "_uuid", "block_name") SELECT "_order", "_parent_id", "_path", "id", "headline_before", "headline_highlight", "headline_after", "headline_break_before_highlight", "headline_stop", "headline_mark_shape", "headline_mark_colour", "headline_mark_width", "headline_mark_flatten", "headline_mark_x", "headline_mark_y", "headline_mark_bold", "subheading", "primary_label", "primary_href", "_uuid", "block_name" FROM \`_pages_v_blocks_hero\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_hero\`;`)
  await db.run(sql`ALTER TABLE \`__new__pages_v_blocks_hero\` RENAME TO \`_pages_v_blocks_hero\`;`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_hero_order_idx\` ON \`_pages_v_blocks_hero\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_hero_parent_id_idx\` ON \`_pages_v_blocks_hero\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_hero_path_idx\` ON \`_pages_v_blocks_hero\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`__new_pages_blocks_products\` (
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
  	\`cta_label\` text DEFAULT 'Tell us about your challenge',
  	\`robots_title\` text,
  	\`robots_description\` text,
  	\`intelligence_layer_title\` text,
  	\`intelligence_layer_description\` text,
  	\`command_control_title\` text,
  	\`command_control_description\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`INSERT INTO \`__new_pages_blocks_products\`("_order", "_parent_id", "_path", "id", "headline_before", "headline_highlight", "headline_after", "headline_break_before_highlight", "headline_stop", "headline_mark_shape", "headline_mark_colour", "headline_mark_width", "headline_mark_flatten", "headline_mark_x", "headline_mark_y", "headline_mark_bold", "cta_label", "robots_title", "robots_description", "intelligence_layer_title", "intelligence_layer_description", "command_control_title", "command_control_description", "block_name") SELECT "_order", "_parent_id", "_path", "id", "headline_before", "headline_highlight", "headline_after", "headline_break_before_highlight", "headline_stop", "headline_mark_shape", "headline_mark_colour", "headline_mark_width", "headline_mark_flatten", "headline_mark_x", "headline_mark_y", "headline_mark_bold", "cta_label", "robots_title", "robots_description", "intelligence_layer_title", "intelligence_layer_description", "command_control_title", "command_control_description", "block_name" FROM \`pages_blocks_products\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_products\`;`)
  await db.run(sql`ALTER TABLE \`__new_pages_blocks_products\` RENAME TO \`pages_blocks_products\`;`)
  await db.run(sql`CREATE INDEX \`pages_blocks_products_order_idx\` ON \`pages_blocks_products\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_products_parent_id_idx\` ON \`pages_blocks_products\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_products_path_idx\` ON \`pages_blocks_products\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`__new__pages_v_blocks_products\` (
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
  	\`cta_label\` text DEFAULT 'Tell us about your challenge',
  	\`robots_title\` text,
  	\`robots_description\` text,
  	\`intelligence_layer_title\` text,
  	\`intelligence_layer_description\` text,
  	\`command_control_title\` text,
  	\`command_control_description\` text,
  	\`_uuid\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`INSERT INTO \`__new__pages_v_blocks_products\`("_order", "_parent_id", "_path", "id", "headline_before", "headline_highlight", "headline_after", "headline_break_before_highlight", "headline_stop", "headline_mark_shape", "headline_mark_colour", "headline_mark_width", "headline_mark_flatten", "headline_mark_x", "headline_mark_y", "headline_mark_bold", "cta_label", "robots_title", "robots_description", "intelligence_layer_title", "intelligence_layer_description", "command_control_title", "command_control_description", "_uuid", "block_name") SELECT "_order", "_parent_id", "_path", "id", "headline_before", "headline_highlight", "headline_after", "headline_break_before_highlight", "headline_stop", "headline_mark_shape", "headline_mark_colour", "headline_mark_width", "headline_mark_flatten", "headline_mark_x", "headline_mark_y", "headline_mark_bold", "cta_label", "robots_title", "robots_description", "intelligence_layer_title", "intelligence_layer_description", "command_control_title", "command_control_description", "_uuid", "block_name" FROM \`_pages_v_blocks_products\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_products\`;`)
  await db.run(sql`ALTER TABLE \`__new__pages_v_blocks_products\` RENAME TO \`_pages_v_blocks_products\`;`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_products_order_idx\` ON \`_pages_v_blocks_products\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_products_parent_id_idx\` ON \`_pages_v_blocks_products\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_products_path_idx\` ON \`_pages_v_blocks_products\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`__new_footer\` (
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
  	\`office\` text DEFAULT 'Head office · Abu Dhabi, UAE',
  	\`copyright\` text DEFAULT '© 2026 AD Robotics. All rights reserved.',
  	\`updated_at\` text,
  	\`created_at\` text
  );
  `)
  await db.run(sql`INSERT INTO \`__new_footer\`("id", "headline_before", "headline_highlight", "headline_after", "headline_break_before_highlight", "headline_stop", "headline_mark_shape", "headline_mark_colour", "headline_mark_width", "headline_mark_flatten", "headline_mark_x", "headline_mark_y", "headline_mark_bold", "office", "copyright", "updated_at", "created_at") SELECT "id", "headline_before", "headline_highlight", "headline_after", "headline_break_before_highlight", "headline_stop", "headline_mark_shape", "headline_mark_colour", "headline_mark_width", "headline_mark_flatten", "headline_mark_x", "headline_mark_y", "headline_mark_bold", 'Head office · Abu Dhabi, UAE', "copyright", "updated_at", "created_at" FROM \`footer\`;`)
  await db.run(sql`DROP TABLE \`footer\`;`)
  await db.run(sql`ALTER TABLE \`__new_footer\` RENAME TO \`footer\`;`)
  await db.run(sql`ALTER TABLE \`pages_blocks_social\` ADD \`hidden\` integer DEFAULT false;`)
  await db.run(sql`ALTER TABLE \`pages_blocks_page_intro\` ADD \`video_id\` integer REFERENCES media(id);`)
  await db.run(sql`ALTER TABLE \`pages_blocks_page_intro\` ADD \`video_poster_id\` integer REFERENCES media(id);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_page_intro_video_idx\` ON \`pages_blocks_page_intro\` (\`video_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_page_intro_video_poster_idx\` ON \`pages_blocks_page_intro\` (\`video_poster_id\`);`)
  await db.run(sql`ALTER TABLE \`pages_blocks_page_intro\` DROP COLUMN \`lede\`;`)
  await db.run(sql`ALTER TABLE \`pages_rels\` ADD \`media_id\` integer REFERENCES media(id);`)
  await db.run(sql`CREATE INDEX \`pages_rels_media_id_idx\` ON \`pages_rels\` (\`media_id\`);`)
  await db.run(sql`ALTER TABLE \`_pages_v_blocks_social\` ADD \`hidden\` integer DEFAULT false;`)
  await db.run(sql`ALTER TABLE \`_pages_v_blocks_page_intro\` ADD \`video_id\` integer REFERENCES media(id);`)
  await db.run(sql`ALTER TABLE \`_pages_v_blocks_page_intro\` ADD \`video_poster_id\` integer REFERENCES media(id);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_page_intro_video_idx\` ON \`_pages_v_blocks_page_intro\` (\`video_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_page_intro_video_poster_idx\` ON \`_pages_v_blocks_page_intro\` (\`video_poster_id\`);`)
  await db.run(sql`ALTER TABLE \`_pages_v_blocks_page_intro\` DROP COLUMN \`lede\`;`)
  await db.run(sql`ALTER TABLE \`_pages_v_rels\` ADD \`media_id\` integer REFERENCES media(id);`)
  await db.run(sql`CREATE INDEX \`_pages_v_rels_media_id_idx\` ON \`_pages_v_rels\` (\`media_id\`);`)
  await db.run(sql`ALTER TABLE \`solutions\` ADD \`tagline\` text DEFAULT '' NOT NULL;`)
  await db.run(sql`ALTER TABLE \`solutions\` ADD \`still_position\` text DEFAULT '50% 50%';`)
  await db.run(sql`ALTER TABLE \`solutions\` DROP COLUMN \`headline_before\`;`)
  await db.run(sql`ALTER TABLE \`solutions\` DROP COLUMN \`headline_highlight\`;`)
  await db.run(sql`ALTER TABLE \`solutions\` DROP COLUMN \`headline_after\`;`)
  await db.run(sql`ALTER TABLE \`solutions\` DROP COLUMN \`headline_break_before_highlight\`;`)
  await db.run(sql`ALTER TABLE \`solutions\` DROP COLUMN \`headline_stop\`;`)
  await db.run(sql`ALTER TABLE \`solutions\` DROP COLUMN \`headline_mark_shape\`;`)
  await db.run(sql`ALTER TABLE \`solutions\` DROP COLUMN \`headline_mark_colour\`;`)
  await db.run(sql`ALTER TABLE \`solutions\` DROP COLUMN \`headline_mark_width\`;`)
  await db.run(sql`ALTER TABLE \`solutions\` DROP COLUMN \`headline_mark_flatten\`;`)
  await db.run(sql`ALTER TABLE \`solutions\` DROP COLUMN \`headline_mark_x\`;`)
  await db.run(sql`ALTER TABLE \`solutions\` DROP COLUMN \`headline_mark_y\`;`)
  await db.run(sql`ALTER TABLE \`solutions\` DROP COLUMN \`headline_mark_bold\`;`)
  await db.run(sql`ALTER TABLE \`robots\` ADD \`tag\` text;`)
  await db.run(sql`ALTER TABLE \`social_posts\` ADD \`handle\` text;`)
  await db.run(sql`ALTER TABLE \`team_members\` ADD \`label\` text DEFAULT '' NOT NULL;`)
  await db.run(sql`ALTER TABLE \`team_members\` DROP COLUMN \`role\`;`)
  await db.run(sql`ALTER TABLE \`team_members\` DROP COLUMN \`name\`;`)
  await db.run(sql`ALTER TABLE \`contact_submissions\` ADD \`message\` text;`)
  await db.run(sql`ALTER TABLE \`pages_blocks_news\` DROP COLUMN \`intro\`;`)
  await db.run(sql`ALTER TABLE \`pages_blocks_news\` DROP COLUMN \`button_label\`;`)
  await db.run(sql`ALTER TABLE \`pages_blocks_news\` DROP COLUMN \`button_href\`;`)
  await db.run(sql`ALTER TABLE \`pages_blocks_contact\` DROP COLUMN \`office_label\`;`)
  await db.run(sql`ALTER TABLE \`pages_blocks_contact\` DROP COLUMN \`office\`;`)
  await db.run(sql`ALTER TABLE \`_pages_v_blocks_news\` DROP COLUMN \`intro\`;`)
  await db.run(sql`ALTER TABLE \`_pages_v_blocks_news\` DROP COLUMN \`button_label\`;`)
  await db.run(sql`ALTER TABLE \`_pages_v_blocks_news\` DROP COLUMN \`button_href\`;`)
  await db.run(sql`ALTER TABLE \`_pages_v_blocks_contact\` DROP COLUMN \`office_label\`;`)
  await db.run(sql`ALTER TABLE \`_pages_v_blocks_contact\` DROP COLUMN \`office\`;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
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
  await db.run(sql`DROP TABLE \`pages_blocks_page_intro_buttons\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_text_with_video\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_team_buttons\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_page_intro_buttons\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_text_with_video\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_team_buttons\`;`)
  await db.run(sql`DROP TABLE \`header_links_dropdown\`;`)
  await db.run(sql`PRAGMA foreign_keys=OFF;`)
  await db.run(sql`CREATE TABLE \`__new_pages_blocks_page_intro\` (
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
  await db.run(sql`INSERT INTO \`__new_pages_blocks_page_intro\`("_order", "_parent_id", "_path", "id", "headline_before", "headline_highlight", "headline_after", "headline_break_before_highlight", "headline_stop", "headline_mark_shape", "headline_mark_colour", "headline_mark_width", "headline_mark_flatten", "headline_mark_x", "headline_mark_y", "headline_mark_bold", "lede", "block_name") SELECT "_order", "_parent_id", "_path", "id", "headline_before", "headline_highlight", "headline_after", "headline_break_before_highlight", "headline_stop", "headline_mark_shape", "headline_mark_colour", "headline_mark_width", "headline_mark_flatten", "headline_mark_x", "headline_mark_y", "headline_mark_bold", "lede", "block_name" FROM \`pages_blocks_page_intro\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_page_intro\`;`)
  await db.run(sql`ALTER TABLE \`__new_pages_blocks_page_intro\` RENAME TO \`pages_blocks_page_intro\`;`)
  await db.run(sql`PRAGMA foreign_keys=ON;`)
  await db.run(sql`CREATE INDEX \`pages_blocks_page_intro_order_idx\` ON \`pages_blocks_page_intro\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_page_intro_parent_id_idx\` ON \`pages_blocks_page_intro\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_page_intro_path_idx\` ON \`pages_blocks_page_intro\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`__new_pages_rels\` (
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
  await db.run(sql`INSERT INTO \`__new_pages_rels\`("id", "order", "parent_id", "path", "solutions_id", "robots_id", "social_posts_id", "team_members_id", "faqs_id") SELECT "id", "order", "parent_id", "path", "solutions_id", "robots_id", "social_posts_id", "team_members_id", "faqs_id" FROM \`pages_rels\`;`)
  await db.run(sql`DROP TABLE \`pages_rels\`;`)
  await db.run(sql`ALTER TABLE \`__new_pages_rels\` RENAME TO \`pages_rels\`;`)
  await db.run(sql`CREATE INDEX \`pages_rels_order_idx\` ON \`pages_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`pages_rels_parent_idx\` ON \`pages_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_rels_path_idx\` ON \`pages_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`pages_rels_solutions_id_idx\` ON \`pages_rels\` (\`solutions_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_rels_robots_id_idx\` ON \`pages_rels\` (\`robots_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_rels_social_posts_id_idx\` ON \`pages_rels\` (\`social_posts_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_rels_team_members_id_idx\` ON \`pages_rels\` (\`team_members_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_rels_faqs_id_idx\` ON \`pages_rels\` (\`faqs_id\`);`)
  await db.run(sql`CREATE TABLE \`__new__pages_v_blocks_page_intro\` (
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
  await db.run(sql`INSERT INTO \`__new__pages_v_blocks_page_intro\`("_order", "_parent_id", "_path", "id", "headline_before", "headline_highlight", "headline_after", "headline_break_before_highlight", "headline_stop", "headline_mark_shape", "headline_mark_colour", "headline_mark_width", "headline_mark_flatten", "headline_mark_x", "headline_mark_y", "headline_mark_bold", "lede", "_uuid", "block_name") SELECT "_order", "_parent_id", "_path", "id", "headline_before", "headline_highlight", "headline_after", "headline_break_before_highlight", "headline_stop", "headline_mark_shape", "headline_mark_colour", "headline_mark_width", "headline_mark_flatten", "headline_mark_x", "headline_mark_y", "headline_mark_bold", "lede", "_uuid", "block_name" FROM \`_pages_v_blocks_page_intro\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_page_intro\`;`)
  await db.run(sql`ALTER TABLE \`__new__pages_v_blocks_page_intro\` RENAME TO \`_pages_v_blocks_page_intro\`;`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_page_intro_order_idx\` ON \`_pages_v_blocks_page_intro\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_page_intro_parent_id_idx\` ON \`_pages_v_blocks_page_intro\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_page_intro_path_idx\` ON \`_pages_v_blocks_page_intro\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`__new__pages_v_rels\` (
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
  await db.run(sql`INSERT INTO \`__new__pages_v_rels\`("id", "order", "parent_id", "path", "solutions_id", "robots_id", "social_posts_id", "team_members_id", "faqs_id") SELECT "id", "order", "parent_id", "path", "solutions_id", "robots_id", "social_posts_id", "team_members_id", "faqs_id" FROM \`_pages_v_rels\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_rels\`;`)
  await db.run(sql`ALTER TABLE \`__new__pages_v_rels\` RENAME TO \`_pages_v_rels\`;`)
  await db.run(sql`CREATE INDEX \`_pages_v_rels_order_idx\` ON \`_pages_v_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_rels_parent_idx\` ON \`_pages_v_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_rels_path_idx\` ON \`_pages_v_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_rels_solutions_id_idx\` ON \`_pages_v_rels\` (\`solutions_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_rels_robots_id_idx\` ON \`_pages_v_rels\` (\`robots_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_rels_social_posts_id_idx\` ON \`_pages_v_rels\` (\`social_posts_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_rels_team_members_id_idx\` ON \`_pages_v_rels\` (\`team_members_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_rels_faqs_id_idx\` ON \`_pages_v_rels\` (\`faqs_id\`);`)
  await db.run(sql`CREATE TABLE \`__new_pages_blocks_products\` (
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
  await db.run(sql`INSERT INTO \`__new_pages_blocks_products\`("_order", "_parent_id", "_path", "id", "headline_before", "headline_highlight", "headline_after", "headline_break_before_highlight", "headline_stop", "headline_mark_shape", "headline_mark_colour", "headline_mark_width", "headline_mark_flatten", "headline_mark_x", "headline_mark_y", "headline_mark_bold", "intro", "cta_label", "robots_title", "robots_description", "command_control_title", "command_control_description", "intelligence_layer_title", "intelligence_layer_description", "block_name") SELECT "_order", "_parent_id", "_path", "id", "headline_before", "headline_highlight", "headline_after", "headline_break_before_highlight", "headline_stop", "headline_mark_shape", "headline_mark_colour", "headline_mark_width", "headline_mark_flatten", "headline_mark_x", "headline_mark_y", "headline_mark_bold", "intro", "cta_label", "robots_title", "robots_description", "command_control_title", "command_control_description", "intelligence_layer_title", "intelligence_layer_description", "block_name" FROM \`pages_blocks_products\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_products\`;`)
  await db.run(sql`ALTER TABLE \`__new_pages_blocks_products\` RENAME TO \`pages_blocks_products\`;`)
  await db.run(sql`CREATE INDEX \`pages_blocks_products_order_idx\` ON \`pages_blocks_products\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_products_parent_id_idx\` ON \`pages_blocks_products\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_products_path_idx\` ON \`pages_blocks_products\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`__new__pages_v_blocks_products\` (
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
  await db.run(sql`INSERT INTO \`__new__pages_v_blocks_products\`("_order", "_parent_id", "_path", "id", "headline_before", "headline_highlight", "headline_after", "headline_break_before_highlight", "headline_stop", "headline_mark_shape", "headline_mark_colour", "headline_mark_width", "headline_mark_flatten", "headline_mark_x", "headline_mark_y", "headline_mark_bold", "intro", "cta_label", "robots_title", "robots_description", "command_control_title", "command_control_description", "intelligence_layer_title", "intelligence_layer_description", "_uuid", "block_name") SELECT "_order", "_parent_id", "_path", "id", "headline_before", "headline_highlight", "headline_after", "headline_break_before_highlight", "headline_stop", "headline_mark_shape", "headline_mark_colour", "headline_mark_width", "headline_mark_flatten", "headline_mark_x", "headline_mark_y", "headline_mark_bold", "intro", "cta_label", "robots_title", "robots_description", "command_control_title", "command_control_description", "intelligence_layer_title", "intelligence_layer_description", "_uuid", "block_name" FROM \`_pages_v_blocks_products\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_products\`;`)
  await db.run(sql`ALTER TABLE \`__new__pages_v_blocks_products\` RENAME TO \`_pages_v_blocks_products\`;`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_products_order_idx\` ON \`_pages_v_blocks_products\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_products_parent_id_idx\` ON \`_pages_v_blocks_products\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_products_path_idx\` ON \`_pages_v_blocks_products\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`__new_footer\` (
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
  await db.run(sql`INSERT INTO \`__new_footer\`("id", "headline_before", "headline_highlight", "headline_after", "headline_break_before_highlight", "headline_stop", "headline_mark_shape", "headline_mark_colour", "headline_mark_width", "headline_mark_flatten", "headline_mark_x", "headline_mark_y", "headline_mark_bold", "follow_label", "copyright", "updated_at", "created_at") SELECT "id", "headline_before", "headline_highlight", "headline_after", "headline_break_before_highlight", "headline_stop", "headline_mark_shape", "headline_mark_colour", "headline_mark_width", "headline_mark_flatten", "headline_mark_x", "headline_mark_y", "headline_mark_bold", "follow_label", "copyright", "updated_at", "created_at" FROM \`footer\`;`)
  await db.run(sql`DROP TABLE \`footer\`;`)
  await db.run(sql`ALTER TABLE \`__new_footer\` RENAME TO \`footer\`;`)
  await db.run(sql`ALTER TABLE \`pages_blocks_hero\` ADD \`video_label\` text DEFAULT 'Watch video';`)
  await db.run(sql`ALTER TABLE \`pages_blocks_hero\` ADD \`film_id\` integer REFERENCES media(id);`)
  await db.run(sql`ALTER TABLE \`pages_blocks_hero\` ADD \`film_poster_id\` integer REFERENCES media(id);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_hero_film_idx\` ON \`pages_blocks_hero\` (\`film_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_hero_film_poster_idx\` ON \`pages_blocks_hero\` (\`film_poster_id\`);`)
  await db.run(sql`ALTER TABLE \`pages_blocks_news\` ADD \`intro\` text;`)
  await db.run(sql`ALTER TABLE \`pages_blocks_news\` ADD \`button_label\` text DEFAULT 'All articles';`)
  await db.run(sql`ALTER TABLE \`pages_blocks_news\` ADD \`button_href\` text DEFAULT '#';`)
  await db.run(sql`ALTER TABLE \`pages_blocks_contact\` ADD \`office_label\` text DEFAULT 'Head office';`)
  await db.run(sql`ALTER TABLE \`pages_blocks_contact\` ADD \`office\` text DEFAULT 'Abu Dhabi';`)
  await db.run(sql`ALTER TABLE \`_pages_v_blocks_hero\` ADD \`video_label\` text DEFAULT 'Watch video';`)
  await db.run(sql`ALTER TABLE \`_pages_v_blocks_hero\` ADD \`film_id\` integer REFERENCES media(id);`)
  await db.run(sql`ALTER TABLE \`_pages_v_blocks_hero\` ADD \`film_poster_id\` integer REFERENCES media(id);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_hero_film_idx\` ON \`_pages_v_blocks_hero\` (\`film_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_hero_film_poster_idx\` ON \`_pages_v_blocks_hero\` (\`film_poster_id\`);`)
  await db.run(sql`ALTER TABLE \`_pages_v_blocks_news\` ADD \`intro\` text;`)
  await db.run(sql`ALTER TABLE \`_pages_v_blocks_news\` ADD \`button_label\` text DEFAULT 'All articles';`)
  await db.run(sql`ALTER TABLE \`_pages_v_blocks_news\` ADD \`button_href\` text DEFAULT '#';`)
  await db.run(sql`ALTER TABLE \`_pages_v_blocks_contact\` ADD \`office_label\` text DEFAULT 'Head office';`)
  await db.run(sql`ALTER TABLE \`_pages_v_blocks_contact\` ADD \`office\` text DEFAULT 'Abu Dhabi';`)
  await db.run(sql`ALTER TABLE \`solutions\` ADD \`headline_before\` text;`)
  await db.run(sql`ALTER TABLE \`solutions\` ADD \`headline_highlight\` text;`)
  await db.run(sql`ALTER TABLE \`solutions\` ADD \`headline_after\` text;`)
  await db.run(sql`ALTER TABLE \`solutions\` ADD \`headline_break_before_highlight\` integer DEFAULT false;`)
  await db.run(sql`ALTER TABLE \`solutions\` ADD \`headline_stop\` integer DEFAULT false;`)
  await db.run(sql`ALTER TABLE \`solutions\` ADD \`headline_mark_shape\` text DEFAULT 'none';`)
  await db.run(sql`ALTER TABLE \`solutions\` ADD \`headline_mark_colour\` text DEFAULT 'amber';`)
  await db.run(sql`ALTER TABLE \`solutions\` ADD \`headline_mark_width\` numeric;`)
  await db.run(sql`ALTER TABLE \`solutions\` ADD \`headline_mark_flatten\` numeric;`)
  await db.run(sql`ALTER TABLE \`solutions\` ADD \`headline_mark_x\` numeric;`)
  await db.run(sql`ALTER TABLE \`solutions\` ADD \`headline_mark_y\` numeric;`)
  await db.run(sql`ALTER TABLE \`solutions\` ADD \`headline_mark_bold\` numeric;`)
  await db.run(sql`ALTER TABLE \`solutions\` DROP COLUMN \`tagline\`;`)
  await db.run(sql`ALTER TABLE \`solutions\` DROP COLUMN \`still_position\`;`)
  await db.run(sql`ALTER TABLE \`team_members\` ADD \`role\` text NOT NULL;`)
  await db.run(sql`ALTER TABLE \`team_members\` ADD \`name\` text;`)
  await db.run(sql`ALTER TABLE \`team_members\` DROP COLUMN \`label\`;`)
  await db.run(sql`ALTER TABLE \`pages_blocks_social\` DROP COLUMN \`hidden\`;`)
  await db.run(sql`ALTER TABLE \`_pages_v_blocks_social\` DROP COLUMN \`hidden\`;`)
  await db.run(sql`ALTER TABLE \`robots\` DROP COLUMN \`tag\`;`)
  await db.run(sql`ALTER TABLE \`social_posts\` DROP COLUMN \`handle\`;`)
  await db.run(sql`ALTER TABLE \`contact_submissions\` DROP COLUMN \`message\`;`)
}
