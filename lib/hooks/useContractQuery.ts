/* eslint-disable @typescript-eslint/no-explicit-any */
import { useQuery } from "@tanstack/react-query";
import { useSuiClient, useCurrentAccount } from "@mysten/dapp-kit";
import {
  getPackSupplyStatus,
  getCurrentPackPrices,
  getUserDuckNFTs,
  getUserKiosk,
  hasUserKiosk,
  getUserKioskNFTs,
  getUserSHTBalance,
  getUserSUIBalance,
  getUserNests,
  getSaleStatus,
  getUserParticipation,
  // getTokenomicsInfo,
  getLiquidityVaultBalance,
  getTotalDucksMinted,
  getRarityDistribution,
  getIsWhitelisted,
  getWhitelistSize,
  getGenesisBatchStatus,
  getUserWhitelistPurchases,
  getUserReferrer,
} from "../contracts/queries";

/**
 * Hook to fetch pack supply status
 */
export function usePackSupplyStatus() {
  const client: any = useSuiClient();

  return useQuery({
    queryKey: ["packSupplyStatus"],
    queryFn: () => getPackSupplyStatus(client),
    refetchInterval: 5000, // Refetch every 5 seconds
  });
}

/**
 * Hook to fetch current pack prices
 */
export function usePackPrices() {
  const client: any = useSuiClient();

  return useQuery({
    queryKey: ["packPrices"],
    queryFn: () => getCurrentPackPrices(client),
    refetchInterval: 10000, // Refetch every 10 seconds
  });
}

/**
 * Hook to fetch user's Duck NFTs
 */
export function useUserDucks() {
  const client: any = useSuiClient();
  const currentAccount = useCurrentAccount();

  return useQuery({
    queryKey: ["userDucks", currentAccount?.address],
    queryFn: () => {
      if (!currentAccount?.address) return [];
      return getUserDuckNFTs(client, currentAccount.address);
    },
    enabled: !!currentAccount?.address,
    refetchInterval: 5000,
  });
}

/**
 * KIOSK HOOKS (TradePort Compatibility)
 */

/**
 * Hook to fetch user's kiosk and kiosk owner cap
 */
export function useUserKiosk() {
  const client: any = useSuiClient();
  const currentAccount = useCurrentAccount();

  return useQuery({
    queryKey: ["userKiosk", currentAccount?.address],
    queryFn: () => {
      if (!currentAccount?.address) return null;
      return getUserKiosk(client, currentAccount.address);
    },
    enabled: !!currentAccount?.address,
    refetchInterval: 5000,
  });
}

/**
 * Hook to check if user has a kiosk
 */
export function useHasUserKiosk() {
  const client: any = useSuiClient();
  const currentAccount = useCurrentAccount();

  return useQuery({
    queryKey: ["hasUserKiosk", currentAccount?.address],
    queryFn: () => {
      if (!currentAccount?.address) return false;
      return hasUserKiosk(client, currentAccount.address);
    },
    enabled: !!currentAccount?.address,
    refetchInterval: 5000,
  });
}

/**
 * Hook to fetch NFTs in user's kiosk
 * Only fetches if user has a kiosk
 */
export function useUserKioskNFTs() {
  const client: any = useSuiClient();
  // const currentAccount = useCurrentAccount();
  const { data: kiosk } = useUserKiosk();

  return useQuery({
    queryKey: ["userKioskNFTs", kiosk?.kioskId],
    queryFn: () => {
      if (!kiosk?.kioskId) return [];
      return getUserKioskNFTs(client, kiosk.kioskId);
    },
    enabled: !!kiosk?.kioskId,
    refetchInterval: 5000,
  });
}

/**
 * Hook to fetch user's SHT balance
 */
export function useSHTBalance() {
  const client: any = useSuiClient();
  const currentAccount = useCurrentAccount();

  return useQuery({
    queryKey: ["shtBalance", currentAccount?.address],
    queryFn: () => {
      if (!currentAccount?.address) return BigInt(0);
      return getUserSHTBalance(client, currentAccount.address);
    },
    enabled: !!currentAccount?.address,
    refetchInterval: 3000,
  });
}

/**
 * Hook to fetch user's SUI balance
 */
export function useSUIBalance() {
  const client: any = useSuiClient();
  const currentAccount = useCurrentAccount();

  return useQuery({
    queryKey: ["suiBalance", currentAccount?.address],
    queryFn: () => {
      if (!currentAccount?.address) return BigInt(0);
      return getUserSUIBalance(client, currentAccount.address);
    },
    enabled: !!currentAccount?.address,
    refetchInterval: 3000,
  });
}

/**
 * Hook to fetch user's nests
 */
export function useUserNests() {
  const client: any = useSuiClient();
  const currentAccount = useCurrentAccount();

  return useQuery({
    queryKey: ["userNests", currentAccount?.address],
    queryFn: () => {
      if (!currentAccount?.address) return [];
      return getUserNests(client, currentAccount.address);
    },
    enabled: !!currentAccount?.address,
    refetchInterval: 5000,
  });
}

/**
 * Hook to fetch overflow sale status
 */
export function useSaleStatus() {
  const client: any = useSuiClient();

  return useQuery({
    queryKey: ["saleStatus"],
    queryFn: () => getSaleStatus(client),
    refetchInterval: 5000,
  });
}

/**
 * Hook to fetch user's participation in overflow sale
 */
export function useUserParticipation() {
  const client: any = useSuiClient();
  const currentAccount = useCurrentAccount();

  return useQuery({
    queryKey: ["userParticipation", currentAccount?.address],
    queryFn: () => {
      if (!currentAccount?.address) return null;
      return getUserParticipation(client, currentAccount.address);
    },
    enabled: !!currentAccount?.address,
    refetchInterval: 5000,
  });
}

/**
 * Hook to fetch tokenomics info
 */
// export function useTokenomicsInfo() {
//   const client: any = useSuiClient();

//   return useQuery({
//     queryKey: ["tokenomicsInfo"],
//     queryFn: () => getTokenomicsInfo(client),
//     refetchInterval: 10000,
//   });
// }

/**
 * Hook to fetch liquidity vault balance
 */
export function useLiquidityVaultBalance() {
  const client: any = useSuiClient();

  return useQuery({
    queryKey: ["liquidityVaultBalance"],
    queryFn: () => getLiquidityVaultBalance(client),
    refetchInterval: 10000,
  });
}

/**
 * Hook to fetch total ducks minted
 */
export function useTotalDucksMinted() {
  const client: any = useSuiClient();

  return useQuery({
    queryKey: ["totalDucksMinted"],
    queryFn: () => getTotalDucksMinted(client),
    refetchInterval: 10000,
  });
}

/**
 * Hook to fetch rarity distribution
 */
export function useRarityDistribution() {
  const client: any = useSuiClient();

  return useQuery({
    queryKey: ["rarityDistribution"],
    queryFn: () => getRarityDistribution(client),
    refetchInterval: 10000,
  });
}

/**
 * LAUNCH EVENT & WHITELIST HOOKS
 */

/**
 * Hook to check if current user is whitelisted
 */
export function useIsWhitelisted() {
  const client: any = useSuiClient();
  const currentAccount = useCurrentAccount();

  return useQuery({
    queryKey: ["isWhitelisted", currentAccount?.address],
    queryFn: () => {
      if (!currentAccount?.address) return false;
      return getIsWhitelisted(client, currentAccount.address);
    },
    enabled: !!currentAccount?.address,
    refetchInterval: 10000, // Refetch every 10 seconds
  });
}

/**
 * Hook to get total whitelist size
 */
export function useWhitelistSize() {
  const client: any = useSuiClient();

  return useQuery({
    queryKey: ["whitelistSize"],
    queryFn: () => getWhitelistSize(client),
    refetchInterval: 10000,
  });
}

/**
 * Hook to get Genesis Batch status
 */
export function useGenesisBatchStatus() {
  const client: any = useSuiClient();

  return useQuery({
    queryKey: ["genesisBatchStatus"],
    queryFn: () => getGenesisBatchStatus(client),
    refetchInterval: 5000, // Refetch every 5 seconds for real-time updates
  });
}

// Backwards compatibility alias
export const useLaunchEventStatus = useGenesisBatchStatus;

/**
 * Hook to get user's whitelist purchase count
 */
export function useUserWhitelistPurchases() {
  const client: any = useSuiClient();
  const currentAccount = useCurrentAccount();

  return useQuery({
    queryKey: ["userWhitelistPurchases", currentAccount?.address],
    queryFn: () => {
      if (!currentAccount?.address) return 0;
      return getUserWhitelistPurchases(client, currentAccount.address);
    },
    enabled: !!currentAccount?.address,
    refetchInterval: 5000,
  });
}

/**
 * Hook to get user's referrer address (if set)
 * Returns null if no referrer has been set
 */
export function useUserReferrer() {
  const client: any = useSuiClient();
  const currentAccount = useCurrentAccount();

  return useQuery({
    queryKey: ["userReferrer", currentAccount?.address],
    queryFn: () => {
      if (!currentAccount?.address) return null;
      return getUserReferrer(client, currentAccount.address);
    },
    enabled: !!currentAccount?.address,
    refetchInterval: 10000, // Check every 10 seconds
  });
}
