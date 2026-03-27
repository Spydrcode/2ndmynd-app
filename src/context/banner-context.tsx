import { createContext, PropsWithChildren, useEffect, useState } from 'react';

import type { BannerTone } from '@/src/theme/tokens';

type BannerMessage = {
  message: string;
  tone: BannerTone;
};

type BannerContextValue = {
  banner: BannerMessage | null;
  showBanner: (message: string, tone?: BannerTone) => void;
  clearBanner: () => void;
};

export const BannerContext = createContext<BannerContextValue | undefined>(undefined);

export function BannerProvider({ children }: PropsWithChildren) {
  const [banner, setBanner] = useState<BannerMessage | null>(null);

  useEffect(() => {
    if (!banner) {
      return undefined;
    }

    const timeout = setTimeout(() => setBanner(null), 3200);
    return () => clearTimeout(timeout);
  }, [banner]);

  return (
    <BannerContext.Provider
      value={{
        banner,
        showBanner: (message, tone = 'info') => setBanner({ message, tone }),
        clearBanner: () => setBanner(null),
      }}
    >
      {children}
    </BannerContext.Provider>
  );
}
