import { expect, test } from "bun:test";
import { yearOneCosts } from "../app/[locale]/fiscal-sponsorship/_landing/estimate";
import {
  getHcbRefFromSearch,
  getReferralFromSearch,
  withHcbRef,
} from "../app/[locale]/fiscal-sponsorship/referral";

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

test("carries ref and legacy referral query params onto HCB links", () => {
  expect(getHcbRefFromSearch("?ref=aisafetyfunding")).toBe("aisafetyfunding");
  expect(getReferralFromSearch("?ref=aisafetyfunding")).toBeNull();
  expect(getHcbRefFromSearch("?referral=partner")).toBe("partner");
  expect(getReferralFromSearch("?referral=partner")).toBe("partner");
  expect(getHcbRefFromSearch("?tub_program=ftcscout")).toBe("ftcscout");
  expect(getHcbRefFromSearch("?ref=aisafetyfunding&referral=partner")).toBe("aisafetyfunding");
  expect(getHcbRefFromSearch("?ref=%20%20")).toBeNull();

  expect(withHcbRef("https://hcb.hackclub.com/applications/new", "aisafetyfunding")).toBe(
    "https://hcb.hackclub.com/applications/new?ref=aisafetyfunding",
  );
  expect(withHcbRef("https://hcb.hackclub.com/for/ai-safety", "aisafetyfunding")).toBe(
    "https://hcb.hackclub.com/for/ai-safety?ref=aisafetyfunding",
  );
  expect(withHcbRef("https://hcb.hackclub.com/for/funders", "aisafetyfunding")).toBe(
    "https://hcb.hackclub.com/for/funders?ref=aisafetyfunding",
  );
  expect(withHcbRef("https://hcb.hackclub.com/applications/new", null)).toBe(
    "https://hcb.hackclub.com/applications/new",
  );
  expect(
    withHcbRef("https://hcb.hackclub.com/applications/new?ref=destination-imagination", "other"),
  ).toBe("https://hcb.hackclub.com/applications/new?ref=destination-imagination");
});
