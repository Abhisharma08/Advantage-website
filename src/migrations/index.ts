import * as migration_20261217_060149_initial from './20261217_060149_initial';
import * as migration_20261217_060743_add_site_favicon from './20261217_060743_add_site_favicon';
import * as migration_20261217_071347_hero_slider from './20261217_071347_hero_slider';

export const migrations = [
  {
    up: migration_20261217_060149_initial.up,
    down: migration_20261217_060149_initial.down,
    name: '20261217_060149_initial',
  },
  {
    up: migration_20261217_060743_add_site_favicon.up,
    down: migration_20261217_060743_add_site_favicon.down,
    name: '20261217_060743_add_site_favicon',
  },
  {
    up: migration_20261217_071347_hero_slider.up,
    down: migration_20261217_071347_hero_slider.down,
    name: '20261217_071347_hero_slider'
  },
];
