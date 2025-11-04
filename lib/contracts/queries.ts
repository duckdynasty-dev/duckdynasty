/* eslint-disable @typescript-eslint/no-explicit-any */
import { SuiClient } from "@mysten/sui/client";
import { Transaction } from "@mysten/sui/transactions";
import {
  CONTRACTS,
  FUNCTIONS,
  SHT_CONFIG,
  RARITY_NAMES,
} from "@/constants/contracts";

/**
 * PACK SUPPLY QUERIES
 */

export async function getPackSupplyStatus(client: SuiClient) {
  try {
    const tx = new Transaction();
    tx.moveCall({
      target: FUNCTIONS.GET_PACK_SUPPLY,
      arguments: [tx.object(CONTRACTS.PACK_SUPPLY)],
    });

    const result = await client.devInspectTransactionBlock({
      sender:
        "0x0000000000000000000000000000000000000000000000000000000000000000",
      transactionBlock: tx,
    });

    if (result.results && result.results[0]?.returnValues) {
      const [totalRemaining, lastRefreshTime, startTime] =
        result.results[0].returnValues;

      // Helper function to decode byte array to number (little-endian)
      const decodeBytesToNumber = (bytes: number[]): number => {
        if (!bytes || bytes.length === 0) return 0;
        let result = 0;
        for (let i = 0; i < bytes.length; i++) {
          result += bytes[i] * Math.pow(2, 8 * i);
        }
        return result;
      };

      return {
        remainingPacks: decodeBytesToNumber(totalRemaining[0] as any),
        lastRefreshTime: decodeBytesToNumber(lastRefreshTime[0] as any),
        startTime: decodeBytesToNumber(startTime[0] as any),
      };
    }
    return null;
  } catch (error) {
    console.error("Error fetching pack supply status:", error);
    return null;
  }
}

export async function getCurrentPackPrices(client: SuiClient) {
  try {
    const tx = new Transaction();
    tx.moveCall({
      target: FUNCTIONS.GET_PACK_PRICES,
      arguments: [tx.object(CONTRACTS.PACK_SUPPLY)],
    });

    const result = await client.devInspectTransactionBlock({
      sender:
        "0x0000000000000000000000000000000000000000000000000000000000000000",
      transactionBlock: tx,
    });

    console.log("Pack prices query result:", result);
    console.log("Pack prices error:", result.error);
    console.log("Pack prices effects:", result.effects);

    // Check for errors
    if (result.error) {
      console.error("Query returned error:", result.error);
      return null;
    }

    if (result.results && result.results[0]?.returnValues) {
      const values = result.results[0].returnValues;
      console.log("Pack prices return values:", values);

      // Helper function to decode byte array to BigInt (little-endian u64)
      const decodeBytesToBigInt = (bytes: number[]): bigint => {
        if (!bytes || bytes.length === 0) return BigInt(0);
        let result = BigInt(0);
        for (let i = 0; i < bytes.length; i++) {
          result += BigInt(bytes[i]) << BigInt(8 * i);
        }
        return result;
      };

      const prices = {
        basicShtCost: decodeBytesToBigInt(values[0][0] as any),
        basicSuiCost: decodeBytesToBigInt(values[1][0] as any),
        rareShtCost: decodeBytesToBigInt(values[2][0] as any),
        rareSuiCost: decodeBytesToBigInt(values[3][0] as any),
        goldenShtCost: decodeBytesToBigInt(values[4][0] as any),
        goldenSuiCost: decodeBytesToBigInt(values[5][0] as any),
      };

      console.log("Parsed pack prices:", prices);
      return prices;
    }

    console.error("No return values in pack prices query");
    return null;
  } catch (error) {
    console.error("Error fetching pack prices:", error);
    return null;
  }
}

/**
 * USER DUCK NFT QUERIES
 */

export async function getUserDuckNFTs(client: SuiClient, ownerAddress: string) {
  try {
    const response = await client.getOwnedObjects({
      owner: ownerAddress,
      filter: {
        StructType: `${CONTRACTS.PACKAGE_ID}::duck_nft::DuckNFT`,
      },
      options: {
        showContent: true,
        showDisplay: true,
      },
    });

    const ducks = response.data
      .map((obj) => {
        if (obj.data?.content && "fields" in obj.data.content) {
          const fields = obj.data.content.fields as any;
          return {
            id: obj.data.objectId,
            name: fields.name || "Duck Dynasty NFT",
            rarity: parseInt(fields.rarity),
            rarityName:
              RARITY_NAMES[
                parseInt(fields.rarity) as keyof typeof RARITY_NAMES
              ] || "Unknown",
            imageUrl: fields.image_url || "",
            description: fields.description || "",
            mintTimestamp: parseInt(fields.mint_timestamp),
            packType: parseInt(fields.pack_type),
          };
        }
        return null;
      })
      .filter((duck) => duck !== null);

    return ducks;
  } catch (error) {
    console.error("Error fetching user duck NFTs:", error);
    return [];
  }
}

/**
 * KIOSK QUERIES (TradePort Compatibility)
 */

/**
 * Get user's kiosk and kiosk owner cap FOR THE CURRENT DEPLOYMENT
 * Returns null if user doesn't have a kiosk for this package yet
 */
export async function getUserKiosk(
  client: SuiClient,
  ownerAddress: string,
  allowAnyKiosk: boolean = false
) {
  try {
    console.log("[getUserKiosk] Querying kiosks for address:", ownerAddress);
    console.log("[getUserKiosk] Looking for package:", CONTRACTS.PACKAGE_ID);

    // Query for KioskOwnerCap owned by user
    const capsResponse = await client.getOwnedObjects({
      owner: ownerAddress,
      filter: {
        StructType: `0x2::kiosk::KioskOwnerCap`,
      },
      options: {
        showContent: true,
      },
    });

    console.log("[getUserKiosk] Found", capsResponse.data.length, "kiosk caps");

    if (capsResponse.data.length === 0) {
      console.log("[getUserKiosk] No kiosks found for user");
      return null; // User doesn't have any kiosks
    }

    // If allowAnyKiosk is true, return the most recent (last) kiosk without checking contents
    // This ensures newly created kiosks are returned first
    if (allowAnyKiosk && capsResponse.data.length > 0) {
      const capObj = capsResponse.data[capsResponse.data.length - 1]; // Get last (newest) kiosk
      if (capObj.data?.content && "fields" in capObj.data.content) {
        const fields = capObj.data.content.fields as any;
        const kioskId = fields.for || fields.kiosk;
        console.log(
          `[getUserKiosk] Returning newest kiosk (allowAnyKiosk=true): ${kioskId}`
        );
        return {
          kioskId,
          capId: capObj.data.objectId,
        };
      }
    }

    // Check each kiosk to see if it contains NFTs from the current package
    for (const capObj of capsResponse.data) {
      if (capObj.data?.content && "fields" in capObj.data.content) {
        const fields = capObj.data.content.fields as any;
        const kioskId = fields.for || fields.kiosk;

        console.log(`[getUserKiosk] Checking kiosk: ${kioskId}`);

        // Check if this kiosk contains NFTs from our current package
        const dynamicFields = await client.getDynamicFields({
          parentId: kioskId,
        });

        console.log(
          `[getUserKiosk] Kiosk has ${dynamicFields.data.length} dynamic fields`
        );

        // Check if any dynamic field contains our DuckNFT type
        for (const field of dynamicFields.data) {
          try {
            const fieldObj = await client.getObject({
              id: field.objectId,
              options: { showContent: true },
            });

            if (fieldObj.data?.content && "fields" in fieldObj.data.content) {
              const content = fieldObj.data.content as any;
              const objectType = content.type || "";

              console.log(`[getUserKiosk] Field type: ${objectType}`);

              // Check if this is a DuckNFT from the CURRENT package
              if (
                objectType.includes(
                  `${CONTRACTS.PACKAGE_ID}::duck_nft::DuckNFT`
                )
              ) {
                console.log(
                  `[getUserKiosk] ✅ Found kiosk for current deployment: ${kioskId}`
                );
                return {
                  kioskId,
                  capId: capObj.data.objectId,
                };
              }
            }
          } catch (e) {
            console.warn("[getUserKiosk] Error checking field:", e);
            // Skip fields that error
            continue;
          }
        }
      }
    }

    // No kiosk found for current package - return the most recent kiosk anyway
    console.log(
      "[getUserKiosk] No kiosk with current package NFTs found, returning most recent kiosk"
    );
    const capObj = capsResponse.data[capsResponse.data.length - 1];
    if (capObj.data?.content && "fields" in capObj.data.content) {
      const fields = capObj.data.content.fields as any;
      const kioskId = fields.for || fields.kiosk;
      console.log(
        `[getUserKiosk] Returning most recent kiosk as fallback: ${kioskId}`
      );
      return {
        kioskId,
        capId: capObj.data.objectId,
      };
    }

    return null;
  } catch (error) {
    console.error("[getUserKiosk] Error fetching user kiosk:", error);
    return null;
  }
}

/**
 * Check if user has a kiosk
 */
export async function hasUserKiosk(
  client: SuiClient,
  ownerAddress: string
): Promise<boolean> {
  const kiosk = await getUserKiosk(client, ownerAddress);
  return kiosk !== null;
}

/**
 * Get all Duck NFTs in a user's kiosk
 * This queries the kiosk's dynamic fields to get locked NFTs
 */
export async function getUserKioskNFTs(client: SuiClient, kioskId: string) {
  try {
    console.log("[getUserKioskNFTs] Querying kiosk:", kioskId);

    // Query dynamic fields of the kiosk to get locked NFTs
    const dynamicFields = await client.getDynamicFields({
      parentId: kioskId,
    });

    console.log(
      "[getUserKioskNFTs] Found",
      dynamicFields.data.length,
      "dynamic fields"
    );

    const ducks = [];

    // Fetch each dynamic field to get the NFT data
    for (const field of dynamicFields.data) {
      try {
        console.log("[getUserKioskNFTs] Fetching field:", field.objectId);

        const fieldObj = await client.getObject({
          id: field.objectId,
          options: {
            showContent: true,
          },
        });

        console.log(
          "[getUserKioskNFTs] Field data:",
          JSON.stringify(fieldObj.data, null, 2)
        );

        if (fieldObj.data?.content && "fields" in fieldObj.data.content) {
          const content = fieldObj.data.content as any;
          const objectType = content.type || "";

          console.log("[getUserKioskNFTs] Object type:", objectType);

          // Check if this is a DuckNFT from the CURRENT package deployment
          if (
            objectType.includes(`${CONTRACTS.PACKAGE_ID}::duck_nft::DuckNFT`)
          ) {
            const nftData = content.fields;
            console.log("[getUserKioskNFTs] Found Duck NFT! Data:", nftData);

            // Verify it has the expected fields
            if (nftData.rarity !== undefined && nftData.name) {
              ducks.push({
                id: nftData.id?.id || field.objectId,
                name: nftData.name || "Duck Dynasty NFT",
                rarity: parseInt(nftData.rarity),
                rarityName:
                  RARITY_NAMES[
                    parseInt(nftData.rarity) as keyof typeof RARITY_NAMES
                  ] || "Unknown",
                imageUrl: nftData.image_url || "",
                description: nftData.description || "",
                mintTimestamp: parseInt(nftData.mint_timestamp || "0"),
                packType: parseInt(nftData.pack_type || "0"),
                inKiosk: true, // Flag to indicate this is in a kiosk
              });
            }
          }
        }
      } catch (fieldError) {
        console.warn(
          "[getUserKioskNFTs] Error fetching kiosk field:",
          fieldError
        );
        // Continue to next field
      }
    }

    console.log("[getUserKioskNFTs] Total ducks found:", ducks.length);
    return ducks;
  } catch (error) {
    console.error("[getUserKioskNFTs] Error fetching kiosk NFTs:", error);
    return [];
  }
}

/**
 * USER BALANCE QUERIES
 */

export async function getUserSHTBalance(
  client: SuiClient,
  ownerAddress: string
): Promise<bigint> {
  try {
    const coins = await client.getCoins({
      owner: ownerAddress,
      coinType: SHT_CONFIG.TYPE,
    });

    const totalBalance = coins.data.reduce((sum, coin) => {
      return sum + BigInt(coin.balance);
    }, BigInt(0));

    return totalBalance;
  } catch (error) {
    console.error("Error fetching SHT balance:", error);
    return BigInt(0);
  }
}

export async function getUserSUIBalance(
  client: SuiClient,
  ownerAddress: string
): Promise<bigint> {
  try {
    const balance = await client.getBalance({
      owner: ownerAddress,
      coinType: "0x2::sui::SUI",
    });

    return BigInt(balance.totalBalance);
  } catch (error) {
    console.error("Error fetching SUI balance:", error);
    return BigInt(0);
  }
}

/**
 * Get all SHT coin objects for a user (needed for transactions)
 */
export async function getUserSHTCoins(client: SuiClient, ownerAddress: string) {
  try {
    const coins = await client.getCoins({
      owner: ownerAddress,
      coinType: SHT_CONFIG.TYPE,
    });
    return coins.data;
  } catch (error) {
    console.error("Error fetching SHT coins:", error);
    return [];
  }
}

/**
 * Get all SUI coin objects for a user (needed for transactions)
 */
export async function getUserSUICoins(client: SuiClient, ownerAddress: string) {
  try {
    const coins = await client.getCoins({
      owner: ownerAddress,
      coinType: "0x2::sui::SUI",
    });
    return coins.data;
  } catch (error) {
    console.error("Error fetching SUI coins:", error);
    return [];
  }
}

/**
 * NEST QUERIES
 */

export async function getUserNests(client: SuiClient, ownerAddress: string) {
  try {
    const response = await client.getOwnedObjects({
      owner: ownerAddress,
      filter: {
        StructType: `${CONTRACTS.PACKAGE_ID}::nest::Nest`,
      },
      options: {
        showContent: true,
      },
    });

    // NEW ARCHITECTURE: Each Nest is a separate object
    // Parse individual nest objects and group them by nest_index
    const nestArray: any[] = Array(5).fill(null);

    response.data.forEach((obj) => {
      if (obj.data?.content && "fields" in obj.data.content) {
        const fields = obj.data.content.fields as any;
        const nestIndex = parseInt(fields.nest_index) || 0;

        // Parse staked duck if present
        let duck = null;
        if (fields.staked_duck && fields.staked_duck !== null) {
          const stakedDuckData = fields.staked_duck;
          // Handle both Option<StakedDuck> formats
          const duckFields = stakedDuckData.fields || stakedDuckData;
          if (duckFields.duck) {
            const duckData = duckFields.duck.fields || duckFields.duck;
            duck = {
              id: duckData.id?.id || duckData.id || "",
              rarity: parseInt(duckData.rarity) || 0,
              lastHarvest: parseInt(duckFields.last_harvest_time) || 0,
            };
          }
        }

        // Create nest data with single slot format for compatibility
        nestArray[nestIndex] = {
          id: obj.data.objectId,
          owner: fields.owner,
          nestIndex,
          slots: [
            {
              level: parseInt(fields.level) || 1,
              duck,
            },
          ],
        };
      }
    });

    // Return the full array including nulls to preserve slot positions
    // This ensures nest_index matches the display position
    return nestArray;
  } catch (error) {
    console.error("Error fetching user nests:", error);
    return [];
  }
}

/**
 * OVERFLOW SALE QUERIES
 */

export async function getSaleStatus(client: SuiClient) {
  try {
    const obj = await client.getObject({
      id: CONTRACTS.OVERFLOW_SALE,
      options: { showContent: true },
    });

    if (obj.data?.content && "fields" in obj.data.content) {
      const fields = obj.data.content.fields as any;
      return {
        isPublicSaleOpen: fields.is_public_sale_open || false,
        isPublicClaimOpen: fields.is_public_claim_open || false,
        totalRaised: BigInt(fields.total_sui_raised || 0),
        hardCap: BigInt(fields.hard_cap || 0),
        tokenPrice: BigInt(fields.token_price || 0),
        totalTokensAllocated: BigInt(fields.total_tokens_allocated || 0),
      };
    }
    return null;
  } catch (error) {
    console.error("Error fetching sale status:", error);
    return null;
  }
}

export async function getUserParticipation(
  client: SuiClient,
  userAddress: string
) {
  try {
    const result = await client.devInspectTransactionBlock({
      sender: userAddress,
      transactionBlock: {
        kind: "moveCall",
        target: FUNCTIONS.GET_USER_PARTICIPATION,
        arguments: [CONTRACTS.OVERFLOW_SALE, userAddress],
      } as any,
    });

    if (result.results && result.results[0]?.returnValues) {
      const [contribution, hasClaimed, hasRefunded] =
        result.results[0].returnValues;

      // Helper function to decode byte array to BigInt (little-endian u64)
      const decodeBytesToBigInt = (bytes: number[]): bigint => {
        if (!bytes || bytes.length === 0) return BigInt(0);
        let result = BigInt(0);
        for (let i = 0; i < bytes.length; i++) {
          result += BigInt(bytes[i]) << BigInt(8 * i);
        }
        return result;
      };

      return {
        contribution: decodeBytesToBigInt(contribution[0] as any),
        hasClaimed: Boolean(hasClaimed[0]),
        hasRefunded: Boolean(hasRefunded[0]),
      };
    }
    return null;
  } catch (error) {
    console.error("Error fetching user participation:", error);
    return null;
  }
}

/**
 * TOKENOMICS QUERIES
 */

export async function getTokenomicsInfo(client: SuiClient) {
  try {
    const result = await client.devInspectTransactionBlock({
      sender:
        "0x0000000000000000000000000000000000000000000000000000000000000000",
      transactionBlock: {
        kind: "moveCall",
        target: FUNCTIONS.GET_TOKENOMICS_INFO,
        arguments: [CONTRACTS.TOKENOMICS],
      } as any,
    });

    if (result.results && result.results[0]?.returnValues) {
      const values = result.results[0].returnValues;

      // Helper function to decode byte array to BigInt (little-endian u64)
      const decodeBytesToBigInt = (bytes: number[]): bigint => {
        if (!bytes || bytes.length === 0) return BigInt(0);
        let result = BigInt(0);
        for (let i = 0; i < bytes.length; i++) {
          result += BigInt(bytes[i]) << BigInt(8 * i);
        }
        return result;
      };

      return {
        totalBurned: decodeBytesToBigInt(values[0][0] as any),
        totalMintedRewards: decodeBytesToBigInt(values[1][0] as any),
        liquidityRemaining: decodeBytesToBigInt(values[2][0] as any),
        marketingRemaining: decodeBytesToBigInt(values[3][0] as any),
        teamRemaining: decodeBytesToBigInt(values[4][0] as any),
        advisorsRemaining: decodeBytesToBigInt(values[5][0] as any),
        treasuryRemaining: decodeBytesToBigInt(values[6][0] as any),
      };
    }
    return null;
  } catch (error) {
    console.error("Error fetching tokenomics info:", error);
    return null;
  }
}

/**
 * LIQUIDITY VAULT QUERY
 */

export async function getLiquidityVaultBalance(client: SuiClient) {
  try {
    const obj = await client.getObject({
      id: CONTRACTS.LIQUIDITY_VAULT,
      options: { showContent: true },
    });

    if (obj.data?.content && "fields" in obj.data.content) {
      const fields = obj.data.content.fields as any;
      return BigInt(fields.sui_balance || 0);
    }
    return BigInt(0);
  } catch (error) {
    console.error("Error fetching liquidity vault balance:", error);
    return BigInt(0);
  }
}

/**
 * ANALYTICS QUERIES
 */

export async function getTotalDucksMinted(client: SuiClient): Promise<number> {
  try {
    // Query all DuckNFT objects ever created
    const response = await client.queryEvents({
      query: {
        MoveEventType: `${CONTRACTS.PACKAGE_ID}::duck_nft::PackPurchased`,
      },
    });

    return response.data.length;
  } catch (error) {
    console.error("Error fetching total ducks minted:", error);
    return 0;
  }
}

export async function getRarityDistribution(client: SuiClient) {
  try {
    const events = await client.queryEvents({
      query: {
        MoveEventType: `${CONTRACTS.PACKAGE_ID}::duck_nft::PackPurchased`,
      },
    });

    const distribution = {
      common: 0,
      queen: 0,
      king: 0,
      golden: 0,
    };

    events.data.forEach((event) => {
      if (event.parsedJson) {
        const rarity = (event.parsedJson as any).rarity;
        if (rarity === 0) distribution.common++;
        else if (rarity === 1) distribution.queen++;
        else if (rarity === 2) distribution.king++;
        else if (rarity === 3) distribution.golden++;
      }
    });

    return distribution;
  } catch (error) {
    console.error("Error fetching rarity distribution:", error);
    return { common: 0, queen: 0, king: 0, golden: 0 };
  }
}

/**
 * UTILITY FUNCTIONS
 */

export function formatSHT(amount: bigint | number): string {
  const value = typeof amount === "bigint" ? amount : BigInt(amount);
  const decimals = BigInt(10 ** SHT_CONFIG.DECIMALS);
  const whole = value / decimals;
  const fraction = value % decimals;
  return `${whole}.${fraction.toString().padStart(SHT_CONFIG.DECIMALS, "0")}`;
}

export function formatSUI(amount: bigint | number): string {
  const value = typeof amount === "bigint" ? amount : BigInt(amount);
  const decimals = BigInt(10 ** 9); // SUI has 9 decimals
  const whole = value / decimals;
  const fraction = value % decimals;
  return `${whole}.${fraction.toString().padStart(9, "0")}`;
}

export function parseSHT(amount: string): bigint {
  const decimals = 10 ** SHT_CONFIG.DECIMALS;
  const value = parseFloat(amount) * decimals;
  return BigInt(Math.floor(value));
}

export function parseSUI(amount: string): bigint {
  const decimals = 10 ** 9;
  const value = parseFloat(amount) * decimals;
  return BigInt(Math.floor(value));
}

/**
 * LAUNCH EVENT & WHITELIST QUERIES
 */

/**
 * Check if an address is whitelisted
 */
export async function getIsWhitelisted(
  client: SuiClient,
  address: string
): Promise<boolean> {
  try {
    const tx = new Transaction();
    tx.moveCall({
      target: FUNCTIONS.IS_WHITELISTED,
      arguments: [tx.object(CONTRACTS.WHITELIST), tx.pure.address(address)],
    });

    const result = await client.devInspectTransactionBlock({
      sender:
        "0x0000000000000000000000000000000000000000000000000000000000000000",
      transactionBlock: tx,
    });

    if (result.results && result.results[0]?.returnValues) {
      const [isWhitelisted] = result.results[0].returnValues;
      // Boolean is returned as a single byte: 1 = true, 0 = false
      return (isWhitelisted[0] as any)[0] === 1;
    }
    return false;
  } catch (error) {
    console.error("Error checking whitelist status:", error);
    return false;
  }
}

/**
 * Get the total number of whitelisted addresses
 */
export async function getWhitelistSize(client: SuiClient): Promise<number> {
  try {
    const tx = new Transaction();
    tx.moveCall({
      target: FUNCTIONS.GET_WHITELIST_SIZE,
      arguments: [tx.object(CONTRACTS.WHITELIST)],
    });

    const result = await client.devInspectTransactionBlock({
      sender:
        "0x0000000000000000000000000000000000000000000000000000000000000000",
      transactionBlock: tx,
    });

    if (result.results && result.results[0]?.returnValues) {
      const [size] = result.results[0].returnValues;

      // Helper function to decode byte array to number
      const decodeBytesToNumber = (bytes: number[]): number => {
        if (!bytes || bytes.length === 0) return 0;
        let result = 0;
        for (let i = 0; i < bytes.length; i++) {
          result += bytes[i] * Math.pow(2, 8 * i);
        }
        return result;
      };

      return decodeBytesToNumber(size[0] as any);
    }
    return 0;
  } catch (error) {
    console.error("Error fetching whitelist size:", error);
    return 0;
  }
}

/**
 * Get Genesis Batch status including phase information
 * This extends the pack supply status with Genesis Batch specific data
 */
export interface GenesisBatchStatus {
  isActive: boolean;
  isWhitelistPhase: boolean;
  totalPacksRemaining: number;
  whitelistPacksSold: number;
  genesisBatchStartTime: number;
  whitelistEndTime: number;
  timeRemaining: number;
  currentBatchNumber: number;
}

export async function getGenesisBatchStatus(
  client: SuiClient
): Promise<GenesisBatchStatus | null> {
  try {
    // First get the pack supply status which includes Genesis Batch fields
    const supplyStatus = await getPackSupplyStatus(client);

    if (!supplyStatus) {
      return null;
    }

    // For now, we'll need to get the PackSupply object and read its fields
    // Since get_pack_supply_status doesn't return all Genesis Batch fields,
    // we'll need to query the PackSupply object directly
    const packSupplyObject = await client.getObject({
      id: CONTRACTS.PACK_SUPPLY,
      options: { showContent: true },
    });

    if (
      packSupplyObject.data?.content &&
      "fields" in packSupplyObject.data.content
    ) {
      const fields = packSupplyObject.data.content.fields as any;

      const isActive = fields.is_genesis_batch || false;
      const isWhitelistPhase = fields.whitelist_phase_active || false;
      const whitelistPacksSold = parseInt(fields.whitelist_packs_sold || "0");
      const genesisBatchStartTime = parseInt(
        fields.genesis_batch_start_time || "0"
      );
      const currentBatchNumber = parseInt(fields.current_batch_number || "0");

      // Calculate whitelist end time (6 hours from start)
      const whitelistEndTime = genesisBatchStartTime + 21_600_000; // 6 hours in ms
      const now = Date.now();
      const timeRemaining = Math.max(0, whitelistEndTime - now);

      return {
        isActive,
        isWhitelistPhase,
        totalPacksRemaining: supplyStatus.remainingPacks,
        whitelistPacksSold,
        genesisBatchStartTime,
        whitelistEndTime,
        timeRemaining,
        currentBatchNumber,
      };
    }

    return null;
  } catch (error) {
    console.error("Error fetching Genesis Batch status:", error);
    return null;
  }
}

// Backwards compatibility alias
export const getLaunchEventStatus = getGenesisBatchStatus;
export type LaunchEventStatus = GenesisBatchStatus;

/**
 * Get user's purchase count during whitelist phase
 * Returns number of packs purchased (0-3)
 */
export async function getUserWhitelistPurchases(
  client: SuiClient,
  userAddress: string
): Promise<number> {
  try {
    // Query the PackSupply object to get the table ID
    const packSupplyObject = await client.getObject({
      id: CONTRACTS.PACK_SUPPLY,
      options: { showContent: true },
    });

    if (
      packSupplyObject.data?.content &&
      "fields" in packSupplyObject.data.content
    ) {
      const fields = packSupplyObject.data.content.fields as any;

      // Get the Table object ID from user_whitelist_purchases field
      const tableId = fields.user_whitelist_purchases?.fields?.id?.id;

      if (!tableId) {
        console.log("No user_whitelist_purchases table found");
        return 0;
      }

      console.log(
        "Querying whitelist purchases table:",
        tableId,
        "for user:",
        userAddress
      );

      // Query the dynamic field for this user's address
      // Table<address, u64> stores entries as dynamic fields
      try {
        const dynamicField = await client.getDynamicFieldObject({
          parentId: tableId,
          name: {
            type: "address",
            value: userAddress,
          },
        });

        console.log("Dynamic field result:", dynamicField);

        if (
          dynamicField.data?.content &&
          "fields" in dynamicField.data.content
        ) {
          const fieldData = dynamicField.data.content.fields as any;
          const purchaseCount = parseInt(fieldData.value || "0");
          console.log("User whitelist purchases:", purchaseCount);
          return purchaseCount;
        }
      } catch (dynamicFieldError: any) {
        // If dynamic field doesn't exist, user hasn't made any purchases
        if (
          dynamicFieldError?.code === -32602 ||
          dynamicFieldError?.message?.includes("not found")
        ) {
          console.log("User has not made any whitelist purchases yet");
          return 0;
        }
        throw dynamicFieldError;
      }
    }

    return 0;
  } catch (error) {
    console.error("Error fetching user whitelist purchases:", error);
    return 0;
  }
}

/**
 * REFERRAL SYSTEM QUERIES
 */

/**
 * Get a user's referrer address (if set)
 * Returns null if no referrer has been set
 */
export async function getUserReferrer(
  client: SuiClient,
  userAddress: string
): Promise<string | null> {
  try {
    const tx = new Transaction();
    tx.moveCall({
      target: FUNCTIONS.GET_REFERRER,
      arguments: [
        tx.object(CONTRACTS.REFERRAL_REGISTRY),
        tx.pure.address(userAddress),
      ],
    });

    const result = await client.devInspectTransactionBlock({
      sender:
        "0x0000000000000000000000000000000000000000000000000000000000000000",
      transactionBlock: tx,
    });

    if (result.results && result.results[0]?.returnValues) {
      const [optionData] = result.results[0].returnValues;

      // Option<address> is returned as BCS-encoded bytes
      // Option::none() = [0x00]
      // Option::some(address) = [0x01, ...32 address bytes]
      const optionBytes = optionData[0] as any;

      // Check if Option is None (empty array, or first byte is 0x00)
      if (!optionBytes || optionBytes.length === 0 || optionBytes[0] === 0) {
        return null; // No referrer set
      }

      // Parse address from bytes (skip the first byte which is the Option indicator)
      // Address is 32 bytes starting at index 1
      const addressBytes = optionBytes.slice(1, 33);
      const addressHex =
        "0x" +
        addressBytes
          .map((b: number) => b.toString(16).padStart(2, "0"))
          .join("");

      return addressHex;
    }

    return null;
  } catch (error) {
    console.error("Error fetching user referrer:", error);
    return null;
  }
}
