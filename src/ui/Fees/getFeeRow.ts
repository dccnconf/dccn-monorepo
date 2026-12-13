import type { Fee } from "@shared/lib/home";

type Price = Fee["prices"][number];

const getIncludedVat = ({ price, vat }: Price) => {
  if (typeof price !== "number" || !vat) return undefined;

  return { rate: vat, amount: ((price / (100 + vat)) * vat).toFixed(2) };
};

const getDiscount = (regularAmount: Price["price"], ieeeAmount: Price["price"]) => {
  if (typeof regularAmount !== "number" || regularAmount <= 0) return undefined;
  if (typeof ieeeAmount !== "number") return undefined;

  return (1 - ieeeAmount / regularAmount) * 100;
};

export const getFeeRow = ({ prices }: Fee) => {
  const [firstPrice, secondPrice] = prices;
  const regular = firstPrice.ieeeMember ? secondPrice : firstPrice;
  const ieee = firstPrice.ieeeMember ? firstPrice : secondPrice;

  return {
    regular: { amount: regular.price, currency: regular.currency, vat: getIncludedVat(regular) },
    ieee: { amount: ieee.price, currency: ieee.currency, vat: getIncludedVat(ieee) },
    discount: getDiscount(regular.price, ieee.price),
  };
};
