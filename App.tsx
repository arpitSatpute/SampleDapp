import "@walletconnect/react-native-compat";
import React from "react";
import { View, Text, StyleSheet, ScrollView, Button, SafeAreaView, Pressable } from "react-native";
import { Link } from "expo-router";
import { WagmiProvider, useAccount } from "wagmi";
import { mainnet, polygon, arbitrum, sepolia, mintSepoliaTestnet, optimism, base, goerli } from "@wagmi/core/chains";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  createAppKit,
  defaultWagmiConfig,
  useAppKit,
  AppKit,
} from "@reown/appkit-wagmi-react-native";
// import { useCameraPermissions } from "expo-camera";


// Setup queryClient
const queryClient = new QueryClient();

// Get projectId at https://dashboard.reown.com
const projectId = "57dea296cf9574e0c2c9d8e1d6b8a4da"; // <-- Replace with your actual WalletConnect v2 projectId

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

createAppKit({
  projectId,
  metadata,
  wagmiConfig,
  defaultChain: mainnet,
  enableAnalytics: true,
});

function WalletConnector() {
  const { address, isConnected } = useAccount();

  return (
    <View style={styles.section}>
      <Text style={styles.heading}>Wallet Connection</Text>
      {isConnected ? (
        <Text style={styles.connectedText}>Connected: {address}</Text>
      ) : (
        <Text style={styles.errorText}>No wallet connected. Use the button below.</Text>
      )}
    </View>
  );
}

function WalletConnectButtons() {
  const { open, close } = useAppKit();

  return (
    <View style={styles.section}>
      <Button title="Connect Wallet" onPress={() => open()} />
      <Button title="Show Account View" onPress={() => open({ view: "Account" })} />
      <Button title="Close Modal" onPress={() => close()} />
    </View>
  );
}

export default function App() {

  // const [permission, requestPermission] = useCameraPermissions();

  // const isPermission = Boolean(permission?.granted); 

  return (
    <WagmiProvider config={wagmiConfig}>
      <QueryClientProvider client={queryClient}>
        <ScrollView contentContainerStyle={styles.container}>
          <WalletConnector />
          <WalletConnectButtons />
          <AppKit />
        </ScrollView>
      </QueryClientProvider>
    </WagmiProvider>
    

  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, justifyContent: "center", padding: 24 },
  section: { marginBottom: 32 },
  heading: { fontSize: 18, fontWeight: "bold", marginBottom: 8 },
  buttonContainer: { marginBottom: 8 },
  connectedText: { color: "green", marginBottom: 8 },
  errorText: { color: "red", marginTop: 8 },
  connectButton: {
    backgroundColor: "#007AFF",
    color: "#fff",
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 16,
    marginTop: 8,
  },
});

