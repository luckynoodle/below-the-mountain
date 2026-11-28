// ============================================================
//  THE HEROES  -  Harrison, you can change names, colours and stats!
//  Colours are written like '#ff0000' (red), '#00ff00' (green) ...
// ============================================================
const HEROES = {
  annet: {
    name: 'Annet',
    title: 'Partner (Host)',
    hp: 40,
    attack: 6,
    defense: 2,
    textColor: '#ff8a96',   // colour of her name in text boxes
    voice: 560,             // pitch of her talking "blips"
    colors: {
      tv: '#3a3448',          // the TV box that is her head
      tvShade: '#25202f',
      screen: '#c58bff',      // the glowing screen
      screenFace: '#2a0f4a',  // the face shown on the screen
      antenna: '#c0c0d0',
      suit: '#d8283a',        // red suit
      suitShade: '#a01a2a',
      pants: '#3a0d14',
      shoes: '#ffd23f',
      skin: '#f2c7a5',        // hands
    },
    // SUPERSTAR ANNET: Channel Zero gives Annet a TRUE STAR and Annet grows BIG!
    // (type TVUPGRADE in the little castle). 'scale' is how much bigger: 1.5 = one and a half times.
    star: {
      name: 'Superstar Annet', short: 'Star Annet', scale: 1.5, hp: 599, attack: 12, defense: 5,
      colors: {
        tv: '#d0d4e0', tvShade: '#9098a8', screen: '#7af0ff', screenFace: '#0a2a4a', antenna: '#ffd23f',
        suit: '#d8283a', suitShade: '#a01a2a', pants: '#3a0d14', shoes: '#ffd23f', skin: '#f2c7a5',
      },
    },
  },

  lespam: {
    name: 'Le Spam',
    title: 'Partner (Sales)',
    hp: 35,
    attack: 7,
    defense: 1,
    textColor: '#e8e8f0',
    voice: 300,
    colors: {
      skin: '#f4f2ee',        // white puppet
      joints: '#b8b4ae',      // puppet joint lines
      hat: '#25222e',
      hatBand: '#e8b02a',
      suit: '#1e1e26',        // black suit
      suitShade: '#111118',
      shorts: '#141418',      // black shorts
      shoes: '#141418',
      tie: '#e0283a',
      monocle: '#ffd23f',
      strings: '#d8d8e8',
    },
    // WIRED FORM: upgraded at the machine in his puppet cave. More power... but now he has WIRES.
    wired: {
      name: 'Spam Email NEW 2.0',
      short: 'Spam 2.0',
      title: 'Partner (WIRED)',
      scale: 1.5,
      hp: 850,
      attack: 15,
      defense: 5,
    },
    // LE GRAND SPAM FORM: after Le Spam climbs into his giant puppet body (behind the right waterfall).
    grand: {
      name: 'Spam Email NEW',     // his brand new name!
      short: 'Spam Email',        // shorter name for the battle boxes
      title: 'Partner (GRAND)',
      hp: 600,
      attack: 11,
      defense: 3,
      colors: {
        skin: '#f4f2ee',
        joints: '#c8a0e0',
        hat: '#5a1a8a',         // purple top hat
        hatBand: '#ff5ab4',     // pink band
        suit: '#ff5ab4',        // pink suit
        suitShade: '#8a3ad8',   // purple sleeves
        shorts: '#5a1a8a',      // purple shorts
        shoes: '#8a3ad8',
        tie: '#3ae8e8',         // cyan bow tie
        monocle: '#ffd23f',
        strings: '#d8d8e8',
        wingTop: '#3a8aff',     // blue wings...
        wingBottom: '#3ad87a',  // ...that fade to green
      },
    },
  },

  // WINGDING KAARD: the Jester's big brother. He asks to JOIN after you beat him (go back to the Hollow Landing).
  kaard: {
    name: 'Wingding Kaard',
    short: 'W. Kaard',
    title: 'Big Brother',
    hp: 320,
    attack: 11,
    defense: 5,
    textColor: '#6a9aff',
    voice: 330,
    colors: {},
  },

  jester: {
    name: 'Wingding Jester',
    short: 'W. Jester',             // shorter name for the battle boxes
    title: 'The Support',           // he knows it's all a game...
    hp: 38,
    attack: 5,
    defense: 3,
    textColor: '#b98cff',
    voice: 760,
    colors: {
      face: '#f7f3ff',
      left: '#7a2fd0',       // purple half of the outfit and hat
      right: '#3a3048',      // black half of the outfit and hat
      bells: '#c8c8d8',
      pants: '#2a1a40',
      shoes: '#7a2fd0',
      eyes: '#1a1424',
      buttons: '#b98cff',
    },
    // After riding the JESTER'S CAROUSEL in the Old Lab: more detailed and STYLED!
    styled: {
      name: 'Wingding Jester', short: 'W. Jester', title: 'The Support (Styled)', hp: 300, attack: 10, defense: 6,
      colors: {
        face: '#ffffff', left: '#8a3ae8', right: '#1e1828', bells: '#ffd23f', pants: '#1e1828',
        shoes: '#8a3ae8', eyes: '#1a1424', buttons: '#ffd23f', gold: '#ffd23f', glow: '#3ae0ff', trim: '#c8a0ff',
      },
    },
  },
};
