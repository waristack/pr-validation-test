import isNumber from "is-number";

export function sum(a, b) {
  if (!isNumber(a) || !isNumber(b)) throw new TypeError("sum takes two numbers");
  return Number(a) + Number(b);
}
