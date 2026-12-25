// 302 Night Courier — game entry point.
// The complete playable game is in ./302-night-courier.html (same repository root).
export const GAME_ENTRY = "./302-night-courier.html";

export function startGame(): void {
  if (typeof window !== "undefined") {
    window.location.href = GAME_ENTRY;
  }
}

if (typeof document !== "undefined") {
  startGame();
}
