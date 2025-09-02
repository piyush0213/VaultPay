declare module '@rainbow-me/rainbowkit' {
  export function getDefaultConfig(config: unknown): unknown;
  export const RainbowKitProvider: React.ComponentType<{ theme?: unknown; children: React.ReactNode }>;
  export function darkTheme(opts?: unknown): unknown;
  export function useConnectModal(): { openConnectModal?: () => void };
  export type ConnectButtonProps = Record<string, unknown>;
  export const ConnectButton: React.ComponentType<ConnectButtonProps> & {
    Custom: React.ComponentType<{ children: (args: {
      account?: { displayName?: string };
      chain?: { unsupported?: boolean };
      openAccountModal?: () => void;
      openChainModal?: () => void;
      openConnectModal?: () => void;
      mounted?: boolean;
    }) => React.ReactNode }>;
  };
}

