export type AssetId = "usdc" | "btc" | "eth" | "sol";

export type Asset = {
  id: AssetId;
  name: string;
  ticker: string;
  usd: number;
};

export type Pack = {
  id: string;
  credits: number;
  usd: number;
  note: string;
};

export const ASSETS: Asset[] = [
  { id: "usdc", name: "USD Coin", ticker: "USDC", usd: 1 },
  { id: "btc", name: "Bitcoin", ticker: "BTC", usd: 90000 },
  { id: "eth", name: "Ether", ticker: "ETH", usd: 3200 },
  { id: "sol", name: "Solana", ticker: "SOL", usd: 160 },
];

export const PACKS: Pack[] = [
  { id: "small", credits: 20, usd: 1, note: "A short evening" },
  { id: "desk", credits: 100, usd: 4, note: "The usual tab" },
  { id: "night", credits: 500, usd: 16, note: "The long cut" },
];

export function cryptoAmount(usd: number, asset: Asset): number {
  return usd / asset.usd;
}

export function formatCrypto(amount: number, id: AssetId): string {
  const digits = id === "btc" ? 6 : id === "eth" ? 5 : id === "sol" ? 4 : 2;
  return amount.toFixed(digits);
}

export function formatUsd(usd: number): string {
  return `$${usd.toFixed(usd % 1 === 0 ? 0 : 2)}`;
}
