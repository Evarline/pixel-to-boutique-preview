import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";

export type BagLine = { slug: string; colour?: string; qty: number };

type BagContextValue = {
  lines: BagLine[];
  count: number;
  open: boolean;
  setOpen: (open: boolean) => void;
  add: (slug: string, colour?: string) => void;
  setQty: (slug: string, colour: string | undefined, qty: number) => void;
  clear: () => void;
};

const BagContext = createContext<BagContextValue | null>(null);

/** Frontend-only demo bag: lives in memory, no checkout, no persistence. */
export function BagProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<BagLine[]>([]);
  const [open, setOpen] = useState(false);

  const add = useCallback((slug: string, colour?: string) => {
    setLines((prev): BagLine[] => {
      const hit = prev.find((l) => l.slug === slug && l.colour === colour);
      return hit
        ? prev.map((l) => (l === hit ? { ...l, qty: l.qty + 1 } : l))
        : [...prev, colour === undefined ? { slug, qty: 1 } : { slug, colour, qty: 1 }];
    });
  }, []);

  const setQty = useCallback((slug: string, colour: string | undefined, qty: number) => {
    setLines((prev) =>
      prev
        .map((l) => (l.slug === slug && l.colour === colour ? { ...l, qty } : l))
        .filter((l) => l.qty > 0),
    );
  }, []);

  const clear = useCallback(() => setLines([]), []);

  const value = useMemo(
    () => ({
      lines,
      count: lines.reduce((n, l) => n + l.qty, 0),
      open,
      setOpen,
      add,
      setQty,
      clear,
    }),
    [lines, open, add, setQty, clear],
  );
  return <BagContext.Provider value={value}>{children}</BagContext.Provider>;
}

export function useBag() {
  const ctx = useContext(BagContext);
  if (!ctx) throw new Error("useBag must be used inside BagProvider");
  return ctx;
}
