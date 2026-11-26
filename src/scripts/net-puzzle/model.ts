/**
 * Model of the Net mini-game. Each square tile carries pipes towards some of
 * its four sides, encoded as a bit mask. The check is structural, like in the
 * real game: every tile must reach the source and no pipe may end in the void,
 * so any correct wiring wins, not one stored answer.
 */

export const NORTH = 1;
export const EAST = 2;
export const SOUTH = 4;
export const WEST = 8;
export const SIDES = [NORTH, EAST, SOUTH, WEST] as const;
export type Side = (typeof SIDES)[number];

const OPPOSITE: Readonly<Record<Side, Side>> = {
  [NORTH]: SOUTH,
  [EAST]: WEST,
  [SOUTH]: NORTH,
  [WEST]: EAST,
};

export type TileKind = 'source' | 'endpoint' | 'corner' | 'tee';

/** Pipes of each kind before any rotation; the drawings use the same orientation. */
export const BASE_MASK: Readonly<Record<TileKind, number>> = {
  source: WEST | NORTH | EAST,
  endpoint: NORTH,
  corner: NORTH | EAST,
  tee: WEST | NORTH | EAST,
};

export interface Tile {
  readonly kind: TileKind;
  /** Clockwise quarter turns, left unbounded so the rotation always animates forward. */
  readonly turns: number;
}

export interface Board {
  readonly size: number;
  readonly source: number;
  readonly tiles: readonly Tile[];
}

/** Starting position: the source and two tiles are connected, the rest is scrambled. */
export const LEVEL: Board = {
  size: 3,
  source: 4,
  tiles: [
    { kind: 'endpoint', turns: 0 },
    { kind: 'endpoint', turns: 3 },
    { kind: 'corner', turns: 1 },
    { kind: 'corner', turns: 1 },
    { kind: 'source', turns: 2 },
    { kind: 'tee', turns: 1 },
    { kind: 'endpoint', turns: 2 },
    { kind: 'corner', turns: 0 },
    { kind: 'endpoint', turns: 2 },
  ],
};

export function rotateMask(mask: number, turns: number): number {
  const quarters = ((turns % 4) + 4) % 4;
  let rotated = mask;
  for (let quarter = 0; quarter < quarters; quarter += 1) {
    rotated = ((rotated << 1) | (rotated >> 3)) & 0b1111;
  }
  return rotated;
}

export function maskOf(tile: Tile): number {
  return rotateMask(BASE_MASK[tile.kind], tile.turns);
}

export function rotateTile(board: Board, index: number, quarterTurns: number): Board {
  return {
    ...board,
    tiles: board.tiles.map((tile, position) =>
      position === index ? { ...tile, turns: tile.turns + quarterTurns } : tile,
    ),
  };
}

function neighbour(board: Board, index: number, side: Side): number | null {
  const row = Math.floor(index / board.size);
  const column = index % board.size;
  switch (side) {
    case NORTH:
      return row > 0 ? index - board.size : null;
    case SOUTH:
      return row < board.size - 1 ? index + board.size : null;
    case WEST:
      return column > 0 ? index - 1 : null;
    case EAST:
      return column < board.size - 1 ? index + 1 : null;
  }
}

/** A pipe only counts when the neighbouring tile has a pipe pointing back. */
function linkedNeighbour(board: Board, masks: readonly number[], index: number, side: Side): number | null {
  if (((masks[index] ?? 0) & side) === 0) return null;
  const next = neighbour(board, index, side);
  if (next === null || ((masks[next] ?? 0) & OPPOSITE[side]) === 0) return null;
  return next;
}

/** Tiles reached from the source through matching pipes, as the real game lights them. */
export function poweredTiles(board: Board): ReadonlySet<number> {
  const masks = board.tiles.map(maskOf);
  const reached = new Set<number>([board.source]);
  const queue = [board.source];
  for (let head = 0; head < queue.length; head += 1) {
    const index = queue[head];
    if (index === undefined) break;
    for (const side of SIDES) {
      const next = linkedNeighbour(board, masks, index, side);
      if (next === null || reached.has(next)) continue;
      reached.add(next);
      queue.push(next);
    }
  }
  return reached;
}

export function isSolved(board: Board): boolean {
  const masks = board.tiles.map(maskOf);
  const noLooseEnd = masks.every((mask, index) =>
    SIDES.every((side) => (mask & side) === 0 || linkedNeighbour(board, masks, index, side) !== null),
  );
  return noLooseEnd && poweredTiles(board).size === board.tiles.length;
}
