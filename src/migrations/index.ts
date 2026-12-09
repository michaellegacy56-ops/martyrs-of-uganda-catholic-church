import * as migration_20261208_205827 from './20261208_205827';
import * as migration_20261209_085711 from './20261209_085711';

export const migrations = [
  {
    up: migration_20261208_205827.up,
    down: migration_20261208_205827.down,
    name: '20261208_205827',
  },
  {
    up: migration_20261209_085711.up,
    down: migration_20261209_085711.down,
    name: '20261209_085711'
  },
];
