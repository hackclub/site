import { useFormatter } from "next-intl";

// All project budgets are in USD, regardless of the visitor’s language.
export function useDollars() {
  const format = useFormatter();
  return (amount: number) =>
    (amount < 0 ? "−" : "") +
    format.number(Math.abs(amount), {
      style: "currency",
      currency: "USD",
      currencyDisplay: "narrowSymbol",
      maximumFractionDigits: 0,
    });
}
