/** Preview length (Unicode code points) before “show full” toggles on long review bodies. */
export const REVIEW_TEXT_PREVIEW_LENGTH = 100;

export function sliceGraphemesHead(text: string, max: number): { head: string; isLong: boolean } {
  const chars = [...text];
  if (chars.length <= max) {
    return { head: text, isLong: false };
  }
  return { head: chars.slice(0, max).join(""), isLong: true };
}
