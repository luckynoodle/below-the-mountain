# Below the Mountain

Harrison's adventure game. Annet, Le Spam and Wingding Jester climb Mount Grimtop,
fall through a pit, and wake up in a strange underground world.

## Play online

https://luckynoodle.github.io/below-the-mountain/

See [progress.md](progress.md) for everything that's been built so far.

## How to play

Double-click `index.html`. It opens in your web browser. No installing needed.

| Key | What it does |
|---|---|
| Arrow keys | Walk |
| Z or Enter | Talk, read signs, confirm |
| X or Shift | Hold to run, or go back |
| C | Open the party menu (pick who leads) |

In battles, each hero picks FIGHT, ACT (or SUPPORT for the Jester), ITEM, SPARE or DEFEND.
Then you steer the yellow heart (your SOUL) to dodge attacks, and point its spade at attacks to block them.

The glowing golden crystal in Burrowby Village saves the game.

## Changing the game

- `js/config.js`: the title, walking speed, text speed.
- `js/heroes.js`: hero names, colours, health and voices.
- `js/maps.js`: the areas, who lives there, and everything they say.
- `js/enemies.js`: monsters, their attacks, items and the Jester's support moves.

Save the file, then refresh the browser page (Cmd + R) to see the change.

## What's done so far

- [x] Step 1: title screen, opening story, three areas to explore, talking, save crystal
- [x] Step 2: battles with heart-dodging (Freshener Cold's tutorial fight)
- [x] Scorchworks, the lava area behind the east gate, with Sir Toastington
- [x] Step 3: more enemies and bosses (Royal Replacements, the Bread King)
- [x] Frostfold, the snow town behind the throne, with a shop for food and armour (G money)
- [ ] Step 4: Harrison's guide to making his own stuff
