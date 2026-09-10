'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

export type CurrencyCode = 'PKR' | 'USD' | 'GBP' | 'AED';

export interface CurrencyConfig {
  code: CurrencyCode;
  symbol: string;
  rateFromPKR: number; // 1 Foreign Unit = X PKR
  prefix: string;
  suffix?: string;
}

export const CURRENCIES: Record<CurrencyCode, CurrencyConfig> = {
  PKR: {
    code: 'PKR',
    symbol: '₨',
    rateFromPKR: 1,
    prefix: 'PKR ',
  },
  USD: {
    code: 'USD',
    symbol: '$',
    rateFromPKR: 278,
    prefix: '$',
  },
  GBP: {
    code: 'GBP',
    symbol: '£',
    rateFromPKR: 356,
    prefix: '£',
  },
  AED: {
    code: 'AED',
    symbol: 'AED',
    rateFromPKR: 75.8,
    prefix: 'AED ',
  },
};

interface CurrencyContextType {
  currency: CurrencyCode;
  setCurrency: (code: CurrencyCode) => void;
  formatPrice: (pkrAmount: number, overrideCode?: CurrencyCode) => string;
  convertPrice: (pkrAmount: number, overrideCode?: CurrencyCode) => { amount: number; symbol: string; code: CurrencyCode };
  availableCurrencies: CurrencyConfig[];
}

const CurrencyContext = createContext<CurrencyContextType | undefined>(undefined);

export function CurrencyProvider({ children }: { children: React.ReactNode }) {
  const [currency, setCurrencyState] = useState<CurrencyCode>('PKR');

  useEffect(() => {
    try {
      const saved = localStorage.getItem('unique_boutique_currency');
      if (saved && (saved in CURRENCIES)) {
        setCurrencyState(saved as CurrencyCode);
      }
    } catch {
      // ignore
    }
  }, []);

  const setCurrency = (code: CurrencyCode) => {
    setCurrencyState(code);
    try {
      localStorage.setItem('unique_boutique_currency', code);
    } catch {
      // ignore
    }
  };

  const convertPrice = (pkrAmount: number, overrideCode?: CurrencyCode): { amount: number; symbol: string; code: CurrencyCode } => {
    const targetCode = overrideCode || currency;
    const config = CURRENCIES[targetCode] || CURRENCIES.PKR;
    if (targetCode === 'PKR') {
      return { amount: pkrAmount, symbol: config.symbol, code: 'PKR' };
    }
    const converted = Math.round(pkrAmount / config.rateFromPKR);
    return { amount: converted, symbol: config.symbol, code: targetCode };
  };

  const formatPrice = (pkrAmount: number, overrideCode?: CurrencyCode): string => {
    const targetCode = overrideCode || currency;
    const config = CURRENCIES[targetCode] || CURRENCIES.PKR;

    if (targetCode === 'PKR') {
      return `PKR ${pkrAmount.toLocaleString()}`;
    }

    const converted = Math.round(pkrAmount / config.rateFromPKR);
    return `${config.prefix}${converted.toLocaleString()}${config.suffix || ''}`;
  };

  return (
    <CurrencyContext.Provider
      value={{
        currency,
        setCurrency,
        formatPrice,
        convertPrice,
        availableCurrencies: Object.values(CURRENCIES),
      }}
    >
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency() {
  const context = useContext(CurrencyContext);
  if (!context) {
    // Fallback if rendered outside provider
    return {
      currency: 'PKR' as CurrencyCode,
      setCurrency: () => {},
      formatPrice: (amt: number) => `PKR ${amt.toLocaleString()}`,
      convertPrice: (amt: number) => ({ amount: amt, symbol: '₨', code: 'PKR' as CurrencyCode }),
      availableCurrencies: Object.values(CURRENCIES),
    };
  }
  return context;
}
