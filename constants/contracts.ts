// ==========================================
// MAINNET DEPLOYMENT - December 02, 2025
// Package: 0x066c705b786b443c61a7840db1d5f3b61c39e8fbb8c1ee91b4d427c700d2f7ba
// Deployer: 0x95548b933ecc3632d3cb74b23b60251b54d0e0e9bd3b7e754f92554daf25fb0b
// NOT INITIALIZED - needs: SharedTreasury, nest init, game init, treasury wallet, whitelist
// Uses coin::create_currency for wallet compatibility (CoinMetadata)
// MAX_TOTAL_SUPPLY: 5555 (production)
// ==========================================
export const CONTRACTS = {
  // Main package ID
  PACKAGE_ID:
    "0x066c705b786b443c61a7840db1d5f3b61c39e8fbb8c1ee91b4d427c700d2f7ba",
  ORIGINAL_PACKAGE_ID:
    "0x066c705b786b443c61a7840db1d5f3b61c39e8fbb8c1ee91b4d427c700d2f7ba",

  // Admin capabilities
  ADMIN_CAP:
    "0xdb1041c2e86950c5b64bdd258cb660d73049e30a97cacf65bd01f5a44a23e5aa",
  HATCH_CAP:
    "0xa3481e2d7b16fa333018b648ec2226322e2954729d3fa46349b82e19d56ac783",

  // Token system - SharedTreasury wraps TreasuryCap for shared access
  SHARED_TREASURY:
    "0x99bc241e38366043489895abb40c46a33db1edce31584af40f59a11313d561b5",
  SHT_METADATA:
    "0x46befa44dd99d19643ac7946569c8ec425d78f854f53a2dfaa498a9efd3f6451",

  // Game system (shared objects)
  PACK_SUPPLY:
    "0x1a73a981633c9f880b4d6b76cc8666feb4054e4d604d67b9b02f1d006c18170c",
  PER_TYPE_SUPPLY:
    "0xb71f00f98aa90adaa906aaf625efab36ff9e198ea2dc43820f3bb6e2531b51a0",
  TREASURY_CONFIG:
    "0xed46c1d10cfadaa74d5fe54af8f8b9507eeb1bc6d4aa75ea12ae7dc6c96ddeaf",
  WHITELIST:
    "0xc68bce7004b4291433dc8ac3691f55c78985666cedd4df292198fac669dcf1b2",
  REFERRAL_REGISTRY:
    "0x4ed9aedd00b9383ea8907aae7c32bf112a0356d4e387582ae862926f5372f6a1",
  GLOBAL_STATS:
    "0xb0ff4bd0963b6cf1fe12130075eeadc40337fc9f84c9afa2dee443b804a437cf",
  USER_STATS_REGISTRY:
    "0x49bd1b78bd62f57522662347abaa88fdcace73bde228b4e1ee7e07c85425247b",
  HARVEST_STATS:
    "0xd87a132c91320c16f5b70959644dd8629e0ce2b239480ffc999de83c39cb9b7e",

  // Nest system
  NEST_REGISTRY:
    "0x048819095a189d8084f9fa85691a593718118d990fea4923012e0fc89ea928dd",
  NEST_MINT_CAP:
    "0x6cd122317ed7842baa5358829e6f19059998b8a90b0cc0aaf4580f266d121136",
  NEST_ADMIN_CAP:
    "0x08294afe6f0a737f32665cf313ad2336f4be96f0385fa0c75bc5fe5ff1605312",

  // Kiosk system (TradePort compatibility)
  TRANSFER_POLICY:
    "0x70d1801dcf56ff4c9492cf07d9306f10414aefebeed71ea485b6d16dc297fa3f",
  PUBLISHER:
    "0xaa45d73e004214744e690df2efebf285752db1e0bb2a8b493c33b6e5939ab7e6",
  TRANSFER_POLICY_CAP:
    "0x1d1ac1e8d6cea875ef214beb482ee1035bad9aed73b39f50fde8726bf983c473",
  DISPLAY: "0x5f439985861450944a14f4a6c0fd34cdc2439a19cb549c6993484530a91a3d76",

  // Upgrade capability
  UPGRADE_CAP:
    "0x4585cc02f968cf709068ef3706001130ad045fe09c71e385dcf381e3cc285c2f",
} as const;

// Network configuration
export const NETWORK_CONFIG = {
  network: "mainnet" as const,
  fullnode: "https://fullnode.mainnet.sui.io:443",
} as const;

// Module names
export const MODULES = {
  DUCK_NFT: `${CONTRACTS.PACKAGE_ID}::duck_nft`,
  SHT_TOKEN: `${CONTRACTS.PACKAGE_ID}::shttoken`,
  NEST: `${CONTRACTS.PACKAGE_ID}::nest`,
} as const;

// Function names
export const FUNCTIONS = {
  // Duck NFT hatching functions (with quantity support)
  HATCH_BASIC_EGG: `${MODULES.DUCK_NFT}::hatch_basic_egg`,
  HATCH_RARE_EGG: `${MODULES.DUCK_NFT}::hatch_rare_egg`,
  HATCH_GOLDEN_EGG: `${MODULES.DUCK_NFT}::hatch_golden_egg`,

  // Genesis batch hatching functions (SUI-only, no SHT required)
  HATCH_GENESIS_BASIC_EGG: `${MODULES.DUCK_NFT}::hatch_genesis_basic_egg`,
  HATCH_GENESIS_RARE_EGG: `${MODULES.DUCK_NFT}::hatch_genesis_rare_egg`,
  HATCH_GENESIS_GOLDEN_EGG: `${MODULES.DUCK_NFT}::hatch_genesis_golden_egg`,

  GET_PACK_PRICES: `${MODULES.DUCK_NFT}::get_current_pack_prices`,
  GET_GENESIS_PACK_PRICES: `${MODULES.DUCK_NFT}::get_genesis_pack_prices`,
  GET_PACK_SUPPLY: `${MODULES.DUCK_NFT}::get_pack_supply_status`,
  GET_PER_TYPE_SUPPLY_STATUS: `${MODULES.DUCK_NFT}::get_per_type_supply_status`,

  // Team mint functions (admin)
  INITIALIZE_TEAM_MINT: `${MODULES.DUCK_NFT}::initialize_team_mint`,
  TEAM_MINT: `${MODULES.DUCK_NFT}::team_mint`,
  GET_TEAM_MINT_STATUS: `${MODULES.DUCK_NFT}::get_team_mint_status`,

  // Game initialization & whitelist functions (admin)
  INITIALIZE_GAME_START: `${MODULES.DUCK_NFT}::initialize_game_start`,
  ADMIN_ADD_TO_WHITELIST: `${MODULES.DUCK_NFT}::admin_add_to_whitelist`,
  ADMIN_ADD_BATCH_TO_WHITELIST: `${MODULES.DUCK_NFT}::admin_add_batch_to_whitelist`,
  ADMIN_ADD_BATCH_TO_WHITELIST_EFFICIENT: `${MODULES.DUCK_NFT}::admin_add_batch_to_whitelist_efficient`,
  ADMIN_REMOVE_FROM_WHITELIST: `${MODULES.DUCK_NFT}::admin_remove_from_whitelist`,
  IS_WHITELISTED: `${MODULES.DUCK_NFT}::is_whitelisted`,
  GET_WHITELIST_SIZE: `${MODULES.DUCK_NFT}::get_whitelist_size`,

  // SHT Token functions (simplified - no tokenomics tracking)
  BURN_TOKENS: `${MODULES.SHT_TOKEN}::burn`,

  // Nest functions
  CREATE_NEST: `${MODULES.NEST}::create_nest`,
  STAKE_DUCK: `${MODULES.NEST}::stake_duck`,
  UNSTAKE_DUCK: `${MODULES.NEST}::unstake_duck`,
  HARVEST_DUCK: `${MODULES.NEST}::harvest_duck`,
  UPGRADE_NEST: `${MODULES.NEST}::upgrade_nest`,

  // Nest view functions
  GET_NEST_INFO: `${MODULES.NEST}::get_nest_info`,
  GET_SLOT_LEVEL: `${MODULES.NEST}::get_nest_level`,
  IS_DUCK_READY_TO_HARVEST: `${MODULES.NEST}::is_duck_ready_to_harvest`,
  GET_TIME_UNTIL_HARVEST: `${MODULES.NEST}::get_time_until_harvest`,
  GET_DUCK_HARVEST_STATS: `${MODULES.NEST}::get_duck_harvest_stats`,
  GET_AVAILABLE_HARVEST_CYCLES: `${MODULES.NEST}::get_available_harvest_cycles`,

  // Kiosk & Royalty functions (TradePort compatibility)
  // Note: Ducks are now LOCKED in kiosks to enforce royalties
  // stake_duck() takes ducks from kiosk and bypasses royalty via staking rule
  SETUP_ROYALTY_POLICY: `${MODULES.DUCK_NFT}::setup_royalty_policy`,
  ADMIN_UPDATE_ROYALTY: `${MODULES.DUCK_NFT}::admin_update_royalty`,
  LOCK_DUCK_IN_KIOSK: `${MODULES.DUCK_NFT}::lock_duck_in_kiosk`,

  // Referral functions
  SET_REFERRER: `${MODULES.DUCK_NFT}::set_referrer`,
  GET_REFERRER: `${MODULES.DUCK_NFT}::get_referrer`,
  CAN_SET_REFERRER: `${MODULES.DUCK_NFT}::can_set_referrer`,

  // Admin price update functions for genesis batch
  ADMIN_UPDATE_GENESIS_WHITELIST_PRICES: `${MODULES.DUCK_NFT}::admin_update_genesis_whitelist_prices`,
  ADMIN_UPDATE_GENESIS_PUBLIC_PRICES: `${MODULES.DUCK_NFT}::admin_update_genesis_public_prices`,

  // Treasury view functions
  GET_TREASURY_WALLET: `${MODULES.DUCK_NFT}::get_treasury_wallet`,

  // Global stats view functions
  GET_GLOBAL_STATS: `${MODULES.DUCK_NFT}::get_global_stats`,
  GET_RARITY_DISTRIBUTION: `${MODULES.DUCK_NFT}::get_rarity_distribution`,

  // User stats view functions
  HAS_USER_PACK_STATS: `${MODULES.DUCK_NFT}::has_user_stats`,
  GET_USER_PACK_STATS: `${MODULES.DUCK_NFT}::get_user_stats`,

  // Harvest stats view functions (nest module)
  GET_HARVEST_STATS: `${MODULES.NEST}::get_harvest_stats`,
  HAS_USER_HARVEST_STATS: `${MODULES.NEST}::has_user_harvest_stats`,
  GET_USER_HARVEST_STATS: `${MODULES.NEST}::get_user_harvest_stats`,
  GET_LEADERBOARD: `${MODULES.NEST}::get_leaderboard`,
  GET_LEADERBOARD_LENGTH: `${MODULES.NEST}::get_leaderboard_length`,
} as const;

// SHT Token configuration
export const SHT_CONFIG = {
  DECIMALS: 9,
  SYMBOL: "SHT",
  NAME: "Sweet Hatch Tonic",
  TYPE: `${CONTRACTS.PACKAGE_ID}::shttoken::SHTTOKEN`,
} as const;

// Pack types and rarity
export const PACK_TYPES = {
  BASIC: "Basic Egg Pack",
  RARE: "Rare Egg Pack",
  GOLDEN: "Golden Egg Pack",
} as const;

export const RARITY = {
  COMMON: 0,
  QUEEN: 1,
  KING: 2,
  GOLDEN: 3,
} as const;

export const RARITY_NAMES = {
  [RARITY.COMMON]: "Common",
  [RARITY.QUEEN]: "Queen",
  [RARITY.KING]: "King",
  [RARITY.GOLDEN]: "Golden",
} as const;

/**
 * DEPRECATED: These constants are now available on-chain via view functions.
 * Use contract queries instead for single source of truth.
 */
export const GENESIS_BATCH = {
  TOTAL_SUPPLY: 600,
  WHITELIST_ALLOCATION: 575,
  WHITELIST_PERIOD_MS: 21_600_000,
  WHITELIST_PER_WALLET_LIMIT: 2,
  REGULAR_SUPPLY: 300,
  REFRESH_INTERVAL_MS: 86_400_000,
} as const;

// NFT Supply caps
export const NFT_SUPPLY = {
  MAX_TOTAL_SUPPLY: 5555,
} as const;
