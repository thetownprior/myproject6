import { useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { useLedger, type Tx } from "@/lib/ledger";
import {
  ASSETS,
  PACKS,
  cryptoAmount,
  formatCrypto,
  formatUsd,
  type AssetId,
} from "@/lib/pricing";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  needed: number | null;
};

function when(tx: Tx): string {
  if (tx.at === 0) return "On arrival";
  return new Date(tx.at).toLocaleString(undefined, {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

export function TopUp({ open, onOpenChange, needed }: Props) {
  const credits = useLedger((s) => s.credits);
  const txs = useLedger((s) => s.txs);
  const add = useLedger((s) => s.add);
  const [packId, setPackId] = useState("desk");
  const [assetId, setAssetId] = useState<AssetId>("usdc");
  const [receipt, setReceipt] = useState<{ credits: number; ticker: string; amount: string; ref: string } | null>(
    null,
  );

  const pack = PACKS.find((p) => p.id === packId) ?? PACKS[1];
  const asset = ASSETS.find((a) => a.id === assetId) ?? ASSETS[0];
  const amount = cryptoAmount(pack.usd, asset);
  const short = needed != null && credits < needed;

  function close(next: boolean) {
    if (!next) setReceipt(null);
    onOpenChange(next);
  }

  function settle() {
    const ref = `SB-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
    add(pack.credits, `${pack.credits} credits · ${asset.ticker}`);
    setReceipt({
      credits: pack.credits,
      ticker: asset.ticker,
      amount: formatCrypto(amount, asset.id),
      ref,
    });
  }

  return (
    <Dialog.Root open={open} onOpenChange={close}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-40 bg-bg/80" />
        <Dialog.Content className="fixed top-1/2 left-1/2 z-50 max-h-[min(92dvh,760px)] w-[min(100%-1.5rem,32rem)] -translate-x-1/2 -translate-y-1/2 overflow-y-auto border border-line bg-surface p-5 text-fg shadow-none focus:outline-none md:p-7">
          <div className="flex items-start justify-between gap-4">
            <div>
              <Dialog.Title className="font-serif text-3xl leading-tight">
                {receipt ? "On the tab" : "Re-up the desk"}
              </Dialog.Title>
              <Dialog.Description className="mt-2 text-sm leading-relaxed text-muted">
                {receipt
                  ? "Credits are on this desk, in this browser."
                  : "Posted desk rates. Nothing leaves this browser."}
              </Dialog.Description>
            </div>
            <Dialog.Close className="flex size-11 items-center justify-center border border-line text-muted hover:text-fg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass">
              <X className="size-4" aria-hidden />
              <span className="sr-only">Close</span>
            </Dialog.Close>
          </div>

          {receipt ? (
            <div className="mt-8 border-t border-line pt-6">
              <p className="font-sans text-xs tracking-widest text-brass">SETTLED</p>
              <p className="nums mt-3 font-serif text-5xl leading-none">+{receipt.credits}</p>
              <p className="mt-3 text-muted">
                {receipt.amount} {receipt.ticker}
              </p>
              <p className="nums mt-6 text-sm text-muted">Ref {receipt.ref}</p>
              <button
                type="button"
                onClick={() => close(false)}
                className="mt-8 h-12 w-full bg-brass text-bg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
              >
                Back to the index
              </button>
            </div>
          ) : (
            <>
              <p className="nums mt-6 text-sm text-muted">
                Tab holds {credits} credit{credits === 1 ? "" : "s"}
                {short ? ` · this search wants ${needed}` : ""}
              </p>

              <fieldset className="mt-6">
                <legend className="font-sans text-xs tracking-widest text-muted">PACK</legend>
                <div className="mt-3 grid gap-2">
                  {PACKS.map((item) => {
                    const on = item.id === pack.id;
                    return (
                      <label
                        key={item.id}
                        className={`flex cursor-pointer items-center justify-between gap-3 border px-3 py-3 ${on ? "border-brass" : "border-line"}`}
                      >
                        <span className="flex items-center gap-3">
                          <input
                            type="radio"
                            name="pack"
                            value={item.id}
                            checked={on}
                            onChange={() => setPackId(item.id)}
                            className="size-4 accent-brass"
                          />
                          <span>
                            <span className="block">{item.credits} credits</span>
                            <span className="block text-sm text-muted">{item.note}</span>
                          </span>
                        </span>
                        <span className="nums text-brass">{formatUsd(item.usd)}</span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>

              <fieldset className="mt-6">
                <legend className="font-sans text-xs tracking-widest text-muted">PAY IN</legend>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  {ASSETS.map((item) => {
                    const on = item.id === asset.id;
                    return (
                      <label
                        key={item.id}
                        className={`flex cursor-pointer items-center gap-2 border px-3 py-3 ${on ? "border-brass" : "border-line"}`}
                      >
                        <input
                          type="radio"
                          name="asset"
                          value={item.id}
                          checked={on}
                          onChange={() => setAssetId(item.id)}
                          className="size-4 accent-brass"
                        />
                        <span>
                          <span className="block">{item.ticker}</span>
                          <span className="block text-sm text-muted">{item.name}</span>
                        </span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>

              <div className="mt-8 border-t border-line pt-6">
                <p className="font-sans text-xs tracking-widest text-muted">DESK RATE</p>
                <p className="nums mt-2 font-serif text-4xl leading-none md:text-5xl">
                  {formatCrypto(amount, asset.id)}{" "}
                  <span className="font-sans text-xl text-brass">{asset.ticker}</span>
                </p>
                <p className="mt-2 text-sm text-muted">
                  {formatUsd(pack.usd)} posted · {asset.ticker} at {formatUsd(asset.usd)}
                </p>
                <button
                  type="button"
                  onClick={settle}
                  className="mt-6 h-12 w-full bg-brass text-bg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
                >
                  Add {pack.credits} credits
                </button>
              </div>

              <div className="mt-8 border-t border-line pt-5">
                <p className="font-sans text-xs tracking-widest text-muted">LEDGER</p>
                <ul className="mt-3 divide-y divide-line">
                  {txs.slice(0, 6).map((tx) => (
                    <li key={tx.id} className="flex items-baseline justify-between gap-3 py-2 text-sm">
                      <span>
                        <span className="block">{tx.label}</span>
                        <span className="text-muted">{when(tx)}</span>
                      </span>
                      <span className={`nums ${tx.credits < 0 ? "text-muted" : "text-brass"}`}>
                        {tx.credits > 0 ? "+" : ""}
                        {tx.credits}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
