// How hard the lantern arts hit: they grow with the waves, and with everything that makes magic stronger.
import { S } from '../../core/state.js';
import { magicMul } from '../../core/stats.js';

export const artPower = () => (70 + 26 * S.wave) * magicMul();
