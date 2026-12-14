import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-sqlite'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.run(sql`ALTER TABLE \`pages_blocks_products\` ADD \`fleet_orchestration_title\` text DEFAULT 'Fleet orchestration';`)
  await db.run(sql`ALTER TABLE \`pages_blocks_products\` ADD \`fleet_orchestration_description\` text DEFAULT 'Our robots do not work in isolation. A powerful orchestration layer runs them as one fleet. It coordinates every robot across your sites. Our fleet orchestration system integrates cleanly into workflows your business already runs on.';`)
  await db.run(sql`ALTER TABLE \`_pages_v_blocks_products\` ADD \`fleet_orchestration_title\` text DEFAULT 'Fleet orchestration';`)
  await db.run(sql`ALTER TABLE \`_pages_v_blocks_products\` ADD \`fleet_orchestration_description\` text DEFAULT 'Our robots do not work in isolation. A powerful orchestration layer runs them as one fleet. It coordinates every robot across your sites. Our fleet orchestration system integrates cleanly into workflows your business already runs on.';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.run(sql`ALTER TABLE \`pages_blocks_products\` DROP COLUMN \`fleet_orchestration_title\`;`)
  await db.run(sql`ALTER TABLE \`pages_blocks_products\` DROP COLUMN \`fleet_orchestration_description\`;`)
  await db.run(sql`ALTER TABLE \`_pages_v_blocks_products\` DROP COLUMN \`fleet_orchestration_title\`;`)
  await db.run(sql`ALTER TABLE \`_pages_v_blocks_products\` DROP COLUMN \`fleet_orchestration_description\`;`)
}
