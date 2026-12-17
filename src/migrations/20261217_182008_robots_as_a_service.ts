import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-sqlite'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.run(sql`ALTER TABLE \`pages_blocks_products\` ADD \`robots_as_a_service_title\` text DEFAULT 'Robots as a service';`)
  await db.run(sql`ALTER TABLE \`pages_blocks_products\` ADD \`robots_as_a_service_description\` text DEFAULT 'You can deploy our robots on a robots-as-a-service based model, with no hardware to buy, own, or maintain. It all runs on our own platform, built to manage our robots for you.

The platform brings different robots and connected devices into one system, so you do not have to run each one separately. It scales from a single robot to a full fleet as your needs change. Our platform fits cleanly into workflows your business already runs on.';`)
  await db.run(sql`ALTER TABLE \`_pages_v_blocks_products\` ADD \`robots_as_a_service_title\` text DEFAULT 'Robots as a service';`)
  await db.run(sql`ALTER TABLE \`_pages_v_blocks_products\` ADD \`robots_as_a_service_description\` text DEFAULT 'You can deploy our robots on a robots-as-a-service based model, with no hardware to buy, own, or maintain. It all runs on our own platform, built to manage our robots for you.

The platform brings different robots and connected devices into one system, so you do not have to run each one separately. It scales from a single robot to a full fleet as your needs change. Our platform fits cleanly into workflows your business already runs on.';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.run(sql`ALTER TABLE \`pages_blocks_products\` DROP COLUMN \`robots_as_a_service_title\`;`)
  await db.run(sql`ALTER TABLE \`pages_blocks_products\` DROP COLUMN \`robots_as_a_service_description\`;`)
  await db.run(sql`ALTER TABLE \`_pages_v_blocks_products\` DROP COLUMN \`robots_as_a_service_title\`;`)
  await db.run(sql`ALTER TABLE \`_pages_v_blocks_products\` DROP COLUMN \`robots_as_a_service_description\`;`)
}
