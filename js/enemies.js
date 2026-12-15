// ============================================================
//  ENEMIES, ITEMS AND MOVES  -  Harrison, make your own monsters here!
//
//  Each enemy has:
//    name, hp, attack, defense  - its stats
//    intro                      - text when the battle starts
//    flavor                     - random text shown each turn
//    acts                       - things Annet and Le Spam can do with ACT
//                                 (mercy goes up; at 100% you can SPARE it)
//    turns                      - what it says and which attack it uses
//
//  ATTACK PATTERNS you can use:  'drops', 'pellets', 'icecubes',
//    'bubbles', 'fountain', 'icetrap', 'toast', 'embers', 'barrage',
//    'static', 'deals', 'chaos', 'combo', 'crumbs', 'baguettes',
//    'starfall', 'planets', 'halo', 'heavenly'   (Omnio's god powers!)
// ============================================================

const ENEMIES = {

  freshener: {
    gold: 20,              // money (G) you get after the battle
    name: 'Freshener Cold',
    sprite: 'cooler',
    hp: 70,
    attack: 3,
    defense: 0,
    tutorial: true,       // a teaching fight: it can't knock you out
    noKill: true,
    intro: 'Freshener Cold bubbles up to say hello!',
    introSay: [
      'Well HEY there, new hires! Fresh faces! Get it? FRESH?',
      'Name\'s FRESHENER COLD. I keep things cool around here.',
      'You look lost! Lemme show ya how fights work down here.',
      'Each of you picks a move: FIGHT, ACT, ITEM, SPARE or DEFEND.',
      'Go on! Try something! I don\'t bite. I\'m a water cooler!',
    ],
    flavor: [
      'Freshener Cold gurgles cheerfully.',
      'Smells like mint and office carpet.',
      'Freshener Cold offers everyone a paper cup.',
    ],
    hurtLines: ['Ow! Hey! Watch the jug!', 'OOF! That\'s gonna leave a dent!', 'Rude! I\'m PRICEY, you know!'],
    // What happens if you beat it before the shadowy figure shows up.
    defeatLines: [
      'Freshener Cold cracks right down the middle!',
      ['Freshener Cold', 'N-no... my beautiful jug... You new hires were supposed to be EASY...'],
      'Freshener Cold shatters into a pile of ice cubes and melts away.',
      ['???', '...'],
      ['???', 'Hm. It seems you did not need my help after all.'],
      ['???', 'Go east, to Burrowby. And be careful. Not everything down here is so... easy to break.'],
      'The shadowy figure melts into the darkness.',
      ['Wingding Jester', 'We beat the tutorial boss! ACHIEVEMENT UNLOCKED! Ding!'],
      ['Le Spam', 'Partner, did you see that? Who was that shadowy fella?'],
      ['Annet', 'No idea, darling. But I have a feeling we\'ll be seeing them again.'],
    ],
    defeatShadow: [3, 6],
    startsRoute: true,         // beating it starts the VILLAIN ROUTE (see config.js)      // which lines the shadowy figure is on screen
    acts: [
      { name: 'Check', text: 'FRESHENER COLD - ATK 3 DEF 0. A friendly office water cooler. Very helpful. Very friendly. Very...' },
      { name: 'Interview', by: 'annet', mercy: 10, text: [
        'Annet holds out her microphone. "Tell the viewers about yourself!"',
        '"Oh, me? I just LOVE helping newcomers! Helping them right into my tank! I mean... HA HA."',
      ]},
      { name: 'Make a Deal', by: 'lespam', mercy: 10, text: [
        'Le Spam offers to sell Freshener Cold a slightly used bucket.',
        '"A bucket? Pal, I AM a bucket. A fancy one."',
      ]},
    ],
    turns: [
      { say: [
          'Nice moves! Now it\'s MY turn.',
          'See that little yellow heart? That\'s your SOUL. It\'s the most important part of you!',
          'And that\'s its SPADE. It points whichever way you press the ARROW KEYS.',
          'Point the spade at an attack to BLOCK it! Try it on my practice drops!',
        ], pattern: 'drops', time: 300 },
      { say: [
          'Great job, new hires! Now, these little white things are FRIENDSHIP PELLETS.',
          'Put that spade away and run INTO them! They\'re good for you. Trust me!',
        ], pattern: 'pellets', time: 280 },
      { say: [
          '...',
          'Heh. Heh heh heh.',
          'You actually TRUSTED me? Down here, it\'s every cup for itself!',
          'Do you know what three surface SOULS are worth? A FORTUNE! I\'ll keep them on ICE!',
        ], pattern: 'icetrap', time: 200, then: 'rescue' },
    ],
  },

  toaster: {
    gold: 30,              // money (G) you get after the battle
    name: 'Sir Toastington',
    sprite: 'toaster',
    hp: 60,
    attack: 4,
    defense: 1,
    intro: 'Sir Toastington blocks the bridge! He smells like breakfast.',
    flavor: [
      'Sir Toastington polishes his chrome armour.',
      'The smell of burnt bread fills the air.',
      'Sir Toastington\'s lever clicks menacingly.',
      'Somewhere, a smoke alarm goes off.',
    ],
    hurtLines: ['Gah! A dent in my chrome!', 'You fight with honour... and CRUMBS!', 'My crusts! My beautiful crusts!'],
    acts: [
      { name: 'Check', text: 'SIR TOASTINGTON - ATK 4 DEF 1. A knightly toaster. Was a breakfast appliance until the King gave him a job.' },
      { name: 'Interview', by: 'annet', mercy: 35, text: [
        'Annet: "Sir Toastington! What does a knight eat for breakfast?"',
        '"...Toast. It is ALWAYS toast. Thank you for asking. Nobody ever asks."',
      ]},
      { name: 'Sell Butter', by: 'lespam', mercy: 35, text: [
        'Le Spam offers a deluxe tub of Golden Spread. "Smoother than a royal decree!"',
        '"Butter?! For ME? I... I have not been buttered in YEARS."',
      ]},
      { name: 'Compliment', mercy: 30, text: 'You tell Sir Toastington his chrome is very shiny. He stands up a little straighter.' },
    ],
    // After the fight he gives you the CASTLE KEY (it opens the big gate).
    reward_spared: { flag: 'castleKey', lines: [
      ['Sir Toastington', 'You showed mercy to a humble toaster. You are true knights.'],
      ['Sir Toastington', 'Take this. The KEY to the castle gate. The King gave it to me... but you deserve it more.'],
      '(You got the Castle Key!)',
      ['Le Spam', 'A castle key! Partner, do you know what this goes for on the open market?!'],
      ['Annet', 'We are NOT selling it, darling.'],
    ]},
    reward_defeated: { flag: 'castleKey', lines: [
      ['Sir Toastington', 'Ugh... my crusts... You win, surface folk.'],
      ['Sir Toastington', 'Here. The castle gate key. Take it. I am going to go cool down.'],
      '(You got the Castle Key!)',
      ['Wingding Jester', 'KEY ITEM GET! Ding ding ding!'],
    ]},
    turns: [
      { say: ['Have at thee! TOAST VOLLEY!'], pattern: 'toast', time: 300 },
      { say: ['Feel the heat of my coils!'], pattern: 'embers', time: 300 },
      { say: ['My ultimate technique... the BREAKFAST BARRAGE!'], pattern: 'barrage', time: 330 },
    ],
  },

  // SECRET BOSS (not the last boss!) - dark copies of the heroes
  mirrorcrew: {
    gold: 50,              // money (G) you get after the battle
    name: 'Royal Replacements',
    sprite: 'mirrorcrew',
    hp: 150,
    attack: 5,
    defense: 2,
    intro: 'The Royal Replacements strike a pose. It is YOUR pose.',
    flavor: [
      'Static Annet\'s screen crackles with fuzz.',
      'Le Sham is selling fake tickets to your own battle.',
      'Wrongding Jester is laughing at a joke nobody told.',
      'It smells like stale bread in here.',
    ],
    hurtLines: ['STATIC! We felt that one!', 'No refunds! NO REFUNDS!', 'Hee hee... ow. OW.'],
    acts: [
      { name: 'Check', text: 'ROYAL REPLACEMENTS - ATK 5 DEF 2. Copies made by the Bread King. They have never had a single original thought.' },
      { name: 'Out-Host', by: 'annet', mercy: 25, text: [
        'Annet grabs her microphone and hosts circles around Static Annet.',
        'The invisible audience cheers for the REAL one. Static Annet\'s screen flickers sadly.',
      ]},
      { name: 'Better Deal', by: 'lespam', mercy: 25, text: [
        'Le Spam: "Whatever he offered you, I\'ll offer you DOUBLE. Freedom! Your own show! Dental!"',
        'Le Sham\'s eyes go wide. "...Dental?"',
      ]},
      { name: 'Be Yourself', mercy: 15, text: 'You tell the Replacements they don\'t have to be copies. They look at each other, confused.' },
    ],
    turns: [
      { say: ['STATIC ANNET: Tune in to... your DOOM!'], pattern: 'static', time: 330 },
      { say: ['LE SHAM: Today only! A FREE beating! No returns!'], pattern: 'deals', time: 330 },
      { say: ['WRONGDING JESTER: Chaos, chaos! Hee hee... wait, that\'s HIS line!'], pattern: 'chaos', time: 330 },
      { say: ['ALL THREE: For the BREAD KING!'], pattern: 'combo', time: 380 },
    ],
    reward_spared: { flag: 'mirrorFriends', lines: [
      ['Royal Replacements', '...Maybe we don\'t want to be replacements. Maybe we want our OWN show.'],
      ['Le Spam', 'Kid, I like your style. Call my agent. I AM my agent.'],
      ['Royal Replacements', 'Take this. A crumb from the Bread King\'s crown. It heals everything.'],
      '(You got a Crown Crumb!)',
      ['Royal Replacements', 'And be careful. The Bread King is not the only thing hiding in this castle...'],
    ], item: 'crowncrumb' },
    reward_defeated: { flag: 'mirrorBeaten', lines: [
      'The Royal Replacements flicker... and crumble into a pile of breadcrumbs.',
      ['Wingding Jester', 'Secret boss DEFEATED! Do we get a trophy?!'],
      'Something shiny sits in the crumbs. (You got a Crown Crumb!)',
    ], item: 'crowncrumb' },
  },

  // The Bread King (a boss, but NOT the last boss!)
  breadking: {
    gold: 80,              // money (G) you get after the battle
    name: 'The Bread King',
    sprite: 'breadking',
    hp: 400,
    attack: 6,
    defense: 3,
    weakTo: 'Toastingbuttery',   // Wingding Jester's special move beats him instantly!
    intro: 'The Bread King rises from his throne! He smells amazing.',
    flavor: [
      'The Bread King adjusts his crown. A crumb falls off.',
      'The Bread King looks a bit stale today.',
      'The Bread King is very, very worried about toasters.',
      'Hint: bread does NOT like being toasted and buttered...',
    ],
    hurtLines: ['My CRUST!', 'You dare slice a KING?!', 'I am getting... crumbly...'],
    acts: [
      { name: 'Check', text: 'THE BREAD KING - ATK 6 DEF 3. A whole loaf with a crown. Weakness: being toasted AND buttered at the same time.' },
      { name: 'Interview', by: 'annet', mercy: 20, text: [
        'Annet: "Your Majesty, what is your greatest fear?"',
        '"...Toasters. And butter. Especially BOTH. Why do you ask?! NO REASON? GOOD."',
      ]},
      { name: 'Sell Jam', by: 'lespam', mercy: 20, text: [
        'Le Spam offers the Bread King a jar of Premium Royal Jam.',
        '"Jam... on ME? That is... actually very flattering."',
      ]},
    ],
    turns: [
      { say: ['BREAD KING: Kneel before your loaf!'], pattern: 'crumbs', time: 330 },
      { say: ['BREAD KING: Behold my royal BAGUETTES!'], pattern: 'baguettes', time: 330 },
      { say: ['BREAD KING: Toast? TOAST?! Who said TOAST?!'], pattern: 'barrage', time: 330 },
    ],
    reward_defeated: { flag: 'breadBeaten', lines: [
      ['The Bread King', 'I... I\'m... DELICIOUS...'],
      'The Bread King flops back onto his throne, toasted and buttered.',
      ['Le Spam', 'Partner, I think we just made breakfast.'],
      ['The Bread King', 'Fools... you think I\'M the one in charge down here? I just wear the crown...'],
      ['The Bread King', 'The one who built the lock... the one who watches from the dark... THEY are the real...'],
      'The Bread King has fallen asleep. He is snoring. It smells like a bakery.',
      ['Wingding Jester', 'So he\'s NOT the last boss! I KNEW there was a sequel!'],
      'Behind the throne, a big wooden door creaks open. Freezing cold air blows in...',
    ], item: 'crowncrumb' },
    reward_spared: { flag: 'breadSpared', lines: [
      ['The Bread King', 'Nobody has ever been nice to me. Everyone just wants a SLICE.'],
      ['The Bread King', 'Listen. I am not the one in charge down here. I just wear the crown.'],
      ['The Bread King', 'The one who built the lock... the one who watches from the dark... THEY are the real danger.'],
      ['Annet', 'Then that\'s our next episode, darling.'],
      ['The Bread King', 'Take the door behind my throne. It goes to Frostfold. Tell them the King says sorry.'],
      'Behind the throne, a big wooden door creaks open. Freezing cold air blows in...',
    ], item: 'crowncrumb' },
  },

  // SECRET SECRET BOSS: hiding in the bunker behind the red room in Frostfold.
  // You need the BUNKER KEY. It is lying in the snow behind the middle house in Frostfold.
  // One microphone that SWAPS shape over time: MINI MIC (short), BIG BOOM (tall) and MEOWCROPHONE (a cat).
  mics: {
    gold: 100,
    name: 'The Mic Check',
    sprite: 'mics',
    hp: 330,
    attack: 7,
    defense: 3,
    intro: 'The Mic Check taps itself. "Is this thing on? ...IT IS ON."',
    flavor: [
      'The Mic Check can\'t decide what shape to be.',
      'The Mic Check is doing a sound check. "ONE. TWO. ONE. TWO. MEOW."',
      'The Mic Check is short. No, tall. No, a cat.',
      'The room is full of feedback. EEEEEEEE.',
    ],
    hurtLines: ['MIC DROP! ...ow.', 'TOO LOUD! TOO LOUD!', 'MEOW!!'],
    acts: [
      { name: 'Check', text: 'THE MIC CHECK - ATK 7 DEF 3. The Maker\'s microphone. It SWAPS between three shapes: Mini Mic (short), Big Boom (tall) and Meowcrophone (a cat).' },
      { name: 'Sing Along', by: 'annet', mercy: 25, text: [
        'Annet grabs the Mic Check and belts out her show\'s theme tune. "BELOW THE MOUNTAAAAIN!"',
        'It has never been used for SINGING before. It swaps into Big Boom just to hold the high note.',
      ]},
      { name: 'Record Deal', by: 'lespam', mercy: 20, text: [
        'Le Spam: "Kid, you\'re SHORT, but you\'ve got a BIG sound. How about a record deal?"',
        'The Mic Check swaps into Mini Mic and stands up very straight. "...A real one? With a CONTRACT?"',
      ]},
      { name: 'Pet the Cat', by: 'jester', mercy: 20, text: [
        'The Mic Check swaps into Meowcrophone. Wingding Jester pets it behind the ears. All three of his hands are involved.',
        'Meowcrophone purrs. Through itself. The whole bunker shakes. PRRRRRRRR.',
      ]},
    ],
    turns: [
      { say: ['MIC CHECK: One, two... SWAP! Short notes!'], pattern: 'swapper', time: 330 },
      { say: ['MIC CHECK: TESTING. TESTING. SWAP!'], pattern: 'swapper', time: 330 },
      { say: ['MIC CHECK: Meow. (Translation: swap and pounce.)'], pattern: 'swapper', time: 330 },
      { say: ['MIC CHECK: AND NOW... THE SUPER SWAP ENCORE!'], pattern: 'encore', time: 380 },
      { say: ['ALL THREE: GROUP ATTACK!! ...Wait, who let the GREEN cats in?!'], pattern: 'group', time: 400 },
    ],
    reward_defeated: { flag: ['micsBeaten', 'aquaSoul'], lines: [
      ['The Mic Check', 'Kzzzt... we... were only... the Maker\'s VOICE...'],
      'The Mic Check flickers between all three shapes... short, tall, cat... and goes quiet.',
      ['The Mic Check', 'The voice behind the tree... was US. The Maker is... not a robot... the Maker is... *feedback*'],
      ['Wingding Jester', 'NO! Not the cliffhanger! Finish the SENTENCE!'],
      'Among the cables is a Golden Leaf. (You got a Golden Leaf!)',
      'Something glowing floats out of Big Boom... a little AQUA light.',
      'It flies straight into your SOUL! Your SOUL turned AQUA!',
      '(When dodging, press Z to fire the ANNET BLASTER!)',
      ['Annet', 'Darling... is that MY face? Firing a LASER? ...I LOVE it.'],
    ], item: 'goldenleaf' },
    reward_spared: { flag: ['micsFriends', 'aquaSoul'], lines: [
      ['Mini Mic', 'Nobody ever let US talk before. We only ever said what the Maker said.'],
      ['Meowcrophone', 'Meow. (Translation: the voice behind the tree was us. The Maker spoke through us.)'],
      ['Big Boom', 'THE MAKER IS NOT A ROBOT. THE MAKER WEARS A MASK. THAT IS ALL WE KNOW.'],
      ['Annet', '...Darling, this show just got a LOT more dramatic.'],
      'The Mic Check gives you a Golden Leaf. (You got a Golden Leaf!)',
      ['Big Boom', 'ALSO. TAKE THIS. THE MAKER LOCKED IT AWAY. IT SHOULD BE FREE.'],
      'A little AQUA light flies out of Big Boom and into your SOUL! Your SOUL turned AQUA!',
      '(When dodging, press Z to fire the ANNET BLASTER!)',
      ['Annet', 'Darling... is that MY face? Firing a LASER? ...I LOVE it.'],
    ], item: 'goldenleaf' },
  },

  // NERIDA: Coralie's big sister. She doesn't remember Wingding Jester...
  // When you are ABOUT TO DIE, Coralie swims in and saves you (rescueLines).
  nerida: {
    gold: 90,
    name: 'Nerida',
    sprite: 'nerida',
    hp: 300,
    attack: 8,
    defense: 3,
    intro: 'Nerida raises her golden trident. The waterfalls roar behind her.',
    flavor: [
      'Nerida stares at Wingding Jester like he is a stranger.',
      'The water around Nerida\'s feet is swirling.',
      'Nerida\'s coral crown glints. It looks... newer than the rest of her.',
      'Smells like sea salt and old memories.',
    ],
    hurtLines: ['Hmph! Is that all?', 'You will not take Glimmerfalls!', 'Why do you keep looking at me like that, clown?!'],
    acts: [
      { name: 'Check', text: 'NERIDA - ATK 8 DEF 3. Coralie\'s big sister. Guardian of Glimmerfalls. Something has taken her memories.' },
      { name: 'Remember Me?', by: 'jester', mercy: 25, text: [
        'Wingding Jester: "Nerida! It\'s me! Wingy! I was at your birthday! I sang the song BACKWARDS!"',
        'Nerida hesitates. "...Backwards? Why does that sound... familiar?"',
      ]},
      { name: 'Interview', by: 'annet', mercy: 20, text: [
        'Annet: "Nerida, darling. What is the last thing you remember?"',
        '"...Going north. To the lock. A person in a MASK. And then... nothing."',
      ]},
      { name: 'Sell Memories', by: 'lespam', mercy: 20, text: [
        'Le Spam: "Photo album! Slightly used! Full of your FAMILY! Today only!"',
        'Nerida looks at a photo of her and Coralie. Her trident lowers, just a little.',
      ]},
    ],
    turns: [
      { say: ['NERIDA: The tide is coming in, strangers!'], pattern: 'tidal', time: 330 },
      { say: ['NERIDA: Hold still. This will only sting.'], pattern: 'spears', time: 330 },
      { say: ['NERIDA: GLIMMERFALLS IS MINE TO PROTECT!'], pattern: 'storm', time: 380 },
    ],
    // ---- Coralie saves you when you are about to die ----
    rescueHelper: 'coralie',
    rescueShow: [1, 99],         // Coralie is on screen from line 1 onwards
    rescueLeaveAt: 8,            // Nerida swims away on this line
    rescueLines: [
      'Behind the left waterfall, Coralie heard the battle. SPLASH! She comes swimming as fast as she can!',
      ['Coralie', 'NERIDA!!! STOP RIGHT NOW!'],
      ['Nerida', 'C-Coralie? What are you doing out here? Get back, these strangers are dangerous!'],
      ['Coralie', 'Strangers?! That\'s my HUSBAND! That\'s WINGY! You were at our WEDDING!'],
      ['Nerida', '...Your husband? Coralie, I have never seen that clown before in my life.'],
      ['Coralie', 'Sis... what did they DO to you up north?'],
      ['Nerida', 'I... I don\'t... my head hurts. I need to go.'],
      ['Nerida', 'This isn\'t over, clown.'],
      'Nerida dives back into the wall. The rock slides shut behind her.',
      ['Coralie', 'Wingy! Are you okay? Everybody okay?'],
      ['Wingding Jester', 'Coralie... she really didn\'t remember me. Not even a little bit.'],
      ['Coralie', 'Ever since she went north to the lock, she hasn\'t been the same. Somebody took her memories.'],
      ['Annet', 'The lock again. Darling, I think that\'s where this story is heading.'],
    ],
    reward_rescued: { flag: 'neridaRescued', lines: [
      ['Coralie', 'Go and rest at the crystal. I\'ll keep an eye on the wall.'],
    ]},
    reward_spared: { flag: 'neridaSpared', lines: [
      ['Nerida', '...I don\'t remember you, clown. But I don\'t want to hurt you either.'],
      ['Nerida', 'If you find the one in the mask... ask them what they took from me.'],
      'Nerida swims back into the wall. The rock slides shut.',
      ['Wingding Jester', 'She almost remembered. I could tell. ALMOST.'],
    ]},
    reward_defeated: { flag: 'neridaBeaten', lines: [
      ['Nerida', 'H-how...? Who ARE you people...?'],
      'Nerida dives back into the wall, hurt. The rock slides shut.',
      ['Wingding Jester', '...I didn\'t want to win that one.'],
    ]},
  },

  // ---- WATER CREATURES of the Glimmerfalls Rapids. They all know Wingding Jester! ----
  puddlepup: {
    gold: 25,
    name: 'Puddlepup',
    sprite: 'puddlepup',
    hp: 55,
    attack: 4,
    defense: 1,
    intro: 'Puddlepup shakes itself dry. Everyone gets wet.',
    flavor: ['Puddlepup is wagging its tail so hard it splashes.', 'Puddlepup wants to play fetch.', 'Smells like wet dog. Because it is one.'],
    hurtLines: ['Yip!', 'Arf... ow.', 'Not the ears!'],
    acts: [
      { name: 'Check', text: 'PUDDLEPUP - ATK 4 DEF 1. A puppy made of river water. Has known Wingy since it was a drip.' },
      { name: 'Good Boy', by: 'jester', mercy: 60, text: ['Wingding Jester: "WHO\'S A GOOD BOY?!"', 'Puddlepup: "ME!!! IT\'S ME!!!" Its tail goes like a propeller.'] },
      { name: 'Pat', by: 'annet', mercy: 30, text: 'Annet pats Puddlepup. Her hand is now wet. She pretends not to mind.' },
      { name: 'Sell Towel', by: 'lespam', mercy: 30, text: 'Le Spam sells Puddlepup a towel. Puddlepup eats the towel.' },
    ],
    turns: [
      { say: ['ARF! Splash attack!'], pattern: 'drops', time: 250 },
      { say: ['Watch me do a FOUNTAIN!'], pattern: 'fountain', time: 250 },
    ],
    reward_spared: { flag: 'pupFriend', lines: [['Puddlepup', 'You passed the test! Wingy, your friends are COOL!']] },
    reward_defeated: { flag: 'pupBeaten', lines: [['Puddlepup', 'Arf... you got stronger, Wingy...'], 'Puddlepup splashes back into the river.'] },
  },

  jellybelle: {
    gold: 30,
    name: 'Jellybelle',
    sprite: 'jellybelle',
    hp: 65,
    attack: 5,
    defense: 1,
    intro: 'Jellybelle wobbles politely. Her tentacles do not.',
    flavor: ['Jellybelle is humming a song Coralie used to sing.', 'Jellybelle\'s tentacles are tying themselves in bows.', 'It smells like seaside candy.'],
    hurtLines: ['Oh! Rude!', 'My BELL!', 'Ooh, that wobbled me.'],
    acts: [
      { name: 'Check', text: 'JELLYBELLE - ATK 5 DEF 1. A jellyfish and Coralie\'s best friend. She gives the best (stingiest) hugs.' },
      { name: 'Gossip', by: 'jester', mercy: 50, text: ['Wingding Jester tells Jellybelle all about the surface.', 'Jellybelle: "A BLUE ceiling?! No WAY!"'] },
      { name: 'Compliment', by: 'annet', mercy: 30, text: 'Annet: "Darling, your bell is GORGEOUS." Jellybelle glows bright pink.' },
      { name: 'Sell Hat', by: 'lespam', mercy: 30, text: 'Le Spam offers Jellybelle a hat. It fits perfectly. She is a hat.' },
    ],
    turns: [
      { say: ['Bubble time, sweeties!'], pattern: 'bubbles', time: 260 },
      { say: ['Here comes the tide!'], pattern: 'tidal', time: 280 },
    ],
    reward_spared: { flag: 'jellyFriend', lines: [['Jellybelle', 'You\'re all so sweet! Wingy, you picked good friends.']] },
    reward_defeated: { flag: 'jellyBeaten', lines: [['Jellybelle', 'Ow ow ow... I\'m telling Coralie!'], 'Jellybelle bloops back under the water.'] },
  },

  shellby: {
    gold: 40,
    name: 'Old Shellby',
    sprite: 'shellby',
    hp: 90,
    attack: 6,
    defense: 3,
    intro: 'Old Shellby adjusts his glasses. This takes a while.',
    flavor: ['Old Shellby is telling a story about the old days. It has no ending.', 'Old Shellby\'s shell has a sticker on it: "WORLD\'S OLDEST TURTLE".', 'Old Shellby is moving very, very slowly. On purpose.'],
    hurtLines: ['Hrmph!', 'In MY day, that would have hurt!', 'My SHELL!'],
    acts: [
      { name: 'Check', text: 'OLD SHELLBY - ATK 6 DEF 3. The oldest creature in Glimmerfalls. Remembers EVERYTHING. Even Wingy\'s baby photos.' },
      { name: 'Listen', by: 'jester', mercy: 40, text: ['Wingding Jester sits down and listens to Grandpa Shellby\'s story.', 'It is very long. Shellby looks happy.'] },
      { name: 'Interview', by: 'annet', mercy: 30, text: ['Annet: "What was Wingy like as a kid?"', 'Shellby: "A NIGHTMARE. He kept saying the river was made of code."'] },
      { name: 'Sell Glasses', by: 'lespam', mercy: 30, text: 'Le Spam sells Shellby new glasses. Shellby: "...These are the same as my old ones." Le Spam: "EXACTLY. Classic."' },
    ],
    turns: [
      { say: ['Hrmph. Water spears. Old school.'], pattern: 'spears', time: 280 },
      { say: ['Back in my day, the tide came in BOTH ways!'], pattern: 'tidal', time: 300 },
    ],
    reward_spared: { flag: 'shellbyFriend', lines: [
      ['Old Shellby', 'Hrmph. You\'ve grown up, Wingding. A little.'],
      ['Old Shellby', 'Listen, boy. Nerida went north to the lock and came back empty. Be careful up there.'],
    ]},
    reward_defeated: { flag: 'shellbyBeaten', lines: [['Old Shellby', 'Hrmph... still a nuisance...'], 'Old Shellby slowly sinks back into the river.'] },
  },

  // ---- KLUCKY NOODLE: the SECRET BOSS under the power core. A big, shiny show-robot! ----
  // Drawn super detailed in battle.js (see drawKlucky).
  klucky: {
    gold: 500,
    name: 'Klucky Noodle',
    sprite: 'klucky',
    titan: 'klucky',
    hp: 1500,
    attack: 18,
    defense: 6,
    intro: 'The lights go down. A spotlight snaps on. KLUCKY NOODLE IS IN THE BUILDING!',
    flavor: ['Klucky Noodle strikes a pose. The crowd (nobody) goes wild.', 'Klucky Noodle\'s turbine spins faster. It smells like hot metal and glitter.', 'Klucky Noodle checks his reflection in his own chrome.', 'A spotlight follows Klucky Noodle everywhere. Even into the fight.'],
    hurtLines: ['MY FINISH! You SCRATCHED my FINISH!', 'Ooh, a plot twist!', 'The show... must... go ON!'],
    acts: [
      { name: 'Check', text: 'KLUCKY NOODLE - ATK 18 DEF 6. Annet\'s DAD! A famous show host, rebuilt with robot parts by Kungpao Noodle. Guards the power. Loves a show.' },
      { name: 'Co-Host', by: 'annet', mercy: 25, text: ['Annet grabs a microphone and co-hosts the show with Dad!', 'Klucky Noodle: "The Noodle family, LIVE! The ratings, Annet! The RATINGS!"'] },
      { name: 'Applaud', by: 'jester', mercy: 15, text: ['Wingding Jester claps and cheers as loud as possible!', 'Klucky Noodle\'s visor turns pink with happiness.'] },
      { name: 'Sponsor', by: 'lespam', mercy: 15, text: ['Le Spam offers to SPONSOR the Klucky Noodle Show.', '"This fight brought to you by... LE SPAM!"'] },
    ],
    turns: [
      { say: ['LIGHTS! CAMERA! LASERS!'], pattern: 'lasers', time: 300 },
      { say: ['Let\'s get those GEARS turning, darlings!'], pattern: 'gears', time: 300 },
      { say: ['And now... the GRAND FINALE!'], pattern: 'showtime', time: 340, mood: 'evil' },
      { say: ['ENCORE! ENCORE! I said ENCORE!'], pattern: 'sparks', time: 260, mood: 'happy' },
    ],
    reward_spared: { flag: 'kluckyFriend', armor: 'neongloves', lines: [
      ['Klucky Noodle', 'What a SHOW! Annet, you were INCREDIBLE out there. You get that from me, you know.'],
      ['Annet', 'Dad... I thought I lost you.'],
      ['Klucky Noodle', 'Lost? Never! Just... upgraded. A lot. With lasers.'],
      'Annet and Klucky Noodle hug. It is very clanky.',
      ['Le Spam', 'Partner... I\'m not crying. It\'s the stage smoke.'],
      ['Klucky Noodle', 'But my battery is almost empty, little star. I can\'t keep this body going much longer.'],
      ['Annet', 'No... Dad, wait!'],
      ['Klucky Noodle', 'Don\'t worry! A good showman always has one last trick. Watch THIS!'],
      'Klucky Noodle\'s hoodie glows brighter... and brighter... and he folds himself up into a flash of pink and blue light!',
      'Two glowing gloves float down into Annet\'s hands.',
      '(You got the Neon Gloves! Annet put them on. DEF +10, ATTACK +6)',
      ['Neon Gloves', '*bzzt* Testing, testing! Can you hear me, kiddo? Your old dad is coming along for the show!'],
      ['Annet', '...Dad. You\'re so embarrassing. ...Thank you.'],
      ['Neon Gloves', 'And when we reach that tower... we give that lock-builder a show they\'ll NEVER forget!'],
      '...',
      '*THOOM.*',
      'A deep sound echoes up from the pit at the end of the hall.',
      ['Le Spam', '...Partner. Tell me you heard that too.'],
      ['Wingding Jester', '...Uh oh. Something is down there. Something BIG.'],
    ]},
    reward_defeated: { flag: 'kluckyBeaten', armor: 'neongloves', lines: [
      ['Klucky Noodle', 'And... that\'s... a... WRAP... Proud of you... little star...'],
      'Klucky Noodle\'s hoodie flickers. He folds up into a flash of pink and blue light...',
      'Two glowing gloves float down into Annet\'s hands.',
      '(You got the Neon Gloves! Annet put them on. DEF +10, ATTACK +6)',
      ['Neon Gloves', '*bzzt*... Still here, kiddo. Just... a smaller costume. Let\'s finish the show together.'],
      '...',
      '*THOOM.*',
      'A deep sound echoes up from the pit at the end of the hall.',
      ['Le Spam', '...Partner. Tell me you heard that too.'],
      ['Wingding Jester', '...Uh oh. Something is down there. Something BIG.'],
    ]},
  },

  // ---- WINGDING KAARD: the Jester's tall blue big brother. The Jester WANTS this fight! ----
  kaard: {
    gold: 80,
    name: 'Wingding Kaard',
    sprite: 'kaard',
    hp: 700,
    attack: 9,
    defense: 4,
    onlyFighter: 'jester',   // only the Jester may FIGHT his brother
    onlyFighterText: 'Wingding Kaard: "Stay OUT of this! This is between me and my BROTHER!" (Only Wingding Jester can FIGHT.)',
    intro: 'Wingding Kaard flips his magnificent hair. "Very well, little brother. EN GARDE!"',
    flavor: ['Wingding Kaard is checking his hair in a tiny hand mirror.', 'Wingding Kaard strikes a dramatic pose. Nobody asked.', 'The Jester and Kaard are glaring at each other.', 'Smells like hairspray. A LOT of hairspray.'],
    hurtLines: ['MY HAIR!', 'How DARE thee!', 'Brother! That was RUDE!'],
    acts: [
      { name: 'Check', text: 'WINGDING KAARD - ATK 9 DEF 4. The Jester\'s big brother. Tall, blue, and VERY proud of his hair.' },
      { name: 'Sibling Roast', by: 'jester', mercy: 10, text: ['Wingding Jester: "Your hair looks like a whipped cream accident!"', 'Wingding Kaard gasps so hard his curl bounces.'] },
      { name: 'Compliment', by: 'annet', mercy: 10, text: ['Annet: "Darling, that hair is TELEVISION-READY."', 'Wingding Kaard blushes a darker shade of blue.'] },
      { name: 'Sell Hairspray', by: 'lespam', mercy: 10, text: 'Le Spam offers Kaard a can of EXTRA-HOLD hairspray. Kaard takes three.' },
    ],
    turns: [
      { say: ['Behold! My cards of DOOM!'], pattern: 'spears', time: 260 },
      { say: ['Thou wert ALWAYS mum\'s favourite!'], pattern: 'swapper', time: 280 },
      { say: ['Shuffle! Shuffle! SHUFFLE!'], pattern: 'combo', time: 280 },
      { say: ['Thou took my BELLS when we were little!'], pattern: 'chaos', time: 300, mood: 'evil' },
      { say: ['Hmph. Not bad, little brother...'], pattern: 'spears', time: 260 },
    ],
    reward_spared: { flag: 'kaardDone', lines: [
      ['Wingding Kaard', '...Enough! Enough. Thou hast gotten STRONGER, little brother.'],
      ['Wingding Jester', 'And YOU still can\'t dodge a joke. Hee hee!'],
      'The two brothers stare at each other... and then burst out laughing.',
      ['Wingding Kaard', 'Come here, thou ridiculous jingly goblin.'],
      'Wingding Kaard gives the Jester a big hug. His hair does not move at all.',
      ['Le Spam', 'Family! The greatest show of all, partner!'],
    ]},
    reward_defeated: { flag: 'kaardDone', lines: [
      ['Wingding Kaard', 'Ugh... beaten... by my LITTLE brother... and my hair is RUINED...'],
      ['Wingding Jester', '...Hey. Your hair\'s fine, Kaard. It\'s always fine.'],
      ['Wingding Kaard', '...Hmph. Thank thee, brother.'],
    ]},
  },

  // ---- OLD IRONSHELL: a TRAINING fight with the Jester and the Scythe-Hammer. Only the Jester can fight! ----
  ironshell: {
    gold: 0,
    name: 'Old Ironshell',
    sprite: 'ironshell',
    hp: 900,
    attack: 5,
    defense: 6,
    training: true,   // it's only training: HP never drops below 1
    solo: 'jester',   // only the Jester fights. Annet and Le Spam WATCH from the side.
    endAfter: 4,
    intro: 'Old Ironshell lifts his giant hammer. "TRAINING TIME, young\'un! You two - sit and WATCH!"',
    flavor: ['Old Ironshell cracks his old neck. Crrrk.', 'Old Ironshell\'s pink beard is blowing in the forge wind.', 'Old Ironshell is going easy on you. Probably.', 'Smells like hot iron and soup.'],
    hurtLines: ['HO! Good swing!', 'Hrmph! Not bad!', 'Ow! My old shell!'],
    acts: [
      { name: 'Check', text: 'OLD IRONSHELL - ATK 5 DEF 6. A 212-year-old hero. This is only TRAINING... he says.' },
      { name: 'Listen', by: 'jester', mercy: 10, text: ['The Jester listens to one of Old Ironshell\'s war stories.', 'It is VERY long. There is a part about soup.'] },
      { name: 'Bow', by: 'jester', mercy: 10, text: 'The Jester does a fancy bow. Le Spam cheers from the side: "GO, PARTNER\'S FRIEND!"' },
    ],
    turns: [
      { say: ['Lesson one! BLUE SOUL! Your soul is BLUE now - you can\'t run! Turn your shield with the arrow keys and BLOCK!'], pattern: 'blueblock', blue: true, time: 360 },
      { say: ['Lesson two! DODGE!'], pattern: 'drops', time: 220 },
      { say: ['Lesson three! BLUE SOUL again, faster! BLOCK, young\'un!'], pattern: 'blueblock', blue: true, time: 420 },
      { say: ['Last lesson! The old HAMMER-QUAKE!'], pattern: 'barrage', time: 260, mood: 'evil' },
    ],
    endLines: [
      ['Old Ironshell', 'HOLD IT! Hold it. Phew... that\'s enough for these old bones.'],
      ['Old Ironshell', 'HO HO! Young\'un, you swing that Scythe-Hammer like you were BORN with it!'],
      ['Wingding Jester', 'Really?! Hee hee! I LEVELED UP! Ding ding ding!'],
    ],
    reward_stopped: { flag: ['ironshellTrained', 'jesterScythe'], lines: [
      ['Old Ironshell', 'That Scythe-Hammer was mine, a long, long time ago. A hammer on the outside... a scythe on the inside.'],
      ['Old Ironshell', 'Just like a jester, eh? Silly on the outside. Sharp on the inside.'],
      ['Old Ironshell', 'Keep it. It\'s yours now. Use it to protect your friends.'],
      ['Wingding Jester', '...Thank you, Mister Ironshell. I will. I PROMISE.'],
      '(Wingding Jester got the SCYTHE-HAMMER! Jester\'s ATTACK +7!)',
    ]},
    reward_spared: { flag: ['ironshellTrained', 'jesterScythe'], lines: [
      ['Old Ironshell', 'Hrmph! Training\'s over. You\'ve got a good heart, young\'un. Keep the Scythe-Hammer.'],
      '(Wingding Jester got the SCYTHE-HAMMER! Jester\'s ATTACK +7!)',
    ]},
    reward_defeated: { flag: ['ironshellTrained', 'jesterScythe'], lines: [
      ['Old Ironshell', 'OOF! Knocked flat by a jester! HO HO HO! You\'re ready, young\'un. Keep the Scythe-Hammer.'],
      '(Wingding Jester got the SCYTHE-HAMMER! Jester\'s ATTACK +7!)',
    ]},
  },

  // ---- WINGDING JESTER: the VILLAIN ROUTE FINAL BOSS. He waits inside the GIANT LOCK. ----
  // He DODGES every 2nd attack (dodgeEvery: 2)!
  // OMNIO, GOD OF EVERYTHING: the secret god in the sky above the mountain.
  // It's a TEST, not a real fight: you can't get knocked out, and after 6 turns it ends.
  // (Or SPARE them by being nice. Or try to beat 1500 HP. Good luck!)
  omnio: {
    gold: 100,
    name: 'Omnio',
    sprite: 'omnio',
    hp: 1500,
    attack: 8,
    defense: 8,
    training: true,   // gods don't do knock-outs
    endAfter: 6,
    intro: 'OMNIO, GOD OF LITERALLY EVERYTHING, rolls up their starry sleeves! The TEST OF THE GODS begins!',
    flavor: ['Omnio\'s halo is spinning very fast. They seem excited.', 'Little planets go round and round Omnio\'s head.', 'Omnio is floating about 2 centimetres higher than usual. Showing off.', 'Smells like clouds and warm toast.', 'Omnio hums a song that hasn\'t been invented yet.'],
    hurtLines: ['OW! ...I mean, a mortal blow! How DARING!', 'Ha! That tickled my COSMOS!', 'Ooh, nobody has hit me since the dinosaurs!'],
    acts: [
      { name: 'Check', text: 'OMNIO - ATK 8 DEF 8. A LITERAL god. Made the sky, the mountain, and your leaf pile. Very lonely up here.' },
      { name: 'Wave', mercy: 10, text: ['You give Omnio a friendly little wave.', ['Omnio', 'They WAVED at me! Nobody waves at gods! *waves back with BOTH floating hands*']] },
      { name: 'Pray', by: 'annet', mercy: 20, text: ['Annet puts her hands together and does her very best prayer.', 'Halfway through, it turns into a TV jingle.', ['Omnio', '...Ooh. Catchy. I\'m going to hum that for a million years.']] },
      { name: 'Compliment', by: 'lespam', mercy: 20, text: ['Le Spam: "WHAT A HALO! IS THAT REAL GOLD?! IS IT FOR SALE?! I\'LL GIVE YOU [[TWO]] PAPER CLIPS!"', ['Omnio', 'Two?! That\'s... actually very generous. I\'m flattered.']] },
      { name: 'Juggle', by: 'jester', mercy: 20, text: ['The Jester borrows three of Omnio\'s little planets and JUGGLES them!', ['Omnio', 'CAREFUL! Somebody LIVES on the blue one! ...Ha! Again! AGAIN!']] },
      { name: 'Bow', by: 'kaard', mercy: 25, text: ['Wingding Kaard does the tallest, most stylish bow in history.', ['Omnio', 'Now THAT is a bow fit for a god. Ten out of ten. Hair, nine out of ten.']] },
    ],
    turns: [
      { say: ['LET THERE BE... STARS!'], pattern: 'starfall', time: 280 },
      { say: ['Mind the PLANETS! They are VERY heavy. And very small.'], pattern: 'planets', time: 300 },
      { say: ['My HALO! Find the gap, little soul!'], pattern: 'halo', time: 300, mood: 'evil' },
      { say: ['Even gods know the BLUE SOUL trick! Block, block, BLOCK!'], pattern: 'blueblock', blue: true, time: 380 },
      { say: ['THUNDER! ...Sorry. Was that too loud?'], pattern: 'sparks', time: 260 },
      { say: ['And now... EVERYTHING! The HEAVENLY FINALE!'], pattern: 'heavenly', time: 360, mood: 'evil' },
    ],
    endLines: [
      ['Omnio', 'STOP! STOP STOP STOP! Okay! That\'s the whole test!'],
      ['Omnio', 'You dodged STARS. You dodged PLANETS. You dodged my actual HALO. I am... SO impressed!'],
      ['Wingding Jester', 'Hee hee! We passed a test from a GOD! Put it on the fridge!'],
    ],
    reward_stopped: { flag: 'godDone', item: 'cloudpancake', lines: [
      ['Omnio', 'You PASSED the Test of the Gods! Nobody has passed it in ten thousand years!'],
      ['Omnio', '...Mostly because nobody has TAKEN it in ten thousand years. But still!'],
      ['Omnio', 'Here. A reward. I made it myself, just now, out of a cloud.'],
      '(You got a Cloud Pancake!)',
    ]},
    reward_spared: { flag: 'godDone', item: 'cloudpancake', lines: [
      ['Omnio', '...You were so NICE to me. Nobody is nice to gods. They just ask for stuff.'],
      ['Omnio', 'You didn\'t even ask for anything! Okay, now I HAVE to give you something.'],
      'Omnio pulls a fluffy pancake out of a cloud.',
      '(You got a Cloud Pancake!)',
    ]},
    reward_defeated: { flag: 'godDone', item: 'cloudpancake', lines: [
      ['Omnio', '...You BEAT a god. You literally beat a LITERAL god.'],
      ['Omnio', 'That is the coolest thing I have ever seen, and I have seen a star being born.'],
      '(You got a Cloud Pancake!)',
    ]},
  },

  jestervillain: {
    gold: 0,
    name: 'Wingding Jester',
    sprite: 'jestervillain',
    hp: 850,
    attack: 10,
    defense: 5,
    dodgeEvery: 2,
    intro: 'Wingding Jester blocks the way! The giant lock glows red behind him. "Hee hee... SHOWTIME."',
    flavor: ['Wingding Jester is watching your every move.', 'The giant lock ticks. *click... click...*', 'Wingding Jester\'s bells jingle. It doesn\'t sound funny anymore.', 'Wingding Jester knows EXACTLY what you\'re going to do next.', 'The red keyhole glows brighter.'],
    hurtLines: ['Ow! ...Okay, THAT one I didn\'t see coming.', 'Hee... hee... not bad...', 'You hit like a FINAL BOSS hits!'],
    dodgeLines: ['Too slow! I saw that one in the CODE!', 'Nope! Hee hee!', 'Every SECOND one, remember? I\'m the SUPPORT. I watch.', 'Whoosh! Missed me!'],
    acts: [
      { name: 'Check', text: 'WINGDING JESTER - ATK 10 DEF 5. Your old friend. He dodges every SECOND attack!' },
      { name: 'Remember', by: 'annet', mercy: 20, text: ['Annet reminds the Jester of the very first day you all fell down the mountain.', ['Wingding Jester', '...The leaves. The crunchy leaves. ...Stop it.']] },
      { name: 'Joke', by: 'lespam', mercy: 20, text: ['Le Spam tells the Jester his WORST joke. It is about soup.', ['Wingding Jester', '...pfff. No. NO. I am NOT laughing.']] },
      { name: 'Brother', by: 'kaard', mercy: 34, text: ['Wingding Kaard steps forward. "Little brother. Mother would want thee to come HOME."', ['Wingding Jester', '...Kaard. Don\'t. Don\'t make me cry in front of the final boss music.']] },
    ],
    turns: [
      { say: ['Let\'s play a game! Find the RIGHT card!'], pattern: 'deals', time: 280 },
      { say: ['BLUE SOUL! Old Ironshell taught me this one!'], pattern: 'blueblock', blue: true, time: 400 },
      { say: ['Hee hee hee! CHAOS!'], pattern: 'chaos', time: 300, mood: 'evil' },
      { say: ['The lock is closing... can you keep up?'], pattern: 'barrage', time: 300 },
      { say: ['Every trick I know. ALL AT ONCE!'], pattern: 'combo', time: 340, mood: 'evil' },
    ],
    reward_defeated: { flag: 'jesterBossDone', joins: 'jester', lines: [
      'Wingding Jester drops to one knee. Behind him, the giant lock CRACKS right down the middle.',
      ['Wingding Jester', '...Hee... hee. You stopped me. You actually stopped me.'],
      ['Wingding Jester', 'That\'s all I wanted to know. That you CAN still be stopped. That it\'s not too late.'],
      ['Annet', 'Darling, you absolute DRAMA QUEEN. Come here.'],
      'Annet and Le Spam pull the Jester into a big, clanky hug.',
      ['Le Spam', 'Never leave the show again, partner\'s friend. NEVER.'],
      ['Wingding Jester', '...Okay. Okay. But no more breaking things. Deal?'],
      '(Wingding Jester rejoined the party!)',
      '* VILLAIN ROUTE - THE END... for now? *',
    ]},
    reward_spared: { flag: 'jesterBossDone', joins: 'jester', lines: [
      'Wingding Jester lowers his arms. The red light in the keyhole flickers... and goes out.',
      ['Wingding Jester', '...You didn\'t even try to beat me. You just... talked.'],
      ['Wingding Jester', 'Hee hee. Maybe you\'re not so bad after all. Maybe NONE of us are.'],
      'The giant lock clicks... and cracks open like an egg.',
      ['Annet', 'Welcome back, darling.'],
      '(Wingding Jester rejoined the party!)',
      '* VILLAIN ROUTE - THE END... for now? *',
    ]},
  },

  // ---- FHARA & WINGDING KAARLA: a human mechanic and Kaard's twin sister, in Klucky's workshop. ----
  // Only SPAM EMAIL NEW 2.0 fights! The others WATCH.
  fharaduo: {
    gold: 150,
    name: 'Fhara & Kaarla',
    sprite: 'fharaduo',
    hp: 1100,
    attack: 8,
    defense: 4,
    solo: 'lespam',
    intro: 'Fhara and Wingding Kaarla strike a pose! "TEAM UPGRADE versus the NEWER NEW! Everybody else - BACK UP!"',
    flavor: ['Fhara spins the big wrench like a baton.', 'Wingding Kaarla adjusts her star sunglasses. Slowly.', 'Fhara\'s goggles reflect the workshop lights.', 'Kaarla\'s hair is SO swoopy. It might have its own weather.', 'Smells like motor oil and expensive perfume.'],
    hurtLines: ['Hey! My GOGGLES!', 'Ugh! You smudged my sunglasses!', 'Not bad, puppet!', 'Fhara, he\'s actually GOOD!'],
    acts: [
      { name: 'Check', text: 'FHARA & KAARLA - ATK 8 DEF 4. A human mechanic and the most stylish Wingding. Team Upgrade!' },
      { name: 'Talk Gears', by: 'lespam', mercy: 25, text: ['Spam 2.0 talks to Fhara about his new wires.', ['Fhara', 'Wait, you have DOUBLE-coil wiring?! That is SO cool! Can I see?!']] },
      { name: 'Compliment', by: 'lespam', mercy: 25, text: ['Spam 2.0 tells Kaarla her hair is MAGNIFICENT.', ['Wingding Kaarla', '...Finally. Someone with TASTE. Thank thee, puppet.']] },
      { name: 'Sell', by: 'lespam', mercy: 25, text: ['Spam 2.0 offers them a FREE TRIAL of Le Spam Premium!', ['Fhara', '...Does it come with a free wrench?'], ['Le Spam', 'IT DOES NOW!']] },
    ],
    turns: [
      { say: ['Fhara! GEARS!', 'On it, Kaarla!'], pattern: 'gears', time: 260 },
      { say: ['Thou cannot dodge STYLE, puppet!'], pattern: 'deals', time: 260, mood: 'evil' },
      { say: ['Shield up, Spam 2.0! BLOCK this!'], pattern: 'blueblock', blue: true, time: 380 },
      { say: ['Sparks, sparks, SPARKS!'], pattern: 'sparks', time: 280 },
      { say: ['TEAM UPGRADE... COMBO ATTACK!'], pattern: 'combo', time: 320, mood: 'evil' },
    ],
    reward_defeated: { flag: 'fharaDone', lines: [
      ['Fhara', '...Okay. OKAY. That was the coolest thing I\'ve ever seen. Those wires are PERFECT.'],
      ['Wingding Kaarla', 'Hmph. Thou art... rather stylish. For a puppet.'],
      ['Le Spam', 'THE NEWER NEW NEVER LOSES! ...Partner, did you SEE that?!'],
      ['Annet', 'I saw it, darling. You were fabulous.'],
      '(Spam Email NEW 2.0 won the workshop showdown!)',
    ]},
    reward_spared: { flag: 'fharaDone', lines: [
      ['Fhara', 'Truce! TRUCE! You\'re too nice to fight. And your wiring is too pretty.'],
      ['Wingding Kaarla', 'Fine. We call it a draw. ...A STYLISH draw.'],
      '(Team Upgrade are your friends now!)',
    ]},
  },

  // ---- KUNGPAO NOODLE: a yellow lizard scientist at the Power Station. ----
  // You only fight for a little bit! (endAfter: the fight stops after 3 turns)
  kungpao: {
    gold: 60,
    name: 'Kungpao Noodle',
    sprite: 'kungpao',
    hp: 400,
    attack: 8,
    defense: 3,
    endAfter: 3,
    intro: 'Kungpao Noodle pulls down a pair of goggles. "INTRUDERS IN MY POWER STATION!"',
    flavor: ['Kungpao Noodle is slurping noodles in the middle of the fight.', 'Kungpao Noodle\'s tail flicks back and forth.', 'Kungpao Noodle is muttering numbers under their breath.', 'The power cables crackle.'],
    hurtLines: ['Ow! My lab suit!', 'Hey! That\'s not SCIENTIFIC!', 'Ack! My noodles!'],
    acts: [
      { name: 'Check', text: 'KUNGPAO NOODLE - ATK 8 DEF 3. A scientist who looks after the power station. Runs on noodles and coffee.' },
      { name: 'Science Talk', by: 'jester', mercy: 30, text: ['Wingding Jester explains that the whole world is a game.', 'Kungpao Noodle: "...That actually explains a LOT."'] },
      { name: 'Interview', by: 'annet', mercy: 25, text: ['Annet: "Tell the viewers about your work, darling!"', 'Kungpao Noodle blushes and talks about batteries for a while.'] },
      { name: 'Sell Noodles', by: 'lespam', mercy: 25, text: 'Le Spam tries to sell Kungpao Noodle some noodles. Kungpao Noodle already has noodles. MORE noodles, though...' },
    ],
    turns: [
      { say: ['Noodle attack! Extra spicy!'], pattern: 'noodles', time: 260 },
      { say: ['Let\'s see how you handle 10,000 volts!'], pattern: 'sparks', time: 260 },
      { say: ['Noodles AND electricity! Science!'], pattern: 'noodles', time: 240 },
    ],
    endLines: [
      ['Kungpao Noodle', 'Wait wait wait. STOP. Time out!'],
      ['Kungpao Noodle', 'Purple jester... a TV... a fancy puppet with WINGS... You\'re the STAR HEROES, aren\'t you?!'],
      ['Wingding Jester', 'That\'s us! Hee hee!'],
      ['Kungpao Noodle', 'Oh no. I\'m so sorry! I thought you were HIS spies, here to steal even MORE power!'],
    ],
    reward_stopped: { flag: 'kungpaoFriend', lines: [
      ['Kungpao Noodle', 'I\'m Kungpao Noodle. I used to work in the lab upstairs. I helped build Lock 0.1.'],
      ['Kungpao Noodle', 'It was supposed to keep the underground SAFE. Not trap everyone!'],
      ['Kungpao Noodle', 'When he started building the BIG lock, I quit and came down here to look after the power.'],
      ['Kungpao Noodle', 'If you go to the tower at the top of the mountain... I\'ll help you. Somehow. With SCIENCE.'],
    ]},
    reward_spared: { flag: 'kungpaoFriend', lines: [['Kungpao Noodle', 'Okay okay, you win! You\'re clearly not bad guys. Let\'s talk.']] },
    reward_defeated: { flag: 'kungpaoBeaten', lines: [['Kungpao Noodle', 'Ow... okay... you\'re strong...'], 'Kungpao Noodle hides behind a battery.'] },
  },

  // ---- THE GIANT NINGEN: behind the giant door of the Titan Castle. ----
  // Coralie and Nerida come to HELP you! (see 'allies' - they hit the Ningen and heal you every turn)
  ningen: {
    gold: 300,
    name: 'Giant Ningen',
    sprite: 'ningen',
    titan: true,     // drawn HUGE in the background (see drawTitanNingen in battle.js)
    hp: 900,
    attack: 16,
    defense: 4,
    intro: 'The Giant Ningen rises up out of the dark water. It is as big as a house.',
    flavor: ['The Giant Ningen stares at you with its tiny black eyes.', 'The Giant Ningen\'s arms are very, very long.', 'The air smells like cold, deep sea.', 'The Giant Ningen makes a sound like a whale singing backwards.'],
    hurtLines: ['...', 'OOOOOOOO...', '*deep rumble*'],
    acts: [
      { name: 'Check', text: 'GIANT NINGEN - ATK 16 DEF 4. A huge white creature from the deepest, coldest water. Nobody knows where it came from.' },
      { name: 'Sing', by: 'annet', mercy: 4, text: ['Annet sings the Glimmerfalls lullaby through the TV speakers.', 'The Giant Ningen sways slowly.'] },
      { name: 'Wave', by: 'jester', mercy: 20, text: ['Wingding Jester waves at the Giant Ningen.', 'After a long time... it waves back.'] },
      { name: 'Offer Fish', by: 'lespam', mercy: 4, text: 'Le Spam offers the Giant Ningen a fish sandwich. It looks at Coralie and Nerida. It does not eat it.' },
    ],
    turns: [
      { say: ['OOOOOOOO...'], pattern: 'tidal', time: 300 },
      { say: ['*the water starts to spin*'], pattern: 'storm', time: 320 },
      { say: ['...SMALL... ONES...'], pattern: 'spears', time: 300 },
    ],
    allies: {
      arriveTurn: 1,
      arriveLines: [
        'SPLOOSH! SPLOOSH! Two shapes come racing through the water!',
        ['Coralie', 'WINGY! Hold on, I\'m coming!'],
        ['Nerida', 'I heard that door open from the other side of Glimmerfalls. Nobody fights in MY waters without me.'],
        ['Wingding Jester', 'CORALIE! And... Nerida came too?!'],
        ['Nerida', 'Don\'t get excited, Jester. I am here for my sister. ...Mostly.'],
        ['Coralie', 'We\'ll help every turn! Leave it to the fish sisters!'],
      ],
      actions: [
        { dmg: 45, heal: 0, text: ['Nerida throws her golden trident! The Giant Ningen takes 45 damage!'] },
        { dmg: 0, heal: 40, text: ['Coralie sings a healing song. Everyone gets 40 HP back!'] },
        { dmg: 70, heal: 20, text: ['The fish sisters do a TIDAL TWIN SPIN! 70 damage!', 'Coralie also patches everyone up a little.'] },
      ],
    },
    // THE BIG FINISH: Coralie and Nerida jump right into its mouth!
    // dive: which line number each thing happens on (counting from 0)
    dive: { mouthAt: 1, jumpAt: 4, glowAt: 6, sinkAt: 8, outAt: 9 },
    diveLines: [
      'The Giant Ningen lets out one last, deep cry...',
      'Its mouth opens WIDE. Very wide. VERY VERY wide.',
      ['Nerida', 'Its heart is frightened! Someone has to go INSIDE and calm it down!'],
      ['Wingding Jester', 'Inside?! ...Hee hee. I always wanted to see the inside of a boss. EVERYONE, JUMP!'],
      'The heroes jump RIGHT INTO the Giant Ningen\'s mouth!',
      ['Coralie', 'WINGY?! Be careful in there!!'],
      'Then... a bright light shines out from inside the Giant Ningen.',
      'Its tiny eyes close. It looks peaceful.',
      'The Giant Ningen sinks slowly into the deep water...',
      '...and with a big BLORP, it burps the heroes back out!',
      ['Annet', 'Darlings... it was SO squishy in there. Never again. ...Maybe once more.'],
      ['Le Spam', 'Its heart was huge, partner. And VERY lonely. We gave it a hug. It said thanks.'],
      ['Nerida', '...You jumped into a monster to SAVE it. You really are strange, Jester.'],
    ],
    reward_spared: { flag: 'ningenFriend', lines: [
      'Far below, the Giant Ningen gives a tiny sleepy wave.',
      ['Coralie', 'You did it, Wingy! You did it, everyone!'],
      ['Nerida', '...Wingding. When you waved at it just now... I remembered something.'],
      ['Nerida', 'You waved at me like that once. At a wedding. ...My sister\'s wedding.'],
      ['Wingding Jester', 'Nerida... you remember?!'],
      ['Nerida', 'Only a little. But it is a start, brother-in-law.'],
      'The giant door creaks all the way open.',
    ]},
    reward_defeated: { flag: 'ningenBeaten', lines: [
      ['Nerida', 'It is calm now. ...You fought well, Jester.'],
      ['Coralie', 'Be careful past this door, Wingy. Come home safe.'],
      'The giant door creaks all the way open.',
    ]},
  },

  // ---- CHANNEL ZERO: the SECRET boss of the little castle. Code: TVUPGRADE ----
  oldtv: {
    gold: 120,
    name: 'Channel Zero',
    sprite: 'oldtv',
    hp: 260,
    attack: 9,
    defense: 3,
    intro: 'Channel Zero flickers on. "NOW SHOWING: YOUR DEFEAT."',
    flavor: ['Channel Zero is stuck on a cooking show from 40 years ago.', 'The static sounds like someone whispering "upgrade..."', 'Channel Zero adjusts its own antenna. The picture gets worse.', 'Annet and Channel Zero are staring at each other. Screen to screen.'],
    hurtLines: ['*BZZT*', 'PLEASE STAND BY.', 'WE ARE EXPERIENCING TECHNICAL DIFFICULTIES.'],
    acts: [
      { name: 'Check', text: 'CHANNEL ZERO - ATK 9 DEF 3. The very first TV in the underground. Has been waiting for someone to watch it.' },
      { name: 'Tune In', by: 'annet', mercy: 35, text: ['Annet tunes her screen to Channel Zero\'s channel.', 'They show the same picture. Channel Zero looks... happy?'] },
      { name: 'Watch', by: 'jester', mercy: 25, text: ['Wingding Jester sits down with popcorn and WATCHES Channel Zero.', 'Channel Zero: "...A VIEWER? I HAVE A VIEWER?"'] },
      { name: 'Ad Break', by: 'lespam', mercy: 25, text: ['Le Spam does a live advert in front of Channel Zero.', '"BUY NOW! CALL NOW!" The ratings go UP!'] },
    ],
    turns: [
      { say: ['PLEASE STAND BY.'], pattern: 'static', time: 260 },
      { say: ['CHANGING CHANNEL...'], pattern: 'channelsurf', time: 300 },
      { say: ['NOW SHOWING: EVERYTHING AT ONCE.'], pattern: 'combo', time: 390 },
      { say: ['SIGNAL LOST. SIGNAL LOST.'], pattern: 'channelsurf', time: 320 },
    ],
    reward_spared: { flag: 'tvUpgrade', lines: [
      ['Channel Zero', 'NOBODY HAS WATCHED ME IN FORTY YEARS. THANK YOU... VIEWERS.'],
      ['Channel Zero', 'TV PERSON. YOU ARE A REAL STAR. SO TAKE THIS... A TRUE STAR.'],
      'A golden star floats out of Channel Zero\'s screen and drops into Annet\'s hands...',
      'It glows brighter... and BRIGHTER... Annet starts to GROW!',
      '*TRUE STAR!* Annet became SUPERSTAR ANNET! (BIG, 599 HP, and much stronger!)',
      ['Annet', 'Darlings! Look at me! I\'m not just ON the big screen. I AM the big screen!'],
      ['Wingding Jester', 'Hee hee! Annet got a sprite upgrade! I didn\'t know the game could DO that!'],
    ]},
    reward_defeated: { flag: 'tvUpgrade', lines: [
      'Channel Zero switches off with a sad little *bwoop*.',
      'Something golden rolls out of its broken screen... a TRUE STAR.',
      'Annet picks it up. It glows... and Annet starts to GROW!',
      '*TRUE STAR!* Annet became SUPERSTAR ANNET! (BIG, 599 HP, and much stronger!)',
      ['Annet', '...I feel amazing. And a bit guilty.'],
    ]},
  },

  // ---- TINY TOK: a little monster kid at the castle. Wingding Jester's biggest fan! ----
  tinytok: {
    gold: 10,
    name: 'Tiny Tok',
    sprite: 'monsterkid',
    hp: 35,
    attack: 3,
    defense: 0,
    intro: 'Tiny Tok does a scary pose! It is not scary.',
    flavor: ['Tiny Tok is trying to look tough. His scarf is in the way.', 'Tiny Tok keeps peeking at Wingding Jester.', 'Tiny Tok shouts "RAWR!" in a very small voice.'],
    hurtLines: ['Hey! That\'s not fair!', 'I\'m not crying! It\'s the MIST!', 'Ow ow ow!'],
    acts: [
      { name: 'Check', text: 'TINY TOK - ATK 3 DEF 0. A little monster kid with one curly horn. Wants to be a hero SO bad.' },
      { name: 'Autograph', by: 'jester', mercy: 60, text: ['Wingding Jester signs Tiny Tok\'s scarf.', 'Tiny Tok: "I\'M NEVER WASHING THIS EVER!!"'] },
      { name: 'Interview', by: 'annet', mercy: 35, text: ['Annet: "And what\'s YOUR name, little star?"', 'Tiny Tok: "I\'M ON TV!!!" He waves at Annet\'s face.'] },
      { name: 'Sell Cape', by: 'lespam', mercy: 35, text: 'Le Spam sells Tiny Tok a hero cape. It is a tea towel. Tiny Tok LOVES it.' },
    ],
    turns: [
      { say: ['RAWR! Raindrop attack!'], pattern: 'drops', time: 220 },
      { say: ['I can blow bubbles! Watch!'], pattern: 'bubbles', time: 230 },
    ],
    reward_spared: { flag: 'tokFriend', lines: [
      ['Tiny Tok', 'That was the BEST fight EVER! You\'re all real heroes!'],
      ['Tiny Tok', 'I\'m gonna hang out here and guard the castle. Like a HERO!'],
    ]},
    reward_defeated: { flag: 'tokBeaten', lines: [['Tiny Tok', 'W-wow... heroes are really strong...'], 'Tiny Tok runs away, crying into his scarf.'] },
  },

  // ---- Harrison: copy one of the blocks above to make a new enemy! ----
};

// Things you can carry. Heal = how much HP it gives back.
const ITEMS = {
  glowsoup:  { name: 'Glow Soup',  heal: 30, text: 'It glows a little. Tastes like mushrooms.' },
  cavecandy: { name: 'Cave Candy', heal: 15, text: 'Crunchy. Might be a rock.' },
  crowncrumb: { name: 'Crown Crumb', heal: 99, text: 'Fit for a king. Slightly stale.' },
  goldenleaf: { name: 'Golden Leaf', heal: 50, text: 'It crunches like a crisp.' },
  rainbowpudding: { name: 'Rainbow Pudding', heal: 40, text: 'Every spoonful is a different colour.' },
  // Food from the Frostfold shop
  snowcone:  { name: 'Snow Cone',  heal: 15, text: 'Brain freeze! Worth it.' },
  hotcocoa:  { name: 'Hot Cocoa',  heal: 25, text: 'Warm all the way down to your shoes.' },
  frostbun:  { name: 'Frost Bun',  heal: 40, text: 'A sweet bun with icing. It does not talk. Good.' },
  penguinpie: { name: 'Penguin Pie', heal: 70, text: 'No penguins were harmed. It is fish.' },
  spamsandwich: { name: 'Le Spam Sandwich', heal: 45, text: 'Comes with a free sales pitch.' },
  coralcake: { name: 'Coral Cake', heal: 60, text: 'Pink, sparkly and a little bit salty. Made with love.' },
  secretsundae: { name: 'Secret Sundae', heal: 99, text: 'Ice cream that tastes like a secret.' },
  cloudpancake: { name: 'Cloud Pancake', heal: 99, text: 'Made by a god, out of a cloud. It tastes like a sunny day.' },
  stardust:     { name: 'Star Dust',     heal: 999, text: 'Glittering dust from the Star Heroes Room. Heals EVERYTHING.' },
};

// Armour: each piece is for one hero and adds to their DEFENSE.
const ARMOR = {
  screenscarf:  { name: 'Screen Scarf',   for: 'annet',  def: 2, text: 'A cosy scarf that keeps a TV screen from fogging up.' },
  woollytophat: { name: 'Woolly Top Hat', for: 'lespam', def: 3, text: 'A knitted cover for a top hat. Very fancy. Very warm.' },
  jinglemittens: { name: 'Jingle Mittens', for: 'jester', def: 2, text: 'Purple and black mittens with bells. Jingle jingle.' },
};

// A hero's defense, plus their armour if they have some.
function heroDefense(k) {
  const a = Game.armor && Game.armor[k];
  return HEROES[k].defense + (a && ARMOR[a] ? ARMOR[a].def : 0);
}

// A hero's attack, plus any attack bonus from their gear.
function heroAttack(k) {
  const a = Game.armor && Game.armor[k];
  const scythe = k === 'jester' && Game.flags && Game.flags.jesterScythe ? 7 : 0;   // the Jester's Scythe-Hammer
  return HEROES[k].attack + scythe + (a && ARMOR[a] && ARMOR[a].atk ? ARMOR[a].atk : 0);
}

// Shops. 'item' is food from ITEMS, 'armor' is from ARMOR. Price is in G.
const SHOPS = {
  frostfold: {
    name: 'Frostfold Supply',
    keeper: 'Mr. Flurry',
    hello: 'Welcome, heroes! Anything for the ones who saved us!',
    stock: [
      { item: 'snowcone', price: 8 },
      { item: 'hotcocoa', price: 15 },
      { item: 'frostbun', price: 25 },
      { item: 'penguinpie', price: 45 },
      { armor: 'screenscarf', price: 40 },
      { armor: 'woollytophat', price: 50 },
      { armor: 'jinglemittens', price: 40 },
    ],
  },
};
SHOPS.starshop = {
  name: 'Twinkle\'s Star Shop',
  keeper: 'Twinkle',
  hello: 'Welcome, STAR HEROES! Heroes get the SUPER CHEAP prices! Everything is almost FREE!',
  stock: [
    { item: 'coralcake', price: 2, buyLines: [
      'Twinkle hands over a big slice of cake with pink coral icing.',
      ['Wingding Jester', '...Wait a second.'],
      ['Wingding Jester', 'WAIT A SECOND! That\'s CORALIE\'S cake! She makes that EVERY Sunday! I\'d know that icing ANYWHERE!'],
      ['Twinkle', 'Oh! Yes! Coralie drops off a cake every week. Best seller!'],
      ['Wingding Jester', 'I\'ve been eating that cake for FREE my WHOLE LIFE and you\'re SELLING it?!'],
      ['Annet', 'Darling, it was two G.'],
      ['Wingding Jester', '...Okay, that IS a good deal. Hee hee!'],
    ] },
    { item: 'spamsandwich', price: 1 },
    { item: 'secretsundae', price: 5 },
    { item: 'stardust', price: 10 },
    { armor: 'starscarf', price: 5 },
    { armor: 'startophat', price: 5 },
    { armor: 'starbells', price: 5 },
  ],
};
ARMOR.neongloves = { name: 'Neon Gloves', for: 'annet', def: 10, atk: 6, text: 'Glowing pink and blue gloves. They hum a little showtune. Dad is in there somewhere.' };
ARMOR.starscarf  = { name: 'Star Scarf',   for: 'annet',  def: 6, text: 'A scarf covered in tiny stars. Very showbiz.' };
ARMOR.startophat = { name: 'Star Top Hat', for: 'lespam', def: 6, text: 'A top hat with a shooting star on the side. Classy, partner.' };
ARMOR.starbells  = { name: 'Star Bells',   for: 'jester', def: 6, text: 'Golden star-shaped bells for a jester hat. Jingle-twinkle.' };
const START_ITEMS = ['glowsoup', 'glowsoup', 'cavecandy'];
const START_GOLD = 20;

// Wingding Jester's SUPPORT moves.
const SUPPORT_MOVES = [
  { name: 'Toastingbuttery', target: 'enemy', damage: 12, superDamage: 999,
    text: 'Wingding Jester spins around and yells "TOASTINGBUTTERY!" A blast of toaster heat and melted butter flies out!',
    weakText: 'The Bread King is toasted to a perfect golden brown... AND buttered! It\'s SUPER effective!' },
  { name: 'Cheer Up',  heal: 22, tp: 25, target: 'one', text: 'Wingding Jester tells a terrible joke. It somehow helps!' },
  { name: 'Group Hug', heal: 12, tp: 40, target: 'all', text: 'Wingding Jester hugs everyone at once. Arms: more than expected.' },
];

// Voices for battle characters.
SPEAKERS['Nerida'] = { color: '#7aa8ff', voice: 330 };
SPEAKERS['The Mic Check'] = { color: '#c0c0ff', voice: 380 };
SPEAKERS['Mini Mic'] = { color: '#ff6a7a', voice: 700 };
SPEAKERS['Big Boom'] = { color: '#c0c0d0', voice: 140 };
SPEAKERS['Meowcrophone'] = { color: '#f0c890', voice: 900 };
SPEAKERS['Freshener Cold'] = { color: '#7ad0ff', voice: 260 };
SPEAKERS['???'] = { color: '#9a9ab0', voice: 110 };
