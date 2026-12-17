import * as migration_20261127_225832_initial from './20261127_225832_initial';
import * as migration_20261127_230339_media_storage_fields from './20261127_230339_media_storage_fields';
import * as migration_20261210_215438_design_v9_1 from './20261210_215438_design_v9_1';
import * as migration_20261211_140045_design_v9_2 from './20261211_140045_design_v9_2';
import * as migration_20261211_211810_video_start from './20261211_211810_video_start';
import * as migration_20261214_064023_fleet_orchestration from './20261214_064023_fleet_orchestration';
import * as migration_20261217_182008_robots_as_a_service from './20261217_182008_robots_as_a_service';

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
    name: '20261210_215438_design_v9_1',
  },
  {
    up: migration_20261211_140045_design_v9_2.up,
    down: migration_20261211_140045_design_v9_2.down,
    name: '20261211_140045_design_v9_2',
  },
  {
    up: migration_20261211_211810_video_start.up,
    down: migration_20261211_211810_video_start.down,
    name: '20261211_211810_video_start',
  },
  {
    up: migration_20261214_064023_fleet_orchestration.up,
    down: migration_20261214_064023_fleet_orchestration.down,
    name: '20261214_064023_fleet_orchestration',
  },
  {
    up: migration_20261217_182008_robots_as_a_service.up,
    down: migration_20261217_182008_robots_as_a_service.down,
    name: '20261217_182008_robots_as_a_service'
  },
];
