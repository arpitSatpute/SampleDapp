import "@walletconnect/react-native-compat";
import { QueryClient } from "@tanstack/react-query";
import { mainnet, polygon, arbitrum, sepolia, mintSepoliaTestnet, optimism, base, goerli } from "@wagmi/core/chains";
import { defaultWagmiConfig, createAppKit } from "@reown/appkit-wagmi-react-native";

const queryClient = new QueryClient();

const projectId = "57dea296cf9574e0c2c9d8e1d6b8a4da";

const metadata = {
  name: "UPID App",
  description: "Universal Payment ID Dapp",
  url: "https://upidapp.com",
  icons: ["https://upidapp.com/icon.png"],
  redirect: {
    native: "upidapp://",
    universal: "upidapp.com",
  },
};

const chains = [mainnet, polygon, arbitrum, sepolia, mintSepoliaTestnet, optimism, base, goerli] as const;

const wagmiConfig = defaultWagmiConfig({ chains, projectId, metadata });

// Initialize AppKit only once
createAppKit({
  projectId,
  metadata,
  wagmiConfig,
  defaultChain: mainnet,
  enableAnalytics: true,
});

export { queryClient, wagmiConfig };