import { describe, it, expect } from "vitest";
import { RunLengthEncoding } from "./task";

const encodeTests = [
  { input: "", expected: "" },
  { input: "XYZ", expected: "XYZ" },
  { input: "AABBBCCCC", expected: "2A3B4C" },
  {
    input: "WWWWWWWWWWWWBWWWWWWWWWWWWBBBWWWWWWWWWWWWWWWWWWWWWWWWB",
    expected: "12WB12W3B24WB",
  },
  { input: "  hsqq qww  ", expected: "2 hs2q q2w2 " },
  { input: "aabbbcccc", expected: "2a3b4c" },
];

const decodeTests = [
  { input: "", expected: "" },
  { input: "XYZ", expected: "XYZ" },
  { input: "2A3B4C", expected: "AABBBCCCC" },
  {
    input: "10WB12W3B24WB",
    expected: "WWWWWWWWWWBWWWWWWWWWWWWBBBWWWWWWWWWWWWWWWWWWWWWWWWB",
  },
  { input: "2 hs2q q2w2 ", expected: "  hsqq qww  " },
  { input: "2a3b4c", expected: "aabbbcccc" },
];

describe("RunLengthEncoding", () => {
  const instance = new RunLengthEncoding();

  it.each(encodeTests)(
    "correctly encodes the message",
    ({ input, expected }) => {
      expect(instance.encode(input)).toEqual(expected);
    }
  );

  it.each(decodeTests)(
    "correctly decodes the message",
    ({ input, expected }) => {
      expect(instance.decode(input)).toEqual(expected);
    }
  );
});
