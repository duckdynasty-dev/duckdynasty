// ==========================================
// LATEST DEPLOYMENT - November 03, 2025 (BRAND NEW)
// Package: 0xf10f7cb2ce6a8bafeae4ba5b0e6d8bc9352d9e20d20cd8b35e612248c63837f2
// ALL addresses from BRAND NEW deployment - ZERO old addresses!
// ==========================================
export const CONTRACTS = {
  // Main package ID
  PACKAGE_ID:
    "0xf10f7cb2ce6a8bafeae4ba5b0e6d8bc9352d9e20d20cd8b35e612248c63837f2",
  ORIGINAL_PACKAGE_ID:
    "0xf10f7cb2ce6a8bafeae4ba5b0e6d8bc9352d9e20d20cd8b35e612248c63837f2",
  OVERFLOW_SALE_PACKAGE_ID:
    "0xf10f7cb2ce6a8bafeae4ba5b0e6d8bc9352d9e20d20cd8b35e612248c63837f2",

  // Admin capabilities
  ADMIN_CAP:
    "0x5cf8cfac57f7e2fb1f7dc23b92c3fd7cf56c3d85cc84decd7fc0e8f9e30bcd7d",
  HATCH_CAP:
    "0xe871519c9663eb682b38b4de6e6d2f941cb4e42909189bdf8a2fbfe0faecc063",

  // Token system
  SHARED_TREASURY:
    "0x940eb3812ee7f13d029c189e42b88f89a000e4d1d10aba3969b374fb82d90db3", // TreasuryCap<SHTTOKEN>
  SHT_METADATA:
    "0x7a13cc23c93c7a951e4756f9f0f4fbbe01d941ab39be8a5b9f10274642fd2c21",

  // Game system (shared objects)
  PACK_SUPPLY:
    "0xab110855ff723a2a3740a417927e1d9a5a16d4c1dccfb40b3f3694071bc198ae",
  LIQUIDITY_VAULT:
    "0xd4a62ee505dce71cafada453dbfcd827bdf8600b195e5c869af55c7af73abef9",
  TREASURY_CONFIG:
    "0x645e8b3d569dd8dbe3e4b18e1d3917218887e9cd9eaad216d18da81f34a63dbf",
  WHITELIST:
    "0x254755599f0176c454359b0cdca899eddcabe975a5f3a2bf421255fe21720f10",
  REFERRAL_REGISTRY:
    "0xb9d54202b26a7e1d7e80361b817675db59ce2abc0fae214461e6d190363ec257",

  // Overflow Sale
  OVERFLOW_SALE:
    "0x20a3fc138e260675661a23ea40d08f7e8442f0845e3a147a3d212b739394c114",
  OVERFLOW_SALE_ADMIN_CAP:
    "0x902a1aedf73ab3a3a7cefd044b46ba42ac32f8407ce80153c4b91ac985778398",

  // Nest system
  NEST_REGISTRY:
    "0xd1f3fe330a406fb3e7eee0579e07fd8fd66e6a0bec66e331fd68ff25f2f2317a",
  NEST_MINT_CAP:
    "0x021ca60ef520fd2e4d68794abee77f85387571a68c7b6381add9b90f6e6ab4fa",

  // Kiosk system (TradePort compatibility)
  TRANSFER_POLICY:
    "0xd7dc40d3062f1b1ef6fe65a23a2502bff019a00135e8b87357a7ea753a88837c",
  TRANSFER_POLICY_CAP:
    "0xe62d972cd81bdbf1540e70a7ac22634f25a85789609fd7e5266ac9b4ad6128a3",
  PUBLISHER:
    "0x35d5985b2864eb2028449616456fb20e3ad2f656089c61949f172777dfbe0eb7",

  // Tokenomics (Note: not used in current deployment - simplified token system)
  TOKENOMICS: "", // Not currently deployed
} as const;

// Network configuration
export const NETWORK_CONFIG = {
  network: "testnet" as const,
  fullnode: "https://fullnode.testnet.sui.io:443",
  faucet: "https://faucet.testnet.sui.io/gas",
} as const;

// Module names
export const MODULES = {
  DUCK_NFT: `${CONTRACTS.PACKAGE_ID}::duck_nft`,
  SHT_TOKEN: `${CONTRACTS.PACKAGE_ID}::shttoken`,
  NEST: `${CONTRACTS.PACKAGE_ID}::nest`,
  OVERFLOW_SALE: `${CONTRACTS.OVERFLOW_SALE_PACKAGE_ID}::overflow_sale`,
} as const;

// Function names
export const FUNCTIONS = {
  // Duck NFT hatching functions (with quantity support)
  HATCH_BASIC_EGG: `${MODULES.DUCK_NFT}::hatch_basic_egg`,
  HATCH_RARE_EGG: `${MODULES.DUCK_NFT}::hatch_rare_egg`,
  HATCH_GOLDEN_EGG: `${MODULES.DUCK_NFT}::hatch_golden_egg`,
  GET_PACK_PRICES: `${MODULES.DUCK_NFT}::get_current_pack_prices`,
  GET_PACK_SUPPLY: `${MODULES.DUCK_NFT}::get_pack_supply_status`,

  // Team mint functions (admin)
  INITIALIZE_TEAM_MINT: `${MODULES.DUCK_NFT}::initialize_team_mint`,
  TEAM_MINT_GOLDEN_PACKS: `${MODULES.DUCK_NFT}::team_mint_golden_packs`,
  GET_TEAM_MINT_STATUS: `${MODULES.DUCK_NFT}::get_team_mint_status`,

  // Game initialization & whitelist functions (admin)
  INITIALIZE_GAME_START: `${MODULES.DUCK_NFT}::initialize_game_start`,
  ADMIN_ADD_TO_WHITELIST: `${MODULES.DUCK_NFT}::admin_add_to_whitelist`,
  ADMIN_ADD_BATCH_TO_WHITELIST: `${MODULES.DUCK_NFT}::admin_add_batch_to_whitelist`,
  ADMIN_REMOVE_FROM_WHITELIST: `${MODULES.DUCK_NFT}::admin_remove_from_whitelist`,
  IS_WHITELISTED: `${MODULES.DUCK_NFT}::is_whitelisted`,
  GET_WHITELIST_SIZE: `${MODULES.DUCK_NFT}::get_whitelist_size`,

  // SHT Token functions
  MINT_SHT_SIMPLE: `${MODULES.DUCK_NFT}::mint_sht_simple`,
  MINT_REWARDS: `${MODULES.SHT_TOKEN}::mint_rewards_with_tracking`,
  MINT_FOR_TESTING: `${MODULES.SHT_TOKEN}::mint_for_testing`,
  DISTRIBUTE_MARKETING: `${MODULES.SHT_TOKEN}::distribute_marketing_allocation`,
  INITIALIZE_FAUCET: `${MODULES.SHT_TOKEN}::initialize_test_faucet`,
  CLAIM_FROM_FAUCET: `${MODULES.SHT_TOKEN}::claim_from_faucet`,
  BURN_TOKENS: `${MODULES.SHT_TOKEN}::burn_with_tracking`,
  GET_TOKENOMICS_INFO: `${MODULES.SHT_TOKEN}::get_tokenomics_info`,

  // Nest functions
  CREATE_NEST: `${MODULES.NEST}::create_nest`,
  STAKE_DUCK: `${MODULES.NEST}::stake_duck`,
  UNSTAKE_DUCK: `${MODULES.NEST}::unstake_duck`,
  HARVEST_DUCK: `${MODULES.NEST}::harvest_duck`,
  UPGRADE_NEST: `${MODULES.NEST}::upgrade_nest`,

  // Nest view functions
  GET_NEST_INFO: `${MODULES.NEST}::get_nest_info`,
  GET_SLOT_LEVEL: `${MODULES.NEST}::get_slot_level`,
  IS_DUCK_READY_TO_HARVEST: `${MODULES.NEST}::is_duck_ready_to_harvest`,
  GET_TIME_UNTIL_HARVEST: `${MODULES.NEST}::get_time_until_harvest`,
  GET_DUCK_HARVEST_STATS: `${MODULES.NEST}::get_duck_harvest_stats`,
  GET_AVAILABLE_HARVEST_CYCLES: `${MODULES.NEST}::get_available_harvest_cycles`,

  // Kiosk functions (TradePort compatibility)
  SETUP_POLICY_FOR_TRADEPORT: `${MODULES.DUCK_NFT}::setup_policy_for_tradeport`,
  UNLOCK_DUCK_FOR_STAKING: `${MODULES.DUCK_NFT}::unlock_duck_for_staking`,

  // Overflow Sale functions
  BUY_TOKEN: `${MODULES.OVERFLOW_SALE}::buy_token`,
  CLAIM_TOKEN: `${MODULES.OVERFLOW_SALE}::claim_token`,
  CLAIM_REFUND: `${MODULES.OVERFLOW_SALE}::claim_refund`,
  SET_PUBLIC_SALE: `${MODULES.OVERFLOW_SALE}::set_public_sale`,
  SET_PUBLIC_CLAIM: `${MODULES.OVERFLOW_SALE}::set_public_claim`,
  CLAIM_BALANCE: `${MODULES.OVERFLOW_SALE}::claim_balance`,
  GET_USER_PARTICIPATION: `${MODULES.OVERFLOW_SALE}::get_user_participation`,
  GET_TOTAL_TOKEN_FOR_USER: `${MODULES.OVERFLOW_SALE}::get_total_token_for_user`,
  GET_REFUND_FOR_USER: `${MODULES.OVERFLOW_SALE}::get_refund_for_user`,
  GET_SUI_RAISED: `${MODULES.OVERFLOW_SALE}::get_sui_raised`,
  IS_SALE_ACTIVE: `${MODULES.OVERFLOW_SALE}::is_sale_active`,
  IS_CLAIM_ACTIVE: `${MODULES.OVERFLOW_SALE}::is_claim_active`,
  HAS_USER_CLAIMED: `${MODULES.OVERFLOW_SALE}::has_user_claimed`,
  HAS_USER_REFUNDED: `${MODULES.OVERFLOW_SALE}::has_user_refunded`,

  // Referral functions
  SET_REFERRER: `${MODULES.DUCK_NFT}::set_referrer`,
  GET_REFERRER: `${MODULES.DUCK_NFT}::get_referrer`,

  // Admin testing functions
  ADMIN_SKIP_WHITELIST_PHASE: `${MODULES.DUCK_NFT}::admin_skip_whitelist_phase`,
} as const;

// SHT Token configuration
export const SHT_CONFIG = {
  DECIMALS: 9,
  SYMBOL: "SHT",
  NAME: "Sweet Hatch Tonic",
  TYPE: `0xf10f7cb2ce6a8bafeae4ba5b0e6d8bc9352d9e20d20cd8b35e612248c63837f2::shttoken::SHTTOKEN`,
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

// Genesis Batch configuration
export const GENESIS_BATCH = {
  TOTAL_SUPPLY: 600,
  WHITELIST_ALLOCATION: 250,
  WHITELIST_PERIOD_MS: 21_600_000, // 6 hours in milliseconds
  WHITELIST_PER_WALLET_LIMIT: 3,
  REGULAR_SUPPLY: 300, // After Genesis Batch ends
  REFRESH_INTERVAL_MS: 86_400_000, // 24 hours
} as const;

// NFT Supply caps
export const NFT_SUPPLY = {
  MAX_TOTAL_SUPPLY: 5555, // Maximum NFTs that can ever be minted
} as const;
