import type { providers } from 'ethers';

type ExtendedProvider = providers.ExternalProvider & {
  on?: (event: string, callback: (...args: unknown[]) => void) => void;
  removeListener?: (event: string, callback: (...args: unknown[]) => void) => void;
  request?: (args: { method: string; params?: unknown[] | unknown }) => Promise<any>;
  isMetaMask?: boolean;
};

declare global {
  interface Window {
    ethereum?: ExtendedProvider;
  }
}

export {};

