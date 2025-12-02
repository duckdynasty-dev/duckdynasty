/* eslint-disable @typescript-eslint/no-explicit-any */
import { useQuery } from "@tanstack/react-query";
import { useSuiClient, useCurrentAccount } from "@mysten/dapp-kit";
import {
  getPackSupplyStatus,
  getPerTypeSupplyStatus,
  getCurrentPackPrices,
  getGenesisPackPrices,
  getUserDuckNFTs,
  getUserKiosk,
  getUserKioskNFTs,
  getUserSHTBalance,
  getUserSUIBalance,
  getUserNests,
  // getSaleStatus,
  // getUserParticipation,
  // getTokenomicsInfo,
  // getLiquidityVaultBalance,
  getTotalDucksMinted,
  getRarityDistribution,
  getIsWhitelisted,
  getWhitelistSize,
  getGenesisBatchStatus,
  getUserWhitelistPurchases,
  getUserReferrer,
  getTotalMintedFromContract,
  getMaxTotalSupply,
  getSupplyConstants,
  getCooldownStatus,
  isInCooldown,
  getBatchDisplayInfo,
  // Rewards page statistics
  getGlobalStats,
  getHarvestStats,
  getRarityDistributionFromContract,
  getLeaderboard,
  getUserPackStats,
  getUserHarvestStats,
  getRewardsPageStats,
  canSetReferrer,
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
    placeholderData: (previousData) => previousData, // Keep previous data during refetch to prevent flicker
  });
}

/**
 * Hook to fetch per-pack-type supply status
 * Returns remaining and max limits for each pack type (basic, rare, golden)
 */
export function usePerTypeSupplyStatus() {
  const client: any = useSuiClient();

  return useQuery({
    queryKey: ["perTypeSupplyStatus"],
    queryFn: () => getPerTypeSupplyStatus(client),
    refetchInterval: 5000, // Refetch every 5 seconds
    placeholderData: (previousData) => previousData,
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
    refetchInterval: 5000, // Synced with launch status to prevent race conditions
  });
}

/**
 * Hook to fetch genesis batch pack prices (SUI only)
 */
export function useGenesisPackPrices() {
  const client: any = useSuiClient();

  return useQuery({
    queryKey: ["genesisPackPrices"],
    queryFn: () => getGenesisPackPrices(client),
    refetchInterval: 5000, // Synced with launch status to prevent race conditions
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
    placeholderData: (previousData) => previousData, // Keep previous data during refetch to prevent flicker
  });
}

/**
 * Hook to check if user has a kiosk
 * @deprecated Use useUserKiosk() and check if data is not null instead
 * This hook is kept for backwards compatibility but causes race conditions
 */
export function useHasUserKiosk() {
  const { data: kioskData } = useUserKiosk();
  return { data: !!kioskData };
}

/**
 * Hook to fetch NFTs in user's kiosk
 * Only fetches if user has a kiosk
 */
export function useUserKioskNFTs() {
  const client: any = useSuiClient();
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
// export function useSaleStatus() {
//   const client: any = useSuiClient();

//   return useQuery({
//     queryKey: ["saleStatus"],
//     queryFn: () => getSaleStatus(client),
//     refetchInterval: 5000,
//   });
// }

/**
 * Hook to fetch user's participation in overflow sale
 */
// export function useUserParticipation() {
//   const client: any = useSuiClient();
//   const currentAccount = useCurrentAccount();

//   return useQuery({
//     queryKey: ["userParticipation", currentAccount?.address],
//     queryFn: () => {
//       if (!currentAccount?.address) return null;
//       return getUserParticipation(client, currentAccount.address);
//     },
//     enabled: !!currentAccount?.address,
//     refetchInterval: 5000,
//   });
// }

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
// export function useLiquidityVaultBalance() {
//   const client: any = useSuiClient();

//   return useQuery({
//     queryKey: ["liquidityVaultBalance"],
//     queryFn: () => getLiquidityVaultBalance(client),
//     refetchInterval: 10000,
//   });
// }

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
    placeholderData: (previousData) => previousData, // Keep previous data during refetch to prevent flicker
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
    queryFn: async () => {
      if (!currentAccount?.address) return null;
      console.log("Fetching referrer for", currentAccount.address);
      console.log(
        "Referrer data:",
        await getUserReferrer(client, currentAccount.address)
      );
      return await getUserReferrer(client, currentAccount.address);
    },
    enabled: !!currentAccount?.address,
    refetchInterval: 10000, // Check every 10 seconds
  });
}

export function useCanSetReferrer() {
  const client: any = useSuiClient();
  const currentAccount = useCurrentAccount();

  return useQuery({
    queryKey: ["canSetReferrer", currentAccount?.address],
    queryFn: () => {
      if (!currentAccount?.address) return false;
      return canSetReferrer(client, currentAccount.address);
    },
    enabled: !!currentAccount?.address,
    refetchInterval: 10000, // Check every 10 seconds
  });
}

/**
 * SUPPLY CONSTANT HOOKS
 * These replace hardcoded constants with contract view functions
 */

/**
 * Hook to get total NFTs minted globally (toward 5555 max)
 */
export function useTotalMintedFromContract() {
  const client: any = useSuiClient();

  return useQuery({
    queryKey: ["totalMintedFromContract"],
    queryFn: () => getTotalMintedFromContract(client),
    refetchInterval: 5000, // Refetch every 5 seconds for real-time progress
  });
}

/**
 * Hook to get maximum total supply (5555)
 */
export function useMaxTotalSupply() {
  const client: any = useSuiClient();

  return useQuery({
    queryKey: ["maxTotalSupply"],
    queryFn: () => getMaxTotalSupply(client),
    refetchInterval: 60000, // Refetch every 60 seconds (constant value, rarely changes)
    staleTime: 300000, // Consider fresh for 5 minutes
  });
}

/**
 * Hook to get all supply constants in one call (most efficient)
 * Returns: maxTotalSupply, genesisBatchTotal, whitelistAllocation,
 *          publicPhaseAllocation, regularBatchSupply, currentMinted
 */
export function useSupplyConstants() {
  const client: any = useSuiClient();

  return useQuery({
    queryKey: ["supplyConstants"],
    queryFn: () => getSupplyConstants(client),
    refetchInterval: 5000, // Refetch every 5 seconds for current minted count
  });
}

/**
 * COOLDOWN SYSTEM HOOKS (NEW)
 * Support for the new cooldown-based batch system
 */

/**
 * Hook to get comprehensive cooldown status
 * Returns: inCooldown (bool), timeRemaining (ms), packsRemaining
 */
export function useCooldownStatus() {
  const client: any = useSuiClient();

  return useQuery({
    queryKey: ["cooldownStatus"],
    queryFn: () => getCooldownStatus(client),
    refetchInterval: 5000, // Refetch every 5 seconds for real-time countdown
    placeholderData: (previousData) => previousData, // Keep previous data during refetch to prevent flicker
  });
}

/**
 * Hook to check if currently in cooldown (simple boolean)
 */
export function useIsInCooldown() {
  const client: any = useSuiClient();

  return useQuery({
    queryKey: ["isInCooldown"],
    queryFn: () => isInCooldown(client),
    refetchInterval: 5000, // Refetch every 5 seconds
  });
}

/**
 * Hook to get batch display information (for cooldown UI)
 * Returns: { currentBatch, displayBatch, previousBatchCompleted }
 */
export function useBatchDisplayInfo() {
  const client: any = useSuiClient();

  return useQuery({
    queryKey: ["batchDisplayInfo"],
    queryFn: () => getBatchDisplayInfo(client),
    refetchInterval: 5000, // Refetch every 5 seconds
    placeholderData: (previousData) => previousData, // Keep previous data during refetch
  });
}

/**
 * REWARDS PAGE STATISTICS HOOKS
 * Support for the Rewards page displaying global and per-user stats
 */

/**
 * Hook to get global statistics (rarity counts, burn totals)
 */
export function useGlobalStats() {
  const client: any = useSuiClient();

  return useQuery({
    queryKey: ["globalStats"],
    queryFn: () => getGlobalStats(client),
    refetchInterval: 10000, // Refetch every 10 seconds
    placeholderData: (previousData) => previousData,
  });
}

/**
 * Hook to get harvest statistics from nest contract
 */
export function useHarvestStats() {
  const client: any = useSuiClient();

  return useQuery({
    queryKey: ["harvestStats"],
    queryFn: () => getHarvestStats(client),
    refetchInterval: 10000, // Refetch every 10 seconds
    placeholderData: (previousData) => previousData,
  });
}

/**
 * Hook to get rarity distribution from on-chain stats
 * More efficient than event-based getRarityDistribution
 */
export function useRarityDistributionFromContract() {
  const client: any = useSuiClient();

  return useQuery({
    queryKey: ["rarityDistributionContract"],
    queryFn: () => getRarityDistributionFromContract(client),
    refetchInterval: 10000, // Refetch every 10 seconds
    placeholderData: (previousData) => previousData,
  });
}

/**
 * Hook to get leaderboard (top 10 harvesters)
 */
export function useLeaderboard() {
  const client: any = useSuiClient();

  return useQuery({
    queryKey: ["leaderboard"],
    queryFn: () => getLeaderboard(client),
    refetchInterval: 30000, // Refetch every 30 seconds (leaderboard changes less frequently)
    placeholderData: (previousData) => previousData,
  });
}

/**
 * Hook to get user's pack purchase statistics
 */
export function useUserPackStats() {
  const client: any = useSuiClient();
  const currentAccount = useCurrentAccount();

  return useQuery({
    queryKey: ["userPackStats", currentAccount?.address],
    queryFn: () => {
      if (!currentAccount?.address) return null;
      return getUserPackStats(client, currentAccount.address);
    },
    enabled: !!currentAccount?.address,
    refetchInterval: 10000, // Refetch every 10 seconds
    placeholderData: (previousData) => previousData,
  });
}

/**
 * Hook to get user's harvest statistics
 */
export function useUserHarvestStats() {
  const client: any = useSuiClient();
  const currentAccount = useCurrentAccount();

  return useQuery({
    queryKey: ["userHarvestStats", currentAccount?.address],
    queryFn: () => {
      if (!currentAccount?.address) return null;
      return getUserHarvestStats(client, currentAccount.address);
    },
    enabled: !!currentAccount?.address,
    refetchInterval: 10000, // Refetch every 10 seconds
    placeholderData: (previousData) => previousData,
  });
}

/**
 * Hook to get all rewards page stats in one call
 * Combines global stats, harvest stats, rarity distribution, leaderboard,
 * and user-specific stats (if connected)
 */
export function useRewardsPageStats() {
  const client: any = useSuiClient();
  const currentAccount = useCurrentAccount();

  return useQuery({
    queryKey: ["rewardsPageStats", currentAccount?.address],
    queryFn: () => getRewardsPageStats(client, currentAccount?.address),
    refetchInterval: 10000, // Refetch every 10 seconds
    placeholderData: (previousData) => previousData,
  });
}
