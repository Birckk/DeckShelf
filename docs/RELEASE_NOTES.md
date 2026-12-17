<p align="center">
  <img src="https://raw.githubusercontent.com/Birckk/DeckShelf/main/public/icons/icon-192.png" width="96" alt="">
</p>

DeckShelf shows your Magic: The Gathering decks as a wall of cards. Filter them, then let it pick one at random when the table can't decide what to play. DeckShelf 1.1.2 makes picks for several players easy to read on phones.

![The collection view with commander cards](https://raw.githubusercontent.com/Birckk/DeckShelf/main/docs/images/collection.jpg)

## Get it

- **In your browser:** [deckshelf.birckk.com](https://deckshelf.birckk.com). Nothing to install. Your collection is saved in your browser; the server keeps no account or deck database.
- **Windows:** download **DeckShelf-Setup-1.1.2-x64.exe** below and run it. It installs for your user without admin rights and adds a Start menu entry and an uninstaller. Prefer no install? The **windows-x64.zip** is the same app to unzip and run.
- **Docker:** `docker pull ghcr.io/birckk/deckshelf:v1.1.2`. See [hosting](https://github.com/Birckk/DeckShelf/blob/main/docs/HOSTING.md).

The Windows app is **unsigned**, so SmartScreen warns before it runs: choose *More info* → *Run anyway*. `SHA256SUMS.txt` lets you check the download wasn't corrupted.

<p>
  <img src="https://raw.githubusercontent.com/Birckk/DeckShelf/main/docs/images/helix.jpg" alt="The picker's helix of decks" width="49%">
  <img src="https://raw.githubusercontent.com/Birckk/DeckShelf/main/docs/images/picker.jpg" alt="A deck chosen by the picker" width="49%">
</p>

## New in 1.1.2

- **Picks for several players on phones.** Picking for two to four players on a phone now shows each pick as a large square of its commander's artwork, with the player, the colours and the whole deck name on it. Before, the cards shrank to thumbnails and the names were cut off. This works in both the helix and the shuffle. Bigger screens keep the full cards.
- The Windows app shows the same tiles when its window is very short; otherwise it only changes its version number.

## New in 1.1.1

- **Link previews.** A link to deckshelf.birckk.com in Discord, Reddit, Bluesky, Slack or iMessage now shows a title, a short description and a picture of the shelf.
- **Search results.** Search engines get a proper title, description, site name, icon and sitemap, and each Help page has its own title. Shared collection links stay out of search results, and mistyped addresses no longer count as copies of the home page.
- The Windows app only changes its version number.

## New in 1.1
- **Shelves open from Archidekt's folder listings on the website.** Opening a collection reads its folders, not every deck: a 595-deck collection now takes about 21 requests instead of 616, so busy moments no longer run into Archidekt's limit. A deck's commanders and description load when you open it. Tags, colours, formats and card counts are there from the start.
- **The Windows app still loads every deck's details.** It reads Archidekt from your own connection, so search by commander, sets and sorting work across the whole shelf straight away.
- **New decks in followed folders join from the listing**, all at once instead of ten per check, and decks edited on Archidekt reload when you next open them.

## What DeckShelf does

- **Archidekt imports.** Link a public Archidekt account, folder or single deck. DeckShelf only reads public data and never asks for a login.
- **The shelf.** Each deck shows as its commander or featured card. Search by name and filter by format, colour identity, set or theme.
- **Starter collection.** The 184 Commander precons are available as an optional collection, so the app works before you link anything.
- **Pickers.** A spinning helix or a shuffle-and-deal, for up to four players at once. Every deck in the pool has the same chance.
- **Friends' collections.** Open a friend's public Archidekt collection by username, read-only beside your own Library. Bookmark it, or share your own shelf as a link.
- **Backups.** Export your collection to a file and restore it in another browser or the Windows app.
- **Offline and phones.** Once loaded, the site works offline, and it can be installed from the browser menu on phones.

## Known limits

- Windows x64 only for the desktop app, with no auto-updater. No macOS or Linux build.
- Imports depend on Archidekt's public endpoints, which may change.
- No sync between devices; use a backup file to move a collection.

[Desktop guide](https://github.com/Birckk/DeckShelf/blob/main/docs/DESKTOP.md) · [What was tested](https://github.com/Birckk/DeckShelf/blob/main/docs/VALIDATION.md) · [Third-party notices](https://github.com/Birckk/DeckShelf/blob/main/docs/THIRD_PARTY_NOTICES.md)

Inspired by [GameShelf](https://gameshelf.io/). Deck data from Archidekt; mana symbols from Scryfall. DeckShelf is unofficial Fan Content permitted under the Fan Content Policy. Not approved/endorsed by Wizards. Portions of the materials used are property of Wizards of the Coast. ©Wizards of the Coast LLC. The source code is MIT licensed.
