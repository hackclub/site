"use client";
import { useEffect, useSyncExternalStore } from "react";
import { getHcbRefFromSearch, getReferralFromSearch } from "./referral";

const subscribeLocation = (onStoreChange: () => void) => {
  window.addEventListener("popstate", onStoreChange);
  return () => window.removeEventListener("popstate", onStoreChange);
};

const getReferralSnapshot = () => getReferralFromSearch(window.location.search);
const getHcbRefSnapshot = () => getHcbRefFromSearch(window.location.search);

export function useReferral() {
  const referralParam = useSyncExternalStore<string | null>(
    subscribeLocation,
    getReferralSnapshot,
    () => null,
  );

  useEffect(() => {
    if (referralParam) {
      document.cookie = `referral=${encodeURIComponent(referralParam)}; path=/; max-age=31536000`;
    }
  }, [referralParam]);

  return referralParam;
}

export function useHcbRef() {
  return useSyncExternalStore<string | null>(subscribeLocation, getHcbRefSnapshot, () => null);
}
