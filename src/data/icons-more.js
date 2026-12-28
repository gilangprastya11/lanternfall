// Icons for the newer weapons, spells, pets, armour, relics and power-ups. Drawn on a 24 x 24 grid.
const line = (d, w = 2.2) =>
  `<path d="${d}" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const fill = d => `<path d="${d}" fill="currentColor"/>`;
const dot = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="currentColor"/>`;
const hole = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#000"/>`;

const weapons = {
  axe: line('M6 21L15 6') + fill('M12 3c5-2 9 1 9 6-3-1-5 0-7 2zM12 3C8 4 7 8 9 11c1-2 3-2 5 0z'),
  scythe: line('M7 21L16 5') + fill('M16 5C11 1 4 3 2 9c5-3 9-2 13 0z'),
  katana: line('M4 20l4-4M6 14l4 4', 2.4) + fill('M9 15C15 11 19 7 22 2c-1 7-5 12-11 15z'),
  crossbow: line('M12 21V5M4 11c2-5 14-5 16 0M4 11l8 4 8-4') + fill('M12 1l3 5H9z'),
  chakram:
    '<circle cx="12" cy="12" r="6" fill="none" stroke="currentColor" stroke-width="3"/>' +
    fill('M12 1l2 5h-4zM23 12l-5 2v-4zM12 23l-2-5h4zM1 12l5-2v4z'),
  wand: line('M4 21L14 10') + fill('M17 1l1.6 4.4L23 7l-4.4 1.6L17 13l-1.6-4.4L11 7l4.4-1.6z'),
};
const magic = {
  meteor: dot(8, 16, 5) + line('M12 11L21 2M14 15l7-7M8 9l6-6', 2),
  blades: fill('M5 2l3 12H2zM12 6l3 12H9zM19 2l3 12h-6z') + line('M3 17h4M10 21h4M17 17h4', 2),
  venom: dot(8, 14, 5) + dot(15, 12, 6) + dot(13, 18, 4) + hole(13, 12, 1.4) + hole(17, 12, 1.4),
  gravity: dot(12, 12, 4) + line('M12 3a9 9 0 0 1 9 9M12 21a9 9 0 0 1-9-9M19 19l-3-3M5 5l3 3', 2),
  nova:
    dot(12, 12, 2.6) +
    '<circle cx="12" cy="12" r="6" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="2.2" stroke-dasharray="5 3"/>',
};
const pets = {
  fox: fill('M3 3l5 4h8l5-4-1 11-8 8-8-8z') + hole(9, 12, 1.3) + hole(15, 12, 1.3),
  owl: fill('M4 3l4 2h8l4-2v11a8 8 0 0 1-16 0z') + hole(9, 10, 2.2) + hole(15, 10, 2.2) + dot(9, 10, 0.9) + dot(15, 10, 0.9),
  wisp: dot(12, 12, 4.5) + line('M12 1v3M12 20v3M1 12h3M20 12h3M4.5 4.5l2 2M17.5 17.5l2 2M19.5 4.5l-2 2M6.5 17.5l-2 2', 1.8),
  pebble: fill('M8 3h8l3 5-2 4h4v6h-5l-1 4H9l-1-4H3v-6h4L5 8z') + hole(10, 7.5, 1.2) + hole(14, 7.5, 1.2),
};
const armor = {
  helm: fill('M12 2c6 0 9 4 9 10v8h-6v-6h-2v7h-2v-7H9v6H3v-8C3 6 6 2 12 2z'),
  chest: fill('M7 2l5 3 5-3 5 5-3 4v11H5V11L2 7z'),
  gloves: fill('M7 22v-6L3 11l2-2 3 3V4h2v6h1V2h2v8h1V3h2v8h1V6h2v9l-2 7z'),
  boots: fill('M8 2h7v11l6 4v5H8zM6 22H3v-3h3z'),
};
const relics = {
  phoenix: fill('M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 2-4 2-7 2 1 3 3 3 5 2-3 2-6 1-10z'),
  clover: dot(8, 8, 4) + dot(16, 8, 4) + dot(8, 15, 4) + dot(16, 15, 4) + line('M12 12l3 10', 2),
  thorns:
    '<circle cx="12" cy="13" r="6" fill="none" stroke="currentColor" stroke-width="2.4"/>' +
    fill('M12 1l2 6h-4zM3 5l5 4-3 2zM21 5l-5 4 3 2zM2 16l5-1-1 3zM22 16l-5-1 1 3z'),
  giant:
    fill('M12 22S2 16 2 8.500A5.500 5.500 0 0 1 12 5a5.500 5.500 0 0 1 10 3.500C22 16 12 22 12 22z') +
    '<path d="M12 8v8M8 12h8" stroke="#000" stroke-width="2.4"/>',
  glass: fill('M12 1l4 8-4 14L8 9z') + '<path d="M12 3v17" stroke="#000" stroke-opacity=".5" stroke-width="1"/>',
  rime: line('M12 2v20M3.300 7l17.400 10M3.300 17L20.700 7', 2.4) + dot(12, 12, 3),
  ember: fill('M12 2l8 6v8l-8 6-8-6V8z') + hole(12, 12, 3) + dot(12, 12, 1.6),
  wings: fill('M12 8C9 3 4 3 1 4c1 7 5 11 11 13 6-2 10-6 11-13-3-1-8-1-11 4z'),
  slayer: line('M4 4l16 16M20 4L4 20', 2.8) + dot(12, 12, 3.4),
  lamp: fill('M9 2h6v3h2v3H7V5h2zM7 10h10l1 10H6zM8 21h8v2H8z') + hole(12, 15, 2.6),
};
const items = {
  fury: fill('M9 2h6v5l5 9a5 5 0 0 1-4 6H8a5 5 0 0 1-4-6l5-9z') + '<path d="M7 15h10" stroke="#000" stroke-width="2"/>',
  freeze: fill('M5 2h14v3l-5 7 5 7v3H5v-3l5-7-5-7z'),
  barrier:
    fill('M12 1l9 4v7c0 6-4 9-9 11-5-2-9-5-9-11V5z') + '<path d="M8 12l3 3 5-6" fill="none" stroke="#000" stroke-width="2.4"/>',
  keg: dot(11, 14, 8) + line('M16 8l3-3c1-1 2 0 3-2', 2),
  lure: fill('M4 2h5v10a3 3 0 0 0 6 0V2h5v10a8 8 0 0 1-16 0z') + '<path d="M4 6h5M15 6h5" stroke="#000" stroke-width="1.6"/>',
  burst:
    dot(12, 12, 4) +
    line('M12 1v4M12 19v4M1 12h4M19 12h4M4.200 4.200l2.800 2.800M17 17l2.800 2.800M19.800 4.200L17 7M7 17l-2.800 2.800', 2.4),
  dash: line('M4 5l7 7-7 7M12 5l7 7-7 7', 2.8),
};
const arts = {
  still: '<circle cx="12" cy="12" r="9.500" fill="none" stroke="currentColor" stroke-width="2.6"/>' + line('M12 6v6l4 3', 2.6),
  beam: fill('M9 1h6l1 14H8z') + '<ellipse cx="12" cy="18" rx="10" ry="4" fill="none" stroke="currentColor" stroke-width="2.2"/>',
  leap: fill('M12 22l-6-8h4V8h4v6h4z') + line('M3 10c1-10 17-10 18 0', 2.2),
  circle:
    '<circle cx="12" cy="12" r="9.500" fill="none" stroke="currentColor" stroke-width="2.2" stroke-dasharray="6 2.500"/>' +
    fill('M12 6l5 9H7z'),
};
const duos = {
  steam: line('M7 21c-4-4 3-6 0-10M13 21c-4-5 4-8 0-13M19 21c-4-4 3-6 0-10', 2.6),
  tempest: dot(8, 8, 5) + dot(15, 7, 5) + fill('M13 11l-6 7h4l-2 5 8-8h-4z'),
  comet: dot(7, 17, 5) + line('M11 11L21 1M14 16l8-6M8 10l5-8', 2.2),
  bladestorm: fill('M12 0l2 8h-4zM24 12l-8 2v-4zM12 24l-2-8h4zM0 12l8-2v4z') + dot(12, 12, 2.4),
  flow: line('M2 8c4-5 8 5 12 0s6-2 8 0M2 16c4-5 8 5 12 0s6-2 8 0', 2.8),
  bulwark: fill('M11 2L4 5v6c0 5 3 9 7 11l-2-8 4-4zM14 2l6 3v6c0 5-3 9-7 11l1-9-3-3z'),
  pack: dot(12, 16, 5) + dot(5, 10, 2.6) + dot(10, 6, 2.6) + dot(16, 6.5, 2.6) + dot(20, 11.5, 2.4),
};
const survival = {
  flask:
    line('M9 2h6M10 3v5M14 3v5', 2) +
    fill('M9.500 7.500h5C19 10 20.500 13 20.500 15.500a8.500 7 0 0 1-17 0C3.500 13 5 10 9.500 7.500z') +
    hole(9, 14, 1.4) +
    hole(13, 17.5, 1),
  skull:
    fill('M12 2a9 8.500 0 0 0-5 15.500V21h10v-3.500A9 8.500 0 0 0 12 2z') +
    hole(8.5, 11, 2.2) +
    hole(15.5, 11, 2.2) +
    line('M10.500 21v-3M13.500 21v-3', 1.4).replace('currentColor', '#000'),
  stand: fill('M12 2l9 3v7c0 5-4 8-9 10-5-2-9-5-9-10V5z') + line('M12 7v6M12 17v.1', 2.6).replace('currentColor', '#000'),
  cell: fill('M12 1l7 11-7 11-7-11z'),
  brew: dot(12, 15, 7) + line('M12 2v5M8 3l1 3M16 3l-1 3', 2) + hole(10, 14, 1.4),
  vigor: line('M12 4v16M4 12h16', 5),
  grudge: line('M20 12a8 8 0 1 1-3-6M17 2v5h-5', 2.6),
  forge: fill('M2 7h13c0 3 3 4 7 4-1 4-5 5-8 5v2h3v3H7v-3h3v-3C6 14 3 11 2 7z'),
  fortune: dot(8, 8, 4) + dot(16, 8, 4) + dot(8, 16, 4) + dot(16, 16, 4),
  purse:
    fill('M8 6L6 2h12l-2 4c4 3 6 7 6 10 0 4-3 6-10 6S2 20 2 16c0-3 2-7 6-10z') +
    line('M8 6h8', 1.6).replace('currentColor', '#000'),
};
export const MORE_ICONS = { ...arts, ...duos, ...survival, ...weapons, ...magic, ...pets, ...armor, ...relics, ...items };
