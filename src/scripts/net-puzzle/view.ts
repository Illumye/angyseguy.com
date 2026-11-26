import { reveal, revealWithin } from '../enhance';
import { LEVEL, isSolved, poweredTiles, rotateTile, type Board } from './model';

/**
 * Binds the server-rendered board to the model. The markup is rendered from
 * the same LEVEL, so the page shows the right state before this script runs.
 */
export function mountNetPuzzle(root: HTMLElement): void {
  const buttons = [...root.querySelectorAll<HTMLButtonElement>('[data-tile]')];
  const status = root.querySelector<HTMLElement>('[data-net-status]');
  const play = root.querySelector<HTMLElement>('[data-net-play]');
  if (buttons.length !== LEVEL.tiles.length || !status || !play) return;
  revealWithin(root);

  let board: Board = LEVEL;
  let solved = false;

  const render = (): void => {
    const powered = poweredTiles(board);
    buttons.forEach((button, index) => {
      button.style.setProperty('--turns', String(board.tiles[index]?.turns ?? 0));
      button.toggleAttribute('data-powered', powered.has(index));
    });
    if (!isSolved(board)) return;
    solved = true;
    root.toggleAttribute('data-solved', true);
    buttons.forEach((button) => button.setAttribute('aria-disabled', 'true'));
    status.textContent = root.dataset.solvedText ?? '';
    reveal(play);
  };

  const turn = (index: number, quarterTurns: number): void => {
    if (solved) return;
    board = rotateTile(board, index, quarterTurns);
    render();
  };

  buttons.forEach((button, index) => {
    button.addEventListener('click', (event) => turn(index, event.shiftKey ? -1 : 1));
    button.addEventListener('contextmenu', (event) => {
      event.preventDefault();
      turn(index, -1);
    });
  });
}
