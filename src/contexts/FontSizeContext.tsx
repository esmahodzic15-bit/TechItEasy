import { createContext, useContext, useEffect, useState } from "react";
import type { ReactNode } from "react";

type FontSizeContextValue = {
  size: number;
  storageAvailable: boolean;
  increase: () => void;
  decrease: () => void;
};

const FontSizeContext = createContext<FontSizeContextValue>({
  size: 18,
  storageAvailable: true,
  increase: () => {},
  decrease: () => {},
});

function clamp(value: number): number {
    if (value < 16) {
        return 16;
    }

    if (value > 26) {
        return 26;
    }

    return value;
}

export function FontSizeProvider({ children }: { children: ReactNode }) {
  const [storageAvailable, setStorageAvailable] = useState(true);
  const [size, setSize] = useState<number>(() => {
    try {
     const raw = localStorage.getItem("techfriend-font");
     const savedSize = Number(raw) || 18;
     return clamp(savedSize);
    } catch {
      setStorageAvailable(false);
      return 18;
    }
  });

  useEffect(() => {
    document.documentElement.style.fontSize = `${size}px`;
    try {
      localStorage.setItem("techfriend-font", String(size));
      setStorageAvailable(true);
    } catch {
      setStorageAvailable(false);
    }
  }, [size]);

  const increase = () => setSize((prev) => clamp(prev + 2));
  const decrease = () => setSize((prev) => clamp(prev - 2));

  return (
    <FontSizeContext value={{ size, storageAvailable, increase, decrease }}>
      {children}
    </FontSizeContext>
  );
}

export function useFontSize() {
  return useContext(FontSizeContext);
}