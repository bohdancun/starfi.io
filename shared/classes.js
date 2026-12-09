// Ship class tree, shared by server.js (authoritative) and src/main.js (menu).
// Plain ESM, no dependencies. A class id is also its SHIP_TYPES key on the server.
// Adding a tier = adding entries whose fromClass is an existing class.
//   fromClass: class you must currently be to pick this one
//   level:     level at which the choice unlocks
//   icon:      card art relative to /textures/ (frameless; the menu draws the card frame)
//   hint:      one short line shown while the card is hovered

export const CLASS_TREE = [
  { id: 'twink',  name: 'twink',  fromClass: 'basic', level: 15, icon: 'interface/classes/twinkicon_art.svg',  hint: '2 short guns + 2 fast long-range guns' },
  { id: 'sniper', name: 'sniper', fromClass: 'basic', level: 15, icon: 'interface/classes/snipericon_art.svg', hint: '2 basic guns + 1 heavy long-range shot' },
  // Tier 3 (level 30). Burst is open to both branches, so it appears under each.
  { id: 'scatter', name: 'scatter', fromClass: 'twink',  level: 30, icon: 'interface/classes/scattericon_art.svg', hint: 'wide spray of weak pellets' },
  { id: 'gatling', name: 'gatling', fromClass: 'twink',  level: 30, icon: 'interface/classes/gatlingicon_art.svg', hint: 'fast stream, low damage per bullet' },
  { id: 'trapper', name: 'trapper', fromClass: 'twink',  level: 30, icon: 'interface/classes/trappericon_art.svg', hint: 'drops heavy mines behind you' },
  { id: 'burst',   name: 'burst',   fromClass: 'twink',  level: 30, icon: 'interface/classes/bursticon_art.svg',   hint: '3 precise shots at once' },
  { id: 'railgun', name: 'railgun', fromClass: 'sniper', level: 30, icon: 'interface/classes/railgunicon_art.svg', hint: '1 huge piercing-fast shot, long reload' },
  { id: 'laser',   name: 'laser',   fromClass: 'sniper', level: 30, icon: 'interface/classes/lasericon_art.svg',   hint: 'steady beam, long range' },
  { id: 'burst',   name: 'burst',   fromClass: 'sniper', level: 30, icon: 'interface/classes/bursticon_art.svg',   hint: '3 precise shots at once' },
];

// Classes a player of `fromClass` at `level` may switch to, in tree order.
export function classChoicesFor(fromClass, level) {
  return CLASS_TREE.filter(c => c.fromClass === fromClass && level >= c.level);
}

export function classById(id) {
  return CLASS_TREE.find(c => c.id === id) || null;
}
