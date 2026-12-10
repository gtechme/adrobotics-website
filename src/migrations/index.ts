import * as migration_20261127_225832_initial from './20261127_225832_initial';
import * as migration_20261127_230339_media_storage_fields from './20261127_230339_media_storage_fields';
import * as migration_20261210_215438_design_v9_1 from './20261210_215438_design_v9_1';

export const migrations = [
  {
    up: migration_20261127_225832_initial.up,
    down: migration_20261127_225832_initial.down,
    name: '20261127_225832_initial',
  },
  {
    up: migration_20261127_230339_media_storage_fields.up,
    down: migration_20261127_230339_media_storage_fields.down,
    name: '20261127_230339_media_storage_fields',
  },
  {
    up: migration_20261210_215438_design_v9_1.up,
    down: migration_20261210_215438_design_v9_1.down,
    name: '20261210_215438_design_v9_1'
  },
];
