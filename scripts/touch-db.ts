/** Starts Payload once so that it creates or updates the database structure, then exits. See copy-db-content.py. */
import { getPayload } from 'payload'
import config from '@payload-config'

const payload = await getPayload({ config })
payload.logger.info('Database structure is in place.')
process.exit(0)
