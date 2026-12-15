import { describe, expect, it } from "vitest";
import { formatIban, formatPostcode, isBsn, isIban, isKvk, isPostcode, isVatNumber } from "../src/index.js";

describe("isIban", () => {
  it("accepts valid IBANs with or without spaces", () => {
    expect(isIban("NL91ABNA0417164300")).toBe(true);
    expect(isIban("nl91 abna 0417 1643 00")).toBe(true);
    expect(isIban("DE89370400440532013000")).toBe(true);
    expect(isIban("BE68539007547034")).toBe(true);
  });
  it("rejects a wrong checksum, a wrong length and garbage", () => {
    expect(isIban("NL91ABNA0417164301")).toBe(false);
    expect(isIban("NL91ABNA041716430")).toBe(false);
    expect(isIban("hello")).toBe(false);
  });
  it("formats in groups of four", () => {
    expect(formatIban("nl91abna0417164300")).toBe("NL91 ABNA 0417 1643 00");
  });
});

describe("isKvk", () => {
  it("needs exactly eight digits", () => {
    expect(isKvk("12345678")).toBe(true);
    expect(isKvk("1234 5678")).toBe(true);
    expect(isKvk("1234567")).toBe(false);
    expect(isKvk("1234567a")).toBe(false);
  });
});

describe("isBsn", () => {
  it("applies the eleven test", () => {
    expect(isBsn("111222333")).toBe(true);
    expect(isBsn("123456782")).toBe(true);
    expect(isBsn("111222334")).toBe(false);
    expect(isBsn("000000000")).toBe(false);
    expect(isBsn("12345")).toBe(false);
  });
});

describe("isVatNumber", () => {
  it("accepts numbers passing the mod-97 check or the older eleven test", () => {
    expect(isVatNumber("NL000099998B57")).toBe(true);
    expect(isVatNumber("NL 1112.22.333 B01")).toBe(true);
  });
  it("rejects bad shapes, suffix 00 and numbers failing both checks", () => {
    expect(isVatNumber("NL111222334B01")).toBe(false);
    expect(isVatNumber("NL111222333B00")).toBe(false);
    expect(isVatNumber("BE0123456789")).toBe(false);
  });
});

describe("postcode", () => {
  it("validates and formats", () => {
    expect(isPostcode("1012 AB")).toBe(true);
    expect(isPostcode("1012ab")).toBe(true);
    expect(isPostcode("0123 AB")).toBe(false);
    expect(isPostcode("1012 SS")).toBe(false);
    expect(formatPostcode("1012ab")).toBe("1012 AB");
    expect(formatPostcode("12")).toBeNull();
  });
});
