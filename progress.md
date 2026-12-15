# Below the Mountain: Progress

A log of what's been built and changed. The newest entries are at the top.
Claude adds to this file every time the game changes.

---

## 15 Dec 2026

### Added
- **The Sky Above (a secret god room!).** At the very start, in the **Hollow Landing**, there's a glowing **golden feather** in the dark top-left corner. Hold it up to the light and the party floats up out of the mountain to a room made of clouds, with a golden road and a starry sky. Hop off the bottom of the cloud to float back down.
- **Omnio, God of Literally Everything.** A giant god at the top of the golden road, with a robe of light, a face made of night sky, floating hands and a golden halo with little planets going round it. Omnio made the leaf pile you landed on.
- **The Test of the Gods (optional battle).** Say YES to Omnio to fight. It's a test, so you can't be knocked out, and it ends after 6 turns. 1500 HP, ATK 8.
  - New attacks: **starfall** (stars rain down), **planets** (planets and moons roll across), **halo** (a golden ring shrinks around you, find the gap!) and **heavenly** (stars and halo together). Omnio also uses the blue soul and lightning.
  - ACTs: Wave (anyone), Pray (Annet), Compliment (Le Spam), Juggle (Jester), Bow (Kaard).
  - Reward: a **Cloud Pancake** (heals 99) and 100 G. Flag: `godDone`.
  - Say NO and Omnio heals the party anyway. Talking to Omnio always heals you.
- A save crystal and a golden chest (Golden Leaf) on the side clouds.
- **Page 9** in Mama Noodle's Secret Book tells you where the feather is.
- New tiles `z` (cloud) and `q` (golden road) for the new `heaven` theme in `tiles.js`.
- New things objects can do (in `overworld.js`): `battleIf` (a fight that only starts if you said YES), `heals`, `glow` (a little light) and `hitW`/`hitH` (a bigger body to bump into).

## 28 Nov 2026 (evening)

### Added
- **The Coffin Room.** It's at the top of the Long Staircase (in Klucky's secret stage room), replacing the old locked door. It has a tall coffin wrapped in chains with a golden padlock, which stays locked on the normal route.
- **The Split Room.** Take the ladder on the right of the coffin room. The left half is WET (puddles and pools) and the right half is HOT (lava). There's a new wet floor tile `u` in `tiles.js`.
- **Villain route: the Jester leaves.** On the villain route, the Jester stops on the line in the middle of the split room, says he has to "go and do something important" and leaves the party. Flag: `jesterLeft`.
- **Villain route final boss: Wingding Jester.** Once he has gone, the coffin is open with a broken lock. Climb into its keyhole to go **Inside the Lock**, and in the middle is a **giant lock** with the Jester inside.
  - Boss stats: 850 HP, ATK 10.
  - **He DODGES every 2nd attack** (`dodgeEvery: 2` in `enemies.js`).
  - ACTs: Remember (Annet), Joke (Le Spam), Brother (Kaard).
  - Beat him or spare him and he rejoins the party: "VILLAIN ROUTE - THE END... for now?" Flag: `jesterBossDone`.

## 28 Nov 2026

### Added
- **Phone and iPad controls.** On a touch screen, on-screen buttons appear: a round D-pad (slide your thumb, diagonals work), **Z** (talk/OK), **X** (back, hold to run) and **C** (menu). Held upright, the game sits on top with the buttons underneath. Held sideways, the buttons sit on each side. Secret code keypads get a bar with **TYPE** (opens the phone keyboard), **⌫**, **ENTER** and **LEAVE**. The code is in `js/touch.js`, with styles in `css/style.css`.
- **Online on GitHub Pages:** https://luckynoodle.github.io/below-the-mountain/
- **The Long Staircase.** There are now stairs in the top-left corner of Klucky's secret stage room (go down the hatch under the power core). They lead up a tall stairway lit by lanterns to a huge **locked door** with a tower and padlock carved on it. *Not decided yet:* where the door goes and what unlocks it.
- New tile `^` for stairs, in `tiles.js`.

## 27 Nov 2026

### Added
- **Team Upgrade fight in the Workspace.** Fhara (a human mechanic with orange hair, goggles and a wrench) and Wingding Kaarla (Kaard's very stylish twin sister) are in Klucky's workshop.
  - After Le Spam's 2.0 upgrade, they challenge him. Only Spam 2.0 fights and everyone else watches.
  - ACTs: Talk Gears, Compliment, Sell.
  - Flag: `fharaDone`.
- **Wingding Kaard can join the party.** Once you've beaten him, go back to him at the Hollow Landing and choose Yes or No.
  - Yes makes him the 4th hero (W. Kaard, 320 HP). The battle panels and party menu now fit 4 heroes.
  - Flag: `kaardJoined`.
- **The Secret Book.** It's in the bookshelf in Mama Noodle's cosy room. It has 9 pages listing every secret in the game (paths, codes, hidden rooms). Flag: `secretBook`.
- **Blue soul.** Your heart stays in the middle and you turn a shield with the arrow keys to block arrows from all 4 sides. It's first used in Old Ironshell's training.
- **Old Ironshell's training.** In the Old Forge (go left at the start of the Pipe Maze), the Jester finds the Scythe-Hammer.
  - Only the Jester fights and the others watch. It's training, so the Jester can't be knocked out.
  - Reward: Scythe-Hammer, Jester ATK +7.
- **Old Ironshell** is an old turtle in iron armour with a giant hammer, long pink hair and a little beard. He's drawn as detailed pixel art.
- **The Workspace (Klucky's workshop).** Go right at the start of the Pipe Maze.
- **Klucky can turn back into the Neon Gloves.** His body runs out of power if he stands too long.
- **Mama Noodle (Annet's mum).** She's tall, wears a pink hoodie and is very happy. She's at the end of the Pipe Maze. Seeing her turns Klucky back into his original form.
- **The Pipe Maze.** Take the ladder behind the power core. The path is UP, UP, UP, UP, LEFT, LEFT, RIGHT.
- **Le Spam's parents (Papa Spam and Mama Spam)** are in the top-left corner of the power station. They see the NEWER NEW. Klucky and Papa Spam are old best friends ("The Klucky and Spammy Hour").
- **7 save slots.** You pick a slot on the title screen and at each save crystal.
- **Walk animations** for every hero. Le Spam walks like a puppet on strings.
- **Spam Email NEW 2.0.** The upgrade machine in Le Spam's cave gives him wires.
  - Stats: 850 HP and ATK 15, and he's bigger with an HD sprite.
  - In battle he has a side-on pose, a long nose and a blaster.
  - He has a mullet and pink and yellow glasses.
- **The Star shop** in the heroes' room is super cheap. When you buy the Coral Cake, the Jester is surprised it's Coralie's cake.
- **Wingding Kaard,** the Jester's tall blue brother, is at the Hollow Landing after the pit. Only the Jester can FIGHT him, and each ACT gives 10 mercy.
- **The pit after Klucky's fight** takes you back to the start of the game (the Hollow Landing).
- **Neon Gloves.** After his fight, Klucky becomes armour for Annet (DEF +10, ATK +6), and the gloves still talk.
- **Klucky Noodle redesign.** He has a hoodie with the hood up, a blue face, one pink and one blue eye, and black trousers. Kungpao reveals that Klucky is Annet's father.

### Fixed
- The shop crashed when you bought anything except the Coral Cake.
- The blue soul now comes first in Ironshell's fight, so it's easy to find.

## Earlier
- Title screen, opening story, the Hollow Landing, Glowcap Path and Burrowby Village.
- Battles with heart-dodging (Freshener Cold's tutorial).
- Scorchworks with Sir Toastington, and the secret smoky path to the Painting Room.
- The castle, the Royal Replacements secret boss and the Bread King.
- Frostfold, with a shop, the red door (code `202626v`), the Secret Sundae and the bunker boss.
- Glimmerfalls, the waterfalls, Le Grand Spam form, the little castle (code `TVUPGRADE`) and the Channel Zero secret boss.
- The Lab, the Old Lab, the Jester's Carousel, the Star Heroes Room, the power station and Kungpao Noodle.

---

## Ideas not built yet
- The normal-route final boss in the tower. What opens the coffin on the normal route?
- Harrison's guide to making his own stuff.
- A Noodle family reunion scene.
- More soul colours (for example a green soul that can only jump).

## How the files fit together
| File | What's in it |
|---|---|
| `js/maps.js` | Every room, who's there, what they say, and secret paths |
| `js/enemies.js` | Enemies, their attacks, items, armour and shops |
| `js/heroes.js` | Hero names, stats, colours and upgraded forms |
| `js/battle.js` | How battles work and how enemies are drawn |
| `js/sprites.js` | Pixel art for heroes and characters |
| `js/overworld.js` | Walking around, talking, menus and shops |
| `js/tiles.js` | Floors, walls and stairs |
| `js/engine.js` | Text boxes, saving and sound |
| `js/scenes.js` | Title screen and story scenes |
| `js/main.js` | Starts the game and handles upgrades |
