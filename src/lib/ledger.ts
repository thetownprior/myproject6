import { create } from "zustand";
import { persist } from "zustand/middleware";

export type TxKind = "opening" | "search" | "topup";

export type Tx = {
  id: string;
  kind: TxKind;
  label: string;
  credits: number;
  at: number;
};

type Ledger = {
  credits: number;
  txs: Tx[];
  history: string[];
  spend: (amount: number, label: string) => boolean;
  add: (amount: number, label: string) => void;
  remember: (query: string) => void;
};

const OPENING: Tx = {
  id: "opening",
  kind: "opening",
  label: "Opening tab",
  credits: 8,
  at: 0,
};

export const useLedger = create<Ledger>()(
  persist(
    (set, get) => ({
      credits: 8,
      txs: [OPENING],
      history: [],
      spend: (amount, label) => {
        if (amount < 0 || get().credits < amount) return false;
        set((s) => ({
          credits: s.credits - amount,
          txs: [
            {
              id: crypto.randomUUID(),
              kind: "search" as const,
              label,
              credits: -amount,
              at: Date.now(),
            },
            ...s.txs,
          ].slice(0, 24),
        }));
        return true;
      },
      add: (amount, label) => {
        set((s) => ({
          credits: s.credits + amount,
          txs: [
            {
              id: crypto.randomUUID(),
              kind: "topup" as const,
              label,
              credits: amount,
              at: Date.now(),
            },
            ...s.txs,
          ].slice(0, 24),
        }));
      },
      remember: (query) => {
        const clean = query.trim();
        if (!clean) return;
        set((s) => ({
          history: [clean, ...s.history.filter((h) => h.toLowerCase() !== clean.toLowerCase())].slice(0, 6),
        }));
      },
    }),
    { name: "sable-desk", skipHydration: true },
  ),
);
