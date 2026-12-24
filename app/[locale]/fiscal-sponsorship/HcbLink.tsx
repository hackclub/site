"use client";

import type { ComponentPropsWithoutRef } from "react";
import { withHcbRef } from "./referral";
import { useHcbRef } from "./useReferral";

type HcbLinkProps = Omit<ComponentPropsWithoutRef<"a">, "href"> & {
  href: string;
};

export function HcbLink({ href, children, ...props }: HcbLinkProps) {
  const ref = useHcbRef();
  return (
    <a {...props} href={withHcbRef(href, ref)}>
      {children}
    </a>
  );
}
