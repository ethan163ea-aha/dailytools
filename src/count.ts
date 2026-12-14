export type Counts = {
  withSpaces: number;
  withoutSpaces: number;
  words: number;
  lines: number;
  bytesUtf8: number;
  bytesKr: number;
};

const segmenter =
  typeof Intl !== "undefined" && "Segmenter" in Intl
    ? new Intl.Segmenter("ko", { granularity: "grapheme" })
    : null;

function graphemes(text: string): string[] {
  if (segmenter) return Array.from(segmenter.segment(text), (s) => s.segment);
  return Array.from(text);
}

function isAscii(c: string): boolean {
  for (let i = 0; i < c.length; i++) if (c.charCodeAt(i) > 0x7f) return false;
  return true;
}

// 줄바꿈은 \r\n, \r 모두 \n 하나로 센다.
export function normalize(text: string): string {
  return text.replace(/\r\n?/g, "\n");
}

export function count(input: string): Counts {
  const text = normalize(input);
  const chars = graphemes(text);
  const trimmed = text.trim();

  return {
    withSpaces: chars.length,
    withoutSpaces: chars.filter((c) => !/^\s+$/.test(c)).length,
    words: trimmed === "" ? 0 : trimmed.split(/\s+/).length,
    lines: text === "" ? 0 : text.split("\n").length,
    bytesUtf8: new TextEncoder().encode(text).length,
    // 한글 등 비ASCII 문자는 2바이트, 영문·숫자·기호·공백은 1바이트로 센다.
    bytesKr: chars.reduce((sum, c) => sum + (isAscii(c) ? 1 : 2), 0),
  };
}
