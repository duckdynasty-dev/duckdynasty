import { Transaction } from "@mysten/sui/transactions";
import { bcs } from "@mysten/sui/bcs";
import {
  CONTRACTS,
  FUNCTIONS,
  // , SHT_CONFIG
} from "@/constants/contracts";

// Sui standard types
const SUI_CLOCK_OBJECT_ID = "0x6";
// Note: Random object (0x8) should be accessed via tx.object.random() method

/**
 * KIOSK FUNCTIONS (TradePort Compatibility)
 */

/**
 * Create a transaction that creates and shares a new kiosk
 * This is a separate transaction that must be executed BEFORE hatching
 * Returns a transaction that when executed will create a kiosk and transfer the cap to the user
 */
export function createKioskTransaction(senderAddress: string): Transaction {
  const tx = new Transaction();

  // Create a new kiosk - returns (Kiosk, KioskOwnerCap)
  const [kiosk, kioskCap] = tx.moveCall({
    target: "0x2::kiosk::new",
    arguments: [],
  });

  // Share the kiosk so it can be used in future transactions
  tx.moveCall({
    target: "0x2::transfer::public_share_object",
    arguments: [kiosk],
    typeArguments: ["0x2::kiosk::Kiosk"],
  });

  // Transfer the kiosk cap to the user
  tx.transferObjects([kioskCap], tx.pure.address(senderAddress));

  return tx;
}

/**
 * USER PACK HATCHING FUNCTIONS
 */

/**
 * GENESIS BATCH HATCHING FUNCTIONS (SUI-ONLY, NO SHT REQUIRED)
 */

export function createHatchGenesisBasicEggTransaction(
  userKioskId: string,
  userKioskCapId: string,
  suiAmount: bigint,
  quantity: number = 1
): Transaction {
  const tx = new Transaction();

  // Calculate total SUI cost for quantity
  const totalSuiAmount = suiAmount * BigInt(quantity);

  // Split SUI coin for pack payment (dynamic amount based on genesis pricing)
  const [suiPayment] = tx.splitCoins(tx.gas, [tx.pure.u64(totalSuiAmount)]);

  tx.moveCall({
    target: FUNCTIONS.HATCH_GENESIS_BASIC_EGG,
    arguments: [
      tx.object(CONTRACTS.HATCH_CAP),
      tx.object(CONTRACTS.PACK_SUPPLY),
      tx.object(CONTRACTS.PER_TYPE_SUPPLY),
      tx.object(CONTRACTS.WHITELIST),
      tx.object(CONTRACTS.TREASURY_CONFIG),
      tx.object(CONTRACTS.GLOBAL_STATS),
      tx.object(userKioskId),
      tx.object(userKioskCapId),
      tx.object(CONTRACTS.TRANSFER_POLICY),
      suiPayment,
      tx.pure.u64(quantity),
      tx.object.random(),
      tx.object(SUI_CLOCK_OBJECT_ID),
    ],
  });

  return tx;
}

export function createHatchGenesisRareEggTransaction(
  userKioskId: string,
  userKioskCapId: string,
  suiAmount: bigint,
  quantity: number = 1
): Transaction {
  const tx = new Transaction();

  // Calculate total SUI cost for quantity
  const totalSuiAmount = suiAmount * BigInt(quantity);

  // Split SUI coin for pack payment (dynamic amount based on genesis pricing)
  const [suiPayment] = tx.splitCoins(tx.gas, [tx.pure.u64(totalSuiAmount)]);

  tx.moveCall({
    target: FUNCTIONS.HATCH_GENESIS_RARE_EGG,
    arguments: [
      tx.object(CONTRACTS.HATCH_CAP),
      tx.object(CONTRACTS.PACK_SUPPLY),
      tx.object(CONTRACTS.PER_TYPE_SUPPLY),
      tx.object(CONTRACTS.WHITELIST),
      tx.object(CONTRACTS.TREASURY_CONFIG),
      tx.object(CONTRACTS.GLOBAL_STATS),
      tx.object(userKioskId),
      tx.object(userKioskCapId),
      tx.object(CONTRACTS.TRANSFER_POLICY),
      suiPayment,
      tx.pure.u64(quantity),
      tx.object.random(),
      tx.object(SUI_CLOCK_OBJECT_ID),
    ],
  });

  return tx;
}

export function createHatchGenesisGoldenEggTransaction(
  userKioskId: string,
  userKioskCapId: string,
  suiAmount: bigint,
  quantity: number = 1
): Transaction {
  const tx = new Transaction();

  // Calculate total SUI cost for quantity
  const totalSuiAmount = suiAmount * BigInt(quantity);

  // Split SUI coin for pack payment (dynamic amount based on genesis pricing)
  const [suiPayment] = tx.splitCoins(tx.gas, [tx.pure.u64(totalSuiAmount)]);

  tx.moveCall({
    target: FUNCTIONS.HATCH_GENESIS_GOLDEN_EGG,
    arguments: [
      tx.object(CONTRACTS.HATCH_CAP),
      tx.object(CONTRACTS.PACK_SUPPLY),
      tx.object(CONTRACTS.PER_TYPE_SUPPLY),
      tx.object(CONTRACTS.WHITELIST),
      tx.object(CONTRACTS.TREASURY_CONFIG),
      tx.object(CONTRACTS.GLOBAL_STATS),
      tx.object(userKioskId),
      tx.object(userKioskCapId),
      tx.object(CONTRACTS.TRANSFER_POLICY),
      suiPayment,
      tx.pure.u64(quantity),
      tx.object.random(),
      tx.object(SUI_CLOCK_OBJECT_ID),
    ],
  });

  return tx;
}

/**
 * REGULAR HATCHING FUNCTIONS (SHT + SUI REQUIRED, ONLY AFTER GENESIS)
 */

export function createHatchBasicEggTransaction(
  userKioskId: string,
  userKioskCapId: string,
  shtCoinId: string,
  suiCoinId: string,
  suiAmount: bigint,
  quantity: number = 1
): Transaction {
  const tx = new Transaction();

  // Calculate total SUI cost for quantity
  const totalSuiAmount = suiAmount * BigInt(quantity);

  // Split SUI coin for pack payment (dynamic amount based on current price)
  // We split from the gas coin to create a separate coin for payment
  const [suiPayment] = tx.splitCoins(tx.gas, [tx.pure.u64(totalSuiAmount)]);

  tx.moveCall({
    target: FUNCTIONS.HATCH_BASIC_EGG,
    arguments: [
      tx.object(CONTRACTS.HATCH_CAP),
      tx.object(CONTRACTS.PACK_SUPPLY),
      tx.object(CONTRACTS.PER_TYPE_SUPPLY),
      tx.object(CONTRACTS.WHITELIST),
      tx.object(CONTRACTS.TREASURY_CONFIG),
      tx.object(CONTRACTS.REFERRAL_REGISTRY),
      tx.object(CONTRACTS.GLOBAL_STATS),
      tx.object(CONTRACTS.USER_STATS_REGISTRY),
      tx.object(CONTRACTS.SHARED_TREASURY),
      tx.object(userKioskId),
      tx.object(userKioskCapId),
      tx.object(CONTRACTS.TRANSFER_POLICY),
      tx.object(shtCoinId),
      suiPayment,
      tx.pure.u64(quantity),
      tx.object.random(),
      tx.object(SUI_CLOCK_OBJECT_ID),
    ],
  });

  return tx;
}

export function createHatchRareEggTransaction(
  userKioskId: string,
  userKioskCapId: string,
  shtCoinId: string,
  suiCoinId: string,
  suiAmount: bigint,
  quantity: number = 1
): Transaction {
  const tx = new Transaction();

  // Calculate total SUI cost for quantity
  const totalSuiAmount = suiAmount * BigInt(quantity);

  // Split SUI coin for pack payment (dynamic amount based on current price)
  const [suiPayment] = tx.splitCoins(tx.gas, [tx.pure.u64(totalSuiAmount)]);

  tx.moveCall({
    target: FUNCTIONS.HATCH_RARE_EGG,
    arguments: [
      tx.object(CONTRACTS.HATCH_CAP),
      tx.object(CONTRACTS.PACK_SUPPLY),
      tx.object(CONTRACTS.PER_TYPE_SUPPLY),
      tx.object(CONTRACTS.WHITELIST),
      tx.object(CONTRACTS.TREASURY_CONFIG),
      tx.object(CONTRACTS.REFERRAL_REGISTRY),
      tx.object(CONTRACTS.GLOBAL_STATS),
      tx.object(CONTRACTS.USER_STATS_REGISTRY),
      tx.object(CONTRACTS.SHARED_TREASURY),
      tx.object(userKioskId),
      tx.object(userKioskCapId),
      tx.object(CONTRACTS.TRANSFER_POLICY),
      tx.object(shtCoinId),
      suiPayment,
      tx.pure.u64(quantity),
      tx.object.random(),
      tx.object(SUI_CLOCK_OBJECT_ID),
    ],
  });

  return tx;
}

export function createHatchGoldenEggTransaction(
  userKioskId: string,
  userKioskCapId: string,
  shtCoinId: string,
  suiCoinId: string,
  suiAmount: bigint,
  quantity: number = 1
): Transaction {
  const tx = new Transaction();

  // Calculate total SUI cost for quantity
  const totalSuiAmount = suiAmount * BigInt(quantity);

  // Split SUI coin for pack payment (dynamic amount based on current price)
  const [suiPayment] = tx.splitCoins(tx.gas, [tx.pure.u64(totalSuiAmount)]);

  tx.moveCall({
    target: FUNCTIONS.HATCH_GOLDEN_EGG,
    arguments: [
      tx.object(CONTRACTS.HATCH_CAP),
      tx.object(CONTRACTS.PACK_SUPPLY),
      tx.object(CONTRACTS.PER_TYPE_SUPPLY),
      tx.object(CONTRACTS.WHITELIST),
      tx.object(CONTRACTS.TREASURY_CONFIG),
      tx.object(CONTRACTS.REFERRAL_REGISTRY),
      tx.object(CONTRACTS.GLOBAL_STATS),
      tx.object(CONTRACTS.USER_STATS_REGISTRY),
      tx.object(CONTRACTS.SHARED_TREASURY),
      tx.object(userKioskId),
      tx.object(userKioskCapId),
      tx.object(CONTRACTS.TRANSFER_POLICY),
      tx.object(shtCoinId),
      suiPayment,
      tx.pure.u64(quantity),
      tx.object.random(),
      tx.object(SUI_CLOCK_OBJECT_ID),
    ],
  });

  return tx;
}

/**
 * REFERRAL FUNCTIONS
 */

export function createSetReferrerTransaction(
  referrerAddress: string
): Transaction {
  const tx = new Transaction();

  tx.moveCall({
    target: FUNCTIONS.SET_REFERRER,
    arguments: [
      tx.object(CONTRACTS.REFERRAL_REGISTRY),
      tx.object(CONTRACTS.PACK_SUPPLY), // NEW: Required to check if user already minted
      tx.pure.address(referrerAddress),
      tx.object(SUI_CLOCK_OBJECT_ID),
    ],
  });

  return tx;
}

/**
 * NEST MANAGEMENT FUNCTIONS
 */

export function createNestTransaction(slotIndex: number): Transaction {
  const tx = new Transaction();

  tx.moveCall({
    target: FUNCTIONS.CREATE_NEST,
    arguments: [tx.object(CONTRACTS.NEST_REGISTRY), tx.pure.u8(slotIndex)],
  });

  return tx;
}

/**
 * Stake a duck from kiosk into a nest
 * The duck must be locked in the user's kiosk. This function uses the staking rule
 * to bypass royalties when transferring to the nest contract.
 */
export function stakeNestTransaction(
  duckNftId: string,
  nestId: string,
  userKioskId: string,
  userKioskCapId: string
): Transaction {
  const tx = new Transaction();

  tx.moveCall({
    target: FUNCTIONS.STAKE_DUCK,
    arguments: [
      tx.object(userKioskId),
      tx.object(userKioskCapId),
      tx.pure.id(duckNftId),
      tx.object(nestId),
      tx.object(CONTRACTS.TRANSFER_POLICY),
      tx.object(CONTRACTS.NEST_REGISTRY),
      tx.object(CONTRACTS.HARVEST_STATS),
      tx.object(SUI_CLOCK_OBJECT_ID),
    ],
  });

  return tx;
}

/**
 * Unstake a Duck from a Nest
 * Auto-harvests any accumulated rewards before returning duck to kiosk
 */
export function unstakeNestTransaction(
  nestId: string,
  kioskId: string,
  kioskCapId: string
): Transaction {
  const tx = new Transaction();

  tx.moveCall({
    target: FUNCTIONS.UNSTAKE_DUCK,
    arguments: [
      tx.object(nestId),
      tx.object(CONTRACTS.HARVEST_STATS),
      tx.object(CONTRACTS.NEST_MINT_CAP), // For auto-harvest minting
      tx.object(CONTRACTS.SHARED_TREASURY), // For auto-harvest minting
      tx.object.random(), // For auto-harvest luck rolls
      tx.object(kioskId),
      tx.object(kioskCapId),
      tx.object(CONTRACTS.TRANSFER_POLICY), // Required for locking duck back to kiosk
      tx.object(SUI_CLOCK_OBJECT_ID),
    ],
  });

  return tx;
}

/**
 * Harvest SHT from a staked Duck
 * Single-step harvest that processes immediately using on-chain randomness
 * Supports accumulated harvest cycles (up to 30, capped at 5 days)
 */
export function harvestNestTransaction(nestId: string): Transaction {
  const tx = new Transaction();

  tx.moveCall({
    target: FUNCTIONS.HARVEST_DUCK,
    arguments: [
      tx.object(nestId),
      tx.object(CONTRACTS.HARVEST_STATS),
      tx.object(CONTRACTS.NEST_MINT_CAP),
      tx.object(CONTRACTS.SHARED_TREASURY),
      tx.object.random(),
      tx.object(SUI_CLOCK_OBJECT_ID),
    ],
  });

  return tx;
}

export function upgradeNestTransaction(
  nestId: string,
  shtCoinId: string
): Transaction {
  const tx = new Transaction();

  tx.moveCall({
    target: FUNCTIONS.UPGRADE_NEST,
    arguments: [
      tx.object(nestId),
      tx.object(shtCoinId),
      tx.object(CONTRACTS.SHARED_TREASURY),
    ],
  });

  return tx;
}

/**
 * ADMIN FUNCTIONS - Kiosk & Policy Setup
 */

/**
 * Setup royalty policy for TradePort marketplace compatibility (admin-only)
 * Adds RoyaltyRule and StakingRule to the TransferPolicy
 * - RoyaltyRule: Enforces royalty on marketplace sales
 * - StakingRule: Allows free staking/unstaking to Nest
 *
 * @param transferPolicyCapId - The TransferPolicyCap object ID (required for policy modifications)
 * @param royaltyBps - Royalty in basis points (e.g., 500 = 5%)
 * @param minRoyalty - Minimum royalty amount in MIST
 */
export function setupRoyaltyPolicyTransaction(
  transferPolicyCapId: string,
  royaltyBps: number,
  minRoyalty: bigint
): Transaction {
  const tx = new Transaction();

  tx.moveCall({
    target: FUNCTIONS.SETUP_ROYALTY_POLICY,
    arguments: [
      tx.object(CONTRACTS.ADMIN_CAP),
      tx.object(CONTRACTS.TRANSFER_POLICY),
      tx.object(transferPolicyCapId),
      tx.pure.address(CONTRACTS.NEST_REGISTRY), // nest_registry_addr for StakingRule
      tx.pure.u16(royaltyBps),
      tx.pure.u64(minRoyalty),
    ],
  });

  return tx;
}

/**
 * Update royalty configuration (admin-only)
 * Removes old RoyaltyRule and adds new one with updated parameters
 *
 * @param transferPolicyCapId - The TransferPolicyCap object ID
 * @param newRoyaltyBps - New royalty in basis points
 * @param newMinRoyalty - New minimum royalty amount in MIST
 */
export function adminUpdateRoyaltyTransaction(
  transferPolicyCapId: string,
  newRoyaltyBps: number,
  newMinRoyalty: bigint
): Transaction {
  const tx = new Transaction();

  tx.moveCall({
    target: FUNCTIONS.ADMIN_UPDATE_ROYALTY,
    arguments: [
      tx.object(CONTRACTS.ADMIN_CAP),
      tx.object(CONTRACTS.TRANSFER_POLICY),
      tx.object(transferPolicyCapId),
      tx.pure.u16(newRoyaltyBps),
      tx.pure.u64(newMinRoyalty),
    ],
  });

  return tx;
}

/**
 * ADMIN FUNCTIONS - Game Control
 */

export function adminRefreshSupplyTransaction(): Transaction {
  const tx = new Transaction();

  tx.moveCall({
    target: `${CONTRACTS.PACKAGE_ID}::duck_nft::admin_refresh_supply`,
    arguments: [
      tx.object(CONTRACTS.ADMIN_CAP),
      tx.object(CONTRACTS.PACK_SUPPLY),
      tx.object(SUI_CLOCK_OBJECT_ID),
    ],
  });

  return tx;
}

/**
 * ADMIN FUNCTIONS - Pack Pricing
 */

export function adminUpdateBasicPriceTransaction(
  newShtCost: number,
  newSuiCost: number
): Transaction {
  const tx = new Transaction();

  tx.moveCall({
    target: `${CONTRACTS.PACKAGE_ID}::duck_nft::admin_update_basic_price`,
    arguments: [
      tx.object(CONTRACTS.ADMIN_CAP),
      tx.object(CONTRACTS.PACK_SUPPLY),
      tx.pure.u64(newShtCost),
      tx.pure.u64(newSuiCost),
    ],
  });

  return tx;
}

export function adminUpdateRarePriceTransaction(
  newShtCost: number,
  newSuiCost: number
): Transaction {
  const tx = new Transaction();

  tx.moveCall({
    target: `${CONTRACTS.PACKAGE_ID}::duck_nft::admin_update_rare_price`,
    arguments: [
      tx.object(CONTRACTS.ADMIN_CAP),
      tx.object(CONTRACTS.PACK_SUPPLY),
      tx.pure.u64(newShtCost),
      tx.pure.u64(newSuiCost),
    ],
  });

  return tx;
}

export function adminUpdateGoldenPriceTransaction(
  newShtCost: number,
  newSuiCost: number
): Transaction {
  const tx = new Transaction();

  tx.moveCall({
    target: `${CONTRACTS.PACKAGE_ID}::duck_nft::admin_update_golden_price`,
    arguments: [
      tx.object(CONTRACTS.ADMIN_CAP),
      tx.object(CONTRACTS.PACK_SUPPLY),
      tx.pure.u64(newShtCost),
      tx.pure.u64(newSuiCost),
    ],
  });

  return tx;
}

/**
 * ADMIN FUNCTIONS - Genesis Batch Pricing
 */

export function adminUpdateGenesisWhitelistPricesTransaction(
  newBasicSuiCost: number,
  newRareSuiCost: number,
  newGoldenSuiCost: number
): Transaction {
  const tx = new Transaction();

  tx.moveCall({
    target: `${CONTRACTS.PACKAGE_ID}::duck_nft::admin_update_genesis_whitelist_prices`,
    arguments: [
      tx.object(CONTRACTS.ADMIN_CAP),
      tx.object(CONTRACTS.PACK_SUPPLY),
      tx.pure.u64(newBasicSuiCost),
      tx.pure.u64(newRareSuiCost),
      tx.pure.u64(newGoldenSuiCost),
    ],
  });

  return tx;
}

export function adminUpdateGenesisPublicPricesTransaction(
  newBasicSuiCost: number,
  newRareSuiCost: number,
  newGoldenSuiCost: number
): Transaction {
  const tx = new Transaction();

  tx.moveCall({
    target: `${CONTRACTS.PACKAGE_ID}::duck_nft::admin_update_genesis_public_prices`,
    arguments: [
      tx.object(CONTRACTS.ADMIN_CAP),
      tx.object(CONTRACTS.PACK_SUPPLY),
      tx.pure.u64(newBasicSuiCost),
      tx.pure.u64(newRareSuiCost),
      tx.pure.u64(newGoldenSuiCost),
    ],
  });

  return tx;
}

/**
 * ADMIN FUNCTIONS - Per-Pack-Type Limits
 * These can only be called when NO minting is active
 * (allowed during: before game start, or during cooldown periods between batches)
 *
 * Pass 0 for any pack type to remove its limit (unlimited minting of that type)
 * If ALL THREE are non-zero, they must sum to the batch supply
 */

export function adminUpdatePackLimitsTransaction(
  newBasicMax: number,
  newRareMax: number,
  newGoldenMax: number
): Transaction {
  const tx = new Transaction();

  tx.moveCall({
    target: `${CONTRACTS.PACKAGE_ID}::duck_nft::admin_update_pack_limits`,
    arguments: [
      tx.object(CONTRACTS.ADMIN_CAP),
      tx.object(CONTRACTS.PACK_SUPPLY),
      tx.object(CONTRACTS.PER_TYPE_SUPPLY),
      tx.pure.u64(newBasicMax),
      tx.pure.u64(newRareMax),
      tx.pure.u64(newGoldenMax),
    ],
  });

  return tx;
}

/**
 * ADMIN FUNCTIONS - Treasury Wallet
 */

export function adminUpdateTreasuryWalletTransaction(
  newWalletAddress: string
): Transaction {
  const tx = new Transaction();

  tx.moveCall({
    target: `${CONTRACTS.PACKAGE_ID}::duck_nft::admin_update_treasury_wallet`,
    arguments: [
      tx.object(CONTRACTS.ADMIN_CAP),
      tx.object(CONTRACTS.TREASURY_CONFIG),
      tx.pure.address(newWalletAddress),
    ],
  });

  return tx;
}

/**
 * TEAM MINTING FUNCTIONS
 */

export function initializeTeamMintTransaction(
  teamWalletAddress: string
): Transaction {
  const tx = new Transaction();

  tx.moveCall({
    target: FUNCTIONS.INITIALIZE_TEAM_MINT,
    arguments: [
      tx.object(CONTRACTS.ADMIN_CAP),
      tx.pure.address(teamWalletAddress),
    ],
  });

  return tx;
}

/**
 * Team mint golden packs (free, no SHT/SUI required)
 * NFTs are transferred directly to the team wallet (not to kiosk)
 * @param teamMintCapId - The TeamMintCap object ID owned by team wallet
 * @param quantity - Number of golden packs to mint (max 100 total)
 */
// export function teamMintGoldenPacksTransaction(
//   teamMintCapId: string,
//   quantity: number
// ): Transaction {
//   const tx = new Transaction();

//   tx.moveCall({
//     target: FUNCTIONS.TEAM_MINT_GOLDEN_PACKS,
//     arguments: [
//       tx.object(teamMintCapId),
//       tx.object(CONTRACTS.PACK_SUPPLY),
//       tx.object(CONTRACTS.GLOBAL_STATS),
//       tx.pure.u64(quantity),
//       tx.object.random(),
//       tx.object(SUI_CLOCK_OBJECT_ID),
//     ],
//   });

//   return tx;
// }

/**
 * GAME INITIALIZATION & WHITELIST FUNCTIONS
 */

/**
 * Initialize the game (starts Genesis Batch: 600 packs, Phase: Whitelist)
 * Also resets per-type supplies based on configured limits
 */
export function initializeGameStartTransaction(): Transaction {
  const tx = new Transaction();

  tx.moveCall({
    target: `${CONTRACTS.PACKAGE_ID}::duck_nft::initialize_game_start`,
    arguments: [
      tx.object(CONTRACTS.ADMIN_CAP),
      tx.object(CONTRACTS.PACK_SUPPLY),
      tx.object(CONTRACTS.PER_TYPE_SUPPLY),
      tx.object(SUI_CLOCK_OBJECT_ID),
    ],
  });

  return tx;
}

/**
 * Add a single address to the whitelist
 */
export function createAddToWhitelistTransaction(address: string): Transaction {
  const tx = new Transaction();

  tx.moveCall({
    target: FUNCTIONS.ADMIN_ADD_TO_WHITELIST,
    arguments: [
      tx.object(CONTRACTS.ADMIN_CAP),
      tx.object(CONTRACTS.WHITELIST),
      tx.pure.address(address),
    ],
  });

  return tx;
}

/**
 * Add multiple addresses to the whitelist in a batch
 */
export function createBatchAddToWhitelistTransaction(
  addresses: string[]
): Transaction {
  const tx = new Transaction();

  tx.moveCall({
    target: FUNCTIONS.ADMIN_ADD_BATCH_TO_WHITELIST,
    arguments: [
      tx.object(CONTRACTS.ADMIN_CAP),
      tx.object(CONTRACTS.WHITELIST),
      tx.pure(bcs.vector(bcs.Address).serialize(addresses).toBytes()),
    ],
  });

  return tx;
}

/**
 * Remove an address from the whitelist
 */
export function createRemoveFromWhitelistTransaction(
  address: string
): Transaction {
  const tx = new Transaction();

  tx.moveCall({
    target: FUNCTIONS.ADMIN_REMOVE_FROM_WHITELIST,
    arguments: [
      tx.object(CONTRACTS.ADMIN_CAP),
      tx.object(CONTRACTS.WHITELIST),
      tx.pure.address(address),
    ],
  });

  return tx;
}
