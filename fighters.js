export const STATUS_META = {
  stun: { label: "STUN", colorHex: 16436245, badgeClass: "bg-amber-500/20 text-amber-300 border-amber-500/40" },
  bleed: { label: "BLEED", colorHex: 15680580, badgeClass: "bg-rose-500/20 text-rose-300 border-rose-500/40" },
  shock: { label: "SHOCK", colorHex: 440020, badgeClass: "bg-cyan-500/20 text-cyan-300 border-cyan-500/40" },
  burn: { label: "BURN", colorHex: 16347926, badgeClass: "bg-orange-500/20 text-orange-300 border-orange-500/40" },
  domain_debuff: { label: "CURSED", colorHex: 11032055, badgeClass: "bg-purple-500/20 text-purple-300 border-purple-500/40" },
  jackpot: { label: "JACKPOT", colorHex: 2278750, badgeClass: "bg-emerald-500/20 text-emerald-300 border-emerald-500/40" }
};

export const FIGHTERS = {
  gojo: {
    id: "gojo", label: "Gojo", title: "Strongest Sorcerer", awakeningName: "Limitless", resourceLabel: "CE",
    primaryColor: 1976635, accentColor: 3718648, skinColor: 16639704, hairColor: 16317180, blindfold: true,
    skills: [
      { id: "blue", keyLabel: "1", name: "Lapse Blue", cooldown: 2, ceCost: 25, damage: 22, range: 8.5, color: 959977, dodgeable: true, qteSpeed: 1.55, qteWindow: 0.13, statusApply: { id: "domain_debuff", turns: 2, potency: 15 }, description: "Gravitational singularity · Dodgeable · Applies Gravity Debuff" },
      { id: "red", keyLabel: "2", name: "Reversal Red", cooldown: 2, ceCost: 30, damage: 27, range: 8, color: 15680580, dodgeable: true, qteSpeed: 1.75, qteWindow: 0.11, statusApply: { id: "burn", turns: 2, potency: 7 }, description: "Repulsive shockwave · Hard QTE Dodge · Inflicts Burn" },
      { id: "rapid", keyLabel: "3", name: "Rapid Punches", cooldown: 1, ceCost: 20, damage: 19, range: 4.5, color: 3718648, statusApply: { id: "stun", turns: 1, potency: 1, chance: 0.45 }, description: "Limitless close-quarters flurry · 45% Stun" },
      { id: "twofold", keyLabel: "4", name: "Twofold Kick", cooldown: 2, ceCost: 25, damage: 24, range: 5, color: 6333946, dodgeable: true, qteSpeed: 1.6, qteWindow: 0.13, description: "Teleporting double strike · Dodgeable" }
    ],
    special: { id: "teleport", keyLabel: "R", name: "Infinity Guard", cooldown: 2, ceCost: 0, damage: 0, range: 12, color: 8246268, isSpecial: true, description: "Restores +8 HP & +30 CE, blocks incoming attacks" },
    ultimate: { id: "purple", keyLabel: "G", name: "Hollow Purple", cooldown: 0, ceCost: 100, damage: 56, range: 14, color: 11032055, dodgeable: true, qteSpeed: 1.45, qteWindow: 0.22, statusApply: { id: "domain_debuff", turns: 2, potency: 25 }, isUltimate: true, description: "Imaginary mass beam · 100% CE Ultimate · Inflicts Space Rend" }
  },
  yuji: {
    id: "yuji", label: "Yuji", title: "Vessel of Sukuna", awakeningName: "King of Curses", resourceLabel: "CE",
    primaryColor: 1579035, accentColor: 16007006, skinColor: 16109749, hairColor: 16478597, blindfold: false,
    skills: [
      { id: "strikes", keyLabel: "1", name: "Cursed Strikes", cooldown: 1, ceCost: 20, damage: 21, range: 4.5, color: 2282478, statusApply: { id: "stun", turns: 1, potency: 1, chance: 0.4 }, description: "Black-flash primed combo · 40% Stun" },
      { id: "crush", keyLabel: "2", name: "Crushing Blow", cooldown: 2, ceCost: 30, damage: 28, range: 5, color: 16347926, dodgeable: true, qteSpeed: 1.65, qteWindow: 0.12, statusApply: { id: "burn", turns: 2, potency: 8 }, description: "Seismic cursed slam · Dodgeable · Inflicts Burn" },
      { id: "divergent", keyLabel: "3", name: "Divergent Fist", cooldown: 2, ceCost: 25, damage: 24, range: 5.5, color: 440020, dodgeable: true, qteSpeed: 1.6, qteWindow: 0.13, statusApply: { id: "shock", turns: 2, potency: 7 }, description: "Delayed cursed impact · Dodgeable · Inflicts Shock" },
      { id: "manji", keyLabel: "4", name: "Manji Kick", cooldown: 2, ceCost: 25, damage: 26, range: 4.5, color: 16007006, statusApply: { id: "bleed", turns: 2, potency: 7 }, description: "Counter-sweep kick · Inflicts Bleed" }
    ],
    special: { id: "feint", keyLabel: "R", name: "Cursed Guard", cooldown: 2, ceCost: 0, damage: 0, range: 9, color: 16486972, isSpecial: true, description: "Restores +8 HP & +30 CE, reduces incoming damage" },
    ultimate: { id: "shrine", keyLabel: "G", name: "Malevolent Shrine", cooldown: 0, ceCost: 100, damage: 58, range: 11, color: 14427686, statusApply: { id: "bleed", turns: 3, potency: 10 }, isUltimate: true, description: "Relentless Dismantle & Cleave domain · 100% CE Ultimate · Severe Bleed" }
  },
  hakari: {
    id: "hakari", label: "Hakari", title: "Restless Gambler", awakeningName: "Idle Death Gamble", resourceLabel: "CE",
    primaryColor: 16317180, accentColor: 1096065, skinColor: 16109749, hairColor: 14202110, blindfold: false,
    skills: [
      { id: "balls", keyLabel: "1", name: "Reserve Balls", cooldown: 1, ceCost: 20, damage: 20, range: 8.5, color: 3462041, dodgeable: true, qteSpeed: 1.6, qteWindow: 0.13, statusApply: { id: "shock", turns: 2, potency: 6 }, description: "High-velocity pachinko spheres · Dodgeable · Shock" },
      { id: "doors", keyLabel: "2", name: "Shutter Doors", cooldown: 2, ceCost: 30, damage: 26, range: 6.5, color: 1096065, statusApply: { id: "stun", turns: 1, potency: 1, chance: 0.55 }, description: "Summons crushing train doors · 55% Stun" },
      { id: "rough", keyLabel: "3", name: "Rough Energy", cooldown: 2, ceCost: 25, damage: 24, range: 4.5, color: 11006928, statusApply: { id: "bleed", turns: 2, potency: 7 }, description: "Serrated cursed aura strike · Inflicts Bleed" },
      { id: "fever", keyLabel: "4", name: "Fever Breaker", cooldown: 2, ceCost: 30, damage: 28, range: 5, color: 366185, dodgeable: true, qteSpeed: 1.7, qteWindow: 0.12, description: "Jackpot dropkick · Dodgeable" }
    ],
    special: { id: "gamble_guard", keyLabel: "R", name: "Pachinko Guard", cooldown: 2, ceCost: 0, damage: 0, range: 9, color: 3462041, isSpecial: true, description: "Restores +8 HP & +30 CE, raises defense" },
    ultimate: { id: "jackpot", keyLabel: "G", name: "Idle Death Gamble", cooldown: 0, ceCost: 100, damage: 46, range: 11, color: 2278750, isUltimate: true, description: "100% CE Ultimate · Grants 4-turn JACKPOT: Infinite CE & +14 HP/turn" }
  },
  megumi: {
    id: "megumi", label: "Megumi", title: "Ten Shadows User", awakeningName: "Chimera Shadow Garden", resourceLabel: "CE",
    primaryColor: 988970, accentColor: 6514417, skinColor: 16639704, hairColor: 593174, blindfold: false,
    skills: [
      { id: "rabbits", keyLabel: "1", name: "Rabbit Escape", cooldown: 1, ceCost: 20, damage: 19, range: 7, color: 14870768, statusApply: { id: "domain_debuff", turns: 2, potency: 15 }, description: "Swarm distraction · Lowers enemy defense" },
      { id: "nue", keyLabel: "2", name: "Nue", cooldown: 2, ceCost: 30, damage: 27, range: 8.5, color: 16436245, dodgeable: true, qteSpeed: 1.75, qteWindow: 0.11, statusApply: { id: "shock", turns: 2, potency: 8 }, description: "Lightning shikigami dive · Hard QTE Dodge · Shock" },
      { id: "toad", keyLabel: "3", name: "Toad", cooldown: 2, ceCost: 25, damage: 22, range: 7.5, color: 8490232, dodgeable: true, qteSpeed: 1.55, qteWindow: 0.13, statusApply: { id: "stun", turns: 1, potency: 1, chance: 0.5 }, description: "Shadow tongue snare · Dodgeable · 50% Stun" },
      { id: "totality", keyLabel: "4", name: "Divine Dog: Totality", cooldown: 2, ceCost: 35, damage: 30, range: 5, color: 3223169, statusApply: { id: "bleed", turns: 2, potency: 9 }, description: "Claw rending ambush · Inflicts Bleed" }
    ],
    special: { id: "shadow_guard", keyLabel: "R", name: "Shadow Guard", cooldown: 2, ceCost: 0, damage: 0, range: 9, color: 6514417, isSpecial: true, description: "Sinks into shadows · Restores +8 HP & +30 CE" },
    ultimate: { id: "chimera", keyLabel: "G", name: "Chimera Shadow Garden", cooldown: 0, ceCost: 100, damage: 56, range: 11, color: 4405450, statusApply: { id: "domain_debuff", turns: 3, potency: 25 }, isUltimate: true, description: "100% CE Ultimate · Floods arena in liquid shadow · Domain Debuff" }
  },
  toji: {
    id: "toji", label: "Toji", title: "Sorcerer Killer", awakeningName: "Heavenly Restriction", resourceLabel: "STAM",
    primaryColor: 1120295, accentColor: 1357990, skinColor: 15846320, hairColor: 593174, blindfold: false, weaponType: "isoh",
    skills: [
      { id: "isoh", keyLabel: "1", name: "Inverted Spear", cooldown: 1, ceCost: 20, damage: 25, range: 5.5, color: 3003583, dodgeable: true, qteSpeed: 1.85, qteWindow: 0.1, statusApply: { id: "bleed", turns: 2, potency: 9 }, description: "Nullifies guard & pierces · Hard QTE Dodge · Bleed" },
      { id: "playful_cloud", keyLabel: "2", name: "Playful Cloud", cooldown: 2, ceCost: 30, damage: 31, range: 5, color: 15680580, dodgeable: true, qteSpeed: 1.7, qteWindow: 0.12, statusApply: { id: "stun", turns: 1, potency: 1, chance: 0.5 }, description: "Three-section staff devastation · Dodgeable · 50% Stun" },
      { id: "chain_miles", keyLabel: "3", name: "Chain of 1000 Miles", cooldown: 2, ceCost: 25, damage: 24, range: 9, color: 9741240, dodgeable: true, qteSpeed: 1.8, qteWindow: 0.11, statusApply: { id: "bleed", turns: 2, potency: 8 }, description: "Long-range whipping blade · Hard QTE Dodge · Bleed" },
      { id: "shadow_blitz", keyLabel: "4", name: "Zero-CE Blitz", cooldown: 2, ceCost: 25, damage: 27, range: 6, color: 1357990, statusApply: { id: "domain_debuff", turns: 2, potency: 20 }, description: "Subsonic dash slash · Shatters defense" }
    ],
    special: { id: "hr_evade", keyLabel: "R", name: "Heavenly Instinct", cooldown: 2, ceCost: 0, damage: 0, range: 10, color: 3003583, isSpecial: true, description: "Restores +10 HP & +35 Stamina, heightened evasion" },
    ultimate: { id: "heavenly_restriction", keyLabel: "G", name: "Heavenly Restriction", cooldown: 0, ceCost: 100, damage: 62, range: 11, color: 889992, dodgeable: true, qteSpeed: 1.5, qteWindow: 0.21, statusApply: { id: "bleed", turns: 3, potency: 11 }, isUltimate: true, description: "100% STAM Ultimate · Apex physical annihilation · Deep Bleed" }
  },
  mahito: {
    id: "mahito", label: "Mahito", title: "Patchwork Curse", awakeningName: "Instant Spirit Body", resourceLabel: "CE",
    primaryColor: 1973067, accentColor: 9133302, skinColor: 14412542, hairColor: 9684477, blindfold: false,
    skills: [
      { id: "soul_multiplicity", keyLabel: "1", name: "Soul Multiplicity", cooldown: 1, ceCost: 20, damage: 21, range: 6.5, color: 9133302, dodgeable: true, qteSpeed: 1.25, qteWindow: 0.25, statusApply: { id: "domain_debuff", turns: 2, potency: 16 }, description: "Transfigured soul barrage · Dodgeable · Applies Soul Debuff" },
      { id: "body_repel", keyLabel: "2", name: "Body Repel", cooldown: 2, ceCost: 30, damage: 28, range: 8.5, color: 10980346, dodgeable: true, qteSpeed: 1.35, qteWindow: 0.24, statusApply: { id: "bleed", turns: 2, potency: 8 }, description: "Compressed soul wyrm blast · Dodgeable · Inflicts Bleed" },
      { id: "stockpile_blade", keyLabel: "3", name: "Idle Transfiguration", cooldown: 2, ceCost: 25, damage: 25, range: 4.8, color: 12616956, statusApply: { id: "stun", turns: 1, potency: 1, chance: 0.5 }, description: "Shapeshifted blade lunge · 50% Stun" },
      { id: "drill_splitter", keyLabel: "4", name: "Drill Splitter", cooldown: 2, ceCost: 25, damage: 26, range: 5.5, color: 8141549, dodgeable: true, qteSpeed: 1.3, qteWindow: 0.25, description: "Piercing transfigured arm drill · Dodgeable" }
    ],
    special: { id: "soul_guard", keyLabel: "R", name: "Soul Morph Guard", cooldown: 2, ceCost: 0, damage: 0, range: 9, color: 10980346, isSpecial: true, description: "Reshapes soul contour · Restores +8 HP & +30 CE" },
    ultimate: { id: "self_embodiment", keyLabel: "G", name: "Self-Embodiment of Perfection", cooldown: 0, ceCost: 100, damage: 58, range: 11, color: 8141549, statusApply: { id: "domain_debuff", turns: 3, potency: 26 }, isUltimate: true, description: "100% CE Ultimate · Domain Expansion of intertwined hands · Soul Rend" }
  },
  choso: {
    id: "choso", label: "Choso", title: "Death Painting Womb", awakeningName: "Flowing Red Scale", resourceLabel: "CE",
    primaryColor: 2560025, accentColor: 14427686, skinColor: 16109749, hairColor: 1579035, blindfold: false,
    skills: [
      { id: "piercing_blood", keyLabel: "1", name: "Piercing Blood", cooldown: 2, ceCost: 25, damage: 27, range: 12, color: 15680580, dodgeable: true, qteSpeed: 1.4, qteWindow: 0.23, statusApply: { id: "bleed", turns: 2, potency: 9 }, description: "Supersonic pressurized blood laser · Dodgeable · Deep Bleed" },
      { id: "supernova", keyLabel: "2", name: "Supernova", cooldown: 2, ceCost: 30, damage: 26, range: 7.5, color: 12131356, dodgeable: true, qteSpeed: 1.3, qteWindow: 0.25, statusApply: { id: "burn", turns: 2, potency: 8 }, description: "Detonating blood orbs · Dodgeable · Inflicts Burn" },
      { id: "crimson_binding", keyLabel: "3", name: "Crimson Binding", cooldown: 2, ceCost: 20, damage: 20, range: 6.5, color: 10033947, statusApply: { id: "stun", turns: 1, potency: 1, chance: 0.55 }, description: "Hardened blood net · 55% Stun" },
      { id: "blood_edge", keyLabel: "4", name: "Slicing Exorcism", cooldown: 1, ceCost: 20, damage: 23, range: 8, color: 16281969, dodgeable: true, qteSpeed: 1.25, qteWindow: 0.25, statusApply: { id: "bleed", turns: 2, potency: 7 }, description: "Spinning blood chakram · Dodgeable · Bleed" }
    ],
    special: { id: "blood_meteorite", keyLabel: "R", name: "Blood Meteorite Guard", cooldown: 2, ceCost: 0, damage: 0, range: 9, color: 15680580, isSpecial: true, description: "Hardens blood armor · Restores +8 HP & +30 CE" },
    ultimate: { id: "wing_king", keyLabel: "G", name: "Wing King: Supernova", cooldown: 0, ceCost: 100, damage: 57, range: 12, color: 12131356, statusApply: { id: "bleed", turns: 3, potency: 11 }, isUltimate: true, description: "100% CE Ultimate · Crimson wings & Piercing Blood torrent · Severe Bleed" }
  },
  todo: {
    id: "todo", label: "Todo", title: "Boogie Woogie", awakeningName: "530,000 IQ", resourceLabel: "CE",
    primaryColor: 1976635, accentColor: 3900150, skinColor: 15120540, hairColor: 988970, blindfold: false,
    skills: [
      { id: "boogie_woogie", keyLabel: "1", name: "Boogie Woogie", cooldown: 1, ceCost: 20, damage: 22, range: 8, color: 6333946, statusApply: { id: "stun", turns: 1, potency: 1, chance: 0.5 }, description: "Clap teleport swap & lariat · 50% Stun" },
      { id: "pebble_swap", keyLabel: "2", name: "Pebble Swap Kick", cooldown: 2, ceCost: 25, damage: 27, range: 8.5, color: 3900150, dodgeable: true, qteSpeed: 1.3, qteWindow: 0.25, statusApply: { id: "domain_debuff", turns: 2, potency: 16 }, description: "Cursed stone swap dropkick · Dodgeable · Disorients defense" },
      { id: "brother_rush", keyLabel: "3", name: "Besto Friendo Rush", cooldown: 2, ceCost: 25, damage: 25, range: 5, color: 9684477, statusApply: { id: "burn", turns: 2, potency: 7 }, description: "Heavy cursed combo barrage · Inflicts Burn" },
      { id: "vibraslap_clap", keyLabel: "4", name: "Vibraslap Barrage", cooldown: 2, ceCost: 30, damage: 29, range: 7, color: 2450411, dodgeable: true, qteSpeed: 1.35, qteWindow: 0.24, description: "50-swaps-per-second blitz · Dodgeable" }
    ],
    special: { id: "simple_domain_todo", keyLabel: "R", name: "Simple Domain Guard", cooldown: 2, ceCost: 0, damage: 0, range: 9, color: 6333946, isSpecial: true, description: "Deploys Simple Domain · Restores +8 HP & +30 CE" },
    ultimate: { id: "idol_climax", keyLabel: "G", name: "Boogie Woogie: Climax", cooldown: 0, ceCost: 100, damage: 56, range: 11, color: 2450411, statusApply: { id: "stun", turns: 1, potency: 1, chance: 0.85 }, isUltimate: true, description: "100% CE Ultimate · Spatial warp Black Flash slam · 85% Stun" }
  },
  yuta: {
    id: "yuta", label: "Yuta", title: "Cursed Child", awakeningName: "Queen of Curses", resourceLabel: "CE",
    primaryColor: 16317180, accentColor: 15485081, skinColor: 16639704, hairColor: 988970, blindfold: false, weaponType: "katana",
    skills: [
      { id: "cursed_speech", keyLabel: "1", name: "Cursed Speech: Die", cooldown: 2, ceCost: 25, damage: 24, range: 8.5, color: 16020150, statusApply: { id: "stun", turns: 1, potency: 1, chance: 0.6 }, description: "Copied Inumaki megaphone command · 60% Stun" },
      { id: "rika_slam", keyLabel: "2", name: "Rika Manifest Slam", cooldown: 2, ceCost: 30, damage: 29, range: 6.5, color: 14362487, dodgeable: true, qteSpeed: 1.35, qteWindow: 0.24, statusApply: { id: "domain_debuff", turns: 2, potency: 18 }, description: "Rika manifests to crush target · Dodgeable · Cursed Debuff" },
      { id: "thin_ice_breaker", keyLabel: "3", name: "Thin Ice Breaker", cooldown: 2, ceCost: 25, damage: 26, range: 5.5, color: 3718648, dodgeable: true, qteSpeed: 1.3, qteWindow: 0.25, statusApply: { id: "shock", turns: 2, potency: 7 }, description: "Copied Sky Manipulation shatter · Dodgeable · Shock" },
      { id: "katana_draw", keyLabel: "4", name: "Cursed Katana Slash", cooldown: 1, ceCost: 20, damage: 23, range: 5, color: 16361684, statusApply: { id: "bleed", turns: 2, potency: 8 }, description: "Boundless CE sword draw · Inflicts Bleed" }
    ],
    special: { id: "rct_output", keyLabel: "R", name: "RCT Guard", cooldown: 2, ceCost: 0, damage: 0, range: 9, color: 16020150, isSpecial: true, description: "Reverse Cursed Technique · Restores +10 HP & +30 CE" },
    ultimate: { id: "pure_love_beam", keyLabel: "G", name: "True Love Beam", cooldown: 0, ceCost: 100, damage: 60, range: 14, color: 15485081, dodgeable: true, qteSpeed: 1.45, qteWindow: 0.22, statusApply: { id: "burn", turns: 3, potency: 9 }, isUltimate: true, description: "100% CE Ultimate · Full Rika manifestation energy beam · Burn" }
  },
  kashimo: {
    id: "kashimo", label: "Kashimo", title: "God of Lightning", awakeningName: "Mythical Beast Amber", resourceLabel: "CE",
    primaryColor: 15857145, accentColor: 440020, skinColor: 16639704, hairColor: 6809849, blindfold: false, weaponType: "staff",
    skills: [
      { id: "lightning_discharge", keyLabel: "1", name: "Lightning Discharge", cooldown: 2, ceCost: 25, damage: 28, range: 10, color: 2282478, statusApply: { id: "shock", turns: 2, potency: 9 }, description: "Guaranteed return-stroke lightning bolt · Inflicts Shock" },
      { id: "nyoi_staff", keyLabel: "2", name: "Nyoi Staff Surge", cooldown: 1, ceCost: 20, damage: 22, range: 5.5, color: 440020, dodgeable: true, qteSpeed: 1.3, qteWindow: 0.25, statusApply: { id: "stun", turns: 1, potency: 1, chance: 0.45 }, description: "Electrified bo-staff thrust · Dodgeable · 45% Stun" },
      { id: "electric_traits", keyLabel: "3", name: "Electrified Rush", cooldown: 2, ceCost: 25, damage: 25, range: 6, color: 6809849, statusApply: { id: "shock", turns: 2, potency: 8 }, description: "High-voltage palm strike · Inflicts Shock" },
      { id: "vapor_explosion", keyLabel: "4", name: "Electrolysis Blast", cooldown: 2, ceCost: 30, damage: 27, range: 7.5, color: 561586, dodgeable: true, qteSpeed: 1.35, qteWindow: 0.24, statusApply: { id: "burn", turns: 2, potency: 8 }, description: "Thermal shockwave detonation · Dodgeable · Burn" }
    ],
    special: { id: "static_guard", keyLabel: "R", name: "Static Charge Guard", cooldown: 2, ceCost: 0, damage: 0, range: 9, color: 2282478, isSpecial: true, description: "Builds electrical charge · Restores +8 HP & +30 CE" },
    ultimate: { id: "mythical_beast_amber", keyLabel: "G", name: "Mythical Beast Amber", cooldown: 0, ceCost: 100, damage: 61, range: 13, color: 440020, dodgeable: true, qteSpeed: 1.45, qteWindow: 0.22, statusApply: { id: "shock", turns: 3, potency: 11 }, isUltimate: true, description: "100% CE Ultimate · Electromagnetic wave annihilation · Severe Shock" }
  },
  kenjaku: {
    id: "kenjaku", label: "Kenjaku", title: "Ancient Brain Sorcerer", awakeningName: "Womb Profusion", resourceLabel: "CE",
    primaryColor: 1841431, accentColor: 14251782, skinColor: 16639704, hairColor: 593174, blindfold: false, stitchMark: true,
    skills: [
      { id: "curse_swarm", keyLabel: "1", name: "Cursed Spirit Swarm", cooldown: 1, ceCost: 20, damage: 22, range: 8.5, color: 9647082, dodgeable: true, qteSpeed: 1.55, qteWindow: 0.13, statusApply: { id: "domain_debuff", turns: 2, potency: 16 }, description: "Unleashes special-grade curses · Dodgeable · Cursed Debuff" },
      { id: "anti_gravity", keyLabel: "2", name: "Anti-Gravity System", cooldown: 2, ceCost: 30, damage: 28, range: 7.5, color: 14251782, statusApply: { id: "stun", turns: 1, potency: 1, chance: 0.55 }, description: "Crushes target with 10x gravity · 55% Stun" },
      { id: "mini_uzumaki", keyLabel: "3", name: "Mini-Uzumaki", cooldown: 2, ceCost: 25, damage: 27, range: 9.5, color: 8266446, dodgeable: true, qteSpeed: 1.7, qteWindow: 0.11, statusApply: { id: "burn", turns: 2, potency: 8 }, description: "Condensed spiral curse blast · Hard QTE Dodge · Burn" },
      { id: "centipede_bind", keyLabel: "4", name: "Centipede Restraint", cooldown: 2, ceCost: 25, damage: 24, range: 6.5, color: 11817737, statusApply: { id: "bleed", turns: 2, potency: 8 }, description: "Constriction spirit ambush · Inflicts Bleed" }
    ],
    special: { id: "curse_barrier", keyLabel: "R", name: "Cursed Barrier Guard", cooldown: 2, ceCost: 0, damage: 0, range: 9, color: 14251782, isSpecial: true, description: "Absorbs cursed energy · Restores +8 HP & +30 CE" },
    ultimate: { id: "womb_profusion", keyLabel: "G", name: "Womb Profusion", cooldown: 0, ceCost: 100, damage: 60, range: 12, color: 8266446, statusApply: { id: "domain_debuff", turns: 3, potency: 26 }, isUltimate: true, description: "100% CE Ultimate · Open-barrier totem & Maximum Uzumaki · Space Rend" }
  },
  higuruma: {
    id: "higuruma", label: "Higuruma", title: "Genius Defense Attorney", awakeningName: "Deadly Sentencing", resourceLabel: "CE",
    primaryColor: 1579035, accentColor: 16497444, skinColor: 16109749, hairColor: 1976635, blindfold: false, weaponType: "gavel",
    skills: [
      { id: "gavel_smash", keyLabel: "1", name: "Gavel Slam", cooldown: 1, ceCost: 20, damage: 23, range: 5.5, color: 16497444, dodgeable: true, qteSpeed: 1.55, qteWindow: 0.13, statusApply: { id: "stun", turns: 1, potency: 1, chance: 0.5 }, description: "Giant shikigami mallet crush · Dodgeable · 50% Stun" },
      { id: "extending_mallet", keyLabel: "2", name: "Extending Mallet", cooldown: 2, ceCost: 25, damage: 26, range: 8.5, color: 16096779, dodgeable: true, qteSpeed: 1.65, qteWindow: 0.12, statusApply: { id: "domain_debuff", turns: 2, potency: 18 }, description: "Telescoping gavel strike · Dodgeable · Confiscation Debuff" },
      { id: "retrial_bind", keyLabel: "3", name: "Retrial Restraint", cooldown: 2, ceCost: 25, damage: 22, range: 7.0, color: 14251782, statusApply: { id: "stun", turns: 1, potency: 1, chance: 0.65 }, description: "Judgeman chains immobilize opponent · 65% Stun" },
      { id: "executioner_slash", keyLabel: "4", name: "Executioner's Blade", cooldown: 2, ceCost: 30, damage: 30, range: 5.5, color: 16707722, dodgeable: true, qteSpeed: 1.75, qteWindow: 0.11, statusApply: { id: "bleed", turns: 2, potency: 9 }, description: "Pierces guard with golden blade · Hard QTE Dodge · Bleed" }
    ],
    special: { id: "legal_defense", keyLabel: "R", name: "Domain Amplification Guard", cooldown: 2, ceCost: 0, damage: 0, range: 9, color: 16497444, isSpecial: true, description: "Neutralizes techniques · Restores +9 HP & +30 CE" },
    ultimate: { id: "deadly_sentencing", keyLabel: "G", name: "Deadly Sentencing", cooldown: 0, ceCost: 100, damage: 61, range: 11.5, color: 16497444, statusApply: { id: "domain_debuff", turns: 3, potency: 28 }, isUltimate: true, description: "100% CE Ultimate · Summons Judgeman & Death Penalty Execution · Severe Debuff" }
  }
};

export const ALL_FIGHTER_IDS = [
  "gojo", "yuji", "hakari", "megumi", "toji", "mahito",
  "choso", "todo", "yuta", "kashimo", "kenjaku", "higuruma"
];
