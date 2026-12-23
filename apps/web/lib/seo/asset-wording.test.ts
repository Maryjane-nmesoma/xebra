import { describe, expect, it } from "vitest";
import { assetWording } from "./asset-wording";

describe("assetWording", () => {
  it("is unchanged while only USDC is live", () => {
    expect(assetWording()).toBe("native USDC");
  });

  it("names every live coin", () => {
    expect(assetWording(["USDC", "PYUSD"])).toBe("native USDC and PYUSD");
    expect(assetWording(["USDC", "PYUSD", "USDe"])).toBe("native USDC, PYUSD and USDe");
  });
});
