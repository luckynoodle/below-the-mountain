// ============================================================
//  THE WORLD  -  Harrison, this is where the places and the talking live!
//
//  MAP LETTERS
//    #  cave wall          .  floor            ,  moss
//    ~  water              =  bridge           m  glowing mushroom
//    o  rock               *  soft leaf pile   f  glow flowers
//    R  roof               H  house wall       W  window
//    D  door               L  lantern          g  iron gate
//    b  hot basalt floor   v  lava             x  steam vent
//    s  castle stone       c  red carpet       p  paper
//    z  fluffy cloud       q  golden road      (in the sky: theme 'heaven')
//    (a space is empty darkness)
//
//  TALKING
//    A line can be  ['Name', 'What they say']
//    or just        'Some words'   (for signs and descriptions)
//    'byLeader' lets characters say different things to each hero.
// ============================================================

// Voices for characters who are not heroes.
const SPEAKERS = {
  'Moss Blob':    { color: '#8fe388', voice: 220 },
  'Old Digby':    { color: '#d8a46a', voice: 180 },
  'Pebble':       { color: '#c0c0d0', voice: 640 },
  'Capella':      { color: '#ff9ec7', voice: 480 },
  'Fizz':         { color: '#ffb03a', voice: 820 },
  'Brushwick':    { color: '#7ad8a0', voice: 430 },
  'Royal Replacements': { color: '#ff4a6a', voice: 150 },
  'The Bread King': { color: '#e8b06a', voice: 130 },
  '? ? ?':        { color: '#9aa0b0', voice: 200 },   // the hidden voice behind the tree
  'Sir Toastington': { color: '#e8c07a', voice: 340 },
  'Mr. Flurry':   { color: '#d8f0ff', voice: 260 },
  'Elder Waddle': { color: '#9ab8d8', voice: 200 },
  'Hopscotch':    { color: '#ffc8d8', voice: 720 },
  'Townsfolk':    { color: '#c8e0ff', voice: 500 },
  'Coralie':      { color: '#5ae0d0', voice: 620 },
  'Le Spam':      { color: '#e8e8f0', voice: 300 },
  'Puddlepup':    { color: '#7ab8ff', voice: 700 },
  'Jellybelle':   { color: '#ff9ac8', voice: 820 },
  'Old Shellby':  { color: '#8ad87a', voice: 150 },
  'Tiny Tok':     { color: '#ffb04a', voice: 900 },
  'Twinkle':      { color: '#5aff8a', voice: 1000 },
  'Volt':         { color: '#ffe14d', voice: 600 },
  'Kungpao Noodle': { color: '#ffd84a', voice: 680 },
  'Neon Gloves':  { color: '#ff5ad8', voice: 420 },
  'Mama Noodle':  { color: '#ffb0d8', voice: 560 },
  'Old Ironshell': { color: '#ff8ac8', voice: 110 },
  'Papa Spam':    { color: '#8ad8a0', voice: 200 },
  'Mama Spam':    { color: '#c8b0f0', voice: 520 },
  'Wingding Kaard': { color: '#6a9aff', voice: 330 },
  'Wingding Kaarla': { color: '#ff7ac8', voice: 620 },
  'Fhara': { color: '#ff9a4a', voice: 500 },
  'Klucky Noodle':  { color: '#ff5ad8', voice: 420 },
  'Channel Zero': { color: '#c0c0d0', voice: 120 },
  'Titan Voice':  { color: '#ff5a5a', voice: 60 },   // (so his old lines still sound right after he changes his name)
  'Le Grand Spam': { color: '#ffffff', voice: 240 },
  'Omnio':        { color: '#ffe680', voice: 95 },    // a LITERAL god
};

const MAPS = {

  // ----------------------------------------------------------
  landing: {
    name: 'Hollow Landing',
    darkness: 0.5,
    beam: { x: 10.5, y: 4 },          // light shining down the pit
    tiles: [
      '######################',
      '######################',
      '####..,,,,,,,..#######',
      '###...,,***,,...######',
      '##..m.,*****,....#####',
      '##....,,***,,.....####',
      '##.o...,,,,,..........',
      '##.........,..........',
      '##m...........o.......',
      '###.................##',
      '####...m.......m..####',
      '#####............#####',
      '######################',
      '######################',
    ],
    exits: [
      { x: 21, y: 6, w: 1, h: 3, to: 'glowpath', toX: 1, toY: 7, dir: 'right' },
    ],
    objects: [
      // Freshener Cold waits by the way out. It disappears after the tutorial.
      { type: 'npc', sprite: 'kaard', x: 12, y: 6, showIf: 'metKaard', hideIf: 'kaardDone', battle: 'kaard', doneFlag: 'kaardDone', talk: [
        ['Wingding Kaard', 'Brother! You never write, you never call, and then you fall down a HOLE with a TV and a puppet!'],
        ['Wingding Kaard', 'And look at thee. Thy hat is CROOKED. Thy bells are DULL. Mother would be ASHAMED.'],
        ['Wingding Jester', '...'],
        ['Wingding Jester', 'That\'s it. Kaard. You and me. RIGHT NOW.'],
        ['Annet', 'Darling, are you sure about this?'],
        ['Wingding Jester', 'I have waited my WHOLE LIFE for this! Hee hee hee!'],
        ['Wingding Kaard', 'Ha! Very well, little brother! Prepare to be OUT-STYLED!'],
      ]},
      // Come BACK after beating him and Wingding Kaard asks to JOIN the party. Say YES or NO!
      { type: 'npc', sprite: 'kaard', x: 12, y: 6, showIf: 'kaardDone', hideIf: 'kaardJoined', joins: { flag: 'kaardJoined', hero: 'kaard' },
        talk: [
          ['Wingding Kaard', 'Thou fought well, brother. ...Thy hair is still a disgrace, though.'],
          ['Wingding Jester', 'Love you too, Kaard! Hee hee!'],
          ['Wingding Kaard', '...Ahem. Listen. I have been standing by this pit for AGES. It is very boring. There is nobody to out-style.'],
          ['Wingding Kaard', 'So... perhaps... thy little show needs a TALLER star? A fourth member? A big brother, maybe?'],
          { who: 'Wingding Kaard', text: 'May I join thy party?', choices: {
            'Yes': [
              ['Wingding Jester', 'REALLY?! The Wingding Brothers, TOGETHER AGAIN?! HEE HEE HEE!'],
              ['Annet', 'Welcome to the show, darling. Try not to upstage anyone.'],
              ['Le Spam', 'A NEW TEAM MEMBER! I WILL MAKE YOU A NAME TAG! IT WILL BE IN COMIC SANS!'],
              ['Wingding Kaard', 'Ha! Then let us go, brother. Try to keep up with my LONG LEGS.'],
              '(Wingding Kaard joined the party!)',
            ],
            'No': [
              ['Wingding Kaard', '...I see. Very well. I shall be RIGHT HERE. Standing. Tall. Being stylish. ALONE.'],
              ['Wingding Jester', 'Aww, don\'t be sad, Kaard! We\'ll come back!'],
              ['Wingding Kaard', 'I am NOT sad. My face is just... blue. It is ALWAYS blue.'],
            ],
          }, flags: { 'Yes': 'kaardJoined' } },
        ]},
      // SECRET: a GOLDEN FEATHER in the dark top-left corner. Hold it up and you float up to OMNIO, the god in the sky!
      { type: 'npc', sprite: 'goldfeather', x: 4, y: 2, glow: 40,
        teleport: { ifFlag: 'floatUp', to: 'heaven', toX: 10, toY: 15, dir: 'up', color: '#fff' },
        talk: [
          'Something is glinting in the dark corner...',
          'It\'s a GOLDEN FEATHER. It feels warm, like it has been lying in the sun. But there is no sun down here.',
          ['Wingding Jester', 'Ooh! A shiny feather! Shiny things are ALWAYS secret things! Hee hee!'],
          { text: 'Hold the feather up towards the light from the pit?', choices: {
            'Yes': [
              'You hold the golden feather up high...',
              'It starts to GLOW. Brighter and brighter. Your feet leave the ground!',
              ['Le Spam', 'PARTNER! WE ARE FLOATING! THIS WAS NOT IN MY CONTRACT!'],
              ['Annet', 'Up, up and AWAY, darlings!'],
            ],
            'No': ['You leave the feather where it is. It twinkles at you, a little bit sadly.'],
          }, flags: { 'Yes': 'floatUp' } },
        ],
        talkAgain: [
          'The golden feather is still glowing softly.',
          { text: 'Hold it up and float to the sky again?', choices: {
            'Yes': ['The feather glows... and up you go!'],
            'No': ['Maybe later.'],
          }, flags: { 'Yes': 'floatUp' } },
        ]},
      { type: 'npc', sprite: 'cooler', x: 18, y: 7, hideIf: 'coolerDone', battle: 'freshener',
        talk: [['Freshener Cold', 'Well HEY there! Let me show you how things work down here!']] },
    ],
    // Walking past this line starts the tutorial battle.
    triggers: [
      { x: 15, y: 2, w: 1, h: 10, flag: 'coolerDone', battle: 'freshener', lines: [
        'Something gurgles in the dark.',
        ['Freshener Cold', 'Well HEY there, new hires! Don\'t be shy! Come on over!'],
        'Freshener Cold blocks the way!',
      ]},
    ],
    // Plays the first time you arrive.
    enterEvent: {
      flag: 'wokeUp',
      lines: [
        'The three of them lie in a heap on a pile of soft leaves.',
        'Far, far above, a tiny circle of daylight blinks... and goes dark.',
        ['Annet', 'Ladies and gentlemen... we are... ALIVE! Give it up for the leaf pile!'],
        ['Le Spam', 'What a FALL, folks! A once-in-a-lifetime drop, and it was FREE OF CHARGE!'],
        ['Wingding Jester', 'Down, down, down the hole we go! Up is gone, so on we go! HA HA HA!'],
        ['Wingding Jester', 'Psst. Hey. YOU. The one holding the keys. I can see you, you know.'],
        ['Annet', '...Who are you talking to?'],
        ['Wingding Jester', 'Nobody! Nobody at all! Hee hee!'],
        ['Le Spam', 'Partner! Partner, are you hurt?! Is the FACE okay? The face is our whole business!'],
        ['Annet', 'The screen\'s not even cracked, darling. Now, the pit closed above us. The only way out is... forward.'],
        ['Le Spam', 'Forward! My favourite direction! Next to sideways.'],
        ['Wingding Jester', 'Don\'t worry, bosses! I\'ll carry the bags! And the snacks! And the PLOT!'],
        '(Arrow keys move. Z talks. Hold X to run. Press C for the menu.)',
      ],
    },
    tileText: {
      '*': ['A pile of soft, crunchy leaves. It saved your life.'],
    },
  },

  // ----------------------------------------------------------
  glowpath: {
    name: 'Glowcap Path',
    darkness: 0.58,
    tiles: [
      '####################~~~#################',
      '####################~~~#################',
      '#######.....m#######~~~####m.....#######',
      '####m.....,,,..m####~~~###..,,,...m.####',
      '##m.....,,,,,,.....m~~~......,,,,.....##',
      '........,,..........~~~.................',
      '....................===.................',
      '...........o........===......o..........',
      '....................===.................',
      '........,,,.........~~~......,,.........',
      '##m...,,,......m....~~~..m.....,,,...m##',
      '####m....,,..####...~~~...####..,,..####',
      '#########....####m..~~~..m######..######',
      '################....~~~...##############',
      '####################~~~#################',
    ],
    exits: [
      { x: 0,  y: 5, w: 1, h: 5, to: 'landing', toX: 20, toY: 7, dir: 'left' },
      { x: 39, y: 5, w: 1, h: 5, to: 'village', toX: 1,  toY: 8, dir: 'right' },
    ],
    objects: [
      { type: 'sign', x: 17, y: 5, talk: [
        'The sign says:',
        '"EAST: Burrowby Village.  WEST: Where you fell in. (Please stop falling in.)"',
      ]},
      { type: 'npc', sprite: 'mossblob', x: 28, y: 8,
        talk: [
          ['Moss Blob', 'Blub! Blub blub! New faces! Nobody new has fallen down here in AGES.'],
          ['Moss Blob', 'You should visit Burrowby, just east of here. Old Digby knows everything.'],
        ],
        talkAgain: [['Moss Blob', 'Blub. (It seems happy just sitting here.)']],
        hideIf: ['ateMossBlob', 'mossBlobFled'],
        // VILLAIN ROUTE: what happens after you beat Freshener Cold
        villainTalk: [
          ['Moss Blob', 'Blub?! You... you smell like broken ice. What did you DO to Freshener Cold?!'],
          { text: 'The Moss Blob is shaking. It looks very squishy. And kind of... tasty.',
            choices: {
              'Eat it': [
                'You gobble up the Moss Blob in one big bite. Nobody saw a thing.',
                'It tastes like salad. Very sad salad.',
                ['Wingding Jester', '...W-wait. Where did the little blob go?'],
                ['Wingding Jester', 'That was not in the script. That was NOT in the script!'],
                ['Wingding Jester', 'Why would you DO that? It was just a little guy...'],
                ['Annet', 'Jester, darling, who are you talking to?'],
                ['Le Spam', 'Did somebody say snack? I could go for a snack.'],
                ['Wingding Jester', '...N-nobody. Nothing. Forget it. Hee... hee...'],
              ],
              'Leave it': [
                ['Moss Blob', '...Blub. Th-thank you.'],
                'The Moss Blob wobbles away into the dark as fast as a blob can go.',
              ],
            },
            flags: { 'Eat it': 'ateMossBlob', 'Leave it': 'mossBlobFled' },
          },
        ],
        byLeader: {
          lespam: [
            ['Le Spam', 'Hey there, little buddy! Interested in a BRAND NEW pair of shoes?'],
            ['Moss Blob', '...Blub? I do not have feet.'],
            ['Le Spam', 'Then you need them MORE than anyone!'],
            ['Moss Blob', 'Burrowby is east. Please go there. Please.'],
          ],
          jester: [
            ['Wingding Jester', 'Squishy friend, so round, so green! Strangest blob I have ever seen!'],
            ['Moss Blob', 'Blub! You talk funny. I like you. Burrowby is east, rhyme-person.'],
            ['Wingding Jester', 'East, you say? I KNOW. It is written in the code! Line forty-something!'],
            ['Moss Blob', '...Blub?'],
          ],
        },
      },
    ],
    tileText: {},
  },

  // ----------------------------------------------------------
  village: {
    name: 'Burrowby Village',
    darkness: 0.45,
    tiles: [
      '##################################',
      '##################################',
      '###RRRRR####RRRRR######RRRRRR#####',
      '###RRRRR....RRRRR......RRRRRR..###',
      '###HWDWH....HWDWH..L...HWHDWH..###',
      '##.........,,,.........,,,......##',
      '##..L..,,,,,,,,,,,,,,,,,,,..L...##',
      '......,,,,..........,,,,......L...',
      '..........o.......................',
      '......,,,,..........,,,,..........',
      '##..L...,,,,,,,,,,,,,,,,,,..L...##',
      '##....m.....RRRRR.......m.....m.##',
      '##..........RRRRR...............##',
      '##..m.......HWDWH......m........##',
      '##.......,,,,...,,,,...........m##',
      '###.......................m....###',
      '##################################',
      '##################################',
    ],
    exits: [
      { x: 0, y: 7, w: 1, h: 3, to: 'glowpath', toX: 38, toY: 7, dir: 'left' },
      { x: 33, y: 7, w: 1, h: 3, to: 'scorch', toX: 1, toY: 8, dir: 'right' },
    ],
    objects: [
      // The east gate. Old Digby opens it (he 'setsFlag' gateOpen).
      { type: 'gate', x: 32, y: 7, w: 2, h: 3, hideIf: 'gateOpen', talk: [
        'The gate is locked tight. Something hot and rumbly lies beyond it...',
        'Maybe someone in the village has the key.',
      ]},
      { type: 'save', x: 16, y: 8 },
      { type: 'npc', sprite: 'mole', x: 9, y: 5,
        talk: [
          ['Old Digby', 'Well I\'ll be dug up! Surface folk! Haven\'t seen your kind since I was a pup.'],
          ['Old Digby', 'You fell through the Grimtop pit, eh? Only one way back up, and that\'s through the KING\'S CASTLE.'],
          ['Old Digby', 'But the east gate\'s been locked tight since the King went strange. Monsters everywhere out there.'],
          ['Old Digby', 'Rest at the crystal in the square if you get tired. It\'ll save your progress, too.'],
          ['Old Digby', 'Still set on going? Hmph. The King\'s guards left me the gate key. I\'ll open it for you.'],
          '(You hear the east gate creak open.)',
        ],
        setsFlag: 'gateOpen',
        talkAgain: [['Old Digby', 'The east gate, the King... mark my words, trouble\'s brewing.']],
        villainTalk: [
          ['Old Digby', '...I heard what you did to Freshener Cold. The whole cave heard it.'],
          ['Old Digby', 'Use the crystal if you must. I\'ve opened the east gate. Take it and GO.'],
        ],
      },
      { type: 'npc', sprite: 'pebble', x: 22, y: 9,
        talk: [
          ['Pebble', 'Whoa! Are you guys from UP THERE? Is it true the ceiling up there is blue?!'],
          ['Pebble', 'When I grow up I\'m gonna be a BOULDER. A really big one.'],
        ],
        talkAgain: [['Pebble', 'I\'m practising being heavy. Hnnnngh!']],
        villainTalk: [['Pebble', 'M-mom says not to talk to the ones who break things...'], 'Pebble pretends to be a normal rock.'],
        byLeader: {
          annet: [
            ['Pebble', 'Whoa! Are you a STAR? You look like a star!'],
            ['Annet', 'Darling, I AM the show. Want an autograph?'],
            ['Pebble', 'YES!!! I\'m gonna keep it forever!'],
          ],
        },
      },
      { type: 'npc', sprite: 'capella', x: 18, y: 14,
        talk: [
          ['Capella', 'Oh my, visitors! Welcome to Burrowby, dears.'],
          ['Capella', 'Those glowing mushrooms are my babies. They light the whole cavern!'],
          ['Capella', 'If you ever find a Golden Cap out past the gate, bring it to me, won\'t you?'],
        ],
        talkAgain: [['Capella', 'Mind the mushrooms, dears. They bruise easily.']],
        villainTalk: [['Capella', 'Please... just leave my mushrooms alone.'], ['Capella', 'Has anyone seen the little Moss Blob? It hasn\'t come to visit...']],
      },
      { type: 'sign', x: 30, y: 6, talk: [
        '"EAST GATE - CLOSED BY ORDER OF THE KING."',
        'Someone has scribbled underneath: "boo."',
      ]},
    ],
    tileText: {
      'D': ['The door is locked. Someone is snoring inside.'],
    },
  },

  // ----------------------------------------------------------
  scorch: {
    name: 'Scorchworks',
    theme: 'scorch',        // red rock walls instead of purple
    darkness: 0.3,
    tiles: [
      '#####bb#############################',
      '#####bb#############################',
      '####bbbbbb####vvvvvv####bbbbbbbb####',
      '###bbbxbbbb###vvvvvv###bbbbxbbbbb###',
      '##bbbbbbbbbbb#vvvvvv#bbbbbbbbbbbbb##',
      '##bbbbbbbbbbbbvvvvvvbbbbbbbbbbbbbb##',
      '##bbbxbbbbbbbbvvvvvvbbbbbbbbxbbbbb##',
      'bbbbbbbbbbbbbb======bbbbbbbbbbbbbbbb',
      'bbbbbbbobbbbbb======bbbbbbobbbbbbbbb',
      'bbbbbbbbbbbbbb======bbbbbbbbbbbbbbbb',
      '##bbbxbbbbbbbbvvvvvvbbbbbbbbbbxbbb##',
      '##bbbbbbbbbbbbvvvvvvbbbbbbbbbbbbbb##',
      '###bbbbbbbbb##vvvvvv##bbbbbbbbbbb###',
      '####bbbbbbb###vvvvvv###bbbbbbbbb####',
      '######bbb#####vvvvvv#####bbbbb######',
      '####################################',
    ],
    exits: [
      { x: 0, y: 7, w: 1, h: 3, to: 'village', toX: 31, toY: 8, dir: 'left' },
      { x: 5, y: 0, w: 2, h: 1, to: '@secret', dir: 'up' },   // the smoky passage (secret!)
      { x: 35, y: 7, w: 1, h: 3, to: 'castle', toX: 1, toY: 7, dir: 'right' },
    ],
    objects: [
      // The castle gate. Sir Toastington's key opens it.
      { type: 'gate', x: 34, y: 7, w: 2, h: 3, hideIf: 'castleGateOpen',
        states: [
          { if: 'toasterDone', setsFlag: 'castleGateOpen', talk: [   // toasterDone = you have his key
            'You put Sir Toastington\'s key in the lock. CLUNK.',
            'The huge gate swings open. Beyond it, the road leads to the CASTLE.',
          ]},
          { talk: [
            'A huge iron gate with a big golden keyhole. Beyond it you can see a CASTLE in the distance.',
            'The guard on the bridge probably has the key...',
          ]},
        ],
      },
      { type: 'sign', x: 9, y: 6, talk: [
        '"SCORCHWORKS. Property of the King. NO SWIMMING IN THE LAVA."',
        'Someone has added: "seriously."',
      ]},
      { type: 'npc', sprite: 'fizz', x: 6, y: 4,
        talk: [
          ['Fizz', 'Whoa, hi! I\'m Fizz! I\'m a fire kid. I live here because it\'s nice and TOASTY.'],
          ['Fizz', 'Careful on the bridge. Sir Toastington guards it. He works for the King now.'],
          ['Fizz', 'He used to just make breakfast. Now he makes TROUBLE.'],
        ],
        talkAgain: [['Fizz', 'Don\'t step in the lava! I can, but you can\'t. Hee hee!']],
        villainTalk: [
          ['Fizz', 'You\'re the ones everybody\'s whispering about...'],
          ['Fizz', 'Please don\'t put me out. I\'m only little.'],
        ],
      },
      { type: 'npc', sprite: 'toaster', x: 22, y: 8, battle: 'toaster',
        hideIf: ['toaster:defeated', 'toaster:spared'], doneFlag: 'toasterDone',
        talk: [['Sir Toastington', 'HALT! None shall pass the bridge of Sir Toastington! En garde!']] },
      { type: 'save', x: 28, y: 4 },
    ],
    triggers: [
      { x: 21, y: 4, w: 1, h: 8, flag: 'toasterDone', battle: 'toaster', lines: [
        ['Sir Toastington', 'HALT! Who goes there? Surface folk on MY bridge?!'],
        ['Sir Toastington', 'By order of the King, I shall toast you to a golden brown! EN GARDE!'],
      ]},
    ],
    tileText: {
      'v': ['Bubbling hot lava. It smells like burnt toast.'],
      'x': ['A steam vent. It puffs every few seconds. Rude.'],
    },
  },

  // ----------------------------------------------------------
  // The smoky passage. Every exit leads back here unless you go the right way.
  smoke: {
    name: 'Smoky Passage',
    theme: 'scorch',
    darkness: 0.6,
    tiles: [
      '#########bb#########',
      '#########bb#########',
      '###bbbbbbbbbbbbbb###',
      '##bbbxbbbbbbbbxbbb##',
      '##bbbbbbbbbbbbbbbb##',
      'bbbbbbbbbbbbbbbbbbbb',
      'bbbbbbbbbbbbbbbbbbbb',
      '##bbbbbbbbbbbbbbbb##',
      '##bbbxbbbbbbbbxbbb##',
      '###bbbbbbbbbbbbbb###',
      '#########bb#########',
      '#########bb#########',
    ],
    exits: [
      { x: 9,  y: 0,  w: 2, h: 1, to: '@secret', dir: 'up' },
      { x: 0,  y: 5,  w: 1, h: 2, to: '@secret', dir: 'left' },
      { x: 19, y: 5,  w: 1, h: 2, to: '@secret', dir: 'right' },
      { x: 9,  y: 11, w: 2, h: 1, to: '@secret', dir: 'down' },
    ],
    objects: [
      { type: 'sign', x: 12, y: 4, talk: [
        'Scratched into the sign:',
        '"Up to start, then left I part. Up once more, then left the door. Then RIGHT to find the painter\'s art."',
      ]},
    ],
  },

  // ----------------------------------------------------------
  gallery: {
    name: 'The Painting Room',
    theme: 'gallery',
    darkness: 0.4,
    tiles: [
      '################',
      '################',
      '################',
      '#cccccccccccccc#',
      '#cccccccccccccc#',
      '#cccccccccccccc#',
      '#cccccccccccccc#',
      '#cccccccccccccc#',
      '#######cc#######',
      '#######cc#######',
    ],
    exits: [
      { x: 7, y: 9, w: 2, h: 1, to: 'scorch', toX: 5, toY: 3, dir: 'down' },
    ],
    enterEvent: { flag: 'sawGallery', lines: [
      'The smoke clears. You are in a quiet room full of paintings.',
      ['Wingding Jester', 'A SECRET ROOM! I KNEW the developers hid something here!'],
    ]},
    objects: [
      { type: 'painting', art: 'mountain', x: 2, y: 2, w: 1, h: 1, talk: [
        '"Mount Grimtop at Sunset." The paint is still a little wet.',
      ]},
      { type: 'painting', art: 'partners', x: 5, y: 2, w: 1, h: 1, talk: [
        '"The Partners." A TV-headed host shaking hands with a puppet in a top hat.',
        ['Le Spam', 'Partner... that\'s US. How does the painter know about us?'],
        ['Annet', 'Fame, darling. It finds you everywhere.'],
      ]},
      { type: 'painting', art: 'jester', x: 8, y: 2, w: 1, h: 1, talk: [
        '"The One Who Knows." A jester staring out of the painting.',
        'Not at the party. At YOU.',
        ['Wingding Jester', '...Hee hee. Hello again.'],
      ]},
      { type: 'painting', art: 'shadow', x: 11, y: 2, w: 1, h: 1, talk: [
        '"The One Who Watches." A black canvas with two white eyes.',
        'It looks exactly like the shadowy figure from before...',
      ]},
      { type: 'painting', art: 'covered', x: 13, y: 2, w: 1, h: 1, talk: [
        'This painting is covered with a cloth. A tag says: "DO NOT LOOK. -K"',
        'You decide not to look. For now.',
      ]},
      // The easel: step inside the painting!
      { type: 'npc', sprite: 'easel', x: 3, y: 6, teleport: { ifFlag: 'enterPainting', to: 'treeroom', toX: 6, toY: 8, dir: 'up' },
        talk: [
          'An easel with an unfinished painting of a lonely grey tree.',
          'The paint looks... deep. Like you could step right into it.',
          ['Le Spam', 'Partner, I am NOT climbing into a painting. The hat won\'t fit.'],
          ['Annet', 'And my antennas would smudge it, darling.'],
          ['Wingding Jester', 'Then it\'s a job for SUPPORT! I\'ll go! Hee hee!'],
          { text: 'Send Wingding Jester into the painting?', choices: { 'Go in': [], 'Not now': [] }, flags: { 'Go in': 'enterPainting' } },
        ],
      },
      { type: 'npc', sprite: 'brushwick', x: 10, y: 6, givesItem: 'rainbowpudding',
        talk: [
          ['Brushwick', 'Oh! Visitors! Nobody ever finds my little studio. The smoke keeps it secret.'],
          ['Brushwick', 'I paint what I see in my dreams. Lately I keep dreaming about three strangers falling from the sky...'],
          ['Brushwick', 'Here, take this. Painters need snacks. So do heroes.'],
          '(You got a Rainbow Pudding! It heals 40 HP.)',
        ],
        talkAgain: [['Brushwick', 'Don\'t touch the covered one. Even I don\'t remember painting it.']],
      },
    ],
  },

  // ----------------------------------------------------------
  // Inside the painting: a tree, and a robot behind it.
  treeroom: {
    name: 'Inside the Painting',
    theme: 'paper',
    soloHero: 'jester',     // only Wingding Jester fits inside
    darkness: 0,
    tiles: [
      '##############',
      '##############',
      '#pppppppppppp#',
      '#pppppppppppp#',
      '#pppppppppppp#',
      '#pppppppppppp#',
      '#pppppppppppp#',
      '#pppppppppppp#',
      '#pppppppppppp#',
      '######pp######',
      '######pp######',
    ],
    exits: [
      { x: 6, y: 10, w: 2, h: 1, to: 'gallery', toX: 3, toY: 7, dir: 'down' },
    ],
    enterEvent: { flag: 'sawTreeRoom', lines: [
      'Wingding Jester tumbles into the painting alone. Everything here looks like it was drawn with a pencil.',
      ['Wingding Jester', 'Hello? Partners? ...Just me, then. Hee hee. Solo episode!'],
      'There is nothing here but one grey tree.',
    ]},
    objects: [
      // The tree. Someone (or something) is hiding behind it...
      { type: 'tree', x: 6, y: 4, w: 2, h: 2,
        states: [
          // VILLAIN ROUTE: the hidden voice gives an EGG instead of a ball
          { if: 'villain', unless: ['gotEgg', 'gotBall'], setsFlag: 'gotEgg', talk: [
            'As you reach the tree, something behind it goes very still.',
            ['? ? ?', 'BEEP. SCANNING... SCANNING...'],
            ['? ? ?', '...YOU. I KNOW WHAT YOU DID OUT THERE.'],
            ['? ? ?', 'NO PAINT BALL FOR YOU. TAKE THIS... EGG.'],
            'An egg rolls out from behind the tree. It is warm.',
            ['Wingding Jester', 'An EGG? Who\'s there?! What does it DO?! This was NOT in the script!'],
            ['? ? ?', '...'],
          ]},
          { unless: ['gotBall', 'gotEgg'], setsFlag: 'gotBall', talk: [
            'As you reach the tree, something behind it goes BEEP.',
            ['? ? ?', 'BEEP BOOP. DO NOT COME AROUND THE TREE. I DO NOT LIKE TO BE SEEN.'],
            ['Wingding Jester', 'Ooh, a secret character! Who are you?'],
            ['? ? ?', 'I AM... THE ONE WHO BUILT THE LOCK.'],
            ['? ? ?', 'THE BIG LOCK. THE ONE THAT KEEPS EVERYONE UNDER THE GROUND.'],
            ['? ? ?', '...FORGET I SAID THAT. BEEP.'],
            ['? ? ?', 'THIS TREE HAS NO COLOUR. IT MAKES ME SAD. TAKE THIS PAINT BALL. THROW IT AT THE TREE.'],
            'A paint ball rolls out from behind the tree. (You got the PAINT BALL! It is full of every colour at once.)',
          ]},
          { if: 'treePainted', talk: [
            'The tree is bursting with colour. Even the paper around it looks happier.',
            ['? ? ?', 'THANK YOU. DO NOT TELL ANYONE I AM HERE. ESPECIALLY NOT THE KING.'],
          ]},
          { if: 'eggInTree', talk: ['The egg sits quietly in the branches.', 'Did it just... wobble?', ['? ? ?', '...NOW WE WAIT.']] },
          { if: 'gotBall', talk: [
            'A bare, grey tree.',
            { text: 'Throw the paint ball at it?', choices: {
              'Throw it': [
                'SPLAT! Colour explodes all over the tree!',
                'Leaves burst out. Fruit pops up in every colour.',
                ['Wingding Jester', 'Now THAT is what I call a plot twist! Ha ha!'],
                'A golden leaf floats down into your hands. (You got a Golden Leaf! It heals 50 HP.)',
              ],
              'Not yet': [],
            }, flags: { 'Throw it': 'treePainted' } },
          ], givesItem: 'goldenleaf', givesItemIf: 'treePainted' },
          { if: 'gotEgg', talk: [
            'A bare, grey tree.',
            { text: 'Put the egg in the branches?', choices: {
              'Put it there': ['You carefully place the egg in the tree.', 'Nothing happens. For now.'],
              'Not yet': [],
            }, flags: { 'Put it there': 'eggInTree' } },
          ]},
        ],
      },
    ],
  },

  // ----------------------------------------------------------
  castle: {
    name: 'Castle Gates',
    theme: 'castle',
    darkness: 0.45,
    tiles: [
      '####################',
      '####################',
      '#########DD#########',
      '#########DD#########',
      '##sssssssccsssssss##',
      '##sLsssssccssssLss##',
      'sssssssssccsssssss##',
      'ssssssssccccssssss##',
      'sssssssssccsssssss##',
      '##sLsssssccssssLss##',
      '##sssssssccsssssss##',
      '####################',
    ],
    exits: [
      { x: 0, y: 6, w: 1, h: 3, to: 'scorch', toX: 33, toY: 8, dir: 'left' },
      { x: 9, y: 4, w: 2, h: 1, to: 'castlehall', toX: 11, toY: 8, dir: 'up' },   // through the big doors
    ],
    enterEvent: { flag: 'sawCastle', lines: [
      'A huge stone castle towers over you. This is where the King lives.',
      ['Annet', 'Darling, look at those towers. What a SET for the show.'],
      ['Le Spam', 'And that\'s the only way back up to the surface, right? Through there?'],
      ['Wingding Jester', 'The final dungeon! Well... not final. There\'s more DLC. Probably.'],
    ]},
    objects: [],
  },

  // ----------------------------------------------------------
  castlehall: {
    name: 'Great Hall',
    theme: 'castle',
    darkness: 0.4,
    tiles: [
      '#####################ss#',
      '###########DD########ss#',
      '###########DD########ss#',
      '##sssssssssccsssssssss##',
      '##sLsssssssccssssssLss##',
      '##sssssssssccsssssssss##',
      '##sssssssssccsssssssss##',
      '##sLsssssssccssssssLss##',
      '##sssssssssccsssssssss##',
      '##sssssssssccsssssssss##',
      '###########cc###########',
      '###########cc###########',
    ],
    exits: [
      { x: 11, y: 11, w: 2, h: 1, to: 'castle', toX: 9, toY: 6, dir: 'down' },
      { x: 21, y: 0, w: 2, h: 1, to: '@secret', path: 'castle', dir: 'up' },   // a narrow passage (secret!)
      { x: 11, y: 3, w: 2, h: 1, to: 'throne', toX: 7, toY: 11, dir: 'up' },     // the throne room doors
    ],
    objects: [
      { type: 'sign', x: 9, y: 3, talk: ['"THRONE ROOM OF HIS CRUSTY MAJESTY, THE BREAD KING."', '"No crumbs. No exceptions."'] },
    ],
  },

  // ----------------------------------------------------------
  // Castle corridors. Every exit leads back here unless you go the right way.
  castlemaze: {
    name: 'Winding Corridors',
    theme: 'castle',
    darkness: 0.6,
    tiles: [
      '#########ss#########',
      '#########ss#########',
      '###ssssssssssssss###',
      '##sssLssssssssLsss##',
      '##ssssssssssssssss##',
      'ssssssssssssssssssss',
      'ssssssssssssssssssss',
      '##ssssssssssssssss##',
      '##sssLssssssssLsss##',
      '###ssssssssssssss###',
      '#########ss#########',
      '#########ss#########',
    ],
    exits: [
      { x: 9,  y: 0,  w: 2, h: 1, to: '@secret', path: 'castle', dir: 'up' },
      { x: 0,  y: 5,  w: 1, h: 2, to: '@secret', path: 'castle', dir: 'left' },
      { x: 19, y: 5,  w: 1, h: 2, to: '@secret', path: 'castle', dir: 'right' },
      { x: 9,  y: 11, w: 2, h: 1, to: '@secret', path: 'castle', dir: 'down' },
    ],
    objects: [
      { type: 'sign', x: 12, y: 4, talk: [
        'A note pinned to the wall:',
        '"Up from the hall, then right three times you crawl. Up once more, then left, to meet the copies of you all."',
      ]},
    ],
  },

  // ----------------------------------------------------------
  // The SECRET BOSS: the Royal Replacements.
  mirrorroom: {
    name: '???',
    theme: 'castle',
    darkness: 0.55,
    tiles: [
      '##############',
      '##############',
      '##############',
      '##cccccccccc##',
      '##cccccccccc##',
      '##cccccccccc##',
      '##cccccccccc##',
      '##cccccccccc##',
      '##cccccccccc##',
      '######cc######',
      '######cc######',
    ],
    exits: [
      { x: 6, y: 10, w: 2, h: 1, to: 'castlehall', toX: 21, toY: 4, dir: 'down' },
    ],
    objects: [
      { type: 'mirror', hero: 'annet',  x: 5, y: 4, hideIf: 'mirrorDone' },
      { type: 'mirror', hero: 'lespam', x: 7, y: 4, hideIf: 'mirrorDone' },
      { type: 'mirror', hero: 'jester', x: 9, y: 4, hideIf: 'mirrorDone' },
    ],
    triggers: [
      { x: 2, y: 6, w: 10, h: 1, flag: 'mirrorDone', battle: 'mirrorcrew', lines: [
        'Three figures stand in the dark. They look... very familiar.',
        ['Annet', 'Is that... ME? Darling, my screen is NOT that dusty.'],
        ['Royal Replacements', 'We are the ROYAL REPLACEMENTS. Made by the BREAD KING himself.'],
        ['Royal Replacements', 'Static Annet. Le Sham. Wrongding Jester. Better than you in every way. Crustier. LOYAL.'],
        ['Le Spam', 'Le SHAM?! That is trademark infringement, pal!'],
        ['Wingding Jester', 'A secret boss! And it\'s US! The writers are running out of ideas! Hee hee!'],
        ['Royal Replacements', 'Prepare to be... REPLACED!'],
      ]},
    ],
  },

  // ----------------------------------------------------------
  throne: {
    name: 'Throne Room',
    theme: 'castle',
    darkness: 0.35,
    tiles: [
      '################',
      '################',
      '#######cc#######',
      '##ssssccccssss##',
      '##sLssccccssLs##',
      '##sssssccsssss##',
      '##sssssccsssss##',
      '##sLsssccsssLs##',
      '##sssssccsssss##',
      '##sssssccsssss##',
      '##sssssccsssss##',
      '##sssssccsssss##',
      '#######cc#######',
      '#######cc#######',
    ],
    exits: [
      { x: 7, y: 13, w: 2, h: 1, to: 'castlehall', toX: 11, toY: 5, dir: 'down' },
      { x: 7, y: 2, w: 2, h: 1, to: 'frostfold', toX: 14, toY: 13, dir: 'up' },
    ],
    objects: [
      // The door behind the throne. It opens once the Bread King is beaten or spared.
      { type: 'gate', look: 'door', x: 7, y: 2, w: 2, h: 1, hideIf: 'breadDone', talk: [
        'A big wooden door behind the throne. It is locked, and it is VERY cold to touch.',
      ]},
      { type: 'npc', sprite: 'breadking', x: 7, y: 4, battle: 'breadking', hideIf: 'breadDone',
        talk: [['The Bread King', 'You DARE approach the throne of the BREAD KING?!']] },
    ],
    triggers: [
      { x: 2, y: 8, w: 12, h: 1, flag: 'breadDone', battle: 'breadking', lines: [
        'On the throne sits... a giant loaf of bread. Wearing a crown.',
        ['The Bread King', 'SO. The surface dwellers who broke my cooler, crossed my bridge and toasted my... wait, no. Not toasted. Do NOT say toasted.'],
        ['Le Spam', 'Partner... he\'s a LOAF.'],
        ['Annet', 'A loaf with a crown, darling. Show some respect.'],
        ['Wingding Jester', 'Hee hee... I have a VERY special move for a loaf like you...'],
        ['The Bread King', 'GUARDS! ...Fine. I\'ll do it MYSELF!'],
      ]},
    ],
    tileText: {},
  },
  // ----------------------------------------------------------
  // FROSTFOLD: the snow town behind the Bread King's throne.
  // On the normal route everyone thinks you are heroes.
  // On the VILLAIN ROUTE everyone has run away (showIf / hideIf 'villain').
  frostfold: {
    name: 'Frostfold',
    theme: 'snow',
    snow: true,            // snowflakes fall here
    darkness: 0.2,
    tiles: [
      '##############kk##############',
      '#TTTTTTTTT.........TTTTTTTTTT#',
      '#T..RRRRR...RRRRRRR...RRRRR.T#',
      '#T..RRRRR...RRRRRRR...RRRRR.T#',
      '#T..HWDWH...HWWDWWH...HWDWH.T#',
      '#T..........................T#',
      '#T..L........iiii........L..T#',
      '#T..........iiiiii..........T#',
      '#T..........iiiiii....T.....T#',
      '#T...T.......iiii...........T#',
      '#T..L....................L..T#',
      '#T..........................T#',
      '#TTTTTTTTTTTT....TTTTTTTTTTTT#',
      '#############....#############',
      '#############....#############',
    ],
    exits: [
      { x: 13, y: 14, w: 4, h: 1, to: 'throne', toX: 7, toY: 3, dir: 'down' },
      { x: 14, y: 0, w: 2, h: 1, to: 'glimmerfalls', toX: 12, toY: 12, dir: 'up' },
    ],
    objects: [
      { type: 'save', x: 8, y: 8 },

      // The SECRET TURQUOISE TREE. Shake it to open the metal door behind the middle house.
      { type: 'npc', sprite: 'turqtree', x: 3, y: 12,
        states: [
          { if: 'metalDoorOpen', talk: ['The turquoise tree hums happily. Its leaves jingle like tiny bells.'] },
          { setsFlag: 'metalDoorOpen', talk: [
            'Wait... this tree is TURQUOISE. And it is glowing a little.',
            'You give it a good shake. *jingle jingle*',
            'Somewhere behind the houses, you hear a heavy metal door slide open. KSSSHHHK.',
            ['Wingding Jester', 'A secret tree! It was hiding in plain sight! Just like ME! Hee hee!'],
          ]},
        ],
      },
      // The METAL DOOR in the cliff behind the middle house. Leads to Glimmerfalls.
      { type: 'gate', look: 'metal', x: 14, y: 0, w: 2, h: 1, hideIf: 'metalDoorOpen', talk: [
        'A smooth metal door in the cliff. No handle. No keyhole.',
        'There is a tiny picture of a TURQUOISE TREE scratched into it.',
      ]},

      // The BUNKER KEY, just lying in the snow behind the middle house (the shop).
      { type: 'npc', sprite: 'bunkerkey', x: 17, y: 1, hideIf: 'bunkerKey', setsFlag: 'bunkerKey', talk: [
        'Half buried in the snow behind the house, something is glinting...',
        'A heavy steel key with a little padlock on it. (You got the BUNKER KEY!)',
        ['Le Spam', 'Partner, I think I know a red door that this goes with.'],
      ]},

      // The house with the RED DOOR. It needs a secret code! (Harrison: change 'code' to change it.)
      { type: 'reddoor', x: 24, y: 4, code: '202626v', codeFlag: 'redDoorOpen',
        talk: ['This house has a bright RED door. There is a keypad next to the handle.'],
        rightLines: ['*BEEP BEEP BOOP*', 'The red door clicks open...', ['Wingding Jester', 'Hee hee! A secret code! Only someone who read the source code would know that one!']],
        teleport: { to: 'redroom', toX: 7, toY: 8, dir: 'up' } },
      { type: 'sign', x: 13, y: 5, talk: ['"FROSTFOLD SUPPLY - Food and Armour. Heroes welcome!"'], villainTalk: ['"FROSTFOLD SUPPLY - Food and Armour."', 'Someone has scratched out "Heroes welcome!"'] },

      // ---- Normal route: the town is full of fans ----
      { type: 'npc', sprite: 'snowman', x: 15, y: 5, shop: 'frostfold', hideIf: 'villain',
        talk: [['Mr. Flurry', 'Well, if it isn\'t the HEROES! The ones who stood up to the Bread King!'], ['Mr. Flurry', 'Take a look, take a look! Food to warm your belly, armour to keep out the cold.']],
        talkAgain: [['Mr. Flurry', 'Back again? Wonderful! My favourite customers!']],
        byLeader: {
          lespam: [['Le Spam', 'Say, pal. Ever thought about selling SHOES? Snowmen walk a lot, right?'], ['Mr. Flurry', '...I don\'t have feet, sir.'], ['Le Spam', 'Then you\'re missing a HUGE market!'], ['Mr. Flurry', 'Ha! Anyway, here\'s my stock.']],
        },
      },
      { type: 'npc', sprite: 'penguin', x: 9, y: 6, hideIf: 'villain',
        talk: [['Elder Waddle', 'So you are the ones. The ones who got past the Bread King without anyone getting hurt.'], ['Elder Waddle', 'Frostfold has waited a long time for heroes. Rest here. Buy something warm.'], ['Elder Waddle', 'But be careful. The cold here comes from the north... where the LOCK is.']],
        talkAgain: [['Elder Waddle', 'Heroes. Real heroes. I never thought I\'d see the day.']],
      },
      { type: 'npc', sprite: 'bunny', x: 20, y: 9, hideIf: 'villain',
        talk: [['Hopscotch', 'WHOA! It\'s THEM! Mom! MOM! The HEROES are here!!'], ['Hopscotch', 'Can I have your autographs? Can I? Can I? Can I?']],
        talkAgain: [['Hopscotch', 'When I grow up I\'m gonna be a hero too! I\'m practising my brave face. Grrr!']],
        byLeader: {
          annet: [['Hopscotch', 'You\'re the TV lady! You\'re on TV and you ARE a TV!'], ['Annet', 'Darling, I\'m the WHOLE channel.'], ['Hopscotch', 'BEST. DAY. EVER.']],
          jester: [['Hopscotch', 'You\'re funny looking! I like your hat!'], ['Wingding Jester', 'Thank you, little NPC! Your dialogue is very well written! Hee hee!'], ['Hopscotch', '...What\'s an NPC?']],
        },
      },
      { type: 'npc', sprite: 'penguin', x: 24, y: 7, hideIf: 'villain',
        talk: [['Townsfolk', 'Three cheers for the heroes! Hip hip... HOORAY!'], ['Townsfolk', 'We\'re having a party for you later. There will be snow cones!']],
        talkAgain: [['Townsfolk', 'Heroes! HEROES! Sorry, I\'m just very excited.']],
      },

      // ---- VILLAIN ROUTE: nobody is here ----
      { type: 'sign', x: 15, y: 5, showIf: 'villain', talk: [
        'The shop is dark. A note is stuck to the door.',
        '"CLOSED. We heard what you did. We have all gone somewhere safe. Do not follow us."',
        ['Wingding Jester', '...Where did everyone GO? This town was supposed to have NPCs. I saw them in the files.'],
        ['Wingding Jester', 'Partners? Why are you so quiet?'],
      ]},
    ],
    triggers: [
      { x: 2, y: 11, w: 26, h: 1, flag: 'frostfoldHello', unless: 'villain', lines: [
        'As you step into the snowy town, everyone stops and stares...',
        ['Townsfolk', 'It\'s THEM! The heroes who stood up to the Bread King!'],
        ['Hopscotch', 'HEROES! HEROES!! HEROOOOES!!!'],
        ['Annet', 'Oh darling, a live studio audience! Wave, everyone, WAVE!'],
        ['Le Spam', 'Partner... these are all POTENTIAL CUSTOMERS.'],
        ['Wingding Jester', 'A cheering crowd! The game wants us to feel good! Hee hee!'],
      ]},
      { x: 2, y: 11, w: 26, h: 1, flag: 'frostfoldEmpty', if: 'villain', lines: [
        'Frostfold is silent.',
        'Every window is dark. Every door is shut.',
        'There are footprints in the snow. They all lead away from you.',
        ['Wingding Jester', 'H-hello? Anybody? ...Where is everybody?'],
        ['Wingding Jester', 'It\'s like they were all... deleted. But I didn\'t see anybody press the button.'],
        'Nobody answers.',
      ]},
    ],
    tileText: {
      'D': ['The door is locked. The house is warm and smells of cocoa.'],
      'T': ['A pine tree covered in snow. A tiny bird is sleeping in it.'],
      'i': ['Frozen solid. You can see your reflection. Looking good.'],
    },
    villainTileText: {
      'D': ['The door is locked. Nobody is inside. The fire has gone out.'],
    },
  },
  // ----------------------------------------------------------
  // THE RED ROOM: behind the red door in Frostfold. Code: 202626v
  redroom: {
    name: '? ? ?',
    theme: 'snow',
    indoor: true,
    darkness: 0.4,
    tiles: [
      '################',
      '##==############',
      '##=====L====L=##',
      '##============##',
      '##============##',
      '##============##',
      '##============##',
      '##============##',
      '##============##',
      '#######==#######',
    ],
    exits: [
      { x: 7, y: 9, w: 2, h: 1, to: 'frostfold', toX: 24, toY: 5, dir: 'down' },
      { x: 2, y: 1, w: 2, h: 1, to: 'bunker', toX: 6, toY: 9, dir: 'up' },
    ],
    objects: [
      // The BUNKER door. The key is lying behind the middle house in Frostfold.
      { type: 'gate', look: 'vault', x: 2, y: 1, w: 2, h: 1, hideIf: 'bunkerOpen',
        states: [
          { if: 'bunkerKey', setsFlag: 'bunkerOpen', talk: [
            'You put the BUNKER KEY in the steel door. You turn the big wheel...',
            'CLUNK. CLUNK. KA-CHUNK. The bunker door swings open. Cold air rushes out.',
            ['Le Spam', 'Partner... whatever is in there has been locked up a LONG time.'],
          ]},
          { talk: [
            'Behind the base, there is a heavy steel door in the wall. A BUNKER.',
            'It has a keyhole shaped like a padlock. You need a special key.',
            ['Wingding Jester', 'Psst. Keys like to hide BEHIND things. Like houses. Middle ones. I read it in the code! Hee hee.'],
          ]},
        ],
      },
      { type: 'npc', sprite: 'blueprint', x: 5, y: 3, talk: [
        'A big blue drawing pinned to a board. It shows a GIANT PADLOCK... as big as a mountain.',
        'Across the top, someone has written: "THE LOCK - VERSION 2.0. NOBODY GETS OUT."',
        ['Annet', '...Darling, I don\'t like this episode.'],
      ]},
      { type: 'sign', x: 10, y: 3, talk: [
        'A note in very neat handwriting:',
        '"If you are reading this, you found my code. Clever."',
        '"The Bread King thinks HE runs the underground. He just eats breakfast."',
        '"I am building something new. When it is finished, the lock will never open again."',
        '"- ? ? ?"',
        ['Wingding Jester', 'Same handwriting as the voice behind the tree! I KNEW it! I knew it in the CODE!'],
      ]},
      { type: 'npc', sprite: 'chest', x: 11, y: 6, givesItem: 'secretsundae', talk: [
        'A frosty chest. Inside is a single bowl of ice cream, perfectly frozen.',
        '(You got the Secret Sundae! It heals 99 HP.)',
      ], talkAgain: ['The chest is empty. It is still very cold.'] },
    ],
    tileText: {},
  },
  // ----------------------------------------------------------
  // THE BUNKER: behind the red room. Another secret boss lives here!
  bunker: {
    name: 'The Bunker',
    theme: 'castle',
    darkness: 0.55,
    tiles: [
      '##############',
      '##############',
      '##kkkkkkkkkk##',
      '##kLkkkkkkLk##',
      '##kkkkkkkkkk##',
      '##kkkkkkkkkk##',
      '##kkkkkkkkkk##',
      '#####kkkk#####',
      '#####kkkk#####',
      '#####kkkk#####',
      '#####kkkk#####',
    ],
    exits: [
      { x: 5, y: 10, w: 4, h: 1, to: 'redroom', toX: 2, toY: 2, dir: 'down' },
    ],
    objects: [
      { type: 'npc', sprite: 'mics', x: 6, y: 3, battle: 'mics', hideIf: 'micsDone',
        talk: [['The Mic Check', 'Is this thing on? ...INTRUDERS!']] },
    ],
    triggers: [
      { x: 2, y: 6, w: 10, h: 1, flag: 'micsDone', battle: 'mics', lines: [
        'In the dark, three lights switch on. ON AIR.',
        'A microphone turns to look at you. It is short...',
        ['Mini Mic', 'Who let YOU in here?! This is a PRIVATE studio!'],
        '*POOF* Now it is TALL.',
        ['Big Boom', 'TESTING. TESTING. INTRUDERS. DETECTED.'],
        '*POOF* Now it is... a cat?',
        ['Meowcrophone', 'Meow. (Translation: you are about to get pounced.)'],
        ['Annet', 'Microphones! Darling, I was BORN for this.'],
        ['Wingding Jester', 'A secret boss behind a secret boss behind a secret door! The developers LOVE secrets!'],
        ['The Mic Check', 'I AM... THE MIC CHECK! ONE, TWO, THREE... SWAP!'],
      ]},
    ],
    tileText: {},
  },
  // ----------------------------------------------------------
  // GLIMMERFALLS: behind the metal door in Frostfold. Opened by the secret turquoise tree.
  glimmerfalls: {
    name: 'Glimmerfalls',
    theme: 'falls',
    darkness: 0.45,
    tiles: [
      '##########################',
      '##########################',
      '#####wwwwww######wwww#####',
      '#####wwwwww###..#wwww#####',
      '##...yyyyyy......yyyy...##',
      '##.f.~~~~~~..f...~~~~.f.##',
      '##...~~~~~~......~~~~...##',
      '##~~~~~~~~~~====~~~~~~~~##',
      '##~~~~~~~~~~====~~~~~~~~##',
      '##..f.......,,.......f..##',
      '##.........,,,,...........',
      '##..........,,............',
      '###########....###########',
      '###########....###########',
    ],
    exits: [
      { x: 11, y: 13, w: 4, h: 1, to: 'frostfold', toX: 14, toY: 1, dir: 'down' },
      { x: 5, y: 4, w: 6, h: 1, to: 'fishhouse', toX: 6, toY: 8, dir: 'up' },   // walk into the LEFT waterfall!
      { x: 17, y: 4, w: 4, h: 1, to: 'spamcave', toX: 7, toY: 8, dir: 'up' },   // and the RIGHT one!
      { x: 14, y: 3, w: 2, h: 1, to: 'rapids', toX: 2, toY: 6, dir: 'right' },   // the door behind the sign
      { x: 25, y: 10, w: 1, h: 2, to: 'titancastle', toX: 1, toY: 12, dir: 'right' },   // Nerida's cave, open after the rumble
    ],
    objects: [
      { type: 'save', x: 7, y: 10 },
      // The door behind the sign. It opens after the Nerida fight.
      { type: 'gate', look: 'rock', x: 14, y: 3, w: 2, h: 1, hideIf: 'neridaDone', talk: ['Behind the sign there is a rock with a door shape carved in it. It will not budge.'] },
      // The bottom-right wall. It slides open after Le Spam's transformation, and Nerida comes out!
      { type: 'gate', look: 'rock', x: 24, y: 10, w: 1, h: 2, hideIf: 'neridaWallOpen', talk: ['A smooth blue rock wall. You can hear water rushing behind it.'] },
      { type: 'gate', look: 'rock', x: 24, y: 10, w: 1, h: 2, showIf: 'neridaDone', hideIf: 'titanOpen', talk: ['The rock wall is shut tight again. Somewhere behind it, Nerida is listening.'] },
      { type: 'npc', sprite: 'nerida', x: 23, y: 10, showIf: 'neridaWallOpen', hideIf: 'neridaDone', battle: 'nerida',
        talk: [['Nerida', 'Leave Glimmerfalls, strangers. NOW.']] },
      { type: 'sign', x: 14, y: 4, talk: [
        '"GLIMMERFALLS. The water here has been falling for a thousand years."',
        '"It has never once landed on time."',
        ['Wingding Jester', 'Ooh, a brand new area! I can hear the developers typing it RIGHT NOW!'],
      ]},
    ],
    triggers: [
      // After Le Spam transforms: the bottom-right wall opens and Coralie's big sister comes out
      { x: 2, y: 9, w: 22, h: 3, flag: 'neridaDone', if: 'grandForm', openFirst: 'neridaWallOpen', battle: 'nerida', lines: [
        'RUMBLE RUMBLE RUMBLE. The bottom-right wall slides open!',
        'A tall fish woman steps out, holding a golden trident. She wears a crown made of coral.',
        ['Wingding Jester', 'NERIDA! Sis-in-law! It\'s me! Wingy! Coralie\'s husband!'],
        ['Nerida', '...I have never seen you before in my life, clown.'],
        ['Wingding Jester', 'W-what? But... I was at your birthday. I sang the song BACKWARDS...'],
        ['Nerida', 'I am NERIDA, guardian of Glimmerfalls. And you three are TRESPASSING.'],
        ['Spam Email NEW', 'Partner, I don\'t think she\'s buying.'],
      ]},
      // After the TRUE STAR rumble, Nerida's cave is open again
      { x: 2, y: 9, w: 22, h: 3, flag: 'sawTitanCave', if: 'titanOpen', lines: [
        'Nerida\'s cave in the bottom-right wall is wide open now. Cold wind blows out of it.',
        ['Wingding Jester', 'That rumble came from in THERE. And it\'s a BIG one. Like... TITAN big.'],
      ]},
      // When you come back up after Nerida, the door behind the sign is open
      { x: 2, y: 4, w: 22, h: 3, flag: 'sawSignDoor', if: 'neridaDone', lines: [
        'Behind the sign, the rock has slid away. A doorway! You can hear rushing rapids beyond it.',
        ['Wingding Jester', 'Ooh! The waterfall ADVENTURE! I know this place! I used to swim here with Coralie!'],
      ]},
      { x: 2, y: 10, w: 22, h: 1, flag: 'sawFalls', lines: [
        'The roar of water fills the cave. Huge waterfalls pour down from the dark.',
        'Tiny blue flowers glow along the edges of the river.',
        ['Annet', 'Oh darling... the LIGHTING in here. We have to film an episode here.'],
        ['Le Spam', 'Partner, I could sell bottled waterfall water. "Glimmer Water". Five G a bottle.'],
      ]},
    ],
    tileText: {
      'w': ['A huge waterfall. The spray is freezing cold and it sparkles like stars.'],
      'y': ['The bottom of the waterfall looks... thinner here. Like you could walk right through it.'],
      '~': ['The river rushes past. Something shiny is glinting at the bottom...'],
      'f': ['A glowing blue flower. When you get close, it whispers: "...hello?"'],
    },
  },
  // ----------------------------------------------------------
  // CORALIE'S HOUSE: hidden behind the left waterfall in Glimmerfalls.
  // Coralie is a fish girl... and Wingding Jester's WIFE!
  fishhouse: {
    name: 'Behind the Waterfall',
    theme: 'falls',
    darkness: 0.3,
    tiles: [
      '##############',
      '##############',
      '##==========##',
      '##=f======f=##',
      '##====cc====##',
      '##===cccc===##',
      '##====cc====##',
      '##==========##',
      '######==######',
      '######==######',
    ],
    exits: [
      { x: 6, y: 9, w: 2, h: 1, to: 'glimmerfalls', toX: 11, toY: 4, dir: 'right' },
    ],
    objects: [
      { type: 'painting', art: 'wedding', x: 4, y: 1, w: 1, h: 1, talk: [
        'A wedding photo. A fish girl in a white veil... and Wingding Jester, grinning from ear to ear.',
        'Someone has written on it: "Coralie + Wingy. Forever and ever (and every save file)."',
      ]},
      { type: 'npc', sprite: 'fishgirl', x: 7, y: 3,
        states: [
          // VILLAIN ROUTE: she is scared
          { if: 'villain', talk: [
            ['Coralie', 'W-Wingy? Is that you? Who are these two with you?'],
            ['Coralie', 'Everyone in Frostfold ran away. They said someone was... hurting people. Taking EXP.'],
            ['Wingding Jester', 'C-Coralie... I don\'t know what\'s happening. They don\'t listen to me anymore.'],
            ['Coralie', '...Please. Just go. And bring my husband back when he is himself again.'],
          ]},
          // first visit
          { unless: 'metCoralie', setsFlag: 'metCoralie', givesItem: 'coralcake', talk: [
            'A fish girl with shiny turquoise scales and a seashell hairclip spins around.',
            ['Coralie', 'WINGY!!! You\'re HOME!'],
            ['Wingding Jester', 'CORALIE! My darling! My dearest! My little guppy! I TOLD you I\'d find my way back!'],
            ['Annet', 'Darling... you have a WIFE?!'],
            ['Wingding Jester', 'I\'ve told you a HUNDRED times! You always skip my dialogue! Hee hee!'],
            ['Coralie', 'We got married long before all this. He always says the world is a game. I just smile and nod.'],
            ['Le Spam', 'Partner, a romance storyline! The ratings are gonna go through the ROOF!'],
            ['Coralie', 'You two must be his business partners. Thank you for looking after him. He gets... excited.'],
            ['Coralie', 'Here, take some of my Coral Cake for the road. Wingy, you be careful out there!'],
            '(You got a Coral Cake!)',
          ]},
          // talking again
          { talk: [
            ['Coralie', 'Come back soon, Wingy! And wipe your feet, you\'re dripping waterfall everywhere.'],
          ]},
        ],
        byLeader: {},
      },
    ],
    tileText: {
      'f': ['A potted glowing flower. It has a little name tag: "Glubby".'],
    },
  },
  // ----------------------------------------------------------
  // THE PUPPET CAVE: behind the RIGHT waterfall. Le Grand Spam hangs here on his strings.
  spamcave: {
    name: 'Behind the Waterfall',
    theme: 'falls',
    darkness: 0.55,
    tiles: [
      '################',
      '################',
      '##............##',
      '##............##',
      '##..,,....,,..##',
      '##............##',
      '##............##',
      '##............##',
      '#######..#######',
      '#######..#######',
    ],
    exits: [
      { x: 7, y: 9, w: 2, h: 1, to: 'glimmerfalls', toX: 16, toY: 4, dir: 'left' },
    ],
    objects: [
      // The giant puppet body. It disappears once Le Spam climbs inside.
      { type: 'npc', sprite: 'grandspam', x: 7, y: 3, hideIf: 'grandForm',
        talk: ['The giant puppet hangs there, very still. It looks like it is waiting for someone.'] },
      // THE UPGRADE MACHINE: it appears once you come back after Klucky Noodle. It gives Le Spam WIRES...
      { type: 'npc', sprite: 'powerpanel', x: 7, y: 3, showIf: ['grandForm', 'kluckyDone'], setsFlag: 'spamWired',
        states: [{ if: 'spamWired', talk: [
          'The machine is quiet now. A few loose wires twitch on the floor.',
          ['Le Spam', 'D0N\'T W0RRY, PARTNER. I FEEL [[FANTASTIC]]. NEVER BETTER.'],
        ]}],
        talk: [
          'Where the giant puppet used to hang, there is now a big humming machine.',
          'A sign on it says: "UPGRADE STATION. Plug in. Power up. Be your BEST self!"',
          ['Le Spam', '...Partner. An UPGRADE. For ME. More power! More STYLE! More DEALS!'],
          ['Annet', 'Darling, I don\'t like the look of those wires.'],
          ['Le Spam', 'Relax! What\'s the worst that could happen?!'],
          'Le Spam steps onto the machine. Cables snake out of the walls...',
          '* CLICK. CLICK. CLICK. *',
          'Black wires plug into his back. His shoulders. The top of his hat.',
          '* BZZZZZZZZZZT! *',
          ['Le Spam', 'HA HA HA! THE POWER! PARTNER, I CAN FEEL THE [[POWER]]!'],
          'His monocle flickers... and glows red.',
          ['Wingding Jester', '...Uh. Bosses? Those wires look a LOT like strings.'],
          ['Le Spam', 'STRINGS? No no no! These are WIRES! TOTALLY different! I\'M IN CONTROL!'],
          ['Le Spam', '...I think.'],
          ['Annet', '...We are keeping an eye on you, darling.'],
          '(Spam Email NEW became SPAM EMAIL NEW 2.0! HP 850, ATTACK 15, DEFENSE 5!)',
        ] },
    ],
    triggers: [
      { x: 2, y: 6, w: 12, h: 1, flag: 'grandForm', flash: true, lines: [
        'Something HUGE hangs from the ceiling on long white strings.',
        'It is a giant puppet. A top hat. A gold monocle. A black suit and black shorts.',
        ['Le Spam', '...Partner. That\'s ME. The BIG me.'],
        ['Annet', 'Darling, what do you MEAN the big you?'],
        ['Le Spam', 'Before I met you, somebody pulled my strings. Every deal. Every word. I cut them and ran up the mountain.'],
        ['Le Spam', 'I left my big body down here. But you know what? It\'s MY body. Time to take it back.'],
        'Le Spam climbs up the strings... and jumps INSIDE the giant puppet.',
        ['Wingding Jester', 'Ooooh! Transformation sequence! Everybody hold still, the game is loading!'],
        '* KA-CHUNK. WHIRRRRR. *',
        'The puppet glows. Its suit turns PINK and PURPLE. Blue and green WINGS burst out of its back!',
        'The strings fall away. Snip, snip, snip.',
        ['Le Spam', 'HA HA! Partner, LOOK AT ME! I\'m GRAND! I\'m STYLISH! I\'m my OWN BOSS!'],
        ['Le Spam', 'A new body needs a new NAME. From now on, call me... SPAM EMAIL NEW!'],
        ['Annet', '...Darling, those wings are VERY good television. The name needs work.'],
        ['Wingding Jester', 'Spam Email NEW! Click here to claim your prize! Hee hee!'],
        '(Le Spam became SPAM EMAIL NEW! HP 600, ATTACK 11, DEFENSE 3!)',
      ]},
    ],
    tileText: {},
  },
  // ----------------------------------------------------------
  // THE RAPIDS: the waterfall adventure behind the Glimmerfalls sign.
  // Water creatures jump out of the river... and they ALL know Wingding Jester!
  rapids: {
    name: 'Glimmerfalls Rapids',
    theme: 'falls',
    darkness: 0.4,
    tiles: [
      '##############################',
      '##############################',
      '~~~~~~~~~~~~~~~~~~~~~~~~~~~~~#',
      '~~~~~~~~~~~~~~~~~~~~~~~~~~~~~#',
      '~~~~~~~~~~~~~~~~~~~~~~~~~~~~~#',
      '...f.......f.......f.......f..',
      '..............................',
      '..............................',
      '....f.......f........f........',
      '~~~~~~~~~~~~~~~~~~~~~~~~~~~~~#',
      '~~~~~~~~~~~~~~~~~~~~~~~~~~~~~#',
      '##############################',
    ],
    exits: [
      { x: 0, y: 5, w: 1, h: 4, to: 'glimmerfalls', toX: 15, toY: 4, dir: 'down' },
      { x: 29, y: 5, w: 1, h: 4, to: 'castleroad', toX: 1, toY: 10, dir: 'right' },
    ],
    objects: [
      { type: 'save', x: 4, y: 7 },
      { type: 'sign', x: 27, y: 6, talk: [
        '"THE WATERFALL ADVENTURE CONTINUES..."',
        '"Keep going east to reach the little castle. Please swim responsibly."',
      ]},
      // Friends who come to say hi after you spare them
      { type: 'npc', sprite: 'puddlepup', x: 9, y: 5, showIf: 'puddlepup:spared', talk: [['Puddlepup', 'Wingy! Wingy! Throw the stick again! ...You never threw a stick? THROW ONE!']] },
      { type: 'npc', sprite: 'jellybelle', x: 16, y: 8, showIf: 'jellybelle:spared', talk: [['Jellybelle', 'Say hi to Coralie for me, Wingy! And tell her I still have her hairbrush.']] },
      { type: 'npc', sprite: 'shellby', x: 23, y: 5, showIf: 'shellby:spared', talk: [['Old Shellby', 'In my day, jesters had ONE hat point. You young ones and your TWO points...']] },
    ],
    triggers: [
      { x: 7, y: 5, w: 1, h: 4, flag: 'pupDone', battle: 'puddlepup', lines: [
        'SPLOOSH! Something jumps out of the river!',
        ['Puddlepup', 'ARF! ARF! Intruders! ...Wait. WINGY?! Is that WINGY?!'],
        ['Wingding Jester', 'Puddlepup! Who\'s a good boy? Who\'s a GOOD BOY?'],
        ['Puddlepup', 'ME! But it\'s tradition! I have to TEST you first! ARF!'],
      ]},
      { x: 14, y: 5, w: 1, h: 4, flag: 'jellyDone', battle: 'jellybelle', lines: [
        'BLOOP. A pink jellyfish floats up out of the water.',
        ['Jellybelle', 'Ooooh, it\'s Coralie\'s Wingy! And he brought FRIENDS!'],
        ['Jellybelle', 'Sorry sweetie. Rules are rules. Everyone gets a little sting.'],
        ['Annet', 'Does EVERYONE down here know you, darling?'],
        ['Wingding Jester', 'I\'m very popular in the water levels! Hee hee!'],
      ]},
      { x: 21, y: 5, w: 1, h: 4, flag: 'shellbyDone', battle: 'shellby', lines: [
        'The water bubbles. A VERY old turtle slowly... slowly... climbs out.',
        ['Old Shellby', 'Hrmph. Wingding. I remember when you were THIS tall. You were a nuisance then, too.'],
        ['Wingding Jester', 'Grandpa Shellby! You still remember me!'],
        ['Old Shellby', 'Of course I remember. My memory is FINE. Unlike SOME people\'s around here...'],
        ['Old Shellby', 'Now. Let\'s see if you\'ve grown any stronger, boy.'],
      ]},
    ],
    tileText: {
      '~': ['The rapids rush past. You can see little eyes watching you from under the water.'],
      'f': ['A glowing blue flower. It whispers: "...they all know him..."'],
    },
  },
  // ----------------------------------------------------------
  // THE CASTLE ROAD: after the river walk, a small castle rises out of the mist,
  // and a little monster kid comes running at you!
  castleroad: {
    name: 'Misty Castle Road',
    theme: 'falls',
    darkness: 0.25,
    tiles: [
      '##########################',
      '##########################',
      '##.....................f##',
      '##.f....................##',
      '##......................##',
      '##......................##',
      '##.........,,,,.........##',
      '##.f.......,,,,.......f.##',
      '~~~~~~~~...,,,,...~~~~~~##',
      '...........,,,,.........##',
      '...........,,,,.........##',
      '.....f.....,,,,.....f...##',
      '~~~~~~~~~~~~~~~~~~~~~~~~##',
      '##########################',
    ],
    exits: [
      { x: 0, y: 9, w: 1, h: 3, to: 'rapids', toX: 28, toY: 7, dir: 'left' },
    ],
    objects: [
      // The castle only appears after you walk up the road
      { type: 'smallcastle', x: 9, y: 2, w: 8, h: 3, showIf: 'castleAppears',
        states: [
          { if: 'castleOpen', talk: ['You push open the big wooden door.'], goTo: { to: 'tinycastle', toX: 7, toY: 8, dir: 'up' } },
          { if: 'castleKey', setsFlag: 'castleOpen', goTo: { to: 'tinycastle', toX: 7, toY: 8, dir: 'up' }, talk: [
            'You put the GOLD KEY in the big wooden door...',
            '*CLICK!* It fits! The door creaks open.',
            ['Wingding Jester', 'Ooh, a castle with no boss music. That means a SECRET is inside. Trust me.'],
          ]},
        ],
        talk: [
          'A small castle made of blue stone. Its big wooden door is locked.',
          'There is a little gold keyhole. Maybe someone dropped the key nearby?',
        ]},
      // The GOLD KEY, just lying on the floor in the top-left corner
      { type: 'npc', sprite: 'goldkey', x: 2, y: 2, hideIf: 'castleKey', setsFlag: 'castleKey', talk: [
        'Something shiny is lying on the floor in the corner...',
        'A little GOLD KEY! (You got the CASTLE KEY!)',
        ['Annet', 'Somebody\'s going to be locked out tonight, darling.'],
      ]},
      { type: 'save', x: 6, y: 9 },
      // Tiny Tok hangs around after you spare him
      { type: 'npc', sprite: 'monsterkid', x: 15, y: 6, showIf: 'tinytok:spared', talk: [
        ['Tiny Tok', 'When I grow up I\'m gonna be a hero too! Or a jester! Or a TV! I haven\'t decided!'],
        ['Tiny Tok', 'The castle? Nobody\'s allowed in. But I SAW a light in the window once. Spooky!'],
      ]},
    ],
    triggers: [
      { x: 9, y: 6, w: 8, h: 6, flag: 'castleAppears', flash: true, lines: [
        'The mist starts swirling around you...',
        'The ground rumbles!',
        ['Wingding Jester', 'Ooh! Ooh! I know this bit! Something BIG is about to load in!'],
      ]},
      { x: 9, y: 6, w: 8, h: 2, flag: 'kidDone', if: 'castleAppears', battle: 'tinytok',
        runIn: { sprite: 'monsterkid', x: 20, y: 3 }, lines: [
        'Someone comes running out from behind the castle... and trips over their own scarf.',
        ['Tiny Tok', 'OOF! ...I\'m OK! I\'m OK!'],
        ['Tiny Tok', 'WOW! It\'s really YOU! The HEROES! Everyone in Frostfold is talking about you!'],
        ['Tiny Tok', 'And WINGDING JESTER! You\'re my FAVOURITE! You know the world is a game! That\'s SO COOL!'],
        ['Wingding Jester', 'Aww! I have a FAN! Annet, I have a FAN!'],
        ['Annet', 'Don\'t let it go to your hat, darling.'],
        ['Tiny Tok', 'OK OK OK. Heroes have to fight monsters, right? So FIGHT ME! I\'m a monster! A SCARY one! RAWR!'],
      ]},
    ],
    tileText: {
      '~': ['The river is calmer here. A tiny fish waves at you.'],
      'f': ['A glowing blue flower. It whispers: "...a castle where there was no castle..."'],
    },
  },
  // ----------------------------------------------------------
  // INSIDE THE LITTLE CASTLE. There is a keypad in the top-right corner... (code: TVUPGRADE)
  tinycastle: {
    name: 'The Little Castle',
    theme: 'castle',
    indoor: true,
    darkness: 0.35,
    tiles: [
      '################',
      '################',
      '##ssssssssssss##',
      '##sLssccccssLs##',
      '##ssssccccssss##',
      '##ssssccccssss##',
      '##ssssccccssss##',
      '##ssssccccssss##',
      '##ssssccccssss##',
      '#######cc#######',
    ],
    exits: [
      { x: 7, y: 9, w: 2, h: 1, to: 'castleroad', toX: 12, toY: 6, dir: 'down' },
    ],
    objects: [
      { type: 'save', x: 4, y: 7 },
      { type: 'sign', x: 7, y: 3, talk: [
        'A tiny throne. Far too small for anyone to sit on.',
        'Carved on the back: "THE LITTLE CASTLE. NOTHING TO SEE HERE."',
        ['Wingding Jester', 'That is EXACTLY what a secret would say.'],
      ]},
      // The secret keypad, hidden in the corner
      { type: 'keypad', x: 13, y: 2, code: 'TVUPGRADE', codeFlag: 'tvRoomOpen',
        talk: ['In the corner, half hidden behind a curtain, there is a keypad.', 'Next to it someone has drawn a tiny TV with a sparkle on it.'],
        rightLines: ['*BEEP BOOP BEEP*', 'The wall behind the keypad slides away. You hear TV static...', ['Annet', '...Something in there is calling to me, darlings.']],
        teleport: { to: 'tvroom', toX: 7, toY: 8, dir: 'up' } },
    ],
    triggers: [
      // Walking back into the castle hall after the True Star -> RUMBLE! Nerida's cave opens.
      { x: 2, y: 2, w: 12, h: 7, flag: 'titanRumble', if: 'tvUpgrade', openFirst: 'titanOpen', flash: true, lines: [
        '*RUMBLE... RUMBLE... RUMBLE...*',
        'The whole castle shakes! Dust falls from the tiny throne!',
        ['Annet', 'Darlings, that was NOT me. Even at this size.'],
        ['Wingding Jester', 'That came from Glimmerfalls... from Nerida\'s cave! Something just OPENED down there!'],
        ['Le Spam', 'Partner, I know that sound. That\'s the sound of a VERY big door.'],
      ]},
    ],
    tileText: {},
  },
  // ----------------------------------------------------------
  // THE TV ROOM: home of the secret boss, CHANNEL ZERO.
  tvroom: {
    name: '? ? ?',
    theme: 'castle',
    indoor: true,
    darkness: 0.6,
    tiles: [
      '################',
      '################',
      '##kkkkkkkkkkkk##',
      '##kkkkkkkkkkkk##',
      '##kkkkkkkkkkkk##',
      '##kkkkkkkkkkkk##',
      '##kkkkkkkkkkkk##',
      '##kkkkkkkkkkkk##',
      '##kkkkkkkkkkkk##',
      '#######kk#######',
    ],
    exits: [
      { x: 7, y: 9, w: 2, h: 1, to: 'tinycastle', toX: 13, toY: 3, dir: 'down' },
    ],
    objects: [
      { type: 'npc', sprite: 'oldtv', x: 7, y: 3, hideIf: 'tvDone', battle: 'oldtv', doneFlag: 'tvDone',
        talk: [['Channel Zero', 'YOU ARE WATCHING CHANNEL ZERO. DO NOT CHANGE THE CHANNEL.']] },
    ],
    triggers: [
      { x: 2, y: 5, w: 12, h: 1, flag: 'tvDone', battle: 'oldtv', lines: [
        'The room is full of old TVs. All of them are showing static.',
        'Then, one by one, they all switch to the SAME picture... of Annet.',
        ['Channel Zero', 'A NEW TV. A SHINY TV. IN MY STUDIO.'],
        ['Annet', 'Excuse me, darling, I am NOT new. I have been on air for YEARS.'],
        ['Channel Zero', 'I WAS THE FIRST TV IN THE WHOLE UNDERGROUND. NOBODY WATCHES ME ANY MORE.'],
        ['Channel Zero', 'YOU WANT AN UPGRADE? THEN STAY TUNED... AND SURVIVE.'],
      ]},
    ],
    tileText: {},
  },
  // ----------------------------------------------------------
  // THE TITAN CASTLE: behind Nerida's cave. Everything in here is GIANT.
  titancastle: {
    name: 'Titan Castle',
    theme: 'castle',
    indoor: true,
    darkness: 0.5,
    tiles: [
      '########################',
      '########################',
      '#########cccccc#########',
      '##sssssssccccccssssssss#',
      '##sLsssssccccccssssLsss#',
      '##sss##sscccccss##sssss#',
      '##sss##sscccccss##sssss#',
      '##ssssssscccccssssssss##',
      '##sss##sscccccss##sssss#',
      '##sss##sscccccss##sssss#',
      '##sLssssscccccsssssLsss#',
      '##sssssssscccssssssssss#',
      'ssssssssssssssssssssss##',
      'ssssssssssssssssssssss##',
      '########################',
    ],
    exits: [
      { x: 0, y: 12, w: 1, h: 2, to: 'glimmerfalls', toX: 24, toY: 10, dir: 'left' },
      { x: 9, y: 2, w: 6, h: 1, to: 'lab', toX: 8, toY: 9, dir: 'up' },   // up the stairs (once the door is open)
    ],
    objects: [
      { type: 'save', x: 5, y: 11 },
      // The GIANT door at the top. It's locked... for now.
      // Open it and the GIANT NINGEN comes out! Coralie and Nerida come to help.
      { type: 'gate', look: 'door', x: 9, y: 2, w: 6, h: 1, hideIf: 'ningenDone', battle: 'ningen', doneFlag: 'ningenDone', talk: [
        'A GIANT door. The handle is higher than Superstar Annet\'s head.',
        'Everyone pushes together... The door creaks open, just a crack.',
        'Something huge and WHITE is on the other side. It is looking at you.',
        ['Wingding Jester', 'Uh oh. That\'s not in the code. I\'d remember THAT.'],
        'The GIANT NINGEN squeezes through the door!',
      ]},
      { type: 'sign', x: 12, y: 11, talk: [
        'A sign the size of a house. The letters are carved very deep:',
        '"TITAN CASTLE. TURN BACK, SMALL ONES."',
        ['Annet', 'Small? SMALL?! Darling, have you SEEN me lately?'],
      ]},
    ],
    triggers: [
      { x: 9, y: 2, w: 6, h: 2, flag: 'sawTitanStairs', if: 'ningenDone', lines: [
        'Behind the giant door, a long dark staircase goes up... and up... and up.',
        ['Wingding Jester', 'This is it! THE LOCK is at the top of these stairs! I just know it. I read it in the code!'],
      ]},
      { x: 1, y: 11, w: 4, h: 3, flag: 'sawTitan', lines: [
        'You step out of the cave into a HUGE hall.',
        'The pillars go up so high you cannot see the ceiling.',
        ['Titan Voice', '...WHO... WOKE... ME...'],
        ['Le Spam', 'Partner. I think we did.'],
      ]},
    ],
    tileText: {},
  },
  // ----------------------------------------------------------
  // THE LAB: at the top of the Titan Castle stairs. Wingding thought THE LOCK was up here...
  lab: {
    name: 'The Lab',
    theme: 'castle',
    indoor: true,
    darkness: 0.45,
    tiles: [
      '##################',
      '##################',
      '##kkkkkkkkkkkkkk##',
      '##kLkkkkkkkkkkLk##',
      '##kkkkkkkkkkkkkk##',
      '##kkkkkkkkkkkkkk##',
      '##kkkkkkkkkkkkkk##',
      '##kkkkkkkkkkkkkk##',
      '##kkkkkkkkkkkkkk##',
      '##kkkkkkkkkkkkkk##',
      '#######kkkk#######',
      '#######kkkk#######',
    ],
    exits: [
      { x: 7, y: 11, w: 4, h: 1, to: 'titancastle', toX: 11, toY: 4, dir: 'down' },
    ],
    objects: [
      { type: 'save', x: 4, y: 8 },
      // big glass tanks full of bubbling green stuff
      { type: 'npc', sprite: 'labtank', x: 3, y: 2, talk: ['A big glass tank full of bubbling green liquid.', 'Something small is floating inside... a tiny padlock?'] },
      { type: 'npc', sprite: 'labtank', x: 5, y: 2, talk: ['Another tank. This one is empty. The label says: "TEST #2 - ESCAPED".'] },
      // A BLUE tube, camouflaged in with the green ones. Can you spot it?
      // Touch it and it turns into a LAUNCH TUBE that shoots you into the STAR HEROES ROOM!
      { type: 'npc', sprite: 'bluetank', x: 7, y: 2, setsFlag: 'launchBlue',
        teleport: { ifFlag: 'launchBlue', to: 'starroom', toX: 10, toY: 11, dir: 'up', lines: [
          '*WHOOOOOSH!* ...*THUNK!*',
          'You shoot out of a tube in the floor and land in a sparkling room full of stars.',
          ['Wingding Jester', 'Again! AGAIN! That was the best thing that has EVER happened to me!'],
        ]},
        talk: [
          'This tube looks green like the others... but up close, the liquid is actually BLUE.',
          'Somebody painted the glass green to hide it!',
          'You touch the glass... The green paint cracks and falls off!',
          'The tube starts to glow. It stretches up into the ceiling... it\'s turning into a LAUNCH TUBE!',
          ['Le Spam', 'Partner, I have a bad feeling about thi--'],
          '*FWOOMP!* The tube sucks everyone inside!',
        ]},
      { type: 'npc', sprite: 'labtank', x: 12, y: 2, talk: ['This tank is cracked. Wet footprints lead out of it... and down the stairs.', ['Le Spam', 'Partner... I think we just met whatever was in here. It was BIG and WHITE.']] },
      { type: 'npc', sprite: 'labtank', x: 14, y: 2, talk: ['A tank full of glowing stars. One of them is missing.', ['Annet', '...Darlings. I think I know where it went.']] },
      // the computer
      { type: 'npc', sprite: 'labpc', x: 8, y: 3, talk: [
        'A big old computer. The screen is still on. It says:',
        '"PROJECT LOCK - STATUS: 87% COMPLETE."',
        '"LOCATION: THE TOWER AT THE TOP OF THE MOUNTAIN."',
        ['Wingding Jester', 'The TOWER?! But... the code said... Oh no. Was I reading an OLD version of the code?!'],
      ], talkAgain: ['"PROJECT LOCK - STATUS: 87% COMPLETE." The cursor blinks.'] },
      { type: 'npc', sprite: 'blueprint', x: 10, y: 3, talk: [
        'A blueprint of a GIANT padlock... with a little tower drawn on top.',
        'In the corner: "Note to self: feed the Ningen. Do NOT let it near the jester."',
        ['Wingding Jester', 'Hey! What did I ever do to them?!'],
      ]},
      // The RED TUBE. Touch it and the floor opens up!
      { type: 'npc', sprite: 'redtube', x: 4, y: 5, setsFlag: 'fallRedTube',
        teleport: { ifFlag: 'fallRedTube', to: 'oldlab', toX: 16, toY: 11, dir: 'left', color: '#000', lines: [
          '...OOF!',
          'You land in a dark, dusty room. Vines are growing everywhere.',
          ['Le Spam', 'Partner, the NEXT time there\'s a big red tube, we do NOT touch it.'],
          ['Wingding Jester', 'An OLDER lab, under the new lab! Somebody has been building things down here for a LONG time.'],
        ]},
        talk: [
          'A tall glass tube full of glowing RED liquid. It hums.',
          'You touch the glass...',
          '*CLICK.* The floor under your feet opens up!',
          ['Annet', 'Oh no. Oh no no no no--'],
          'You fall through the hole!',
        ]},
      { type: 'sign', x: 13, y: 7, talk: [
        'A note pinned to the wall, in very neat handwriting:',
        '"If the jester got this far, he is smarter than I thought."',
        '"But the lock is not here. It was never here."',
        '"See you at the top. - ? ? ?"',
      ]},
    ],
    triggers: [
      { x: 2, y: 8, w: 14, h: 2, flag: 'sawLab', lines: [
        'At the top of the stairs, there is no lock.',
        'Just a dark room full of humming machines, bubbling tanks and blinking lights.',
        ['Wingding Jester', '...Wait. WAIT. Where\'s the LOCK?! The lock was supposed to be up here!'],
        ['Wingding Jester', 'It\'s a... LAB?!'],
        ['Annet', 'Darling, you said you read it in the code.'],
        ['Wingding Jester', 'I DID! ...I think the code CHANGED. Somebody is rewriting things.'],
        ['Le Spam', 'Well, partner. Let\'s look around. A lab always has clues.'],
      ]},
    ],
    tileText: {},
  },
  // ----------------------------------------------------------
  // THE OLD LAB: under the lab, through the hole by the red tube.
  // Broken test tubes and vines. Go LEFT, then RIGHT, then UP to the room with the sign.
  oldlab: {
    name: 'The Old Lab',
    theme: 'castle',
    indoor: true,
    darkness: 0.6,
    tiles: [
      '######################',
      '#kkkkkk###kkkk########',
      '#kkkkkk###kkkk########',
      '#kkkkkk###kkkk########',
      '#kkkkkk####kk#########',
      '###kk######kk#########',
      '##kkkkkkkkkkk#########',
      '##kkkkkkkkkkk#########',
      '##kk##################',
      '##kk##################',
      '##kkkkkkkkkkkkkkkkk###',
      '##kkkkkkkkkkkkkkkkk###',
      '######################',
    ],
    exits: [],
    objects: [
      // broken test tubes and vines everywhere
      { type: 'npc', sprite: 'brokentube', x: 14, y: 10, talk: ['A smashed test tube. Glass everywhere. Whatever was inside got out a LONG time ago.'] },
      { type: 'npc', sprite: 'vines', walkThrough: true, x: 11, y: 10, talk: ['Thick green vines growing out of the cracks in the floor.'] },
      { type: 'npc', sprite: 'brokentube', x: 8, y: 10, talk: ['Another broken tube. The label is so old you can only read "...ST #0".'] },
      { type: 'npc', sprite: 'vines', walkThrough: true, x: 5, y: 10, talk: ['The vines are wrapped around an old clipboard. It just says "FAILED."'] },
      { type: 'npc', sprite: 'vines', walkThrough: true, x: 2, y: 9, talk: ['Vines. Lots of vines. The Jester pokes them. They do not poke back.'] },
      { type: 'npc', sprite: 'brokentube', x: 2, y: 6, talk: ['This tube is cracked down the middle. There is a tiny drawing of a padlock on it.'] },
      { type: 'npc', sprite: 'vines', walkThrough: true, x: 9, y: 7, talk: ['The vines here have little white flowers. Pretty, in a creepy way.'] },
      // the room at the end
      { type: 'sign', x: 11, y: 1, talk: [
        'An old sign, covered in dust. You wipe it off...',
        '"LOCK 0.1"',
        'Underneath, in much messier handwriting: "First try. It broke. Start again. Make it BIGGER."',
        ['Wingding Jester', 'Lock... zero point ONE?! So there were lots of locks before the real one...'],
        ['Annet', 'Somebody has been trying to lock this world up for a very, very long time, darlings.'],
      ]},
      { type: 'npc', sprite: 'brokentube', x: 10, y: 2, talk: ['A really old tube. Inside is a tiny rusty padlock... broken in half.'] },
      { type: 'npc', sprite: 'vines', walkThrough: true, x: 13, y: 3, talk: ['Vines are growing all over the walls of this little room.'] },
      // the secret room in the TOP-LEFT corner: the JESTER'S CAROUSEL!
      { type: 'carousel', x: 2, y: 1, w: 4, h: 2,
        states: [
          { if: 'jesterStyled', talk: [
            'The carousel spins round and round. The little bells jingle.',
            ['Wingding Jester', 'Wheee! Still the best ride in the whole game!'],
          ]},
        ],
        setsFlag: 'jesterStyled',
        talk: [
          'Hidden in the corner is a little CAROUSEL. Its seats are shaped like jester hats!',
          'It is purple and black... just like Wingding Jester.',
          ['Wingding Jester', '...I know this. I KNOW this! It was in the very first version of the code! It\'s MINE!'],
          'Wingding Jester jumps on. The carousel starts to spin... faster... FASTER...',
          'Purple and gold light swirls everywhere!',
          '*JINGLE JINGLE JINGLE*',
          'Wingding Jester hops off... looking more DETAILED and STYLED than ever!',
          '(Wingding Jester got a cape, a three-point hat, gold bells, a fancy mask and 300 HP!)',
          ['Annet', 'Darling... you look FABULOUS. Who\'s your tailor?'],
          ['Wingding Jester', 'The developer! Hee hee! I just got a SPRITE UPGRADE!'],
          ['Le Spam', 'Partner, between the three of us, we are the best-dressed heroes in the WHOLE underground.'],
        ]},
      // a rope ladder back up
      { type: 'npc', sprite: 'ropeladder', x: 13, y: 1, setsFlag: 'climbOldLab',
        teleport: { ifFlag: 'climbOldLab', to: 'lab', toX: 5, toY: 7, dir: 'down', color: '#000' },
        talk: ['An old rope ladder goes up through a hole in the ceiling.', 'You climb all the way back up to the lab.'] },
    ],
    triggers: [
      { x: 2, y: 6, w: 2, h: 2, flag: 'oldLabTurn', lines: [
        ['Wingding Jester', 'Left... then right... then up. This place is like a maze someone forgot about.'],
      ]},
    ],
    tileText: {},
  },
  // ----------------------------------------------------------
  // THE STAR HEROES ROOM: the blue launch tube in the lab shoots you up here.
  // A shining hall for the heroes, with a statue of each of them.
  starroom: {
    name: 'Star Heroes Room',
    theme: 'castle',
    indoor: true,
    darkness: 0.15,
    starry: 'green',      // dark green stars floating up
    wallColors: { face: '#2a7a3a', light: '#4aa85a', line: '#1a5a2a', top: '#3a8a4a', dark: '#0a2a14' },   // GREEN walls
    tiles: [
      '####################',
      '##############k#####',
      '##kkkkkkkkkkkkkkkk##',
      '##kkkkkkkkkkkkkkkk##',
      '##kkkkkkkkkkkkkkkk##',
      '##kkkkkkkkkkkkkkkk##',
      '##kkkkkkkkkkkkkkkk##',
      '##kkkkkkkkkkkkkkkk##',
      '##kkkkkkkkkkkkkkkk##',
      '##kkkkkkkkkkkkkkkk##',
      '##kkkkkkkkkkkkkkkk##',
      '##kkkkkkkkkkkkkkkk##',
      '##kkkkkkkkkkkkkkkk##',
      '####################',
    ],
    exits: [
      { x: 14, y: 1, w: 1, h: 1, to: 'powerstation', toX: 9, toY: 11, dir: 'up' },   // the door behind the Spam Email statue
    ],
    objects: [
      // the door in the green wall, hidden behind the Spam Email statue
      // press Z on it and it opens straight away!
      { type: 'gate', look: 'door', x: 14, y: 1, w: 1, h: 1, walkThrough: true,
        states: [{ talk: ['*SHHK!* The door opens instantly!'], goTo: { to: 'powerstation', toX: 9, toY: 11, dir: 'up' } }] },
      { type: 'heropedestal', hero: 'annet', x: 6, y: 3, talk: [
        'A golden statue of ANNET, glowing like a star.',
        'The plaque says: "THE HOST. Never misses a show."',
        ['Annet', 'Oh, darlings! They got my good side! ...All my sides are good sides.'],
      ]},
      { type: 'heropedestal', hero: 'jester', x: 10, y: 3, talk: [
        'A golden statue of WINGDING JESTER, glowing like a star.',
        'The plaque says: "THE SUPPORT. Knew it was a game all along."',
        ['Wingding Jester', 'Hee hee! I get the MIDDLE one! That means I\'m the main character!'],
      ]},
      { type: 'heropedestal', hero: 'lespam', x: 14, y: 3, talk: [
        'A golden statue of LE SPAM, glowing like a star.',
        'The plaque says: "THE SALESMAN. Sold a towel to a dog."',
        ['Le Spam', 'Partner... I\'m getting a little misty. It\'s the stars. In my eyes.'],
      ]},
      { type: 'save', x: 3, y: 12 },
      { type: 'sign', x: 10, y: 6, talk: [
        '"THE STAR HEROES ROOM"',
        '"For the heroes who came from the surface, and made the underground shine."',
        '"Whoever reads this: you are a star too."',
        ['Annet', '...Who BUILT this place, darlings? Whoever it is, they believe in us.'],
      ]},
      { type: 'npc', sprite: 'chest', x: 17, y: 12, givesItem: 'stardust', talk: [
        'A chest covered in little gold stars. Inside is a jar of glittering dust.',
        '(You got Star Dust! It fully heals one hero.)',
      ], talkAgain: ['The chest is empty. A few sparkles are still inside.'] },

      // ---- the SHOPKEEPER ----
      { type: 'npc', sprite: 'starkeeper', x: 17, y: 5, shop: 'starshop',
        talk: [['Twinkle', 'STAR HEROES! In MY shop! I\'m going to twinkle so hard!'], ['Twinkle', 'Food, star armour, the best stuff in the whole underground. Take a look!']],
        talkAgain: [['Twinkle', 'Back again, superstars? Twinkle twinkle!']] },

      // ---- FRIENDS who came to celebrate ----
      { type: 'npc', sprite: 'fishgirl', x: 3, y: 4, talk: [['Coralie', 'Wingy! We followed the launch tube! Well... Nerida did. I just held on.'], ['Coralie', 'I\'m so proud of you, sweetie. Look at your STATUE!']] },
      { type: 'npc', sprite: 'nerida', x: 4, y: 5, talk: [['Nerida', 'A statue. Of the JESTER. ...Fine. It is a good statue.'], ['Nerida', 'I remember more every day, brother-in-law. Thank you for not giving up on me.']] },
      { type: 'npc', sprite: 'monsterkid', x: 7, y: 8, talk: [['Tiny Tok', 'I KNEW you were real heroes! I KNEW IT! Can I have a statue too when I grow up?!']] },
      { type: 'npc', sprite: 'oldtv', x: 6, y: 7, talk: [['Channel Zero', 'NOW SHOWING: THE STAR HEROES. RATINGS: OFF THE CHARTS.'], ['Annet', 'Darling, we\'re on the same channel now!']] },

      // ---- FRIENDLY MONSTERS ----
      { type: 'npc', sprite: 'puddlepup', x: 13, y: 8, talk: [['Puddlepup', 'ARF! Star heroes! Star heroes! Throw the star! THROW IT!']] },
      { type: 'npc', sprite: 'jellybelle', x: 15, y: 7, talk: [['Jellybelle', 'I brought snacks, sweeties! ...I ate them on the way. Sorry.']] },
      { type: 'npc', sprite: 'shellby', x: 17, y: 9, talk: [['Old Shellby', 'Hrmph. A party. In MY day we celebrated by sitting very still. ...This is nicer.']] },
      { type: 'npc', sprite: 'penguin', x: 12, y: 6, talk: ['A penguin from Frostfold is dancing with the floating stars.', '"HEROES! HEROES!" it squeaks.'] },
      { type: 'npc', sprite: 'bunny', x: 8, y: 5, talk: ['A little snow bunny is trying to catch a floating green star. It keeps missing.'] },
      { type: 'npc', sprite: 'mossblob', x: 6, y: 11, talk: ['A friendly moss blob. It wobbles happily. It brought a balloon.'] },

      // ---- a cosy corner: SOFAS and TV CONSOLES with TVs ----
      { type: 'sofa', x: 3, y: 10, w: 3, h: 1, color: '#8a3ae8', dark: '#5a1aa8', talk: ['A big purple sofa. It is VERY squishy.', ['Wingding Jester', 'Purple AND squishy? This sofa gets me.']] },
      { type: 'sofa', x: 14, y: 10, w: 3, h: 1, color: '#d8283a', dark: '#a01a2a', talk: ['A red sofa that matches Annet\'s suit perfectly.', ['Annet', 'Finally, a sofa with TASTE, darlings.']] },
      { type: 'tvconsole', x: 3, y: 7, w: 2, h: 1, show: 'game', talk: ['A TV on a little console. It\'s showing a video game... about three heroes under a mountain.', ['Wingding Jester', 'Hey! That\'s US! ...Wait, are we in a game inside a game?!']] },
      { type: 'tvconsole', x: 15, y: 7, w: 2, h: 1, show: 'annet', talk: ['A TV on a little console. It\'s showing... Annet\'s face?', ['Annet', 'Oh, I LOVE this channel.']] },
      { type: 'tvconsole', x: 9, y: 8, w: 2, h: 1, show: 'stars', talk: ['A TV showing nothing but twinkling green and gold stars. Very relaxing.'] },

      // the launch tube back down
      { type: 'npc', sprite: 'launchtube', x: 10, y: 12, setsFlag: 'launchDown',
        teleport: { ifFlag: 'launchDown', to: 'lab', toX: 7, toY: 4, dir: 'down' },
        talk: ['A blue launch tube goes down through the floor.', 'You jump in... *WHOOOOSH!*'] },
    ],
    tileText: {},
  },
  // ----------------------------------------------------------
  // THE POWER STATION: through the door behind the Spam Email statue.
  // This is where ALL the power for the underground comes from.
  powerstation: {
    name: 'Underground Power Station',
    theme: 'castle',
    indoor: true,
    darkness: 0.5,
    tiles: [
      '###################',
      '###################',
      '##kkkkkkkkkkkkkkk##',
      '##kkkkkkkkkkkkkkk##',
      '##kkkkkkkkkkkkkkk##',
      '##kkkkkkkkkkkkkkk##',
      '##kkkkkkkkkkkkkkk##',
      '##kkkkkkkkkkkkkkk##',
      '##kkkkkkkkkkkkkkk##',
      '##kkkkkkkkkkkkkkk##',
      '##kkkkkkkkkkkkkkk##',
      '##kkkkkkkkkkkkkkk##',
      '########kkk########',
    ],
    exits: [
      { x: 8, y: 12, w: 3, h: 1, to: 'starroom', toX: 14, toY: 2, dir: 'down' },
    ],
    objects: [
      // a LADDER behind the power core, up to the Pipe Maze
      { type: 'npc', sprite: 'ropeladder', x: 9, y: 2, talk: ['A metal ladder behind the power core. It goes up into a tangle of pipes.'], setsFlag: 'climbMaze',
        teleport: { ifFlag: 'climbMaze', to: 'maze1', toX: 7, toY: 9, dir: 'up', color: '#000' } },
      // LE SPAM'S PARENTS, side by side in the top-left corner
      { type: 'npc', sprite: 'spamdad', x: 2, y: 2, states: [
        { if: 'spamWired', unless: 'sawNewerNew', setsFlag: 'sawNewerNew', talk: [
          ['Papa Spam', '...Mother. MOTHER. Look who it is.'],
          ['Mama Spam', 'Is that... our little boy?! With WIRES?!'],
          ['Le Spam', 'MAMA! PAPA! [[HELLO]]! Behold your son... SPAM EMAIL NEW 2.0!'],
          'Le Spam\'s wires crackle. The lights in the whole power station flicker.',
          ['Papa Spam', 'Great gears... I can feel it from here. The POWER...'],
          ['Mama Spam', 'The power of the NEW...'],
          ['Le Spam', 'NO, Mama! Not the NEW! The power of the... NEWER NEW!'],
          ['Papa Spam', 'The NEWER NEW!!'],
          ['Mama Spam', 'The NEWER NEW!!!'],
          'Le Spam\'s parents hold each other and weep tiny puppet tears of joy.',
          ['Papa Spam', 'Son, when I was your age, I was just one cheap puppet in a shop window. And now look at you.'],
          ['Mama Spam', 'Make sure you still eat your vegetables. Even with all those wires, sweetie.'],
          ['Annet', '...Darling, your parents are DELIGHTFUL.'],
          ['Neon Gloves', '*bzzt* ...Wait. That moustache. Those glasses. I KNOW that puppet!'],
          ['Papa Spam', '...That voice. Bigger, louder, and far too dramatic... KLUCKY?! KLUCKY NOODLE?!'],
          ['Neon Gloves', 'SPAMMY, YOU OLD SOCK! It\'s ME! I\'m a pair of GLOVES now!'],
          ['Papa Spam', 'Klucky, you absolute SHOWBOAT! I haven\'t seen you in TWENTY YEARS!'],
          ['Annet', '...Dad? You KNOW Le Spam\'s father?'],
          ['Neon Gloves', 'Know him?! Kiddo, Spammy and I were BEST FRIENDS! We ran a little show together back in the day!'],
          ['Papa Spam', '"The Klucky and Spammy Hour"! He did the singing, I did the adverts! Our ratings were... well, our mums watched it.'],
          ['Neon Gloves', 'And now look! YOUR boy and MY kid... partners! Just like us!'],
          ['Papa Spam', 'Ha! The apple doesn\'t fall far from the tree, does it, old friend?'],
          ['Mama Spam', 'Oh, here we go. They\'re going to sing the theme song.'],
          ['Neon Gloves', '\u266a KLUCKY AND SPAMMY! THE GREATEST PAIR! \u266a'],
          ['Papa Spam', '\u266a BUY NOW, SING LOUD, WE\'RE ALWAYS THERE! \u266a'],
          ['Le Spam', '...Partner. Our dads had a SHOW. Together. Did you KNOW about this?!'],
          ['Annet', 'I had absolutely no idea, darling. ...We\'re going to need a sequel.'],
        ]},
        { if: 'sawNewerNew', talk: [
          ['Papa Spam', 'The power of the NEWER NEW... I\'ll be telling the neighbours about this for YEARS.'],
          ['Papa Spam', 'And Klucky, you old showboat, come visit more often! Even if you ARE a pair of gloves.'],
          ['Neon Gloves', '*bzzt* Wouldn\'t miss it, Spammy!'],
        ]},
      ], talk: [
        ['Papa Spam', 'Hm? Ah, hello there. We\'re Le Spam\'s mum and dad. We came down to keep warm by the power core.'],
        ['Papa Spam', 'Our boy always wanted to be something NEW. Bigger. Better. Newer than new...'],
        ['Le Spam', 'PAPA! It\'s ME!'],
        ['Papa Spam', '...So it is! Hello, son. You look... the same as ever. Hmph.'],
      ]},
      { type: 'npc', sprite: 'spammum', x: 3, y: 2, states: [
        { if: 'sawNewerNew', talk: [
          ['Mama Spam', 'My baby boy... the NEWER NEW. I\'m going to knit you a little cover for those wires, sweetie.'],
          ['Le Spam', 'Mama, PLEASE, not in front of my PARTNERS!'],
        ]},
        { if: 'spamWired', talk: [
          ['Mama Spam', 'Oh my STARS! Sweetie, what happened to you?! Come here, talk to your father, quick!'],
        ]},
      ], talk: [
        ['Mama Spam', 'Hello, dears! I\'m Le Spam\'s mother. Has he been eating properly? He\'s so THIN.'],
        ['Le Spam', 'MAMA, I\'m a PUPPET. I\'m MADE of wood!'],
        ['Mama Spam', 'Thin wood, sweetie. THIN wood.'],
      ]},
      // the GIANT power core in the middle
      { type: 'generator', x: 7, y: 3, w: 5, h: 3, talk: [
        'A GIANT glowing power core. It hums so loud you can feel it in your teeth.',
        'Lightning crackles up and down the cables. This powers the WHOLE underground!',
        ['Le Spam', 'Partner... imagine the electricity bill.'],
      ]},
      { type: 'npc', sprite: 'powerpanel', x: 5, y: 3, talk: [
        'A control panel full of buttons and wobbly needles.',
        '"POWER TO: FROSTFOLD - 10%. GLIMMERFALLS - 8%. SCORCHWORKS - 7%."',
        '"POWER TO: THE LOCK - 75%."',
        ['Wingding Jester', 'SEVENTY-FIVE PERCENT?! The lock is using up almost ALL the power in the underground!'],
        ['Annet', 'Darlings... if we turned this off, would the lock stop working?'],
        ['Wingding Jester', '...Maybe. But then EVERYONE would be in the dark. We need a better idea.'],
      ]},
      { type: 'npc', sprite: 'powerpanel', x: 15, y: 3, talk: [
        'Another panel. A big red lever is labelled "DO NOT PULL".',
        ['Le Spam', 'I would NEVER pull a lever that says do not pull. ...Probably.'],
      ]},
      { type: 'npc', sprite: 'robot', x: 5, y: 8, talk: [
        ['Volt', 'BZZT. Hello, visitors. I am VOLT. I keep the lights on down here.'],
        ['Volt', 'Most of my power goes up a big cable to the top of the mountain. I was told not to ask why.'],
        ['Volt', 'You are the star heroes, yes? ...Please. Find out where my power is going.'],
      ], talkAgain: [['Volt', 'BZZT. Power levels: stable. Mood levels: hopeful.']] },
      { type: 'npc', sprite: 'battery', x: 13, y: 8, talk: ['A battery the size of a fridge. It is warm and a little bit smug.'] },
      { type: 'npc', sprite: 'battery', x: 15, y: 9, talk: ['Another huge battery. Somebody drew a smiley face on it.'] },
      { type: 'save', x: 3, y: 10 },
      // A secret HATCH right under the power core...
      { type: 'hatch', x: 9, y: 6,
        states: [{ talk: ['A metal hatch in the floor, right under the power core. It is warm and humming.', 'You pull it open and climb down the ladder...'], goTo: { to: 'kluckyroom', toX: 8, toY: 11, dir: 'up' } }] },
      // Kungpao Noodle hangs out here once you're friends
      { type: 'npc', sprite: 'kungpao', x: 11, y: 7, showIf: 'kungpaoFriend', states: [
        { if: 'kluckyDone', unless: 'toldKungpao', setsFlag: 'toldKungpao', talk: [
          ['Kungpao Noodle', 'You... you came back up from the hatch. Did you meet the robot down there?'],
          ['Annet', 'Kungpao. That robot... that was my FATHER.'],
          ['Kungpao Noodle', '...What?'],
          ['Annet', 'Klucky Noodle. He\'s my dad, darling. He always was.'],
          ['Kungpao Noodle', 'Oh no. Oh nonono. I found him broken in the old lab years ago. I just thought he was a fancy show-bot!'],
          ['Kungpao Noodle', 'I rebuilt him with spare parts and noodles... I had NO idea he had a family!'],
          ['Neon Gloves', '*bzzt* And you did a FANTASTIC job, kiddo! These lasers? Five stars!'],
          ['Kungpao Noodle', '...Did the gloves just TALK?!'],
          ['Annet', 'Long story. Thank you, Kungpao. For keeping him going all this time.'],
          ['Kungpao Noodle', '...You\'re welcome. Wow. Like father, like kid. I should have guessed from the dramatic entrance.'],
        ]},
        { if: 'toldKungpao', talk: [
          ['Kungpao Noodle', 'Take good care of your dad, Annet. Tell him to stop zapping the cables.'],
          ['Neon Gloves', '*bzzt* No promises!'],
        ]},
      ], talk: [
        ['Kungpao Noodle', 'Want some noodles? I have SO many noodles. It\'s kind of a problem.'],
        ['Kungpao Noodle', 'The big cable goes all the way to the tower. Follow the power, find the lock!'],
        ['Kungpao Noodle', '...And whatever you do, do NOT open the hatch under the core. Someone VERY dramatic is down there. I rebuilt him myself.'],
      ]},
    ],
    triggers: [
      { x: 2, y: 9, w: 15, h: 3, flag: 'sawPower', lines: [
        'You step into a huge room full of humming machines and crackling cables.',
        ['Wingding Jester', 'The POWER STATION! Every light in the underground comes from right here!'],
        ['Annet', 'It\'s like backstage at the biggest show on earth, darlings.'],
      ]},
      { x: 2, y: 6, w: 15, h: 3, flag: 'kungpaoDone', battle: 'kungpao', lines: [
        'Someone jumps out from behind the power core!',
        'It\'s a yellow lizard in a white lab suit, holding a bowl of noodles and a pair of chopsticks.',
        ['Kungpao Noodle', 'HALT! Nobody touches my power station! Not on MY watch!'],
        ['Le Spam', 'Partner, we just came to look arou--'],
        ['Kungpao Noodle', 'That\'s EXACTLY what a spy would say! Prepare for SCIENCE!'],
      ]},
    ],
    tileText: {},
  },
  // ----------------------------------------------------------
  // KLUCKY NOODLE'S STAGE: down the hatch under the power core. A SECRET BOSS!
  // ----------------------------------------------------------
  // THE PIPE MAZE: up the ladder behind the power core. The way through is UP, UP, UP, UP, LEFT, LEFT, RIGHT.
  // Any wrong way sends you back to the start.
  maze1: {
    name: 'Pipe Maze',
    theme: 'castle',
    indoor: true,
    darkness: 0.6,
    tiles: [
      '#######k#######',
      '#kkkkkkkkkkkkk#',
      '#kkkkkkkkkkkkk#',
      '#kkkkkkkkkkkkk#',
      '#kkkkkkkkkkkkk#',
      'kkkkkkkkkkkkkkk',
      '#kkkkkkkkkkkkk#',
      '#kkkkkkkkkkkkk#',
      '#kkkkkkkkkkkkk#',
      '#kkkkkkkkkkkkk#',
      '#######k#######',
    ],
    exits: [
      { x: 7, y: 0, w: 1, h: 1, to: 'maze2', toX: 7, toY: 9, dir: 'up' },
      { x: 0, y: 5, w: 1, h: 1, to: 'ironshell', toX: 13, toY: 5, dir: 'left' },   // LEFT goes to Old Ironshell
      { x: 14, y: 5, w: 1, h: 1, to: 'workspace', toX: 1, toY: 5, dir: 'right' },   // RIGHT goes to the Workspace
      { x: 7, y: 10, w: 1, h: 1, to: 'powerstation', toX: 8, toY: 2, dir: 'down' },
    ],
    objects: [
      { type: 'npc', sprite: 'powerpanel', x: 2, y: 2, talk: ['A rusty control panel. Its lights blink: "SECTION 1".'] },
      { type: 'sign', x: 12, y: 2, talk: ['A scratched old sign: "PIPE MAZE. The way is UP, and UP, and UP... and then it gets tricky."'] },
    ],
  },
  maze2: {
    name: 'Pipe Maze',
    theme: 'castle',
    indoor: true,
    darkness: 0.6,
    tiles: [
      '#######k#######',
      '#kkkkkkkkkkkkk#',
      '#kkkkkkkkkkkkk#',
      '#kkkkkkkkkkkkk#',
      '#kkkkkkkkkkkkk#',
      'kkkkkkkkkkkkkkk',
      '#kkkkkkkkkkkkk#',
      '#kkkkkkkkkkkkk#',
      '#kkkkkkkkkkkkk#',
      '#kkkkkkkkkkkkk#',
      '#######k#######',
    ],
    exits: [
      { x: 7, y: 0, w: 1, h: 1, to: 'maze3', toX: 7, toY: 9, dir: 'up' },
      { x: 0, y: 5, w: 1, h: 1, to: 'maze1', toX: 7, toY: 9, dir: 'up', lines: ['...Huh? These pipes look VERY familiar.', ['Wingding Jester', 'We went in a circle! Back to the start! Hee hee... hee... ugh.']] },
      { x: 14, y: 5, w: 1, h: 1, to: 'maze1', toX: 7, toY: 9, dir: 'up', lines: ['...Huh? These pipes look VERY familiar.', ['Wingding Jester', 'We went in a circle! Back to the start! Hee hee... hee... ugh.']] },
      { x: 7, y: 10, w: 1, h: 1, to: 'maze1', toX: 7, toY: 9, dir: 'up', lines: ['...Huh? These pipes look VERY familiar.', ['Wingding Jester', 'We went in a circle! Back to the start! Hee hee... hee... ugh.']] },
    ],
    objects: [
      { type: 'npc', sprite: 'powerpanel', x: 2, y: 2, talk: ['A rusty control panel. Its lights blink: "SECTION 2".'] },
    ],
  },
  maze3: {
    name: 'Pipe Maze',
    theme: 'castle',
    indoor: true,
    darkness: 0.6,
    tiles: [
      '#######k#######',
      '#kkkkkkkkkkkkk#',
      '#kkkkkkkkkkkkk#',
      '#kkkkkkkkkkkkk#',
      '#kkkkkkkkkkkkk#',
      'kkkkkkkkkkkkkkk',
      '#kkkkkkkkkkkkk#',
      '#kkkkkkkkkkkkk#',
      '#kkkkkkkkkkkkk#',
      '#kkkkkkkkkkkkk#',
      '#######k#######',
    ],
    exits: [
      { x: 7, y: 0, w: 1, h: 1, to: 'maze4', toX: 7, toY: 9, dir: 'up' },
      { x: 0, y: 5, w: 1, h: 1, to: 'maze1', toX: 7, toY: 9, dir: 'up', lines: ['...Huh? These pipes look VERY familiar.', ['Wingding Jester', 'We went in a circle! Back to the start! Hee hee... hee... ugh.']] },
      { x: 14, y: 5, w: 1, h: 1, to: 'maze1', toX: 7, toY: 9, dir: 'up', lines: ['...Huh? These pipes look VERY familiar.', ['Wingding Jester', 'We went in a circle! Back to the start! Hee hee... hee... ugh.']] },
      { x: 7, y: 10, w: 1, h: 1, to: 'maze1', toX: 7, toY: 9, dir: 'up', lines: ['...Huh? These pipes look VERY familiar.', ['Wingding Jester', 'We went in a circle! Back to the start! Hee hee... hee... ugh.']] },
    ],
    objects: [
      { type: 'npc', sprite: 'powerpanel', x: 2, y: 2, talk: ['A rusty control panel. Its lights blink: "SECTION 3".'] },
    ],
  },
  maze4: {
    name: 'Pipe Maze',
    theme: 'castle',
    indoor: true,
    darkness: 0.6,
    tiles: [
      '#######k#######',
      '#kkkkkkkkkkkkk#',
      '#kkkkkkkkkkkkk#',
      '#kkkkkkkkkkkkk#',
      '#kkkkkkkkkkkkk#',
      'kkkkkkkkkkkkkkk',
      '#kkkkkkkkkkkkk#',
      '#kkkkkkkkkkkkk#',
      '#kkkkkkkkkkkkk#',
      '#kkkkkkkkkkkkk#',
      '#######k#######',
    ],
    exits: [
      { x: 7, y: 0, w: 1, h: 1, to: 'maze5', toX: 7, toY: 9, dir: 'up' },
      { x: 0, y: 5, w: 1, h: 1, to: 'maze1', toX: 7, toY: 9, dir: 'up', lines: ['...Huh? These pipes look VERY familiar.', ['Wingding Jester', 'We went in a circle! Back to the start! Hee hee... hee... ugh.']] },
      { x: 14, y: 5, w: 1, h: 1, to: 'maze1', toX: 7, toY: 9, dir: 'up', lines: ['...Huh? These pipes look VERY familiar.', ['Wingding Jester', 'We went in a circle! Back to the start! Hee hee... hee... ugh.']] },
      { x: 7, y: 10, w: 1, h: 1, to: 'maze1', toX: 7, toY: 9, dir: 'up', lines: ['...Huh? These pipes look VERY familiar.', ['Wingding Jester', 'We went in a circle! Back to the start! Hee hee... hee... ugh.']] },
    ],
    objects: [
      { type: 'npc', sprite: 'powerpanel', x: 2, y: 2, talk: ['A rusty control panel. Its lights blink: "SECTION 4".'] },
    ],
  },
  maze5: {
    name: 'Pipe Maze',
    theme: 'castle',
    indoor: true,
    darkness: 0.6,
    tiles: [
      '#######k#######',
      '#kkkkkkkkkkkkk#',
      '#kkkkkkkkkkkkk#',
      '#kkkkkkkkkkkkk#',
      '#kkkkkkkkkkkkk#',
      'kkkkkkkkkkkkkkk',
      '#kkkkkkkkkkkkk#',
      '#kkkkkkkkkkkkk#',
      '#kkkkkkkkkkkkk#',
      '#kkkkkkkkkkkkk#',
      '#######k#######',
    ],
    exits: [
      { x: 7, y: 0, w: 1, h: 1, to: 'maze1', toX: 7, toY: 9, dir: 'up', lines: ['...Huh? These pipes look VERY familiar.', ['Wingding Jester', 'We went in a circle! Back to the start! Hee hee... hee... ugh.']] },
      { x: 0, y: 5, w: 1, h: 1, to: 'maze6', toX: 13, toY: 5, dir: 'left' },
      { x: 14, y: 5, w: 1, h: 1, to: 'maze1', toX: 7, toY: 9, dir: 'up', lines: ['...Huh? These pipes look VERY familiar.', ['Wingding Jester', 'We went in a circle! Back to the start! Hee hee... hee... ugh.']] },
      { x: 7, y: 10, w: 1, h: 1, to: 'maze1', toX: 7, toY: 9, dir: 'up', lines: ['...Huh? These pipes look VERY familiar.', ['Wingding Jester', 'We went in a circle! Back to the start! Hee hee... hee... ugh.']] },
    ],
    objects: [
      { type: 'npc', sprite: 'powerpanel', x: 2, y: 2, talk: ['A rusty control panel. Its lights blink: "SECTION 5".'] },
    ],
  },
  maze6: {
    name: 'Pipe Maze',
    theme: 'castle',
    indoor: true,
    darkness: 0.6,
    tiles: [
      '#######k#######',
      '#kkkkkkkkkkkkk#',
      '#kkkkkkkkkkkkk#',
      '#kkkkkkkkkkkkk#',
      '#kkkkkkkkkkkkk#',
      'kkkkkkkkkkkkkkk',
      '#kkkkkkkkkkkkk#',
      '#kkkkkkkkkkkkk#',
      '#kkkkkkkkkkkkk#',
      '#kkkkkkkkkkkkk#',
      '#######k#######',
    ],
    exits: [
      { x: 7, y: 0, w: 1, h: 1, to: 'maze1', toX: 7, toY: 9, dir: 'up', lines: ['...Huh? These pipes look VERY familiar.', ['Wingding Jester', 'We went in a circle! Back to the start! Hee hee... hee... ugh.']] },
      { x: 0, y: 5, w: 1, h: 1, to: 'maze7', toX: 13, toY: 5, dir: 'left' },
      { x: 14, y: 5, w: 1, h: 1, to: 'maze1', toX: 7, toY: 9, dir: 'up', lines: ['...Huh? These pipes look VERY familiar.', ['Wingding Jester', 'We went in a circle! Back to the start! Hee hee... hee... ugh.']] },
      { x: 7, y: 10, w: 1, h: 1, to: 'maze1', toX: 7, toY: 9, dir: 'up', lines: ['...Huh? These pipes look VERY familiar.', ['Wingding Jester', 'We went in a circle! Back to the start! Hee hee... hee... ugh.']] },
    ],
    objects: [
      { type: 'npc', sprite: 'powerpanel', x: 2, y: 2, talk: ['A rusty control panel. Its lights blink: "SECTION 6".'] },
    ],
  },
  maze7: {
    name: 'Pipe Maze',
    theme: 'castle',
    indoor: true,
    darkness: 0.6,
    tiles: [
      '#######k#######',
      '#kkkkkkkkkkkkk#',
      '#kkkkkkkkkkkkk#',
      '#kkkkkkkkkkkkk#',
      '#kkkkkkkkkkkkk#',
      'kkkkkkkkkkkkkkk',
      '#kkkkkkkkkkkkk#',
      '#kkkkkkkkkkkkk#',
      '#kkkkkkkkkkkkk#',
      '#kkkkkkkkkkkkk#',
      '#######k#######',
    ],
    exits: [
      { x: 7, y: 0, w: 1, h: 1, to: 'maze1', toX: 7, toY: 9, dir: 'up', lines: ['...Huh? These pipes look VERY familiar.', ['Wingding Jester', 'We went in a circle! Back to the start! Hee hee... hee... ugh.']] },
      { x: 0, y: 5, w: 1, h: 1, to: 'maze1', toX: 7, toY: 9, dir: 'up', lines: ['...Huh? These pipes look VERY familiar.', ['Wingding Jester', 'We went in a circle! Back to the start! Hee hee... hee... ugh.']] },
      { x: 14, y: 5, w: 1, h: 1, to: 'annetmum', toX: 7, toY: 9, dir: 'up' },
      { x: 7, y: 10, w: 1, h: 1, to: 'maze1', toX: 7, toY: 9, dir: 'up', lines: ['...Huh? These pipes look VERY familiar.', ['Wingding Jester', 'We went in a circle! Back to the start! Hee hee... hee... ugh.']] },
    ],
    objects: [
      { type: 'npc', sprite: 'powerpanel', x: 2, y: 2, talk: ['A rusty control panel. Its lights blink: "SECTION 7".'] },
    ],
  },
  // ----------------------------------------------------------
  // OLD IRONSHELL'S NOOK: go LEFT in the first room of the Pipe Maze.
  ironshell: {
    name: 'Old Forge',
    theme: 'castle',
    indoor: true,
    darkness: 0.2,
    tiles: [
      '###############',
      '###############',
      '#kkkkkkkkkkkkk#',
      '#kkkkkkkkkkkkk#',
      '#kkkkkkkkkkkkk#',
      '#kkkkkkkkkkkkkk',
      '#kkkkkkkkkkkkk#',
      '#kkkkkkkkkkkkk#',
      '#kkkkkkkkkkkkk#',
      '#kkkkkkkkkkkkk#',
      '###############',
    ],
    exits: [
      { x: 14, y: 5, w: 1, h: 1, to: 'maze1', toX: 1, toY: 5, dir: 'right' },
    ],
    objects: [
      { type: 'npc', sprite: 'battery', x: 3, y: 3, talk: ['An old anvil-shaped battery. It hums like an old song.'] },
      // an old "hammer" leaning on the wall... it's really a SCYTHE. The Jester wants to TRAIN with it!
      { type: 'npc', sprite: 'scythehammer', x: 11, y: 2, hideIf: 'ironshellTrained', battle: 'ironshell', doneFlag: 'ironshellDone', talk: [
        'An old hammer leans against the wall. It is covered in dust.',
        ['Wingding Jester', 'Ooh! A hammer! Can I hold it? I\'m holding it.'],
        'The Jester lifts the hammer... *SHING!* A long curved blade flicks out of the hammer head!',
        ['Wingding Jester', 'WAH! It\'s not a hammer! It\'s a SCYTHE! A scythe that LOOKS like a hammer! A SCYTHE-HAMMER!'],
        ['Le Spam', 'Partner, I would NOT let him keep that.'],
        ['Old Ironshell', '...HRMPH?! Who\'s touching my old Scythe-Hammer?!'],
        ['Old Ironshell', '...A jester, eh? Ho ho. You\'ve got a good grip, young\'un. But do you know how to USE it?'],
        ['Wingding Jester', '...No. But I\'m a FAST learner!'],
        ['Old Ironshell', 'Then grab it tight. TRAINING STARTS NOW!'],
      ]},
      { type: 'npc', sprite: 'ironshell', x: 6, y: 4, scale: 2, states: [
        { if: 'ironshellTrained', talk: [
          ['Old Ironshell', 'Keep that Scythe-Hammer sharp, young jester. And keep your friends safe.'],
          ['Wingding Jester', 'Yes, Master Ironshell! *SHING!*'],
          ['Old Ironshell', '...Don\'t call me master. It makes me feel OLD. Hrmph.'],
        ]},
        { if: 'metIronshell', talk: [
          ['Old Ironshell', 'Hrmph. Still here, young\'uns? Go on. That tower won\'t climb itself.'],
          ['Old Ironshell', 'And if you see a lock-builder up there... give \'em a WHACK from old Ironshell!'],
        ]},
      ], setsFlag: 'metIronshell', talk: [
        'An old turtle sits on an upturned bucket. He wears a suit of heavy iron armour, dented all over.',
        'Long pink hair falls down his shell. A little pink beard wobbles as he snores.',
        'Next to him leans a GIANT iron hammer, almost twice as tall as he is.',
        ['Old Ironshell', '...Zzz... HRMPH?! Who goes there?! Speak up, I\'m old!'],
        ['Annet', 'Er, hello, darling! We\'re just... lost in the maze.'],
        ['Old Ironshell', 'LOST? Ha! Everybody gets lost in these pipes. I built half of \'em, and I STILL get lost!'],
        ['Wingding Jester', 'Ooh! A wise old turtle! Every game has one! Are you going to give us a QUEST?'],
        ['Old Ironshell', 'A quest? Hrmph. I\'m two hundred and twelve years old. My quests are napping and soup.'],
        ['Le Spam', 'Sir, that is a MAGNIFICENT hammer. Would you consider selling it? I could get you a GREAT price!'],
        ['Old Ironshell', 'This hammer? Not for sale, puppet. I forged it myself when I was young. It\'s knocked down more walls than I can count.'],
        ['Old Ironshell', 'Back in the old days, I was a hero too, you know. Before that tower. Before the LOCK.'],
        ['Old Ironshell', 'Listen here. The way through these pipes is UP. Always UP. Then left, left... and right to the end.'],
        ['Old Ironshell', 'There\'s a lady down that way who\'s been waiting a long, long time for somebody. Maybe it\'s you, TV.'],
        ['Annet', '...Thank you, Mister Ironshell.'],
        ['Old Ironshell', 'Hrmph. Don\'t mention it. Now let an old turtle get back to his nap.'],
        '(Old Ironshell goes back to snoring. His beard wobbles.)',
      ]},
    ],
    tileText: {},
  },
  // ----------------------------------------------------------
  // THE WORKSPACE: go RIGHT in the first room of the Pipe Maze. Klucky's old workshop.
  workspace: {
    name: 'The Workspace',
    theme: 'castle',
    indoor: true,
    darkness: 0.45,
    tiles: [
      '###############',
      '###############',
      '#kkkkkkkkkkkkk#',
      '#kkkkkkkkkkkkk#',
      '#kkkkkkkkkkkkk#',
      'kkkkkkkkkkkkkk#',
      '#kkkkkkkkkkkkk#',
      '#kkkkkkkkkkkkk#',
      '#kkkkkkkkkkkkk#',
      '#kkkkkkkkkkkkk#',
      '###############',
    ],
    exits: [
      { x: 0, y: 5, w: 1, h: 1, to: 'maze1', toX: 13, toY: 5, dir: 'left' },
    ],
    objects: [
      { type: 'npc', sprite: 'workbench', x: 4, y: 3, talk: [
        'A messy workbench. Spanners, screws, wires... and one half-finished glowing glove.',
        ['Annet', '...These look just like the Neon Gloves.'],
      ] },
      { type: 'npc', sprite: 'workbench', x: 7, y: 3, talk: ['Another workbench. Someone left a mug of very cold coffee and a bowl of very old noodles on it.', ['Le Spam', 'Partner, I think the noodles are ALIVE.']] },
      { type: 'npc', sprite: 'robotframe', x: 11, y: 3, talk: [
        'A half-built robot body stands on a metal stand. Its screen face flickers on... then off.',
        'A label on the stand says: "SPARE BODY - DO NOT TOUCH - K.N."',
        ['Wingding Jester', 'K.N.? ...Klucky Noodle! This is his WORKSHOP!'],
      ]},
      { type: 'npc', sprite: 'labpc', x: 12, y: 7, talk: [
        'An old computer. The screen shows a blueprint: "PROJECT: TV UPGRADE. For my little star. Turn the TV into a TRUE STAR."',
        ['Annet', '...Dad planned my star upgrade? All this time?'],
      ]},
      { type: 'npc', sprite: 'powerpanel', x: 2, y: 8, talk: ['A charging station. A sticky note says: "Remember to SIT and charge, you big showboat! - love, M."'] },
      { type: 'npc', sprite: 'battery', x: 4, y: 8, talk: ['A HUGE battery. It is fully charged.'] },
      { type: 'sign', x: 8, y: 2, talk: ['A poster on the wall: "THE KLUCKY AND SPAMMY HOUR - LIVE TONIGHT!" Two puppets... well, one puppet and one robot... are grinning on it.'] },
      // TEAM UPGRADE: Fhara (a human mechanic) and Wingding Kaarla (Kaard's stylish twin sister).
      // They want to fight SPAM EMAIL NEW 2.0! (Upgrade Le Spam in his cave behind the waterfall first.)
      { type: 'npc', sprite: 'kaarla', x: 8, y: 6, hideIf: ['fharaDone', 'spamWired'], talk: [
        ['Wingding Kaarla', 'Do not touch the hair. Nobody touches the hair.'],
        ['Wingding Jester', 'KAARLA?! Kaard\'s twin sister?! You\'re down here TOO?!'],
        ['Wingding Kaarla', 'Hello, little brother. Come back when thy puppet is UPGRADED. We only fight the BEST.'],
      ]},
      { type: 'npc', sprite: 'fhara', x: 6, y: 6, hideIf: ['fharaDone', 'spamWired'], talk: [
        ['Fhara', 'Oh! Visitors! Hi! I\'m Fhara. I\'m a human. I fell down here AGES ago and now I fix robots!'],
        ['Wingding Kaarla', 'And I am Wingding Kaarla. The MOST stylish Wingding. We are TEAM UPGRADE.'],
        ['Fhara', 'We heard there\'s a puppet who got a super upgrade. If you ever meet the NEWER NEW... send him here!'],
      ]},
      { type: 'npc', sprite: 'fhara', x: 6, y: 6, hideIf: 'fharaDone', showIf: 'spamWired', battle: 'fharaduo', doneFlag: 'fharaDone', talk: [
        ['Fhara', 'Whoa, WHOA! Are those DOUBLE-coil wires?! You\'re HIM! Spam Email NEW 2.0!'],
        ['Wingding Kaarla', 'So THIS is the famous NEWER NEW. Hmph. Thy glasses are... acceptable.'],
        ['Wingding Jester', 'Wait... KAARLA?! Kaard\'s TWIN SISTER?! What are YOU doing down here?!'],
        ['Wingding Kaarla', 'Hello, little brother. I am being FABULOUS. Obviously.'],
        ['Fhara', 'We\'re Team Upgrade! I build the tech, Kaarla brings the style. And we want to test it against the BEST!'],
        ['Le Spam', 'A CHALLENGE?! For ME?! ...Partner, hold my hat. Oh wait. I do not HAVE a hat anymore.'],
        ['Wingding Kaarla', 'Just the puppet. The rest of you... SIT. And WATCH.'],
        ['Le Spam', 'THE NEWER NEW ACCEPTS! SHOWTIME!'],
      ]},
      { type: 'npc', sprite: 'kaarla', x: 8, y: 6, hideIf: 'fharaDone', showIf: 'spamWired', battle: 'fharaduo', doneFlag: 'fharaDone', talk: [
        ['Fhara', 'Whoa, WHOA! Are those DOUBLE-coil wires?! You\'re HIM! Spam Email NEW 2.0!'],
        ['Wingding Kaarla', 'So THIS is the famous NEWER NEW. Hmph. Thy glasses are... acceptable.'],
        ['Wingding Jester', 'Wait... KAARLA?! Kaard\'s TWIN SISTER?! What are YOU doing down here?!'],
        ['Wingding Kaarla', 'Hello, little brother. I am being FABULOUS. Obviously.'],
        ['Fhara', 'We\'re Team Upgrade! I build the tech, Kaarla brings the style. And we want to test it against the BEST!'],
        ['Le Spam', 'A CHALLENGE?! For ME?! ...Partner, hold my hat. Oh wait. I do not HAVE a hat anymore.'],
        ['Wingding Kaarla', 'Just the puppet. The rest of you... SIT. And WATCH.'],
        ['Le Spam', 'THE NEWER NEW ACCEPTS! SHOWTIME!'],
      ]},
      { type: 'npc', sprite: 'fhara', x: 6, y: 6, showIf: 'fharaDone', talk: [
        ['Fhara', 'I\'m drawing up blueprints of those wires! Spam 2.0 is my new favourite robot. Well. Puppet. Puppet-robot.'],
        ['Fhara', 'If you see Klucky Noodle, tell him I\'ve been keeping his workshop tidy! ...Mostly.'],
      ]},
      { type: 'npc', sprite: 'kaarla', x: 8, y: 6, showIf: 'fharaDone', talk: [
        ['Wingding Kaarla', 'Tell Kaard his hair is still not as swoopy as mine. He will know what it means.'],
        ['Wingding Jester', 'Hee hee! Wingding family reunion! Mom would be SO happy!'],
      ]},
      { type: 'npc', sprite: 'chest', x: 12, y: 9, givesItem: 'stardust', talk: ['A little toolbox with a star on the lid. Inside... a jar of Star Dust!', '(You got Star Dust!)'], talkAgain: ['The toolbox is empty now. Just a few screws.'] },
    ],
    tileText: {},
  },
  // ----------------------------------------------------------
  // ANNET'S MOTHER: a cosy little room at the end of the Pipe Maze.
  // THE COFFIN ROOM: at the top of the Long Staircase. A coffin with a LOCK... and a ladder on the right.
  coffinroom: {
    name: 'The Coffin Room',
    theme: 'castle',
    indoor: true,
    darkness: 0.65,
    tiles: [
      '###############',
      '###############',
      '#sssssssssssss#',
      '#sLsssssssssLs#',
      '#sssssssssssss#',
      '#ssssscccsssss#',
      '#ssssscccsssss#',
      '#ssssscccsssss#',
      '#ssssscccsssss#',
      '#ssssscccsssss#',
      '######sss######',
    ],
    exits: [
      { x: 6, y: 10, w: 3, h: 1, to: 'longstairs', toX: 5, toY: 3, dir: 'down' },
    ],
    objects: [
      // the COFFIN. Locked... until the Jester goes off on the villain route.
      { type: 'npc', sprite: 'coffin', x: 7, y: 3, hideIf: 'jesterLeft', talk: [
        'A tall, dusty coffin, wrapped in heavy chains. A big golden PADLOCK holds it shut.',
        '...',
        '*click.* *click.* Something inside is... ticking. Like a lock that is turning by itself.',
        ['Annet', 'Darlings, I do NOT like this room.'],
        ['Le Spam', 'Partner, coffins are for VAMPIRES. Or very sleepy people. Let us not find out which.'],
        ['Wingding Jester', '...Hee hee. A lock inside a coffin. Inside a mountain. It\'s locks all the way down.'],
      ]},
      { type: 'npc', sprite: 'coffinopen', x: 7, y: 3, showIf: 'jesterLeft', hideIf: 'jesterBossDone',
        states: [{ talk: [
          'The coffin is wide open. The padlock lies broken on the floor, snapped clean in half.',
          'Inside, there is no bottom. Just a red, glowing KEYHOLE... going down, down, down.',
          ['Annet', '...He went in there. I know it.'],
          ['Le Spam', 'Then so do we, partner. Nobody leaves the show without saying goodbye.'],
          'You climb into the keyhole...',
        ], goTo: { to: 'insidelock', toX: 9, toY: 11, dir: 'up' } }] },
      { type: 'npc', sprite: 'coffinopen', x: 7, y: 3, showIf: 'jesterBossDone', talk: ['The empty coffin. The red glow inside has gone out. It\'s just a box now.'] },
      // the LADDER on the right goes down to the split room
      { type: 'npc', sprite: 'ropeladder', x: 13, y: 6, setsFlag: 'climbSplit', talk: ['On the right wall there\'s a ladder going down. You can feel cold air AND hot air coming up it...'],
        teleport: { ifFlag: 'climbSplit', to: 'splitroom', toX: 10, toY: 3, dir: 'down', color: '#000' } },
    ],
    triggers: [
      { x: 6, y: 8, w: 3, h: 1, flag: 'coffinroomSeen', lines: [
        'At the top of the stairs is a cold, quiet room. In the middle stands a COFFIN.',
        ['Wingding Jester', 'Ooh. Spooky. Somebody\'s been reading the scary part of the code.'],
      ]},
    ],
    tileText: {},
  },
  // ----------------------------------------------------------
  // THE SPLIT ROOM: down the ladder in the coffin room. One half is WET, one half is HOT.
  // On the VILLAIN ROUTE this is where Wingding Jester leaves the party...
  splitroom: {
    name: 'The Split Room',
    theme: 'castle',
    indoor: true,
    darkness: 0.35,
    tiles: [
      '####################',
      '####################',
      '#uuuuuuuussbbbbbbbb#',
      '#u~~uuuuussbbbbvvbb#',
      '#u~~~uuuussbbbvvvbb#',
      '#uu~~uuuussbbbbvvbb#',
      '#uuuuuu~ussbvbbbbbb#',
      '#uuuuu~~ussbvvbbbbb#',
      '#u~uuuuuussbbbbbbvb#',
      '#u~~uuuuussbbbbbvvb#',
      '#uuuuuuuussbbbbbbbb#',
      '####################',
    ],
    exits: [],
    objects: [
      { type: 'npc', sprite: 'ropeladder', x: 10, y: 2, setsFlag: 'climbCoffin', talk: ['The ladder goes back up to the coffin room.'],
        teleport: { ifFlag: 'climbCoffin', to: 'coffinroom', toX: 12, toY: 6, dir: 'left', color: '#000' } },
      { type: 'sign', x: 4, y: 2, talk: ['A soggy sign: "THE WET SIDE. Mind the puddles. And the bigger puddles."'] },
      { type: 'sign', x: 15, y: 2, talk: ['A very toasty sign: "THE HOT SIDE. Please do not lick the lava."', ['Le Spam', 'Who would lick the la-- ...Partner, put your tongue AWAY.']] },
    ],
    triggers: [
      // normal route: a fun look around
      { x: 9, y: 4, w: 2, h: 1, flag: 'splitSeen', unless: 'villain', lines: [
        'The room is split right down the middle!',
        'On the LEFT, everything is dripping wet. Puddles, pools, and a gentle *drip... drip...*',
        'On the RIGHT, everything is HOT. Bubbling lava, and the air wobbles like jelly.',
        ['Annet', 'Half rain, half sauna. How very dramatic, darlings.'],
        ['Le Spam', 'My left wires are cold and my right wires are SIZZLING. I feel like a toaster in a bath.'],
        ['Wingding Jester', 'Hee hee! A room that can\'t make up its mind! Just like ME!'],
      ]},
      // VILLAIN ROUTE: Wingding Jester leaves...
      { x: 9, y: 4, w: 2, h: 1, flag: 'jesterLeft', if: 'villain', leaves: 'jester', lines: [
        'The room is split right down the middle. Cold water on one side. Hot lava on the other.',
        'Wingding Jester stops right on the line between them. He isn\'t smiling.',
        ['Wingding Jester', '...'],
        ['Wingding Jester', 'Hey. You. The one holding the keys.'],
        ['Wingding Jester', 'I\'ve watched what you\'ve been doing. All those monsters that didn\'t get to go home.'],
        ['Wingding Jester', 'Somebody has to STOP this. And I think... it has to be me.'],
        ['Annet', 'Darling? What are you talking about?'],
        ['Wingding Jester', 'I have to go and do something. Something IMPORTANT. Don\'t follow me.'],
        ['Le Spam', 'Partner, wait! Where are you GOING?!'],
        ['Wingding Jester', '...Hee hee. To the lock. Where else?'],
        'Wingding Jester jumps over the lava and vanishes in a puff of purple smoke.',
        '*JINGLE.* The sound of his bells fades away...',
        '(Wingding Jester left the party.)',
        ['Annet', '...The coffin. The lock. He went back up there. I just know it.'],
      ]},
    ],
    tileText: {},
  },
  // ----------------------------------------------------------
  // INSIDE THE LOCK: through the keyhole in the coffin. In the middle is a GIANT LOCK... with the Jester inside.
  // VILLAIN ROUTE FINAL BOSS: Wingding Jester. He dodges EVERY SECOND attack!
  insidelock: {
    name: 'Inside the Lock',
    theme: 'castle',
    indoor: true,
    darkness: 0.5,
    tiles: [
      '###################',
      '###################',
      '###kkkkkkkkkkkkk###',
      '##kkkkkkkkkkkkkkk##',
      '#kkkkkkkkkkkkkkkkk#',
      '#kkkkkkkkkkkkkkkkk#',
      '#kkkkkkkkkkkkkkkkk#',
      '##kkkkkkkkkkkkkkk##',
      '####kkkkkkkkkkk####',
      '#######kkkkk#######',
      '########kkk########',
      '########kkk########',
      '########kkk########',
    ],
    exits: [
      { x: 8, y: 12, w: 3, h: 1, to: 'coffinroom', toX: 7, toY: 5, dir: 'down', lines: ['You climb back out of the keyhole, into the coffin room.'] },
    ],
    objects: [
      { type: 'npc', sprite: 'giantlock', x: 9, y: 5, scale: 2.5, hideIf: 'jesterBossDone', battle: 'jestervillain', doneFlag: 'jesterBossDone', talk: [
        'In the middle of the room stands a GIANT LOCK, as big as a house. Its keyhole glows red.',
        'From inside it... the jingle of bells.',
        ['Annet', 'JESTER! We know you\'re in there!'],
        'The keyhole flashes. A purple shape steps out of the light.',
        ['Wingding Jester', '...I TOLD you not to follow me.'],
        ['Wingding Jester', 'You want to know what this place is? It\'s THE LOCK. The thing that holds this whole world together.'],
        ['Wingding Jester', 'And YOU... you\'ve been breaking things. So I\'m going to stand right here and be the lock myself.'],
        ['Le Spam', 'Partner, we are your FRIENDS! We came all this way!'],
        ['Wingding Jester', 'Then show me. Show me you can still be STOPPED.'],
        ['Wingding Jester', 'Oh, and a little tip... I\'m the Support. I\'ve watched EVERY one of your attacks.'],
        ['Wingding Jester', 'I know exactly when to DODGE. Hee hee hee...'],
      ]},
      { type: 'npc', sprite: 'giantlock', x: 9, y: 5, scale: 2.5, showIf: 'jesterBossDone', talk: [
        'The giant lock is cracked right down the middle. Its keyhole doesn\'t glow anymore.',
        ['Wingding Jester', 'Hee hee... I liked it better as a lock. Oh well!'],
      ]},
    ],
    tileText: {},
  },
  // ----------------------------------------------------------
  // THE SKY ABOVE THE MOUNTAIN: hold up the golden feather in the Hollow Landing and you float up here.
  // At the top of the golden road lives OMNIO, a LITERAL GOD. Say YES to take the TEST OF THE GODS!
  heaven: {
    name: 'The Sky Above',
    theme: 'heaven',
    starry: true,
    darkness: 0,
    tiles: [
      '#####################',
      '#####################',
      '#####################',
      '#####################',
      '#######zzzzzzz#######',
      '######zzzzqzzzz######',
      '#####zzzzzqzzzzz#####',
      '#####zzzzzqzzzzz#####',
      '######zzzzqzzzz######',
      '#######zzzqzzz#######',
      '##zzz####zqz####zzz##',
      '#zzzzz###zqz###zzzzz#',
      '#zzzzzzzzzqzzzzzzzzz#',
      '#zzzzz###zqz###zzzzz#',
      '##zzz####zqz####zzz##',
      '#########zqz#########',
      '#########zqz#########',
      '#########zzz#########',
    ],
    exits: [
      { x: 9, y: 17, w: 3, h: 1, to: 'landing', toX: 10, toY: 5, dir: 'down', lines: ['You hop off the edge of the cloud and float gently back down into the Hollow Landing. Floof.'] },
    ],
    objects: [
      // OMNIO, GOD OF LITERALLY EVERYTHING
      { type: 'npc', sprite: 'omnio', x: 10, y: 6, scale: 3, hitW: 26, hitH: 40, glow: 90, heals: true,
        battleIf: { flag: 'godTest', enemy: 'omnio', doneFlag: 'godDone' },
        states: [
          { if: 'godDone', talk: [
            ['Omnio', 'My FAVOURITE mortals! Come and float with me any time you like.'],
            ['Omnio', 'Psst. Don\'t tell anyone, but I still think about that juggling. And that TV jingle.'],
            ['Wingding Jester', 'Hee hee! We\'re a god\'s favourites! That HAS to be worth extra points!'],
            'Omnio\'s warm light fills everyone up. (HP fully restored!)',
          ]},
          { if: 'metOmnio', talk: [
            ['Omnio', 'You came BACK! Nobody ever comes back! Have you thought about it?'],
            { who: 'Omnio', text: 'Will you take the TEST OF THE GODS?', choices: {
              'Yes': [['Omnio', 'WONDERFUL! Stretch your little souls! Here... we... GO!']],
              'No': [['Omnio', 'That\'s fine! Totally fine. I will just float here. For another ten thousand years.'], 'Omnio\'s warm light fills everyone up anyway. (HP fully restored!)'],
            }, flags: { 'Yes': 'godTest' } },
          ]},
          { setsFlag: 'metOmnio', talk: [
            'At the top of the golden road floats someone ENORMOUS.',
            'Their robe is made of light. Their face is a little piece of the night sky, full of twinkling stars.',
            'A golden halo spins over their head, with tiny planets going round it.',
            ['Omnio', '...'],
            ['Omnio', 'OH! VISITORS! Nobody EVER visits!'],
            ['Omnio', 'Ahem. *cough cough* I mean... BEHOLD, MORTALS!'],
            ['Omnio', 'I AM OMNIO! GOD OF THE SKY, THE MOUNTAIN, THE CAVES, THE MUSHROOMS, AND LITERALLY EVERYTHING ELSE!'],
            ['Annet', 'Darling... are you saying you\'re a GOD?'],
            ['Omnio', 'A LITERAL god. Not a "wow, you\'re a legend" god. Not a "this sandwich is godly" god. An ACTUAL one.'],
            ['Le Spam', 'PARTNER! A REAL GOD! A ONCE-IN-A-LIFETIME CUSTOMER! Sir! Madam! Your Holiness! Would you like an EXTENDED WARRANTY on the UNIVERSE?!'],
            ['Omnio', '...How much is it?'],
            ['Le Spam', 'For YOU? Only three easy payments of [[ETERNITY]]!'],
            ['Omnio', 'Hmm. Tempting. I will think about it for a thousand years.'],
            ['Wingding Jester', 'Hee hee! Hey, Mister God! Did YOU make the one holding the keys?'],
            ['Omnio', '...The player? No. Nobody made them. They\'re making THIS. That\'s the best kind of magic there is.'],
            ['Omnio', 'I DID make that leaf pile you landed on, though. You\'re welcome.'],
            ['Annet', 'THAT was you?! Ten out of ten, darling! Very crunchy!'],
            ['Omnio', 'Now! Anyone brave enough to float all the way up here may take... the TEST OF THE GODS!'],
            ['Omnio', 'Don\'t worry. Gods don\'t do knock-outs. If you fall over, I\'ll just pick you back up.'],
            { who: 'Omnio', text: 'Will you take the TEST OF THE GODS?', choices: {
              'Yes': [['Omnio', 'WONDERFUL! I have been practising my attacks for TEN THOUSAND YEARS!'], ['Wingding Jester', '...TEN THOUSAND?!']],
              'No': [['Omnio', 'Oh. That\'s fine. Totally fine. I will just... float here.'], ['Omnio', 'Here, have a little blessing anyway.'], 'A warm golden light fills the whole party. (HP fully restored!)'],
            }, flags: { 'Yes': 'godTest' } },
          ]},
        ]},
      // the left cloud: a save crystal (even gods save their game)
      { type: 'save', x: 2, y: 12 },
      { type: 'sign', x: 3, y: 10, talk: ['A sign made of cloud: "THE SKY ABOVE THE MOUNTAIN. Population: 1 (a god). Please wipe your feet."'] },
      // the right cloud: a present
      { type: 'npc', sprite: 'chest', x: 18, y: 12, givesItem: 'goldenleaf', talk: ['A little golden chest, sitting on a cloud. A note says "FOR VISITORS. (There have been none.)"', '(You got a Golden Leaf!)'], talkAgain: ['The golden chest is empty. Omnio has drawn a smiley face inside it.'] },
    ],
    triggers: [],
    enterEvent: {
      flag: 'heavenSeen',
      lines: [
        'Up... up... UP... out through the hole in the mountain, past the clouds, past the birds...',
        'You land softly on a big, fluffy cloud. Up here, the sky is FULL of stars.',
        'A golden road leads up to... someone. Someone very, very big.',
        ['Annet', 'Darlings... I think we\'re ABOVE the mountain.'],
        ['Wingding Jester', 'Hee hee! We went UP! I thought up was GONE!'],
      ],
    },
    tileText: {
      'z': ['A fluffy cloud. It is surprisingly bouncy.'],
      'q': ['The golden road. It is so shiny you can see your face in it.'],
    },
  },
  // THE LONG STAIRCASE: the stairs in the corner of Klucky's secret stage room. They go UP... and UP...
  longstairs: {
    name: 'The Long Staircase',
    theme: 'castle',
    indoor: true,
    darkness: 0.6,
    tiles: [
      '###########',
      '####^^^####',
      '###sssss###',
      '###L^^^L###',
      '####^^^####',
      '####^^^####',
      '###L^^^L###',
      '####^^^####',
      '####^^^####',
      '###L^^^L###',
      '####^^^####',
      '####^^^####',
      '####^^^####',
      '####sss####',
    ],
    exits: [
      { x: 4, y: 13, w: 3, h: 1, to: 'kluckyroom', toX: 4, toY: 3, dir: 'down' },
      { x: 4, y: 1, w: 3, h: 1, to: 'coffinroom', toX: 7, toY: 9, dir: 'up' },
    ],
    objects: [],
    triggers: [
      { x: 4, y: 9, w: 3, h: 1, flag: 'longstairsSeen', lines: [
        'The stairs go up... and up... and UP.',
        ['Le Spam', 'Partner... my wires are getting TIRED. Are we there yet?'],
        ['Annet', 'Keep climbing, darling. Every good show has a big staircase.'],
      ]},
    ],
    tileText: {},
  },
  annetmum: {
    name: 'A Cosy Room',
    theme: 'castle',
    indoor: true,
    darkness: 0.3,
    tiles: [
      '###############',
      '###############',
      '#sssssssssssss#',
      '#sssssccccssss#',
      '#ssssccccccsss#',
      '#ssssccccccsss#',
      '#ssssccccccsss#',
      '#sssssccccssss#',
      '#sssssssssssss#',
      '#sssssssssssss#',
      '#######s#######',
    ],
    exits: [
      { x: 7, y: 10, w: 1, h: 1, to: 'powerstation', toX: 8, toY: 2, dir: 'down', lines: ['You take a little shortcut ladder back down to the power station.'] },
    ],
    objects: [
      { type: 'sofa', x: 2, y: 3, w: 3, h: 1, color: '#ff9ac8', dark: '#d86a9a', talk: ['A soft pink sofa covered in knitted cushions. One has a little TV stitched on it.', ['Neon Gloves', '*bzzt* That\'s where I sit to save power. She matched our hoodies on PURPOSE, you know. Blue for me, pink for her.']] },
      { type: 'tvconsole', x: 11, y: 3, w: 2, h: 1, show: 'annet', talk: ['An old TV is playing a tape of a tiny TV-headed kid singing on a stage.', ['Annet', '...That\'s ME. That was my very first show. I was four.']] },
      { type: 'npc', sprite: 'klucky', x: 9, y: 3, scale: 1.6, showIf: 'metAnnetMum', hideIf: 'kluckyGloves', setsFlag: 'kluckyGloves', talk: [
        ['Klucky Noodle', 'Ahh, my two favourite people in the WHOLE underground. Well, three. Hi, Spammy\'s boy!'],
        ['Klucky Noodle', '...Whoops. Battery\'s dropping again. If I don\'t sit down soon, I\'ll unpower right here on the carpet.'],
        ['Klucky Noodle', 'But I\'m NOT sitting this show out. So I\'ve got a better idea!'],
        ['Mama Noodle', 'Klucky. Don\'t you dare do the glove thing in my living room.'],
        ['Klucky Noodle', 'Too late, honey! Love you! ...SHOWTIME!'],
        '* BZZZZT! * Klucky Noodle folds himself up in a flash of pink and blue light...',
        '...and two glowing gloves land on Annet\'s hands. Perfect fit.',
        ['Neon Gloves', '*bzzt* Ahh, much better. Gloves mode uses hardly ANY power. Let\'s go get \'em, kiddo!'],
        ['Mama Noodle', '*sigh* Bring him back in one piece, sweetheart. Both pieces. Left AND right.'],
        '(Klucky Noodle is riding along as the Neon Gloves again!)',
      ]},
      // MAMA NOODLE'S SECRET BOOK: a guide to every secret in the game, hidden in the bookshelf.
      { type: 'npc', sprite: 'bookshelf', x: 12, y: 8, states: [
        { if: 'secretBook', talk: [
          'You pull out the pink book again. "THE SECRET BOOK - by Mama Noodle. TOP SECRET! (except for Annet)"',
          "~ PAGE 1 ~ The very first secret: in SCORCHWORKS, walk into the smoke at the top. Go UP, LEFT, UP, LEFT, RIGHT. Brushwick's painting is a door!",
          "~ PAGE 2 ~ In the castle's GREAT HALL, take the narrow passage in the top-right. Go UP, RIGHT, RIGHT, RIGHT, UP, LEFT. Something in the mirror looks just like you...",
          "~ PAGE 3 ~ In FROSTFOLD there is a turquoise tree that doesn't match the others. Give it a shake! A metal door opens and leads to GLIMMERFALLS.",
          "~ PAGE 4 ~ At Glimmerfalls, don't be scared of the water. Walk INTO the waterfalls! Left: a fishy house. Right: a cave with an upgrade machine.",
          "~ PAGE 5 ~ Frostfold's RED DOOR wants a code: 2 0 2 6 2 6 v. Inside: a Secret Sundae! A bunker KEY hides behind the middle house.",
          '~ PAGE 6 ~ Inside the LITTLE CASTLE, look behind the curtain in the corner. The keypad code is TVUPGRADE. Something in there makes TVs shine.',
          '~ PAGE 7 ~ In the LAB, the red tube is a long way down. The Old Lab is at the bottom. Check the top-left corner for a carousel with jester-hat seats.',
          "~ PAGE 8 ~ Behind the POWER CORE, a ladder goes to the Pipe Maze. UP, UP, UP, UP, LEFT, LEFT, RIGHT finds me! LEFT first: an old turtle. RIGHT first: a workshop.",
          '~ PAGE 9 ~ At the very START, in the Hollow Landing, look in the dark top-left corner. A golden feather! Hold it up to the light and... well. Look UP.',
          "~ LAST PAGE ~ That's every secret I found in twenty years, sweetheart. If you find one I missed... write it in here for me. Love, Mum. xx",
        ]},
        { setsFlag: 'secretBook', talk: [
          'A cosy bookshelf full of old books. Most of them are about knitting.',
          'But one PINK book is sticking out a little... and it is twinkling.',
          ['Wingding Jester', 'Ooh! A twinkly book! Twinkly things are ALWAYS secret things! Hee hee!'],
          'You pull it out. On the cover, in sparkly pink pen: "THE SECRET BOOK - by Mama Noodle. TOP SECRET! (except for Annet)"',
          ['Mama Noodle', '...Oh! You found my book! I spent YEARS exploring the underground looking for your father, sweetheart.'],
          ['Mama Noodle', 'I wrote down every secret place I ever found. Go on, have a read. It\'s yours now.'],
          "~ PAGE 1 ~ The very first secret: in SCORCHWORKS, walk into the smoke at the top. Go UP, LEFT, UP, LEFT, RIGHT. Brushwick's painting is a door!",
          "~ PAGE 2 ~ In the castle's GREAT HALL, take the narrow passage in the top-right. Go UP, RIGHT, RIGHT, RIGHT, UP, LEFT. Something in the mirror looks just like you...",
          "~ PAGE 3 ~ In FROSTFOLD there is a turquoise tree that doesn't match the others. Give it a shake! A metal door opens and leads to GLIMMERFALLS.",
          "~ PAGE 4 ~ At Glimmerfalls, don't be scared of the water. Walk INTO the waterfalls! Left: a fishy house. Right: a cave with an upgrade machine.",
          "~ PAGE 5 ~ Frostfold's RED DOOR wants a code: 2 0 2 6 2 6 v. Inside: a Secret Sundae! A bunker KEY hides behind the middle house.",
          '~ PAGE 6 ~ Inside the LITTLE CASTLE, look behind the curtain in the corner. The keypad code is TVUPGRADE. Something in there makes TVs shine.',
          '~ PAGE 7 ~ In the LAB, the red tube is a long way down. The Old Lab is at the bottom. Check the top-left corner for a carousel with jester-hat seats.',
          "~ PAGE 8 ~ Behind the POWER CORE, a ladder goes to the Pipe Maze. UP, UP, UP, UP, LEFT, LEFT, RIGHT finds me! LEFT first: an old turtle. RIGHT first: a workshop.",
          '~ PAGE 9 ~ At the very START, in the Hollow Landing, look in the dark top-left corner. A golden feather! Hold it up to the light and... well. Look UP.',
          "~ LAST PAGE ~ That's every secret I found in twenty years, sweetheart. If you find one I missed... write it in here for me. Love, Mum. xx",
          ['Le Spam', 'A STRATEGY GUIDE! WRITTEN BY A MUM! THE MOST POWERFUL KIND!'],
          ['Annet', 'Thank you, Mum. I\'ll keep it right next to my heart, darling. Well. Next to my screen.'],
          '(You found THE SECRET BOOK! Check the bookshelf any time to read it again.)',
        ]},
      ]},
      { type: 'npc', sprite: 'annetmum', x: 6, y: 3, scale: 1.6, states: [
        { if: 'kluckyGloves', talk: [
          ['Mama Noodle', 'Stay as long as you like, sweetheart. There\'s always tea, and there\'s always a stage for you here.'],
          ['Mama Noodle', 'And YOU, Mister Gloves. Don\'t let your battery run down. I mean it.'],
          ['Neon Gloves', '*bzzt* Yes, honey.'],
        ]},
        { if: 'metAnnetMum', talk: [
          ['Mama Noodle', 'Stay as long as you like, sweetheart. There\'s always tea, and there\'s always a stage for you here.'],
          ['Mama Noodle', 'Now, go and say hello to your father before his battery runs out.'],
        ]},
        { if: 'kluckyDone', setsFlag: 'metAnnetMum', talk: [
          'A very TALL robot in a glowing PINK hoodie stands in the middle of the room, hood up. She looks a LOT like Klucky Noodle.',
          'Her screen flickers... and shows a big, wobbly smile.',
          ['Mama Noodle', '...Annet? My little Annet? Is that really you?'],
          ['Annet', '...Mum?'],
          ['Annet', 'MUM!'],
          'Annet runs across the room and hugs her. Their screens both go fuzzy and pink.',
          ['Mama Noodle', 'Oh, sweetheart. You got so BIG. And so SHINY! Look at that star!'],
          ['Annet', 'Mum, I... I thought I\'d never find you. I found Dad. He\'s, um...'],
          ['Neon Gloves', '*bzzt* Hi, honey! It\'s me! I\'m gloves now!'],
          ['Mama Noodle', '...Klucky? KLUCKY NOODLE, why are you a pair of GLOVES?!'],
          ['Neon Gloves', 'Long story! There were lasers. And a big finale. You\'d have LOVED it.'],
          ['Neon Gloves', '...But, honey... seeing you again... I feel... I feel my batteries CHARGING!'],
          'The Neon Gloves start to glow. Brighter... and BRIGHTER... pink and blue light fills the whole room!',
          '* BZZZZZZZT! *',
          'The gloves float off Annet\'s hands, spin through the air, and... unfold!',
          'Arms. Legs. A neon blue hoodie with the hood up. A blue screen face with one pink eye and one blue eye.',
          ['Klucky Noodle', '...TA-DAAA! Klucky Noodle is BACK, baby! In the FLESH! ...Well. In the METAL!'],
          ['Annet', 'DAD!'],
          ['Mama Noodle', 'Oh, KLUCKY!'],
          'Klucky Noodle sweeps Mama Noodle up in a huge, clanky hug.',
          ['Klucky Noodle', 'I missed you SO much. Every single day. Even as gloves.'],
          ['Mama Noodle', '*sniff* Twenty years and you haven\'t changed one bit, you big showboat.'],
          'Klucky Noodle\'s screen flickers. His knees wobble.',
          ['Mama Noodle', 'Klucky! SIT DOWN before you unpower! You know this old body drains its battery standing up!'],
          ['Klucky Noodle', 'Heh... right, right. Still a few loose wires from the old days, kiddo. If I stand around too long, I power down... and that could damage my form.'],
          ['Mama Noodle', 'I came down here looking for your father, Annet. The maze kept me safe from the lock-builder\'s spies. Nobody can find their way through it.'],
          ['Le Spam', 'Up, up, up, up, left, left, right! Easy, partner!'],
          ['Mama Noodle', '...Well. Nobody EXCEPT you lot, apparently.'],
          ['Wingding Jester', 'Hee hee! The player is VERY good at mazes!'],
          ['Mama Noodle', 'Annet, sweetheart. Whatever is waiting up in that tower... you go and give it the best show of your life.'],
          ['Klucky Noodle', 'Your mum and I will be right here, cheering the LOUDEST. Every step!'],
          ['Annet', '...Thank you, Mum. I love you.'],
          'Mama Noodle pulls a little knitted scarf with a TV on it out of her hoodie pocket.',
          ['Mama Noodle', 'Here. I\'ve been knitting this for you for YEARS. I always knew you\'d come.'],
          '(Annet got the biggest hug in the whole underground. Annet feels VERY loved.)',
        ]},
      ], talk: [
        'A very TALL robot in a glowing PINK hoodie stands in the middle of the room, hood up. She looks a LOT like Klucky Noodle.',
        ['Mama Noodle', '...Annet? My little Annet?! Oh, sweetheart, you found me!'],
        ['Annet', 'MUM!'],
        'Annet runs across the room and hugs her. Their screens both go fuzzy and pink.',
        ['Mama Noodle', 'I came down here years ago looking for your father. Have you seen him? Klucky Noodle? Loud? VERY shiny?'],
        ['Annet', '...Not yet, Mum. But I\'ll find him. I promise.'],
        ['Mama Noodle', 'I know you will, sweetheart. You always did love a big finale.'],
      ]},
    ],
    tileText: {},
  },
  kluckyroom: {
    name: '? ? ?',
    theme: 'castle',
    indoor: true,
    darkness: 0.55,
    tiles: [
      '#################',
      '####^^###########',
      '##ss^^ssssssssss#',
      '##sLssscccccsLss#',
      '##sssssccccccsss#',
      '##sssssccccccsss#',
      '##ssssscccccssss#',
      '##sssssccccccsss#',
      '##sssssccccccsss#',
      '##ssssscccccssss#',
      '##sssssccccccsss#',
      '##sssssccccccsss#',
      '#################',
    ],
    exits: [
      { x: 4, y: 1, w: 2, h: 1, to: 'longstairs', toX: 5, toY: 12, dir: 'up', lines: ['Hidden in the dark corner, behind the stage... a staircase going UP.'] },
    ],
    objects: [
      { type: 'npc', sprite: 'ropeladder', x: 8, y: 12, talk: ['The ladder goes back up to the power station.'], setsFlag: 'climbKlucky',
        teleport: { ifFlag: 'climbKlucky', to: 'powerstation', toX: 9, toY: 7, dir: 'down', color: '#000' } },
      { type: 'pit', x: 14, y: 10, showIf: 'kluckyDone', setsFlag: 'pitJump', talk: [
        'A deep, dark pit at the end of the hall. You can\'t see the bottom.',
        '*THOOM.* ...*thoom.*',
        'Something down there is making that sound.',
        ['Neon Gloves', '*bzzt* Kiddo... even I never went down THAT far.'],
        ['Annet', 'Well, darlings. The show must go on. Everybody hold hands!'],
        'The heroes jump into the pit...',
      ], teleport: { ifFlag: 'pitJump', setsFlag: 'metKaard', to: 'landing', toX: 10, toY: 5, dir: 'down', color: '#000', lines: [
        '...down, down, down...',
        '*FWUMP!* The heroes land in a heap on a pile of soft, crunchy leaves.',
        ['Annet', '...Wait. These leaves. I KNOW these leaves.'],
        ['Le Spam', 'Partner... this is where it all STARTED! The Hollow Landing! The very first place we fell!'],
        ['Wingding Jester', 'Down, down, down the hole we go... and we ended up right back at the start! HA HA HA!'],
        ['Wingding Jester', 'Psst. YOU. The one holding the keys. Remember this place? I do.'],
        '*THOOM.* The sound is louder here. It is coming from somewhere close...',
        '*THOOM.* A tall blue figure steps out of the shadows, stamping a very fancy shoe.',
        ['Wingding Kaard', 'AT LAST! Do you KNOW how long I have been stomping down here to get thy attention?!'],
        ['Wingding Jester', '...KAARD?! Big brother?!'],
        ['Wingding Kaard', 'Indeed! \'Tis I! Wingding KAARD! Tallest, bluest, and most magnificently HAIRED of all the Wingdings!'],
        ['Annet', 'Darling, your brother has... a LOT of hair.'],
        ['Wingding Kaard', 'Thank you. It takes four hours every morning.'],
      ] } },
      { type: 'npc', sprite: 'battery', x: 8, y: 3, showIf: 'kluckyDone', talk: [
        'The stage is quiet now. A little pink and blue sparkle still floats where Klucky Noodle stood.',
        ['Neon Gloves', '*bzzt* Ahh, the old stage. We really brought the house down, eh kiddo?'],
      ]}
    ],
    triggers: [
      { x: 2, y: 7, w: 14, h: 2, flag: 'kluckyDone', battle: 'klucky', lines: [
        'It is completely dark down here.',
        '...',
        '*CLUNK!* A spotlight turns on. Then another. And another!',
        'A huge stage lights up with pink and blue neon. Something BIG and SHINY rises up out of the floor...',
        ['Klucky Noodle', 'LADIES! GENTLEMEN! JESTERS AND PUPPETS AND TVs!'],
        ['Klucky Noodle', 'Welcome... to... THE KLUCKY NOODLE SHOW!'],
        ['Annet', '...That voice. No. It can\'t be.'],
        ['Klucky Noodle', 'And who do we have here? A purple jester, a puppet with wings... and a...'],
        ['Klucky Noodle', '...a TV. With a red suit.'],
        ['Klucky Noodle', '...ANNET? My little STAR? Is that... YOU?'],
        ['Annet', 'DAD?!'],
        ['Wingding Jester', 'WHAT?! Annet\'s DAD is a giant shiny ROBOT?!'],
        ['Klucky Noodle', 'Kungpao rebuilt me with robot parts after the accident. Now I guard the power... and I put on SHOWS!'],
        ['Klucky Noodle', 'My little star, all grown up! But a Noodle never skips a show. Let\'s see what you\'ve LEARNED!'],
        ['Annet', 'Oh, it is ON, Dad.'],
      ]},
    ],
    tileText: {},
  },
};

// The secret path in Scorchworks. Change the arrows to change the secret!
const SECRET_SCORCH = {
  sequence: ['up', 'left', 'up', 'left', 'right'],
  room: 'smoke',
  goal: { to: 'gallery', toX: 7, toY: 7, dir: 'up' },
  lost: { to: 'scorch', toX: 5, toY: 3, dir: 'down', lines: ['You got lost in the smoke and wandered back to where you started.'] },
};

const SECRET_CASTLE = {
  sequence: ['up', 'right', 'right', 'right', 'up', 'left'],
  room: 'castlemaze',
  goal: { to: 'mirrorroom', toX: 7, toY: 8, dir: 'up' },
  lost: { to: 'castlehall', toX: 21, toY: 4, dir: 'down', lines: ['The corridors all look the same... You end up back in the great hall.'] },
};

// All the secret paths. Exits use  to: '@secret', path: 'castle'
const SECRETS = { scorch: SECRET_SCORCH, castle: SECRET_CASTLE };
