import { test } from "node:test";
import assert from "node:assert/strict";
import { count } from "./count.ts";

test("empty text is all zero", () => {
  assert.deepEqual(count(""), {
    withSpaces: 0,
    withoutSpaces: 0,
    words: 0,
    lines: 0,
    bytesUtf8: 0,
    bytesKr: 0,
  });
});

test("korean with spaces", () => {
  const c = count("안녕 하세요");
  assert.equal(c.withSpaces, 6);
  assert.equal(c.withoutSpaces, 5);
  assert.equal(c.words, 2);
  assert.equal(c.lines, 1);
  assert.equal(c.bytesUtf8, 16); // 한글 5자 x 3 + 공백 1
  assert.equal(c.bytesKr, 11); // 한글 5자 x 2 + 공백 1
});

test("mixed english and numbers", () => {
  const c = count("abc 123");
  assert.equal(c.withSpaces, 7);
  assert.equal(c.withoutSpaces, 6);
  assert.equal(c.bytesKr, 7);
});

test("CRLF and LF line breaks count the same", () => {
  assert.deepEqual(count("가\r\n나"), count("가\n나"));
  const c = count("가\n나\n");
  assert.equal(c.withSpaces, 4);
  assert.equal(c.withoutSpaces, 2);
  assert.equal(c.lines, 3);
});

test("emoji with modifiers counts as one character", () => {
  assert.equal(count("👍🏽").withSpaces, 1);
  assert.equal(count("👨‍👩‍👧").withSpaces, 1);
});

test("only whitespace has no words", () => {
  const c = count("   \n  ");
  assert.equal(c.words, 0);
  assert.equal(c.withoutSpaces, 0);
});
