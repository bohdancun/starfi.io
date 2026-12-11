// Ship class tree, shared by server.js (authoritative) and src/main.js (menu).
// Plain ESM, no dependencies. A class id is also its SHIP_TYPES key on the server.
// Adding a tier = adding entries whose fromClass is an existing class.
//   fromClass: class you must currently be to pick this one
//   level:     level at which the choice unlocks
//   icon:      card art relative to /textures/ (frameless; the menu draws the card frame)
//   hint:      short description of how the ship shoots (shown on its card)

export const CLASS_TREE = [
  { id: 'twink',  name: 'twink',  fromClass: 'basic', level: 15, icon: 'interface/classes/twinkicon_art.svg',  hint: 'two side guns, fast but a bit wild' },
  { id: 'sniper', name: 'sniper', fromClass: 'basic', level: 15, icon: 'interface/classes/snipericon_art.svg', hint: 'two light guns and a heavy long-range shot' },
  // Tier 3 (level 30). Burst is open to both branches, so it appears under each.
  { id: 'scatter', name: 'scatter', fromClass: 'twink',  level: 30, icon: 'interface/classes/scattericon_art.svg', hint: 'a wide fan of five weak pellets' },
  { id: 'gatling', name: 'gatling', fromClass: 'twink',  level: 30, icon: 'interface/classes/gatlingicon_art.svg', hint: 'three barrels, a fast stream of light bullets' },
  { id: 'trapper', name: 'trapper', fromClass: 'twink',  level: 30, icon: 'interface/classes/trappericon_art.svg', hint: 'drops heavy mines behind, light gun in front' },
  { id: 'burst',   name: 'burst',   fromClass: 'twink',  level: 30, icon: 'interface/classes/bursticon_art.svg',   hint: 'three precise shots at once, longer reload' },
  { id: 'railgun', name: 'railgun', fromClass: 'sniper', level: 30, icon: 'interface/classes/railgunicon_art.svg', hint: 'one huge, very fast slug; slow ship, long reload' },
  { id: 'laser',   name: 'laser',   fromClass: 'sniper', level: 30, icon: 'interface/classes/lasericon_art.svg',   hint: 'a steady beam that burns the first thing it touches' },
  { id: 'burst',   name: 'burst',   fromClass: 'sniper', level: 30, icon: 'interface/classes/bursticon_art.svg',   hint: 'three precise shots at once, longer reload' },
];

// Classes a player of `fromClass` at `level` may switch to, in tree order.
export function classChoicesFor(fromClass, level) {
  return CLASS_TREE.filter(c => c.fromClass === fromClass && level >= c.level);
}

export function classById(id) {
  return CLASS_TREE.find(c => c.id === id) || null;
}
