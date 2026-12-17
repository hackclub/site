import { expect, test } from "bun:test";
import { yearOneCosts } from "../app/[locale]/fiscal-sponsorship/_landing/estimate";

test("nonprofit setup costs remain even with no funds raised", () => {
  expect(yearOneCosts(0).nonprofit).toEqual([1000, 6000]);
  expect(yearOneCosts(0).hcb).toEqual([0]);
  expect(yearOneCosts(25000).nonprofit).toEqual([2150, 8750]);
});
test("first-year costs at the default budget and slider limit", () => {
  expect(yearOneCosts(100000)).toEqual({
    hcb: [7000],
    sponsor: [8000, 15000],
    nonprofit: [10600, 15600],
  });
  expect(yearOneCosts(1000000).nonprofit).toEqual([50800, 102500]);
});
