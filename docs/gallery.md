# The gallery

The front page shows two rows of pictures below the work history and above Contact: Side projects, and Games after it, each with the subtitle saying they are free and open source. A card is a 16:10 picture, the name in italic and a caption of exactly two lines (broken by hand, so it stays two at any width). The picture and the name lead straight to the thing itself: the app or the game, or the repository where there is no app. There are no previews or dialogs, and no per-card links to code.

Five cards fill the column. Where they would get narrower than 148 px, the row runs off the page and is scrolled sideways; from 721 px it also gets arrows. `gallery.js` drives the arrows and settles `/#projects` and `/#games` once the fonts have loaded. Without JavaScript the rows scroll and every link works.

Both rows are in the owner's order: oefenschrift, monsieur, station-x, tamagoal, psychologist-bot (its caption calls it a CBT unit); and Mise en Place, Pixel Picnic, Water Sort, Pot Luck, Full & Down, on the front page and on `/games/` alike. Tamagoal is the one entry that is not open source. Each card's markup is in `index.html`; the styles are in `style.css`.

## Assets and provenance

Retaken 2026-12-14, after the app's redesign:

- `oefenschrift.jpg`: public A2 listening exercise, oefenschrift.nl/sets/a2-listening-09, in the Dutch interface, captured with headless Chrome at exactly 1280 × 800 with scrollbars hidden.

Added 2026-11-29:

- `tamagoal.jpg`: the Home screen of a local development copy at 1280 × 800, filled with the app's own built-in example day, captured with headless Chrome. The repository is private.
- `psychologist-bot.svg`: the bot's illustrated diary flow (`docs/images/diary-flow.svg` in the psychologist-bot repository). Two chat messages; the conversation is fictional.
- `station-x.jpg`: Secret Agent on air, from the station-x repository's `docs/desktop-secret-agent.jpg`, resized to 1280 × 800.

Captured 2026-10-14, with no private account data:

- `full-and-down.jpg`: level 12 in the Baltic, a bulk carrier at Kiel, captured with headless Chrome in a 1280 × 800 viewport from the deployed game's local copy.
- `mise-en-place.jpg`: level 9 in the trattoria, captured the same way.
- `pot-luck.jpg`: level 55 in the dim sum house, from the pot-luck repository's `docs/screenshots/desktop-kitchen.jpg`, resized to 1280 × 800.
- `pixel-picnic.jpg`: level 199, beavers carrying away a panda, from the pixel-picnic repository's `docs/desktop.jpg`, resized to 1280 × 800.
- `assets/games/`: the games page's phone screens, 540px wide at most. Full & Down, Mise en Place, three of Pixel Picnic's and Water Sort's come from the `docs` screenshots in each game's repository; Pot Luck's four and Pixel Picnic's crew picker were captured with headless Chrome at 390 × 844, twice the pixel density, from the deployed games' local copies.

Captured 2026-09-27 through the browser, with no private account data:

- `water-sort-square.jpg`: a Very Hard free-play puzzle captured directly in a 900 × 900 game viewport, with ten bottles, hidden layers and a storage jar, from the deployed game's local copy.
- `monsieur.svg`: an explicitly labelled Mac-style text field and dictation overlay. Spoken French becomes English at the cursor, based on the project's current README.
