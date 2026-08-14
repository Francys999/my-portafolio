/**
 * Film grain, scanlines and a vignette.
 *
 * Pure black is a hard, flat surface on an LCD. The grain gives it a
 * material — the difference between "dark theme" and "a printed object".
 * All three layers are static markup; only the grain moves, and it moves
 * with a transform, so the compositor handles it without a repaint.
 */
export function Texture() {
  return (
    <div className="texture" aria-hidden="true">
      <div className="texture__grain" />
      <div className="texture__scan" />
      <div className="texture__vignette" />
    </div>
  );
}
