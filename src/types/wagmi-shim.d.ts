declare module 'wagmi' {
  import type { TransportConfig } from 'viem';
  export type HttpTransport = TransportConfig;
  export function http(url?: string): unknown;

  export type WagmiConfig = unknown;
  export const WagmiProvider: React.ComponentType<{ config: unknown; children: React.ReactNode }>;

  export function useAccount(): { address?: `0x${string}`; isConnected: boolean };
  export function useBalance(args: { address?: `0x${string}` }): { data?: { value: bigint } };
  export function useDisconnect(): { disconnect: () => void };
  export function useChainId(): number | undefined;
}

