import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-sqlite'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.run(sql`ALTER TABLE \`pages_blocks_page_intro\` ADD \`video_start\` numeric;`)
  await db.run(sql`ALTER TABLE \`pages_blocks_text_with_video\` ADD \`video_start\` numeric;`)
  await db.run(sql`ALTER TABLE \`_pages_v_blocks_page_intro\` ADD \`video_start\` numeric;`)
  await db.run(sql`ALTER TABLE \`_pages_v_blocks_text_with_video\` ADD \`video_start\` numeric;`)
  await db.run(sql`ALTER TABLE \`solutions\` ADD \`film_start\` numeric;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.run(sql`ALTER TABLE \`pages_blocks_page_intro\` DROP COLUMN \`video_start\`;`)
  await db.run(sql`ALTER TABLE \`pages_blocks_text_with_video\` DROP COLUMN \`video_start\`;`)
  await db.run(sql`ALTER TABLE \`_pages_v_blocks_page_intro\` DROP COLUMN \`video_start\`;`)
  await db.run(sql`ALTER TABLE \`_pages_v_blocks_text_with_video\` DROP COLUMN \`video_start\`;`)
  await db.run(sql`ALTER TABLE \`solutions\` DROP COLUMN \`film_start\`;`)
}
