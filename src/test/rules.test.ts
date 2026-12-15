import { describe, expect, it } from "vitest";
import { invoiceBalance, quoteTotals, unitPrice } from "@/components/rafiplus/data";

describe("precio de proforma", () => {
  it("calcula la ganancia sobre la venta sin IVA, no sobre el costo", () => {
    // 30 % de ganancia sobre la venta: costo 70 → precio 100
    expect(unitPrice({ cost: 70, margin: 30 })).toBeCloseTo(100, 6);
  });
  it("suma subtotal, IVA y total", () => {
    const totals = quoteTotals([{ type: "RP", description: "x", qty: 2, cost: 70, margin: 30 }], 15);
    expect(totals.subtotal).toBeCloseTo(200, 6);
    expect(totals.tax).toBeCloseTo(30, 6);
    expect(totals.total).toBeCloseTo(230, 6);
  });
});

describe("saldo por cobrar", () => {
  it("resta la retención y lo ya cobrado", () => {
    expect(invoiceBalance({ total: 115, retention: 2, paid: 50, status: "Autorizada" })).toBe(63);
  });
  it("solo las facturas autorizadas tienen saldo", () => {
    expect(invoiceBalance({ total: 115, retention: 0, paid: 0, status: "Anulada" })).toBe(0);
    expect(invoiceBalance({ total: 115, retention: 0, paid: 0, status: "Borrador" })).toBe(0);
  });
});
