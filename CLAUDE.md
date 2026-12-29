# Dragon Table (the D&D app): Project Guide for Claude

## About this project
A web app for playing Dungeons & Dragons, built step by step as a **learning project**.
The person building it is a beginner who is learning to code through this project.

## How to help (most important)
- **Teach, don't just build.** Explain new concepts in plain language before writing code.
- **Small steps.** Add one feature at a time so each change is easy to understand.
- **Explain the code.** After writing code, walk through what each part does.
- **Offer a small challenge** at the end of each step to practice on their own.
- **No jargon without a definition.** If a technical term comes up, explain it briefly.
- Ask before adding new tools, libraries, or frameworks.

## Tech choices (for now)
- Plain **HTML, CSS, and JavaScript** — no frameworks, no build tools yet.
- Most pages work by opening them in a web browser. For the full app run `ruby server.rb` (see "Running the app").
- Save data in the browser with `localStorage` when needed.
- Two additions, both approved by the user: **PeerJS 1.5.4** (MIT, loaded from unpkg, pinned) for live games, and a small **Ruby helper server** (`server.rb`, Ruby ships with macOS) that holds the Anthropic API key for the AI Dungeon Master.
- Later (only when ready): Git, then possibly React.

## The Dragon Table app on the Dock/Desktop
- As of 2026-11-26, `~/Applications/Dragon Table.app` (shortcut `~/Desktop/Dragon Table`) is a **Safari web app** ("Add to Dock") of the LIVE site, not the old Ruby-launcher snapshot from 2026-11-25. It updates with the live site; no rebuild needed. (No local AI from it: the AI Game Master still needs `ruby server.rb` with the user's key typed in Terminal.)
- Updates reaching users: `sw.js` asks the website with `cache: "no-cache"` (GitHub Pages lets browsers keep files 10 min, which made updates look missing) and installs with `cache: "reload"`; `pwa.js` has an update bar at the bottom of every page that checks by itself and reloads to the new version, except on live-game pages or after typing (then it asks). Always bump `CACHE_NAME` when publishing.

## Running the app
- Just the pages (no AI): open `index.html` from Finder, or `ruby server.rb` and go to http://localhost:8787 (recommended: all pages then share saved data).
- With the AI Dungeon Master: the USER types their own key in Terminal (never ask for it or put it in any file or chat):
  `cd ~/Documents/dnd-app`, `export ANTHROPIC_API_KEY="..."`, `ruby server.rb`, then open http://localhost:8787
- Players on the same Wi-Fi: `ruby server.rb --share` prints the Wi-Fi address. The AI endpoint still only answers requests from the computer running the server.
- **Edit mode** (2026-12-05): `ruby server.rb --edit` (or the Desktop file `Edit Dragon Table.command`, which asks for the key hidden and opens Safari at localhost:8787). On every page a Claude bar appears at the bottom (`editmode.js`, loaded by `feedback.js` only when `/api/status` says `edit: true`): one click highlights a part, a double-click uses it normally, the typed request goes to `/api/edit`, where Claude (Opus 5.5 with list/read/search/edit/create file tools, never `server.rb` or hidden files) changes the local files. `↩ Undo` restores the last request's files (copies also in `.edit-backups/`, git-ignored); `🚀 Publish` bumps `CACHE_NAME`, commits and pushes. Never runs together with `--share`.

## The app is based on real D&D rules
Everything that is a game rule lives in `rules.js` and follows the SRD 5.2.1 (the 2024 rules).
Pages should **calculate** from the rules (modifiers, proficiency, HP, AC, saves, skills), never ask the player to type a number the rules can work out.

## Extra working habits with this user (learned along the way)
- For anything involving accounts, browsers or settings, give **one tiny step at a time** and wait for the answer. Ask short plain-text questions with a best guess, not multiple-choice pop-ups.
- Do the work for them where you can. Never ask for, see, or store their Anthropic key, passwords or payment details: they type those themselves (the launcher app asks for the key in Terminal and never saves it).
- Say honestly what was tested and what wasn't (no real phones, microphones, printers or multi-player sessions so far; the AI has only been tested against a fake API).
- End each feature with a plain summary, "new concepts" and a small challenge, like the earlier steps.
- Visible wording: **Game Master / GM** (not "Dungeon Master/DM"), and no "D&D" / "Dungeons & Dragons" on public pages (trademarks). "Compatible with fifth edition" and the exact SRD 5.2.1 attribution are required and already in the footers. File names (`dm.html`...) and saved-data keys still say dm on purpose.

## The user's design style (from their own drawing, 2026-11-27)
Game screens follow the user's sketch (the player's fight screen too: voice on top, abilities/bonus actions left, map middle, weapons/spells right): **books down both edges** (pull one out, read it, put it back), the most-used tools on top (obstacles), the **players' cards with AC and HP in initiative order** that stay put when the middle changes, the **map big in the middle**, and **automatic damage** underneath. Everything else stays as it was. Use this layout for new play screens too.
**GM Screen update (2026-12-06, the user's request):** the GM Screen has NO books down the sides any more (books open from the 🔎 search); the top strip holds 📅 Sessions, 📝 DM Notes, search, 😊/😐/😈 Easy/Normal/Hard and the stage buttons (Map, Adventure, Simulator, Heroes, Learn, Shop, 👹 Monsters, Hide); the top half of the middle is players + obstacles | 🤫 Secret Roll. A 📅 Sessions screen comes first. The monster helper is called **Liza** (she/her).

## Where things are (one line each; full details in `docs/FEATURES.md`: search it for the file name)
**Pages**
- `index.html` start screen (welcome box with a username; a 3 × 3 "table" box: GM in the middle, 8 pages around it; install box, share + support links); `player.html` AI-or-live choice
- `journal.html` Campaign journal (game nights written down, read out "Last time on…")
- `in-person.html` Meet in person (game-night planner with calendar file, print sheets incl. ready-made heroes (tick several to print at once), a live video room, the GM's map and books); `book.html` book reader (rules, spells, monsters, items, gear, classes as paged books; GM Screen bookshelf); `create.html` Create hub (maps, battles, 🎁 chests, 🧑‍🌾 NPCs, ready-made heroes); `chests.html` Chest Maker (loot / trapped loot / trap chests, localStorage `gmChests`); `market.html` 🏪 Hero Market (for-hire posters; a listing = share-link hero + wage, tags, pitch, nickname, travels as `#h=` link; board in localStorage `heroMarketBoard`; links to contract/sheet; from character.html and tavern.html); `music-box.html` 🎵 Music Box (16-step note + drum grid, 6 feelings, 6 instruments, ready-made tunes, game-night buttons; localStorage `gmTunes`; linked from create.html and the GM Screen music drawer); `world.html` 🌍 World Builder (random or painted world map, places/roads/rivers/labels, localStorage `gmWorlds`, print); `monster-maker.html` 👹 Monster Maker (build from parts; fair stats = median of SRD monsters at that CR; saved in `gmCustomMonsters`, added to MONSTERS by `custom-monsters.js` on dm/map/battle/solo); `npcs.html` 🧑‍🌾 NPC cards (random or own, localStorage `gmNpcs`, printable); `learn-play.html` Learn to Play (9 hands-on lessons that unlock in order, ending in the tutorial dungeon); `quiz.html` 🧠 Rules Quiz (10 questions, bronze/silver/gold badges); `tavern.html` 🍺 Tavern mini-games (arm wrestling, dragon dice, darts; optional 1 gp bet); `solo.html` Solo Adventures (📖 story mode for the starter adventures from `stories.js`: read aloud, you choose; tutorial dungeon with a coach, saves itself, Continue) (one hero vs monsters that act by themselves: pre-made maps, the GM's saved maps, training arena; 🗼 the Tower: level-reset climb, `character.tower`); `ai-dm.html` AI Game Master (5 setup steps, chat, ready-roll button, music, redo, voice); `join.html` live games for players (big character sheet with tap-to-use weapons and spells, waiting room, table feed, voice chat, music, shared map)
- `character.html` roster, creator (guide levels, multiclass), sheet (weapons & armor, spells, special item, minis/print links); `sheet.html` printable sheet + share links; `herocard.html` 🃏 hero trading cards (63×88 mm, print); `contract.html` 📜 printable hireling contract; `mini.html` Mini Maker (3D-print STL)
- `dm-start.html` GM choice; `dm-learn.html` GM course; `dm.html` GM Screen (📅 Sessions screen first; Easy/Hard; 👹 Monsters with Liza who plays a monster's turn when its card is clicked; one screen: side drawers + middle stage showing the map, adventure, Library, Battle Simulator, Characters, GM course or shop; live game, voice, music, party + initiative in one auto-filled drawer, notes, books); `battle.html` Battle Simulator (quick odds, plus practice any map yourself in Solo and create maps/battles); `map.html` Battle Map; `adventure.html` fifty-eight starter adventures (Sunken Bell, Thornwood Lantern, Under the Black Sun, Drowned Lighthouse, Frozen Pass, Vanishing Fair, Harpy's Song, Lost Caravan, Rat King, Dragon Egg, Ghost of Greywater Manor, Fire Portal, Pearl Thieves, Hungry Ogre, Withering Grove, Caged Griffon, Muddled Wizard's Tower, Deep Delve, Lost Valley, Masked Ball, Frozen Dragon, River Pirates, Worg Riders, Stolen Letters, Lazy Necromancer, Spider Queen, Stone Watchers, Runaway Circus, Iron Fist Fortress, Temple of the Black Sun, Werewolf of Moonbrook, Mummy Queen's Pyramid, Three Sisters of the Deep, Giant's Feast, Poison Wood, Honey Thieves, Burning Forge, Goblin Prince's Birthday, Ghost Ship, Night Without Lamps, Rat King's Revenge, Dragon's Toothache, Endless Winter, Great Fishing Contest, Lord Ashcombe's Menagerie, Kobold Bakery Raid, Labyrinth of Lost Things, Frog Wizard's Wedding, Headless Rider of Hollow Lane, Frost Giant's Prisoner, Medusa's Gallery, Green Dragon's Bargain, Red Dragon's Return, Cloud Giant's Castle, Vampire Count of Ravenmoor, Drowned Cathedral, Lich-King's Last Spell, Dragon Queen's Hoard)
- `am.html` App Master screen, PRIVATE: locked until the secret unlock code is typed (only its SHA-256 hash is in the page; the code is in `~/Documents/Dragon Table App Master code.txt`, never in the repo). Sets localStorage `appMaster`="unlocked". Shows players right now (from the GM Screen via `amTableStats`), app health, errors (`appErrors`, noted by feedback.js), page opens, content counts, saved data. "AM"/"App Master"/"admin" names are blocked for everyone else (`DragonInbox.isReservedName`); no `?creator=on` link any more
- `campaign.html` Campaigns (XP, gold, level-up links, what to play next, journal pages); `game-night.html` printable game night checklist
- `library.html` free SRD Library; `equipment.html` shop (3D-printed gear, Google Form orders; plus free starter adventures and an in-game gear section bought with heroes' coins); `support.html` tips, share, waiting list; `cards.html` printable link cards with a QR code (`icons/qr-site.svg`); `policies.html` privacy + shop policies; `dice.html` old dice roller (no longer linked)

**Shared scripts** (load order on a page: `dice.js`, `dicefx.js` (where the player rolls), `rules.js`, `spells.js`, `monsters.js`, `play.js`, `combat.js`, `music.js`, `voice.js`, then the page script, then `pwa.js` and `feedback.js` last)
- `rules.js` ALL game rules and data (incl. class features by level `CLASS_FEATURES`, fighting features `getCombatFeatures`, Extra Attack `getAttacksPerAction`) (classes, species, items, weapons, armor, spellcasting tables, conditions, XP budgets) and every rule calculation; `spells.js` 339 SRD spells; `monsters.js` 288 SRD monsters
- `play.js` roll helpers (pass/fail), the sheet text for the AI, live-game data cleaners (`clean*`), share-link helpers; `dice.js` dice math; `dicefx.js` dice sound + tumbling die (`DiceFx`); `music.js` generated music + `createMusicController`; `voice.js` 🔊/🎤 helper (`window.Voice`); `video.js` video chat for live games and the Meet in person room (`createVideoChat`); `inbox.js` username + game-code inbox (`DragonInbox`, PeerJS id `dndname-<username>`); `talk.js` Just talk on Meet in person (call a username: voice + text, PeerJS id `dndtalk-<username>`; rings the inbox if they're not on that page)
- `premade.js` ready-made heroes (built by the rules at any level) and battles, saved battles; `combat.js` attack/spell rules for turn cards and live player actions (profiles, plausibility checks, dice); `turntimer.js` ⏳ the turn timer bar in live fights (dm + join); `maps.js` pre-made maps & dungeons drawn as letter rows; `mini3d.js` 3D shapes + STL export; `equipment.js` shop products + order form settings; `monetize.js` tip links + waiting-list form; `feedback.js` the 💬 link on every page (and the edit-mode loader, and the 🎥 Video mode switch); `editmode.js` the edit-mode Claude bar; `pwa.js` + `sw.js` install and offline support; `holiday.js` 🎉 holiday themes (checked dates table, add next year's each December) + 🎁 seasonal items
- `server.rb` the Ruby helper server (serves the pages, hosts the AI endpoint, holds the API key); `style.css` all styles; `manifest.webmanifest`, `icons/`, `sitemap.xml`, `robots.txt`
- `docs/FEATURES.md` detailed notes per file/feature; `docs/LIMITS_AND_TESTING.md` known limits, how we test, roadmap

## When you add or change a page (checklist)
1. Copy the `<head>` tags (manifest, theme-color, icons) from `library.html`; add a meta description; use the shared nav (Home, Library, Characters, GM Screen, Equipment).
2. Script order as above, with `pwa.js` then `feedback.js` last before `</body>`.
3. Add new files to `APP_FILES` in `sw.js` and bump `CACHE_NAME`; add new pages to `sitemap.xml`.
4. Show anything that came from the network, a link or the user with `textContent` (never HTML), and clean untrusted data (`clean*` functions in `play.js`).
5. If the app starts collecting or sending new data, update `policies.html`.
6. Update `docs/FEATURES.md` (and this file's index if it is a new file). Keep `CLAUDE.md` short.
7. Never declare a top-level name in a page that a shared file already declares (a `const` clash stops the whole page). Test in the browser pane using a scratchpad copy (see below), also at phone width (375px), then commit and push.

## Testing (short version; more in `docs/LIMITS_AND_TESTING.md`)
- There is no Node here: run JavaScript checks in the browser pane. The pane can't read `~/Documents`, so copy the app to the scratchpad and run `ruby server.rb` from the copy (port 8787); a temporary `.claude/launch.json` with `{ "name", "port", "url" }` attaches the preview (delete it afterwards). Live games work between two tabs through the real PeerJS service.
- A fake Claude API (`AI_DM_UPSTREAM` env var) tests the AI without a key. Stop test servers when finished.


## Online and publishing
- Short address (2026-11-30): https://ford-5.github.io jumps to the app (repo `ford-5/ford-5.github.io`, local folder `~/Documents/ford-5.github.io`: `index.html` redirect keeping ?query and #hash, `404.html` sends short paths like /join.html?code=X to /dragon-table/join.html?code=X). Link cards show the short address.
- Live site: https://ford-5.github.io/dragon-table/ (GitHub Pages, branch `main`, folder `/`). Repo: https://github.com/ford-5/dragon-table (public). Publish with `git add -A && git commit -m "..." && git push`; the site updates within a minute or two. GitHub's build list sometimes lags: confirm by fetching the live file with `curl`.
- Git uses a repo-local identity `ford-5` with GitHub's noreply email (the user's real email is never used). The GitHub CLI is at `~/tools/gh/bin/gh` (signed in as ford-5; it is also the Git credential helper).
- Renaming/branding: the app is **Dragon Table**. Accounts the user made: Google Forms (orders, feedback, waiting list; their IDs are in `equipment.js`, `feedback.js`, `monetize.js`), a Ko-fi page (payouts NOT set up, so `SUPPORT_LINKS` is empty on purpose until the user says so).

## D&D content rules
- Only use rules and content from the **SRD (System Reference Document)**, which is free under Creative Commons.
- Don't copy text from the official books that isn't in the SRD.
- Keep the SRD attribution (in `rules.js` and on the DM page) when adding SRD content.

## Code style
- Keep code simple and readable over clever.
- Use clear, descriptive names (e.g. `rollDice`, not `rd`).
- Add short comments explaining *why*, especially for new concepts.

## Roadmap (short)
Done: everything through the starter adventure, voice, music and shared map. Ideas: more backgrounds/species, class features by level, special-ability simulation in battles, a custom domain, real play-testing with friends, the online AI Game Master as a paid feature. Full history in `docs/LIMITS_AND_TESTING.md`.

