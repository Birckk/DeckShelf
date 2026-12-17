import { test, expect } from '@playwright/test';
import seed from '../fixtures/collection-decks.json' with { type: 'json' };

// The owner's phone shows about 375x665 once the browser's bars take their share; full card
// faces for four players shrank to 30px there (#177). Phones show square artwork tiles that
// carry the seat, the colours and the whole name, with the longest catalog names.
const names = [
  "Angels: They're Just Like Us, but Cooler and with Wings - Secret Lair Drop",
  "Everyone's Invited - Secret Lair Drop - WUBRG EDH Precon Decklist",
  "Draconic Dissent - Commander Legends: Battle for Baldur's Gate",
  "Exit from Exile - Commander Legends: Battle for Baldur's Gate",
];
const decks = seed.slice(0, 4).map((d, i) => ({ ...d, id: String(991001 + i), name: names[i], colors: ['W', 'U', 'B', 'R', 'G'] }));

for (const presentation of ['helix', 'shuffle'] as const)
  for (const [width, height] of [[375, 665], [320, 640], [844, 390]]) {
    test(`${presentation} shows four readable seat tiles at ${width}x${height}`, async ({ page }) => {
      await page.setViewportSize({ width, height });
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.addInitScript(([decks, presentation]) => {
        localStorage.setItem('commander-archive.collection.v1', JSON.stringify({ version: 1, added: decks, manualIds: decks.map(d => d.id), hidden: [], excluded: [] }));
        localStorage.setItem('deckshelf.picker-presentation', presentation);
        localStorage.setItem('deckshelf.picker-players', '4');
      }, [decks, presentation] as const);
      await page.goto('/');
      await page.getByRole('button', { name: 'Pick a deck', exact: true }).click();
      const picker = page.getByRole('region', { name: presentation === 'helix' ? 'Random deck picker' : 'Shuffle and deal picker' });
      await picker.getByRole('button', { name: 'Pick 4 decks', exact: true }).click();
      await expect(picker.getByRole('button', { name: 'Pick again', exact: true })).toBeInViewport({ ratio: 1 });

      const bar = (await picker.locator('.picker-bar').boundingBox())!;
      const dock = (await picker.locator('.helix-dock').boundingBox())!;
      const seats = picker.locator('.reveal-seat');
      await expect(seats).toHaveCount(4);
      for (let i = 0; i < 4; i++) {
        const tile = picker.getByRole('button', { name: new RegExp(`^View Player ${i + 1}'s deck `) });
        const box = (await tile.boundingBox())!;
        // Square, and far larger than the 30px card faces they replace.
        expect(box.width).toBeGreaterThanOrEqual(120);
        expect(Math.abs(box.width - box.height)).toBeLessThan(1.5);
        expect(box.y).toBeGreaterThanOrEqual(bar.y + bar.height);
        expect(box.y + box.height).toBeLessThanOrEqual(dock.y);
        await expect(tile).toBeInViewport({ ratio: 1 });
        await expect(tile.locator('.seat-tile-chip')).toHaveText(`Player ${i + 1}`);
        // The whole name shows, below the seat and its five colours.
        const name = tile.locator('.seat-tile-name');
        expect(await name.evaluate(e => e.scrollHeight <= e.clientHeight + 1)).toBe(true);
        const top = (await tile.locator('.seat-tile-top').boundingBox())!;
        expect((await name.boundingBox())!.y).toBeGreaterThanOrEqual(top.y + top.height);
        const icons = tile.locator('.seat-tile-top .mana');
        await expect(icons).toHaveCount(5);
        const right = (await icons.last().boundingBox())!;
        expect(right.x + right.width).toBeLessThanOrEqual(box.x + box.width);
        // One glow, centred on its tile.
        const glow = (await seats.nth(i).locator('.reveal-glow').boundingBox())!;
        expect(Math.abs(box.x + box.width / 2 - (glow.x + glow.width / 2))).toBeLessThan(1.5);
        expect(Math.abs(box.y + box.height / 2 - (glow.y + glow.height / 2))).toBeLessThan(1.5);
      }
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
      // Portrait phones still fit without scrolling the page.
      if (height > width) expect(await page.evaluate(() => document.documentElement.scrollHeight <= innerHeight)).toBe(true);
    });
  }

test('wide screens keep full card faces with labels and linked names', async ({ page }) => {
  await page.setViewportSize({ width: 1500, height: 900 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.addInitScript(() => localStorage.setItem('deckshelf.picker-players', '4'));
  await page.goto('/');
  await page.getByRole('button', { name: 'Pick a deck', exact: true }).click();
  await page.getByRole('button', { name: 'Pick 4 decks', exact: true }).click();
  await expect(page.locator('.seat-label')).toHaveText(['Player 1', 'Player 2', 'Player 3', 'Player 4']);
  await expect(page.locator('.seat-tile-chip')).toHaveCount(0);
  await expect(page.locator('.seat-caption a')).toHaveCount(4);
});
