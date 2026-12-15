import { describe, expect, it } from "vitest";
import { currency } from "@/components/rafiplus/data";

describe("formato de moneda", () => {
  it("usa punto para miles y coma para decimales (1.234,56)", () => {
    expect(currency(1234.56)).toBe("$ 1.234,56");
    expect(currency(18450)).toBe("$ 18.450,00");
  });
});
