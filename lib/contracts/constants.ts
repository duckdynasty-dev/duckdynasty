// ==========================================
// MAINNET DEPLOYMENT - December 02, 2025
// Package: 0x066c705b786b443c61a7840db1d5f3b61c39e8fbb8c1ee91b4d427c700d2f7ba
// NOT INITIALIZED - needs: SharedTreasury, nest init, game init, treasury wallet, whitelist
// Uses coin::create_currency for wallet compatibility (CoinMetadata)
// ==========================================

// Contract Package ID
export const PACKAGE_ID =
  "0x066c705b786b443c61a7840db1d5f3b61c39e8fbb8c1ee91b4d427c700d2f7ba";

// Shared Object IDs
export const SHARED_OBJECTS = {
  PACK_SUPPLY:
    "0x1a73a981633c9f880b4d6b76cc8666feb4054e4d604d67b9b02f1d006c18170c",
  PER_TYPE_SUPPLY:
    "0xb71f00f98aa90adaa906aaf625efab36ff9e198ea2dc43820f3bb6e2531b51a0",
  TREASURY_CONFIG:
    "0xed46c1d10cfadaa74d5fe54af8f8b9507eeb1bc6d4aa75ea12ae7dc6c96ddeaf",
  WHITELIST_REGISTRY:
    "0xc68bce7004b4291433dc8ac3691f55c78985666cedd4df292198fac669dcf1b2",
  SHARED_TREASURY:
    "0x99bc241e38366043489895abb40c46a33db1edce31584af40f59a11313d561b5",
  SHT_METADATA:
    "0x46befa44dd99d19643ac7946569c8ec425d78f854f53a2dfaa498a9efd3f6451",
  HATCH_CAP:
    "0xa3481e2d7b16fa333018b648ec2226322e2954729d3fa46349b82e19d56ac783",
  NEST_REGISTRY:
    "0x048819095a189d8084f9fa85691a593718118d990fea4923012e0fc89ea928dd",
  NEST_MINT_CAP:
    "0x6cd122317ed7842baa5358829e6f19059998b8a90b0cc0aaf4580f266d121136",
  REFERRAL_REGISTRY:
    "0x4ed9aedd00b9383ea8907aae7c32bf112a0356d4e387582ae862926f5372f6a1",
  GLOBAL_STATS:
    "0xb0ff4bd0963b6cf1fe12130075eeadc40337fc9f84c9afa2dee443b804a437cf",
  USER_STATS_REGISTRY:
    "0x49bd1b78bd62f57522662347abaa88fdcace73bde228b4e1ee7e07c85425247b",
  HARVEST_STATS:
    "0xd87a132c91320c16f5b70959644dd8629e0ce2b239480ffc999de83c39cb9b7e",
  TRANSFER_POLICY:
    "0x70d1801dcf56ff4c9492cf07d9306f10414aefebeed71ea485b6d16dc297fa3f",
};

// Network Configuration
export const NETWORK = process.env.NEXT_PUBLIC_NETWORK || "mainnet";
export const RPC_URL =
  NETWORK === "mainnet"
    ? "https://fullnode.mainnet.sui.io:443"
    : "https://fullnode.mainnet.sui.io:443";

// Module Names
export const MODULES = {
  DUCK_NFT: `${PACKAGE_ID}::duck_nft`,
  NEST: `${PACKAGE_ID}::nest`,
  SHTTOKEN: `${PACKAGE_ID}::shttoken`,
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
export const SUPPLY_REFRESH_INTERVAL_MS = 86_400_000; // 24 hours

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
