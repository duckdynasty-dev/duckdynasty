import { Transaction } from "@mysten/sui/transactions";
import { bcs } from "@mysten/sui/bcs";
import {
  CONTRACTS,
  FUNCTIONS,
  // , SHT_CONFIG
} from "@/constants/contracts";

// Sui standard types
const SUI_CLOCK_OBJECT_ID = "0x6";
const SUI_RANDOM_OBJECT_ID = "0x8";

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

export function createHatchBasicEggTransaction(
  userKioskId: string,
  userKioskCapId: string,
  shtCoinId: string,
  suiCoinId: string,
  suiAmount: bigint,
  quantity: number = 1
): Transaction {
  const tx = new Transaction();

  // Split SUI coin for pack payment (dynamic amount based on current price)
  // We split from the gas coin to create a separate coin for payment
  const [suiPayment] = tx.splitCoins(tx.gas, [tx.pure.u64(suiAmount)]);

  tx.moveCall({
    target: FUNCTIONS.HATCH_BASIC_EGG,
    arguments: [
      tx.object(CONTRACTS.HATCH_CAP),
      tx.object(CONTRACTS.PACK_SUPPLY),
      tx.object(CONTRACTS.WHITELIST), // Added for launch event
      tx.object(CONTRACTS.LIQUIDITY_VAULT),
      tx.object(CONTRACTS.TREASURY_CONFIG), // Added for referral system
      tx.object(CONTRACTS.REFERRAL_REGISTRY), // On-chain referral registry
      tx.object(CONTRACTS.SHARED_TREASURY),
      tx.object(userKioskId), // User's kiosk (shared object)
      tx.object(userKioskCapId), // User's kiosk ownership cap
      tx.object(CONTRACTS.TRANSFER_POLICY), // TransferPolicy for NFT
      tx.object(shtCoinId),
      suiPayment, // Use the split coin for payment
      tx.pure.u64(quantity), // Pack quantity
      tx.object(SUI_RANDOM_OBJECT_ID),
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

  // Split SUI coin for pack payment (dynamic amount based on current price)
  const [suiPayment] = tx.splitCoins(tx.gas, [tx.pure.u64(suiAmount)]);

  tx.moveCall({
    target: FUNCTIONS.HATCH_RARE_EGG,
    arguments: [
      tx.object(CONTRACTS.HATCH_CAP),
      tx.object(CONTRACTS.PACK_SUPPLY),
      tx.object(CONTRACTS.WHITELIST), // Added for launch event
      tx.object(CONTRACTS.LIQUIDITY_VAULT),
      tx.object(CONTRACTS.TREASURY_CONFIG), // Added for referral system
      tx.object(CONTRACTS.REFERRAL_REGISTRY), // On-chain referral registry
      tx.object(CONTRACTS.SHARED_TREASURY),
      tx.object(userKioskId), // User's kiosk (shared object)
      tx.object(userKioskCapId), // User's kiosk ownership cap
      tx.object(CONTRACTS.TRANSFER_POLICY), // TransferPolicy for NFT
      tx.object(shtCoinId),
      suiPayment,
      tx.pure.u64(quantity), // Pack quantity
      tx.object(SUI_RANDOM_OBJECT_ID),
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

  // Split SUI coin for pack payment (dynamic amount based on current price)
  const [suiPayment] = tx.splitCoins(tx.gas, [tx.pure.u64(suiAmount)]);

  tx.moveCall({
    target: FUNCTIONS.HATCH_GOLDEN_EGG,
    arguments: [
      tx.object(CONTRACTS.HATCH_CAP),
      tx.object(CONTRACTS.PACK_SUPPLY),
      tx.object(CONTRACTS.WHITELIST), // Added for launch event
      tx.object(CONTRACTS.LIQUIDITY_VAULT),
      tx.object(CONTRACTS.TREASURY_CONFIG), // Added for referral system
      tx.object(CONTRACTS.REFERRAL_REGISTRY), // On-chain referral registry
      tx.object(CONTRACTS.SHARED_TREASURY),
      tx.object(userKioskId), // User's kiosk (shared object)
      tx.object(userKioskCapId), // User's kiosk ownership cap
      tx.object(CONTRACTS.TRANSFER_POLICY), // TransferPolicy for NFT
      tx.object(shtCoinId),
      suiPayment,
      tx.pure.u64(quantity), // Pack quantity
      tx.object(SUI_RANDOM_OBJECT_ID),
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

export function stakeNestTransaction(
  nestId: string,
  duckNftId: string
): Transaction {
  const tx = new Transaction();

  tx.moveCall({
    target: FUNCTIONS.STAKE_DUCK,
    arguments: [
      tx.object(duckNftId),
      tx.object(nestId),
      tx.object(SUI_CLOCK_OBJECT_ID),
    ],
  });

  return tx;
}

/**
 * Unlock a duck from kiosk to wallet
 * This must be called before staking a duck that's locked in a kiosk
 * The duck will be transferred to the user's wallet after this transaction
 */
export function unlockDuckFromKioskTransaction(
  duckNftId: string,
  userKioskId: string,
  userKioskCapId: string
): Transaction {
  const tx = new Transaction();

  tx.moveCall({
    target: FUNCTIONS.UNLOCK_DUCK_FOR_STAKING,
    arguments: [
      tx.object(userKioskId),
      tx.object(userKioskCapId),
      tx.object(CONTRACTS.TRANSFER_POLICY),
      tx.pure.id(duckNftId),
    ],
  });

  return tx;
}

/**
 * Stake a duck from a kiosk into a nest
 * NOTE: This will unlock the duck first, then you need to stake it in a separate transaction
 * The unlock is necessary because ducks are locked in kiosks for TradePort compatibility
 */
export function stakeNestFromKioskTransaction(
  nestId: string,
  duckNftId: string,
  userKioskId: string,
  userKioskCapId: string
): Transaction {
  // For kiosk ducks, we only unlock them first
  // After unlock, the duck will be in the wallet and can be staked normally
  return unlockDuckFromKioskTransaction(duckNftId, userKioskId, userKioskCapId);
}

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
      tx.object(kioskId),
      tx.object(kioskCapId),
      tx.object(CONTRACTS.NEST_MINT_CAP),
      tx.object(CONTRACTS.SHARED_TREASURY),
      tx.object(SUI_RANDOM_OBJECT_ID),
      tx.object(SUI_CLOCK_OBJECT_ID),
    ],
  });

  return tx;
}

export function harvestNestTransaction(nestId: string): Transaction {
  const tx = new Transaction();

  tx.moveCall({
    target: FUNCTIONS.HARVEST_DUCK,
    arguments: [
      tx.object(nestId),
      tx.object(CONTRACTS.NEST_MINT_CAP),
      tx.object(CONTRACTS.SHARED_TREASURY),
      tx.object(SUI_RANDOM_OBJECT_ID),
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
 * TOKEN SALE FUNCTIONS (Overflow Sale)
 */

export function buyTokenTransaction(
  suiCoinId: string,
  amount: number
): Transaction {
  const tx = new Transaction();

  tx.moveCall({
    target: FUNCTIONS.BUY_TOKEN,
    arguments: [
      tx.object(CONTRACTS.OVERFLOW_SALE),
      tx.object(suiCoinId),
      tx.pure.u64(amount),
      tx.object(SUI_CLOCK_OBJECT_ID),
    ],
  });

  return tx;
}

export function claimTokenTransaction(): Transaction {
  const tx = new Transaction();

  tx.moveCall({
    target: FUNCTIONS.CLAIM_TOKEN,
    arguments: [
      tx.object(CONTRACTS.OVERFLOW_SALE),
      tx.object(CONTRACTS.SHARED_TREASURY),
      tx.object(SUI_CLOCK_OBJECT_ID),
    ],
  });

  return tx;
}

export function claimRefundTransaction(): Transaction {
  const tx = new Transaction();

  tx.moveCall({
    target: FUNCTIONS.CLAIM_REFUND,
    arguments: [
      tx.object(CONTRACTS.OVERFLOW_SALE),
      tx.object(SUI_CLOCK_OBJECT_ID),
    ],
  });

  return tx;
}

/**
 * ADMIN FUNCTIONS - Kiosk & Policy Setup
 */

/**
 * Setup TransferPolicy for TradePort compatibility (admin-only)
 * This is a placeholder for future policy rule additions
 */
export function setupPolicyForTradeportTransaction(): Transaction {
  const tx = new Transaction();

  tx.moveCall({
    target: FUNCTIONS.SETUP_POLICY_FOR_TRADEPORT,
    arguments: [
      tx.object(CONTRACTS.ADMIN_CAP),
      tx.object(CONTRACTS.TRANSFER_POLICY),
      tx.object(CONTRACTS.TRANSFER_POLICY_CAP),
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
 * ADMIN FUNCTIONS - Token Distribution
 */

// export function distributeLiquidityTransaction(
//   recipientAddress: string,
//   amount: number
// ): Transaction {
//   const tx = new Transaction();

//   tx.moveCall({
//     target: `${CONTRACTS.PACKAGE_ID}::shttoken::distribute_liquidity_allocation`,
//     arguments: [
//       tx.object(CONTRACTS.TOKENOMICS_ADMIN_CAP),
//       tx.object(CONTRACTS.TOKENOMICS),
//       tx.pure.address(recipientAddress),
//       tx.pure.u64(amount),
//     ],
//   });

//   return tx;
// }

// export function distributeMarketingTransaction(
//   recipientAddress: string,
//   amount: number
// ): Transaction {
//   const tx = new Transaction();

//   tx.moveCall({
//     target: FUNCTIONS.DISTRIBUTE_MARKETING,
//     arguments: [
//       tx.object(CONTRACTS.TOKENOMICS_ADMIN_CAP),
//       tx.object(CONTRACTS.TOKENOMICS),
//       tx.pure.address(recipientAddress),
//       tx.pure.u64(amount),
//     ],
//   });

//   return tx;
// }

// export function distributeTreasuryTransaction(
//   recipientAddress: string,
//   amount: number
// ): Transaction {
//   const tx = new Transaction();

//   tx.moveCall({
//     target: `${CONTRACTS.PACKAGE_ID}::shttoken::distribute_treasury_allocation`,
//     arguments: [
//       tx.object(CONTRACTS.TOKENOMICS_ADMIN_CAP),
//       tx.object(CONTRACTS.TOKENOMICS),
//       tx.pure.address(recipientAddress),
//       tx.pure.u64(amount),
//     ],
//   });

//   return tx;
// }

// export function createTeamVestingTransaction(
//   beneficiaryAddress: string,
//   amount: number,
//   cliffDurationMs: number,
//   vestingDurationMs: number
// ): Transaction {
//   const tx = new Transaction();

//   tx.moveCall({
//     target: `${CONTRACTS.PACKAGE_ID}::shttoken::create_team_vesting`,
//     arguments: [
//       tx.object(CONTRACTS.TOKENOMICS_ADMIN_CAP),
//       tx.object(CONTRACTS.TOKENOMICS),
//       tx.pure.address(beneficiaryAddress),
//       tx.pure.u64(amount),
//       tx.pure.u64(cliffDurationMs),
//       tx.pure.u64(vestingDurationMs),
//       tx.object(SUI_CLOCK_OBJECT_ID),
//     ],
//   });

//   return tx;
// }

// export function createAdvisorVestingTransaction(
//   beneficiaryAddress: string,
//   amount: number,
//   vestingDurationMs: number
// ): Transaction {
//   const tx = new Transaction();

//   tx.moveCall({
//     target: `${CONTRACTS.PACKAGE_ID}::shttoken::create_advisor_vesting`,
//     arguments: [
//       tx.object(CONTRACTS.TOKENOMICS_ADMIN_CAP),
//       tx.object(CONTRACTS.TOKENOMICS),
//       tx.pure.address(beneficiaryAddress),
//       tx.pure.u64(amount),
//       tx.pure.u64(vestingDurationMs),
//       tx.object(SUI_CLOCK_OBJECT_ID),
//     ],
//   });

//   return tx;
// }

/**
 * ADMIN FUNCTIONS - Sale Management
 */

export function setPublicSaleTransaction(isActive: boolean): Transaction {
  const tx = new Transaction();

  tx.moveCall({
    target: FUNCTIONS.SET_PUBLIC_SALE,
    arguments: [
      tx.object(CONTRACTS.OVERFLOW_SALE_ADMIN_CAP),
      tx.object(CONTRACTS.OVERFLOW_SALE),
      tx.pure.bool(isActive),
    ],
  });

  return tx;
}

export function setPublicClaimTransaction(isActive: boolean): Transaction {
  const tx = new Transaction();

  tx.moveCall({
    target: FUNCTIONS.SET_PUBLIC_CLAIM,
    arguments: [
      tx.object(CONTRACTS.OVERFLOW_SALE_ADMIN_CAP),
      tx.object(CONTRACTS.OVERFLOW_SALE),
      tx.pure.bool(isActive),
    ],
  });

  return tx;
}

export function claimSaleBalanceTransaction(
  recipientAddress: string
): Transaction {
  const tx = new Transaction();

  tx.moveCall({
    target: FUNCTIONS.CLAIM_BALANCE,
    arguments: [
      tx.object(CONTRACTS.OVERFLOW_SALE_ADMIN_CAP),
      tx.object(CONTRACTS.OVERFLOW_SALE),
      tx.pure.address(recipientAddress),
    ],
  });

  return tx;
}

/**
 * SIMPLE MINT FUNCTION (FOR TESTING)
 */

export function mintSHTSimpleTransaction(
  recipientAddress: string,
  amount: number
): Transaction {
  const tx = new Transaction();

  tx.moveCall({
    target: FUNCTIONS.MINT_SHT_SIMPLE,
    arguments: [
      tx.object(CONTRACTS.SHARED_TREASURY),
      tx.pure.address(recipientAddress),
      tx.pure.u64(amount),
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

export function teamMintGoldenPacksTransaction(
  teamMintCapId: string,
  quantity: number
): Transaction {
  const tx = new Transaction();

  tx.moveCall({
    target: FUNCTIONS.TEAM_MINT_GOLDEN_PACKS,
    arguments: [
      tx.object(teamMintCapId),
      tx.pure.u64(quantity),
      tx.object(SUI_RANDOM_OBJECT_ID),
    ],
  });

  return tx;
}

/**
 * GAME INITIALIZATION & WHITELIST FUNCTIONS
 */

/**
 * Initialize the game (starts Genesis Batch: 600 packs, Phase: Whitelist)
 */
export function initializeGameStartTransaction(): Transaction {
  const tx = new Transaction();

  tx.moveCall({
    target: `${CONTRACTS.PACKAGE_ID}::duck_nft::initialize_game_start`,
    arguments: [
      tx.object(CONTRACTS.ADMIN_CAP),
      tx.object(CONTRACTS.PACK_SUPPLY),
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

/**
 * Admin function to skip the whitelist phase (for testing/development)
 */
export function createSkipWhitelistPhaseTransaction(): Transaction {
  const tx = new Transaction();

  tx.moveCall({
    target: FUNCTIONS.ADMIN_SKIP_WHITELIST_PHASE,
    arguments: [
      tx.object(CONTRACTS.ADMIN_CAP),
      tx.object(CONTRACTS.PACK_SUPPLY),
    ],
  });

  return tx;
}
