/**
 * Satu kompleks EKG (gelombang P, QRS, T) sebagai path relatif.
 * Lebar total 99 unit, berawal & berakhir di garis dasar.
 */
export const ECG_COMPLEX = "q10 -8 20 0 h12 l4 4 l8 -22 l8 30 l5 -12 h14 q14 -12 28 0";
export const ECG_COMPLEX_WIDTH = 99;

/** Path garis dasar dengan kompleks EKG di posisi x tertentu. */
export function ecgPath(width: number, baseline: number, beatsAt: number[]): string {
  let d = `M0 ${baseline}`;
  let x = 0;
  for (const at of [...beatsAt].sort((a, b) => a - b)) {
    if (at > x) d += ` H${at}`;
    d += ` ${ECG_COMPLEX}`;
    x = at + ECG_COMPLEX_WIDTH;
  }
  if (x < width) d += ` H${width}`;
  return d;
}
