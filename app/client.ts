import { createWalletClient, createPublicClient, custom, http } from "viem";
import { sepolia } from "viem/chains";
import "viem/window";

export function ConnectPublicClient() {
    let transport;
    if (typeof window !== "undefined" && (window as any).ethereum) {
        transport = custom((window as any).ethereum);
    } else {
        transport = http();
    }

    const publicClient = createPublicClient({
        chain: sepolia,
        transport: transport,
    });

    return publicClient;
}

export function ConnectWalletClient() {
    if (typeof window === "undefined" || !(window as any).ethereum) {
        const errorMessage = "Web3 wallet is not installed. Please install one to proceed.";
        throw new Error(errorMessage);
    }

    const transport = custom((window as any).ethereum);

    const walletClient = createWalletClient({
        chain: sepolia,
        transport: transport,
    });

    return walletClient;
}
