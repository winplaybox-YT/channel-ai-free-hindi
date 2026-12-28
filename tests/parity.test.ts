import { aiToolShortDuration } from "@winplaybox/style-kinetic-explainer";
import { meta, resolve, skip, voice } from "../src/channel";
import { dateOfPost, postNumber, SLOTS, slotOfPost, slotTimeISO } from "../src/schedule";
import golden from "./golden/posts.json";

describe("pinned Remotion parity (posts 1–60)", () => {
  it.each(golden.posts)("post $n", (expected) => {
    const { n, date, slot, publishAt } = expected;
    expect(dateOfPost(n)).toBe(date);
    expect(slotOfPost(n)).toBe(slot);
    expect(postNumber(date, slot)).toBe(expected.postNumber);
    expect(slotTimeISO(date, SLOTS[slot]!)).toBe(publishAt);
    expect(skip(n)).toBe(expected.skip);
    if (expected.skip) {
      expect(expected.metaError).toBe(TypeError.name);
      expect(() => meta(n)).toThrow(TypeError);
      expect(() => resolve(n)).toThrow(expected.skip);
    } else {
      expect(meta(n)).toEqual(expected.meta);
      expect(resolve(n)).toEqual(expected.props);
      expect(voice(n)).toEqual(expected.voice);
      expect(aiToolShortDuration(resolve(n))).toBe(expected.duration);
    }
  });
});
