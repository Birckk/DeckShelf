import { coverOf, type Deck } from "./domain";
import { Artwork, Mana } from "./components";

/* On phones, several players' picks cannot fit as full card faces with readable
   names, so each seat shows a square artwork tile like the Collection's Compact
   layout, captioned like the spiral's cards (#177). Rendered inside the seat's
   button, which names the seat and deck for assistive technology. */
export function SeatTileFace({ deck, seat }: { deck: Deck; seat: number }) {
  const cover = coverOf(deck);
  return (
    <>
      <Artwork src={cover.art || cover.image} alt={cover.name} colors={deck.colors} eager />
      <span className="seat-tile-shade" aria-hidden="true" />
      <span className="seat-tile-top" aria-hidden="true">
        <span className="seat-tile-chip">Player {seat}</span>
        <Mana colors={deck.colors} size="mini" />
      </span>
      <strong className="seat-tile-name" aria-hidden="true">{deck.name}</strong>
    </>
  );
}
