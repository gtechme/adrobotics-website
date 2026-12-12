import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-sqlite'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.run(sql`CREATE TABLE \`pages_blocks_legal\` (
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
  	\`date_line\` text,
  	\`content\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_legal_order_idx\` ON \`pages_blocks_legal\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_legal_parent_id_idx\` ON \`pages_blocks_legal\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_legal_path_idx\` ON \`pages_blocks_legal\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_legal\` (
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
  	\`date_line\` text,
  	\`content\` text,
  	\`_uuid\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_legal_order_idx\` ON \`_pages_v_blocks_legal\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_legal_parent_id_idx\` ON \`_pages_v_blocks_legal\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_legal_path_idx\` ON \`_pages_v_blocks_legal\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`news_blocks_article_text\` (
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
  	\`content\` text NOT NULL,
  	\`quote\` text,
  	\`quote_by\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`news\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`news_blocks_article_text_order_idx\` ON \`news_blocks_article_text\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`news_blocks_article_text_parent_id_idx\` ON \`news_blocks_article_text\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`news_blocks_article_text_path_idx\` ON \`news_blocks_article_text\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`news_blocks_article_list_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text NOT NULL,
  	\`text\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`news_blocks_article_list\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`news_blocks_article_list_items_order_idx\` ON \`news_blocks_article_list_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`news_blocks_article_list_items_parent_id_idx\` ON \`news_blocks_article_list_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`news_blocks_article_list\` (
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
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`news\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`news_blocks_article_list_order_idx\` ON \`news_blocks_article_list\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`news_blocks_article_list_parent_id_idx\` ON \`news_blocks_article_list\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`news_blocks_article_list_path_idx\` ON \`news_blocks_article_list\` (\`_path\`);`)
  await db.run(sql`ALTER TABLE \`news\` ADD \`headline_before\` text;`)
  await db.run(sql`ALTER TABLE \`news\` ADD \`headline_highlight\` text;`)
  await db.run(sql`ALTER TABLE \`news\` ADD \`headline_after\` text;`)
  await db.run(sql`ALTER TABLE \`news\` ADD \`headline_break_before_highlight\` integer DEFAULT false;`)
  await db.run(sql`ALTER TABLE \`news\` ADD \`headline_stop\` integer DEFAULT false;`)
  await db.run(sql`ALTER TABLE \`news\` ADD \`headline_mark_shape\` text DEFAULT 'none';`)
  await db.run(sql`ALTER TABLE \`news\` ADD \`headline_mark_colour\` text DEFAULT 'amber';`)
  await db.run(sql`ALTER TABLE \`news\` ADD \`headline_mark_width\` numeric;`)
  await db.run(sql`ALTER TABLE \`news\` ADD \`headline_mark_flatten\` numeric;`)
  await db.run(sql`ALTER TABLE \`news\` ADD \`headline_mark_x\` numeric;`)
  await db.run(sql`ALTER TABLE \`news\` ADD \`headline_mark_y\` numeric;`)
  await db.run(sql`ALTER TABLE \`news\` ADD \`headline_mark_bold\` numeric;`)
  await db.run(sql`ALTER TABLE \`news\` ADD \`lede\` text;`)
  await db.run(sql`ALTER TABLE \`news\` ADD \`dateline\` text;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.run(sql`DROP TABLE \`pages_blocks_legal\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_legal\`;`)
  await db.run(sql`DROP TABLE \`news_blocks_article_text\`;`)
  await db.run(sql`DROP TABLE \`news_blocks_article_list_items\`;`)
  await db.run(sql`DROP TABLE \`news_blocks_article_list\`;`)
  await db.run(sql`ALTER TABLE \`news\` DROP COLUMN \`headline_before\`;`)
  await db.run(sql`ALTER TABLE \`news\` DROP COLUMN \`headline_highlight\`;`)
  await db.run(sql`ALTER TABLE \`news\` DROP COLUMN \`headline_after\`;`)
  await db.run(sql`ALTER TABLE \`news\` DROP COLUMN \`headline_break_before_highlight\`;`)
  await db.run(sql`ALTER TABLE \`news\` DROP COLUMN \`headline_stop\`;`)
  await db.run(sql`ALTER TABLE \`news\` DROP COLUMN \`headline_mark_shape\`;`)
  await db.run(sql`ALTER TABLE \`news\` DROP COLUMN \`headline_mark_colour\`;`)
  await db.run(sql`ALTER TABLE \`news\` DROP COLUMN \`headline_mark_width\`;`)
  await db.run(sql`ALTER TABLE \`news\` DROP COLUMN \`headline_mark_flatten\`;`)
  await db.run(sql`ALTER TABLE \`news\` DROP COLUMN \`headline_mark_x\`;`)
  await db.run(sql`ALTER TABLE \`news\` DROP COLUMN \`headline_mark_y\`;`)
  await db.run(sql`ALTER TABLE \`news\` DROP COLUMN \`headline_mark_bold\`;`)
  await db.run(sql`ALTER TABLE \`news\` DROP COLUMN \`lede\`;`)
  await db.run(sql`ALTER TABLE \`news\` DROP COLUMN \`dateline\`;`)
}
