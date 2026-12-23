/**
 * How assistant-facing text names what Xebra moves, from the list of coins that are live. Only USDC
 * is, so the wording is unchanged until a coin is added here.
 */
export const LIVE_COINS: readonly string[] = ["USDC"];

export function assetWording(live: readonly string[] = LIVE_COINS): string {
  const names = live.map((symbol) => (symbol === "USDC" ? "native USDC" : symbol));
  return names.length < 2
    ? (names[0] ?? "native USDC")
    : `${names.slice(0, -1).join(", ")} and ${names.at(-1)}`;
}
