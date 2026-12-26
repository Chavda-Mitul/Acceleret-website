import * as migration_20261013_115453_initial from './20261013_115453_initial';
import * as migration_20261014_055548_case_studies from './20261014_055548_case_studies';
import * as migration_20261221_120000_international_case_studies from './20261221_120000_international_case_studies';
import * as migration_20261226_055505_page_titles from './20261226_055505_page_titles';

export const migrations = [
  {
    up: migration_20261013_115453_initial.up,
    down: migration_20261013_115453_initial.down,
    name: '20261013_115453_initial',
  },
  {
    up: migration_20261014_055548_case_studies.up,
    down: migration_20261014_055548_case_studies.down,
    name: '20261014_055548_case_studies',
  },
  {
    up: migration_20261221_120000_international_case_studies.up,
    down: migration_20261221_120000_international_case_studies.down,
    name: '20261221_120000_international_case_studies',
  },
  {
    up: migration_20261226_055505_page_titles.up,
    down: migration_20261226_055505_page_titles.down,
    name: '20261226_055505_page_titles'
  },
];
