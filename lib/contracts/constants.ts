// Contract Package ID (replace with actual deployed address)
export const PACKAGE_ID = process.env.NEXT_PUBLIC_PACKAGE_ID || "0x0";

// Shared Object IDs (replace with actual deployed addresses)
export const SHARED_OBJECTS = {
  PACK_SUPPLY: process.env.NEXT_PUBLIC_PACK_SUPPLY_ID || "0x0",
  LIQUIDITY_VAULT: process.env.NEXT_PUBLIC_LIQUIDITY_VAULT_ID || "0x0",
  NEST_REGISTRY: process.env.NEXT_PUBLIC_NEST_REGISTRY_ID || "0x0",
  OVERFLOW_SALE: process.env.NEXT_PUBLIC_OVERFLOW_SALE_ID || "0x0",
  SHT_TREASURY: process.env.NEXT_PUBLIC_SHT_TREASURY_ID || "0x0",
  TOKENOMICS: process.env.NEXT_PUBLIC_TOKENOMICS_ID || "0x0",
};

// Network Configuration
export const NETWORK = process.env.NEXT_PUBLIC_NETWORK || "testnet";
export const RPC_URL =
  NETWORK === "mainnet"
    ? "https://fullnode.mainnet.sui.io:443"
    : "https://fullnode.testnet.sui.io:443";

// Module Names
export const MODULES = {
  DUCK_NFT: `${PACKAGE_ID}::duck_nft`,
  NEST: `${PACKAGE_ID}::nest`,
  SHTTOKEN: `${PACKAGE_ID}::shttoken`,
  OVERFLOW_SALE: `${PACKAGE_ID}::overflow_sale`,
};

// Pack Types
export const PACK_TYPES = {
  BASIC: 0,
  RARE: 1,
  GOLDEN: 2,
} as const;

// Rarity Types
export const RARITIES = {
  COMMON: 0,
  QUEEN: 1,
  KING: 2,
  GOLDEN: 3,
} as const;

// SHT Decimals
export const SHT_DECIMALS = 9;
export const SHT_MULTIPLIER = 10 ** SHT_DECIMALS;

// Timing Constants
export const HARVEST_INTERVAL_MS = 14_400_000; // 4 hours
export const SUPPLY_REFRESH_INTERVAL_MS = 432_000_000; // 5 days

// Nest Constants
export const MAX_NESTS_PER_USER = 5;
export const MAX_NEST_LEVEL = 4;

// Upgrade Costs (in SHT with decimals)
export const UPGRADE_COSTS = {
  LEVEL_2: 20_000 * SHT_MULTIPLIER,
  LEVEL_3: 30_000 * SHT_MULTIPLIER,
  LEVEL_4: 50_000 * SHT_MULTIPLIER,
};

// Duck Stats by Rarity
export const DUCK_STATS = {
  [RARITIES.COMMON]: { baseLuck: 40, multiplier: 1 },
  [RARITIES.QUEEN]: { baseLuck: 50, multiplier: 3 },
  [RARITIES.KING]: { baseLuck: 60, multiplier: 5 },
  [RARITIES.GOLDEN]: { baseLuck: 85, multiplier: 7 },
};

// Nest Bonuses by Level
export const NEST_BONUSES = {
  1: 0,
  2: 5,
  3: 10,
  4: 15,
};
