/* eslint-disable @typescript-eslint/no-unused-vars */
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

    // Also fetch the PackSupply object directly to get currentBatchNumber
    const packSupplyObject = await client.getObject({
      id: CONTRACTS.PACK_SUPPLY,
      options: { showContent: true },
    });

    let currentBatchNumber = 0;
    if (
      packSupplyObject.data?.content &&
      "fields" in packSupplyObject.data.content
    ) {
      const fields = packSupplyObject.data.content.fields as any;
      currentBatchNumber = Number(fields.current_batch_number || 0);
    }

    if (result.results && result.results[0]?.returnValues) {
      // Contract now returns: (packs_minted, batch_total, last_refresh_time, start_time, is_genesis_batch)
      const [
        packsMintedBytes,
        batchTotalBytes,
        lastRefreshTime,
        startTime,
        isGenesisBatchBytes,
      ] = result.results[0].returnValues;

      // Helper function to decode byte array to number (little-endian)
      const decodeBytesToNumber = (bytes: number[]): number => {
        if (!bytes || bytes.length === 0) return 0;
        let result = 0;
        for (let i = 0; i < bytes.length; i++) {
          result += bytes[i] * Math.pow(2, 8 * i);
        }
        return result;
      };

      const packsMinted = decodeBytesToNumber(packsMintedBytes[0] as any);
      const batchTotal = decodeBytesToNumber(batchTotalBytes[0] as any);
      const isGenesisBatch = (isGenesisBatchBytes[0] as any)[0] === 1;

      // Calculate remainingPacks for backwards compatibility
      const remainingPacks = batchTotal - packsMinted;

      return {
        packsMinted,
        batchTotal,
        remainingPacks, // Kept for backwards compatibility
        lastRefreshTime: decodeBytesToNumber(lastRefreshTime[0] as any),
        startTime: decodeBytesToNumber(startTime[0] as any),
        currentBatchNumber,
        isGenesisBatch,
      };
    }
    return null;
  } catch (error) {
    console.error("Error fetching pack supply status:", error);
    return null;
  }
}

/**
 * Get per-pack-type supply status
 * Returns remaining and max limits for each pack type (basic, rare, golden)
 */
export async function getPerTypeSupplyStatus(client: SuiClient) {
  try {
    const tx = new Transaction();
    tx.moveCall({
      target: FUNCTIONS.GET_PER_TYPE_SUPPLY_STATUS,
      arguments: [tx.object(CONTRACTS.PER_TYPE_SUPPLY)],
    });

    const result = await client.devInspectTransactionBlock({
      sender:
        "0x0000000000000000000000000000000000000000000000000000000000000000",
      transactionBlock: tx,
    });

    if (result.results && result.results[0]?.returnValues) {
      // Contract returns: (basic_remaining, rare_remaining, golden_remaining, max_basic, max_rare, max_golden)
      const values = result.results[0].returnValues;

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
        basicRemaining: decodeBytesToNumber(values[0][0] as any),
        rareRemaining: decodeBytesToNumber(values[1][0] as any),
        goldenRemaining: decodeBytesToNumber(values[2][0] as any),
        maxBasicPerBatch: decodeBytesToNumber(values[3][0] as any),
        maxRarePerBatch: decodeBytesToNumber(values[4][0] as any),
        maxGoldenPerBatch: decodeBytesToNumber(values[5][0] as any),
      };
    }
    return null;
  } catch (error) {
    console.error("Error fetching per-type supply status:", error);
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

export async function getGenesisPackPrices(client: SuiClient) {
  try {
    const tx = new Transaction();
    tx.moveCall({
      target: FUNCTIONS.GET_GENESIS_PACK_PRICES,
      arguments: [tx.object(CONTRACTS.PACK_SUPPLY)],
    });

    const result = await client.devInspectTransactionBlock({
      sender:
        "0x0000000000000000000000000000000000000000000000000000000000000000",
      transactionBlock: tx,
    });

    console.log("Genesis pack prices query result:", result);

    // Check for errors
    if (result.error) {
      console.error("Query returned error:", result.error);
      return null;
    }

    if (result.results && result.results[0]?.returnValues) {
      const values = result.results[0].returnValues;
      console.log("Genesis pack prices return values:", values);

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
        whitelistBasicSuiCost: decodeBytesToBigInt(values[0][0] as any),
        whitelistRareSuiCost: decodeBytesToBigInt(values[1][0] as any),
        whitelistGoldenSuiCost: decodeBytesToBigInt(values[2][0] as any),
        publicBasicSuiCost: decodeBytesToBigInt(values[3][0] as any),
        publicRareSuiCost: decodeBytesToBigInt(values[4][0] as any),
        publicGoldenSuiCost: decodeBytesToBigInt(values[5][0] as any),
      };

      console.log("Parsed genesis pack prices:", prices);
      return prices;
    }

    console.error("No return values in genesis pack prices query");
    return null;
  } catch (error) {
    console.error("Error fetching genesis pack prices:", error);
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
              fields.rarity_name ||
              RARITY_NAMES[
                parseInt(fields.rarity) as keyof typeof RARITY_NAMES
              ] ||
              "Unknown",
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
/**
 * Check if a specific duck is locked in a kiosk
 * Locked ducks require unlock transaction before staking
 */
export async function isDuckLocked(
  client: SuiClient,
  kioskId: string,
  duckId: string
): Promise<boolean> {
  try {
    // In Sui kiosks, locked items have a Lock dynamic field
    // We check for the existence of this field to determine lock status
    const lockField = await client.getDynamicFieldObject({
      parentId: kioskId,
      name: {
        type: "0x2::object::ID",
        value: duckId,
      },
    });

    // If we can fetch the object and it has a Lock field, it's locked
    if (lockField.data && "content" in lockField.data) {
      const content = lockField.data.content as any;
      // Check if this is a kiosk Lock structure
      if (content.type && content.type.includes("0x2::kiosk::Lock")) {
        return true;
      }
    }

    return false;
  } catch (error: any) {
    // If field doesn't exist or error, duck is not locked (just placed)
    return false;
  }
}

export async function getUserKioskNFTs(client: SuiClient, kioskId: string) {
  try {
    console.log("[getUserKioskNFTs] Querying kiosk:", kioskId);

    // Paginate through ALL dynamic fields of the kiosk to get NFTs
    let allFields: any[] = [];
    let hasNextPage = true;
    let cursor: string | null | undefined = null;

    while (hasNextPage) {
      const dynamicFieldsPage = await client.getDynamicFields({
        parentId: kioskId,
        cursor,
        limit: 50,
      });

      allFields = allFields.concat(dynamicFieldsPage.data);
      hasNextPage = dynamicFieldsPage.hasNextPage;
      cursor = dynamicFieldsPage.nextCursor;
    }

    console.log(
      "[getUserKioskNFTs] Found",
      allFields.length,
      "total dynamic fields"
    );

    // Filter to only DuckNFT items from the current package
    const duckFields = allFields.filter((field: any) => {
      // Check if this is a DuckNFT from the current package by examining the field metadata
      if (
        field.objectType &&
        field.objectType.includes(`${CONTRACTS.PACKAGE_ID}::duck_nft::DuckNFT`)
      ) {
        return true;
      }
      // Also check if it's a kiosk Item (we'll need to fetch it to check the actual NFT type)
      if (field.name && field.name.type === "0x2::kiosk::Item") {
        return true;
      }
      return false;
    });

    console.log(
      "[getUserKioskNFTs] Filtered to",
      duckFields.length,
      "potential duck fields"
    );

    const ducks = [];

    // Fetch each potential duck field
    for (const field of duckFields) {
      try {
        // If the field metadata already tells us it's a DuckNFT from current package, fetch it directly
        if (
          field.objectType &&
          field.objectType.includes(
            `${CONTRACTS.PACKAGE_ID}::duck_nft::DuckNFT`
          )
        ) {
          console.log(
            "[getUserKioskNFTs] Found duck from field metadata:",
            field.objectId
          );

          const nftObj = await client.getObject({
            id: field.objectId,
            options: { showContent: true },
          });

          if (nftObj.data?.content && "fields" in nftObj.data.content) {
            const nftFields = nftObj.data.content.fields as any;
            const duckId = nftObj.data.objectId;

            // Check if this duck is locked in the kiosk
            const isLocked = await isDuckLocked(client, kioskId, duckId);

            ducks.push({
              id: duckId,
              name: nftFields.name || "Duck Dynasty NFT",
              rarity: parseInt(nftFields.rarity),
              rarityName:
                nftFields.rarity_name ||
                RARITY_NAMES[
                  parseInt(nftFields.rarity) as keyof typeof RARITY_NAMES
                ] ||
                "Unknown",
              imageUrl: nftFields.image_url || "",
              description: nftFields.description || "",
              mintTimestamp: parseInt(nftFields.mint_timestamp || "0"),
              packType: parseInt(nftFields.pack_type || "0"),
              inKiosk: true,
              isLocked,
            });
          }
        }
        // For kiosk Items, we need to extract the NFT ID from the field name and fetch it
        else if (field.name && field.name.type === "0x2::kiosk::Item") {
          const fieldName = field.name;
          if (
            fieldName &&
            typeof fieldName === "object" &&
            "value" in fieldName
          ) {
            const nftId = fieldName.value;

            // Check if this field's objectId contains our package ID (optimization)
            if (
              field.objectType &&
              !field.objectType.includes(CONTRACTS.PACKAGE_ID)
            ) {
              continue; // Skip NFTs from other packages
            }

            try {
              const nftObj = await client.getObject({
                id: nftId as string,
                options: { showContent: true },
              });

              if (nftObj.data?.content && "fields" in nftObj.data.content) {
                const nftType = (nftObj.data.content as any).type || "";

                // Only include if it's from the CURRENT package
                if (
                  nftType.includes(`${CONTRACTS.PACKAGE_ID}::duck_nft::DuckNFT`)
                ) {
                  const nftFields = nftObj.data.content.fields as any;
                  const duckId = nftObj.data.objectId;

                  // Check if this duck is locked in the kiosk
                  const isLocked = await isDuckLocked(client, kioskId, duckId);

                  ducks.push({
                    id: duckId,
                    name: nftFields.name || "Duck Dynasty NFT",
                    rarity: parseInt(nftFields.rarity),
                    rarityName:
                      nftFields.rarity_name ||
                      RARITY_NAMES[
                        parseInt(nftFields.rarity) as keyof typeof RARITY_NAMES
                      ] ||
                      "Unknown",
                    imageUrl: nftFields.image_url || "",
                    description: nftFields.description || "",
                    mintTimestamp: parseInt(nftFields.mint_timestamp || "0"),
                    packType: parseInt(nftFields.pack_type || "0"),
                    inKiosk: true,
                    isLocked,
                  });
                }
              }
            } catch (nftError) {
              console.warn(
                "[getUserKioskNFTs] Error fetching NFT object:",
                nftError
              );
            }
          }
        }
      } catch (fieldError) {
        console.warn("[getUserKioskNFTs] Error processing field:", fieldError);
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
              name:
                duckData.name ||
                `Duck #${(duckData.id?.id || duckData.id || "").slice(0, 6)}`,
              rarity: parseInt(duckData.rarity) || 0,
              rarityName:
                duckData.rarity_name ||
                ["Common", "Queen", "King", "Golden"][
                  parseInt(duckData.rarity) || 0
                ],
              imageUrl: duckData.image_url || "",
              description: duckData.description || "",
              packType: parseInt(duckData.pack_type) || 0,
              mintTimestamp: parseInt(duckData.mint_timestamp) || 0,
              lastHarvest: parseInt(duckFields.last_harvest_time) || 0,
              stakeTime: parseInt(duckFields.stake_time) || 0,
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
 * ANALYTICS QUERIES
 */

export async function getTotalDucksMinted(client: SuiClient): Promise<number> {
  try {
    let totalCount = 0;
    let hasNextPage = true;
    let cursor: any;

    // Paginate through all PackPurchased events
    while (hasNextPage) {
      const response = await client.queryEvents({
        query: {
          MoveEventType: `${CONTRACTS.PACKAGE_ID}::duck_nft::PackPurchased`,
        },
        cursor,
        limit: 50,
      });

      totalCount += response.data.length;
      hasNextPage = response.hasNextPage;
      cursor = response.nextCursor;
    }

    return totalCount;
  } catch (error) {
    console.error("Error fetching total ducks minted:", error);
    return 0;
  }
}

export async function getRarityDistribution(client: SuiClient) {
  try {
    const distribution = {
      common: 0,
      queen: 0,
      king: 0,
      golden: 0,
    };

    let hasNextPage = true;
    let cursor: any;

    // Paginate through all PackPurchased events
    while (hasNextPage) {
      const response = await client.queryEvents({
        query: {
          MoveEventType: `${CONTRACTS.PACKAGE_ID}::duck_nft::PackPurchased`,
        },
        cursor,
        limit: 50,
      });

      response.data.forEach((event) => {
        if (event.parsedJson) {
          const rarity = (event.parsedJson as any).rarity;
          if (rarity === 0) distribution.common++;
          else if (rarity === 1) distribution.queen++;
          else if (rarity === 2) distribution.king++;
          else if (rarity === 3) distribution.golden++;
        }
      });

      hasNextPage = response.hasNextPage;
      cursor = response.nextCursor;
    }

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

export async function canSetReferrer(
  client: SuiClient,
  userAddress: string
): Promise<boolean> {
  try {
    const tx = new Transaction();
    tx.moveCall({
      target: FUNCTIONS.CAN_SET_REFERRER,
      arguments: [
        tx.object(CONTRACTS.REFERRAL_REGISTRY),
        tx.object(CONTRACTS.PACK_SUPPLY),
        tx.pure.address(userAddress),
      ],
    });

    const result = await client.devInspectTransactionBlock({
      sender:
        "0x0000000000000000000000000000000000000000000000000000000000000000",
      transactionBlock: tx,
    });

    if (result.results && result.results[0]?.returnValues) {
      const [canSet] = result.results[0].returnValues;
      // Boolean is returned as a single byte: 1 = true, 0 = false
      return (canSet[0] as any)[0] === 1;
    }
    return false;
  } catch (error) {
    console.error("Error checking if user can set referrer:", error);
    return false;
  }
}

/**
 * SUPPLY CONSTANT QUERIES
 * These replace hardcoded constants in the frontend with contract view functions
 */

/**
 * Get the total number of NFTs minted globally (toward 5555 max)
 */
export async function getTotalMintedFromContract(
  client: SuiClient
): Promise<number> {
  try {
    const tx = new Transaction();
    tx.moveCall({
      target: `${CONTRACTS.PACKAGE_ID}::duck_nft::get_total_minted`,
      arguments: [tx.object(CONTRACTS.PACK_SUPPLY)],
    });

    const result = await client.devInspectTransactionBlock({
      sender:
        "0x0000000000000000000000000000000000000000000000000000000000000000",
      transactionBlock: tx,
    });

    if (result.results && result.results[0]?.returnValues) {
      const [totalMinted] = result.results[0].returnValues;

      // Helper function to decode byte array to number
      const decodeBytesToNumber = (bytes: number[]): number => {
        if (!bytes || bytes.length === 0) return 0;
        let result = 0;
        for (let i = 0; i < bytes.length; i++) {
          result += bytes[i] * Math.pow(2, 8 * i);
        }
        return result;
      };

      return decodeBytesToNumber(totalMinted[0] as any);
    }
    return 0;
  } catch (error) {
    console.error("Error fetching total minted from contract:", error);
    return 0;
  }
}

/**
 * Get the maximum total supply (5555)
 */
export async function getMaxTotalSupply(client: SuiClient): Promise<number> {
  try {
    const tx = new Transaction();
    tx.moveCall({
      target: `${CONTRACTS.PACKAGE_ID}::duck_nft::get_max_total_supply`,
      arguments: [],
    });

    const result = await client.devInspectTransactionBlock({
      sender:
        "0x0000000000000000000000000000000000000000000000000000000000000000",
      transactionBlock: tx,
    });

    if (result.results && result.results[0]?.returnValues) {
      const [maxSupply] = result.results[0].returnValues;

      // Helper function to decode byte array to number
      const decodeBytesToNumber = (bytes: number[]): number => {
        if (!bytes || bytes.length === 0) return 0;
        let result = 0;
        for (let i = 0; i < bytes.length; i++) {
          result += bytes[i] * Math.pow(2, 8 * i);
        }
        return result;
      };

      return decodeBytesToNumber(maxSupply[0] as any);
    }
    return 5555; // Fallback to known constant
  } catch (error) {
    console.error("Error fetching max total supply from contract:", error);
    return 5555; // Fallback to known constant
  }
}

/**
 * Get all supply constants from contract in a single call (most efficient)
 * Returns: (max_total, genesis_batch_total, whitelist_allocation, public_phase_allocation, regular_batch, current_minted)
 */
export interface SupplyConstants {
  maxTotalSupply: number; // 5555
  genesisBatchTotal: number; // 600
  whitelistAllocation: number; // 250
  publicPhaseAllocation: number; // 350
  regularBatchSupply: number; // 300
  currentMinted: number; // Current progress toward 5555
}

export async function getSupplyConstants(
  client: SuiClient
): Promise<SupplyConstants | null> {
  try {
    const tx = new Transaction();
    tx.moveCall({
      target: `${CONTRACTS.PACKAGE_ID}::duck_nft::get_supply_constants`,
      arguments: [tx.object(CONTRACTS.PACK_SUPPLY)],
    });

    const result = await client.devInspectTransactionBlock({
      sender:
        "0x0000000000000000000000000000000000000000000000000000000000000000",
      transactionBlock: tx,
    });

    if (result.results && result.results[0]?.returnValues) {
      const values = result.results[0].returnValues;

      // Helper function to decode byte array to number
      const decodeBytesToNumber = (bytes: number[]): number => {
        if (!bytes || bytes.length === 0) return 0;
        let result = 0;
        for (let i = 0; i < bytes.length; i++) {
          result += bytes[i] * Math.pow(2, 8 * i);
        }
        return result;
      };

      return {
        maxTotalSupply: decodeBytesToNumber(values[0][0] as any),
        genesisBatchTotal: decodeBytesToNumber(values[1][0] as any),
        whitelistAllocation: decodeBytesToNumber(values[2][0] as any),
        publicPhaseAllocation: decodeBytesToNumber(values[3][0] as any),
        regularBatchSupply: decodeBytesToNumber(values[4][0] as any),
        currentMinted: decodeBytesToNumber(values[5][0] as any),
      };
    }
    return null;
  } catch (error) {
    console.error("Error fetching supply constants from contract:", error);
    return null;
  }
}

/**
 * REWARDS PAGE STATISTICS QUERIES
 * These queries support the Rewards page displaying global and per-user stats
 */

/**
 * Global statistics for the Rewards page
 */
export interface GlobalStats {
  commonMinted: number;
  queenMinted: number;
  kingMinted: number;
  goldenMinted: number;
  totalShtBurned: bigint;
  shtBurnedToday: bigint;
  lastBurnResetDay: number;
}

/**
 * Get global statistics from duck_nft contract
 * Returns: (common_minted, queen_minted, king_minted, golden_minted, total_sht_burned, sht_burned_today, last_burn_reset_day)
 */
export async function getGlobalStats(
  client: SuiClient
): Promise<GlobalStats | null> {
  try {
    const tx = new Transaction();
    tx.moveCall({
      target: FUNCTIONS.GET_GLOBAL_STATS,
      arguments: [tx.object(CONTRACTS.GLOBAL_STATS)],
    });

    const result = await client.devInspectTransactionBlock({
      sender:
        "0x0000000000000000000000000000000000000000000000000000000000000000",
      transactionBlock: tx,
    });

    if (result.results && result.results[0]?.returnValues) {
      const values = result.results[0].returnValues;

      // Helper function to decode byte array to number (little-endian)
      const decodeBytesToNumber = (bytes: number[]): number => {
        if (!bytes || bytes.length === 0) return 0;
        let result = 0;
        for (let i = 0; i < bytes.length; i++) {
          result += bytes[i] * Math.pow(2, 8 * i);
        }
        return result;
      };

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
        commonMinted: decodeBytesToNumber(values[0][0] as any),
        queenMinted: decodeBytesToNumber(values[1][0] as any),
        kingMinted: decodeBytesToNumber(values[2][0] as any),
        goldenMinted: decodeBytesToNumber(values[3][0] as any),
        totalShtBurned: decodeBytesToBigInt(values[4][0] as any),
        shtBurnedToday: decodeBytesToBigInt(values[5][0] as any),
        lastBurnResetDay: decodeBytesToNumber(values[6][0] as any),
      };
    }
    return null;
  } catch (error) {
    console.error("Error fetching global stats:", error);
    return null;
  }
}

/**
 * Get rarity distribution from global stats
 * Returns: (common, queen, king, golden) counts
 */
export async function getRarityDistributionFromContract(
  client: SuiClient
): Promise<{
  common: number;
  queen: number;
  king: number;
  golden: number;
} | null> {
  try {
    const tx = new Transaction();
    tx.moveCall({
      target: FUNCTIONS.GET_RARITY_DISTRIBUTION,
      arguments: [tx.object(CONTRACTS.GLOBAL_STATS)],
    });

    const result = await client.devInspectTransactionBlock({
      sender:
        "0x0000000000000000000000000000000000000000000000000000000000000000",
      transactionBlock: tx,
    });

    if (result.results && result.results[0]?.returnValues) {
      const values = result.results[0].returnValues;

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
        common: decodeBytesToNumber(values[0][0] as any),
        queen: decodeBytesToNumber(values[1][0] as any),
        king: decodeBytesToNumber(values[2][0] as any),
        golden: decodeBytesToNumber(values[3][0] as any),
      };
    }
    return null;
  } catch (error) {
    console.error("Error fetching rarity distribution from contract:", error);
    return null;
  }
}

/**
 * Per-user pack purchase statistics
 */
export interface UserPackStats {
  lifetimeShtEarned: bigint;
  totalHarvestAttempts: number;
  successfulHarvests: number;
  totalShtBurned: bigint;
  packsBought: number;
  shtEarnedToday: bigint;
  lastActivityDay: number;
}

/**
 * Check if user has pack stats
 */
export async function hasUserPackStats(
  client: SuiClient,
  userAddress: string
): Promise<boolean> {
  try {
    const tx = new Transaction();
    tx.moveCall({
      target: FUNCTIONS.HAS_USER_PACK_STATS,
      arguments: [
        tx.object(CONTRACTS.USER_STATS_REGISTRY),
        tx.pure.address(userAddress),
      ],
    });

    const result = await client.devInspectTransactionBlock({
      sender:
        "0x0000000000000000000000000000000000000000000000000000000000000000",
      transactionBlock: tx,
    });

    if (result.results && result.results[0]?.returnValues) {
      const [hasStats] = result.results[0].returnValues;
      return (hasStats[0] as any)[0] === 1;
    }
    return false;
  } catch (error) {
    console.error("Error checking user pack stats:", error);
    return false;
  }
}

/**
 * Get user pack purchase statistics
 */
export async function getUserPackStats(
  client: SuiClient,
  userAddress: string
): Promise<UserPackStats | null> {
  try {
    // First check if user has stats
    const hasStats = await hasUserPackStats(client, userAddress);
    if (!hasStats) {
      return null;
    }

    const tx = new Transaction();
    tx.moveCall({
      target: FUNCTIONS.GET_USER_PACK_STATS,
      arguments: [
        tx.object(CONTRACTS.USER_STATS_REGISTRY),
        tx.pure.address(userAddress),
      ],
    });

    const result = await client.devInspectTransactionBlock({
      sender:
        "0x0000000000000000000000000000000000000000000000000000000000000000",
      transactionBlock: tx,
    });

    if (result.results && result.results[0]?.returnValues) {
      const values = result.results[0].returnValues;

      // Helper function to decode byte array to number (little-endian)
      const decodeBytesToNumber = (bytes: number[]): number => {
        if (!bytes || bytes.length === 0) return 0;
        let result = 0;
        for (let i = 0; i < bytes.length; i++) {
          result += bytes[i] * Math.pow(2, 8 * i);
        }
        return result;
      };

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
        lifetimeShtEarned: decodeBytesToBigInt(values[0][0] as any),
        totalHarvestAttempts: decodeBytesToNumber(values[1][0] as any),
        successfulHarvests: decodeBytesToNumber(values[2][0] as any),
        totalShtBurned: decodeBytesToBigInt(values[3][0] as any),
        packsBought: decodeBytesToNumber(values[4][0] as any),
        shtEarnedToday: decodeBytesToBigInt(values[5][0] as any),
        lastActivityDay: decodeBytesToNumber(values[6][0] as any),
      };
    }
    return null;
  } catch (error) {
    console.error("Error fetching user pack stats:", error);
    return null;
  }
}

/**
 * Harvest statistics from nest contract
 */
export interface HarvestStats {
  totalShtHarvested: bigint;
  totalHarvestAttempts: number;
  totalSuccessfulHarvests: number;
  activeDucksStaked: number;
  shtHarvestedToday: bigint;
  lastHarvestResetDay: number;
}

/**
 * Get global harvest statistics from nest contract
 */
export async function getHarvestStats(
  client: SuiClient
): Promise<HarvestStats | null> {
  try {
    const tx = new Transaction();
    tx.moveCall({
      target: FUNCTIONS.GET_HARVEST_STATS,
      arguments: [tx.object(CONTRACTS.HARVEST_STATS)],
    });

    const result = await client.devInspectTransactionBlock({
      sender:
        "0x0000000000000000000000000000000000000000000000000000000000000000",
      transactionBlock: tx,
    });

    if (result.results && result.results[0]?.returnValues) {
      const values = result.results[0].returnValues;

      // Helper function to decode byte array to number (little-endian)
      const decodeBytesToNumber = (bytes: number[]): number => {
        if (!bytes || bytes.length === 0) return 0;
        let result = 0;
        for (let i = 0; i < bytes.length; i++) {
          result += bytes[i] * Math.pow(2, 8 * i);
        }
        return result;
      };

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
        totalShtHarvested: decodeBytesToBigInt(values[0][0] as any),
        totalHarvestAttempts: decodeBytesToNumber(values[1][0] as any),
        totalSuccessfulHarvests: decodeBytesToNumber(values[2][0] as any),
        activeDucksStaked: decodeBytesToNumber(values[3][0] as any),
        shtHarvestedToday: decodeBytesToBigInt(values[4][0] as any),
        lastHarvestResetDay: decodeBytesToNumber(values[5][0] as any),
      };
    }
    return null;
  } catch (error) {
    console.error("Error fetching harvest stats:", error);
    return null;
  }
}

/**
 * Per-user harvest statistics
 */
export interface UserHarvestStats {
  lifetimeShtEarned: bigint;
  totalHarvestAttempts: number;
  successfulHarvests: number;
  currentDucksStaked: number;
  shtEarnedToday: bigint;
  lastActivityDay: number;
}

/**
 * Check if user has harvest stats
 */
export async function hasUserHarvestStats(
  client: SuiClient,
  userAddress: string
): Promise<boolean> {
  try {
    const tx = new Transaction();
    tx.moveCall({
      target: FUNCTIONS.HAS_USER_HARVEST_STATS,
      arguments: [
        tx.object(CONTRACTS.HARVEST_STATS),
        tx.pure.address(userAddress),
      ],
    });

    const result = await client.devInspectTransactionBlock({
      sender:
        "0x0000000000000000000000000000000000000000000000000000000000000000",
      transactionBlock: tx,
    });

    if (result.results && result.results[0]?.returnValues) {
      const [hasStats] = result.results[0].returnValues;
      return (hasStats[0] as any)[0] === 1;
    }
    return false;
  } catch (error) {
    console.error("Error checking user harvest stats:", error);
    return false;
  }
}

/**
 * Get user harvest statistics
 */
export async function getUserHarvestStats(
  client: SuiClient,
  userAddress: string
): Promise<UserHarvestStats | null> {
  try {
    // First check if user has stats
    const hasStats = await hasUserHarvestStats(client, userAddress);
    if (!hasStats) {
      return null;
    }

    const tx = new Transaction();
    tx.moveCall({
      target: FUNCTIONS.GET_USER_HARVEST_STATS,
      arguments: [
        tx.object(CONTRACTS.HARVEST_STATS),
        tx.pure.address(userAddress),
      ],
    });

    const result = await client.devInspectTransactionBlock({
      sender:
        "0x0000000000000000000000000000000000000000000000000000000000000000",
      transactionBlock: tx,
    });

    if (result.results && result.results[0]?.returnValues) {
      const values = result.results[0].returnValues;

      // Helper function to decode byte array to number (little-endian)
      const decodeBytesToNumber = (bytes: number[]): number => {
        if (!bytes || bytes.length === 0) return 0;
        let result = 0;
        for (let i = 0; i < bytes.length; i++) {
          result += bytes[i] * Math.pow(2, 8 * i);
        }
        return result;
      };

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
        lifetimeShtEarned: decodeBytesToBigInt(values[0][0] as any),
        totalHarvestAttempts: decodeBytesToNumber(values[1][0] as any),
        successfulHarvests: decodeBytesToNumber(values[2][0] as any),
        currentDucksStaked: decodeBytesToNumber(values[3][0] as any),
        shtEarnedToday: decodeBytesToBigInt(values[4][0] as any),
        lastActivityDay: decodeBytesToNumber(values[5][0] as any),
      };
    }
    return null;
  } catch (error) {
    console.error("Error fetching user harvest stats:", error);
    return null;
  }
}

/**
 * Leaderboard entry from nest contract
 */
export interface LeaderboardEntry {
  user: string;
  totalHarvested: bigint;
}

/**
 * Get leaderboard entries (top 10)
 */
export async function getLeaderboard(
  client: SuiClient
): Promise<LeaderboardEntry[]> {
  try {
    const tx = new Transaction();
    tx.moveCall({
      target: FUNCTIONS.GET_LEADERBOARD,
      arguments: [tx.object(CONTRACTS.HARVEST_STATS)],
    });

    const result = await client.devInspectTransactionBlock({
      sender:
        "0x0000000000000000000000000000000000000000000000000000000000000000",
      transactionBlock: tx,
    });

    if (result.results && result.results[0]?.returnValues) {
      // The leaderboard is returned as a vector of (address, u64) tuples
      // We need to parse the BCS-encoded vector
      const leaderboardData = result.results[0].returnValues[0][0] as any;

      // Parse the vector of LeaderboardEntry structs
      // For simplicity, we'll read the HarvestStats object directly instead
      const harvestStatsObj = await client.getObject({
        id: CONTRACTS.HARVEST_STATS,
        options: { showContent: true },
      });

      if (
        harvestStatsObj.data?.content &&
        "fields" in harvestStatsObj.data.content
      ) {
        const fields = harvestStatsObj.data.content.fields as any;
        const leaderboardEntries = fields.leaderboard || [];

        return leaderboardEntries.map((entry: any) => {
          const entryFields = entry.fields || entry;
          return {
            user: entryFields.user,
            totalHarvested: BigInt(entryFields.total_harvested || 0),
          };
        });
      }
    }
    return [];
  } catch (error) {
    console.error("Error fetching leaderboard:", error);
    return [];
  }
}

/**
 * Get leaderboard length
 */
export async function getLeaderboardLength(client: SuiClient): Promise<number> {
  try {
    const tx = new Transaction();
    tx.moveCall({
      target: FUNCTIONS.GET_LEADERBOARD_LENGTH,
      arguments: [tx.object(CONTRACTS.HARVEST_STATS)],
    });

    const result = await client.devInspectTransactionBlock({
      sender:
        "0x0000000000000000000000000000000000000000000000000000000000000000",
      transactionBlock: tx,
    });

    if (result.results && result.results[0]?.returnValues) {
      const [length] = result.results[0].returnValues;

      // Helper function to decode byte array to number (little-endian)
      const decodeBytesToNumber = (bytes: number[]): number => {
        if (!bytes || bytes.length === 0) return 0;
        let result = 0;
        for (let i = 0; i < bytes.length; i++) {
          result += bytes[i] * Math.pow(2, 8 * i);
        }
        return result;
      };

      return decodeBytesToNumber(length[0] as any);
    }
    return 0;
  } catch (error) {
    console.error("Error fetching leaderboard length:", error);
    return 0;
  }
}

/**
 * Combined rewards stats for the Rewards page
 */
export interface RewardsPageStats {
  // Global Stats
  globalStats: GlobalStats | null;
  harvestStats: HarvestStats | null;
  rarityDistribution: {
    common: number;
    queen: number;
    king: number;
    golden: number;
  } | null;
  leaderboard: LeaderboardEntry[];

  // User Stats
  userPackStats: UserPackStats | null;
  userHarvestStats: UserHarvestStats | null;
}

/**
 * Fetch all rewards page stats in one call (for efficiency)
 */
export async function getRewardsPageStats(
  client: SuiClient,
  userAddress?: string
): Promise<RewardsPageStats> {
  const results = await Promise.all([
    getGlobalStats(client),
    getHarvestStats(client),
    getRarityDistributionFromContract(client),
    getLeaderboard(client),
    userAddress ? getUserPackStats(client, userAddress) : Promise.resolve(null),
    userAddress
      ? getUserHarvestStats(client, userAddress)
      : Promise.resolve(null),
  ]);

  return {
    globalStats: results[0],
    harvestStats: results[1],
    rarityDistribution: results[2],
    leaderboard: results[3],
    userPackStats: results[4],
    userHarvestStats: results[5],
  };
}

/**
 * COOLDOWN SYSTEM QUERIES (NEW)
 * These queries support the new cooldown-based batch system
 */

/**
 * Cooldown status interface
 */
export interface CooldownStatus {
  inCooldown: boolean;
  timeRemaining: number; // milliseconds until cooldown ends (0 if not in cooldown)
  packsRemaining: number; // current packs available
}

/**
 * Get comprehensive cooldown status
 * Returns: (inCooldown: bool, timeRemaining: u64, packsRemaining: u64)
 */
export async function getCooldownStatus(
  client: SuiClient
): Promise<CooldownStatus | null> {
  try {
    const tx = new Transaction();
    tx.moveCall({
      target: `${CONTRACTS.PACKAGE_ID}::duck_nft::get_cooldown_status`,
      arguments: [
        tx.object(CONTRACTS.PACK_SUPPLY),
        tx.object("0x6"), // Clock object
      ],
    });

    const result = await client.devInspectTransactionBlock({
      sender:
        "0x0000000000000000000000000000000000000000000000000000000000000000",
      transactionBlock: tx,
    });

    if (result.results && result.results[0]?.returnValues) {
      const [inCooldown, timeRemaining, packsRemaining] =
        result.results[0].returnValues;

      // Helper function to decode byte array to number
      const decodeBytesToNumber = (bytes: number[]): number => {
        if (!bytes || bytes.length === 0) return 0;
        let result = 0;
        for (let i = 0; i < bytes.length; i++) {
          result += bytes[i] * Math.pow(2, 8 * i);
        }
        return result;
      };

      return {
        inCooldown: (inCooldown[0] as any)[0] === 1,
        timeRemaining: decodeBytesToNumber(timeRemaining[0] as any),
        packsRemaining: decodeBytesToNumber(packsRemaining[0] as any),
      };
    }
    return null;
  } catch (error) {
    console.error("Error fetching cooldown status:", error);
    return null;
  }
}

/**
 * Simple check if currently in cooldown period
 * Returns: boolean
 */
export async function isInCooldown(client: SuiClient): Promise<boolean> {
  try {
    const tx = new Transaction();
    tx.moveCall({
      target: `${CONTRACTS.PACKAGE_ID}::duck_nft::is_in_cooldown`,
      arguments: [tx.object(CONTRACTS.PACK_SUPPLY)],
    });

    const result = await client.devInspectTransactionBlock({
      sender:
        "0x0000000000000000000000000000000000000000000000000000000000000000",
      transactionBlock: tx,
    });

    if (result.results && result.results[0]?.returnValues) {
      const [inCooldown] = result.results[0].returnValues;
      // Boolean is returned as a single byte: 1 = true, 0 = false
      return (inCooldown[0] as any)[0] === 1;
    }
    return false;
  } catch (error) {
    console.error("Error checking cooldown status:", error);
    return false;
  }
}

/**
 * Get batch display information (for frontend UI during cooldown)
 * Returns: { currentBatch, displayBatch, previousBatchCompleted }
 */
export async function getBatchDisplayInfo(client: SuiClient): Promise<{
  currentBatch: number;
  displayBatch: number;
  previousBatchCompleted: boolean;
} | null> {
  try {
    const tx = new Transaction();
    tx.moveCall({
      target: `${CONTRACTS.PACKAGE_ID}::duck_nft::get_batch_display_info`,
      arguments: [tx.object(CONTRACTS.PACK_SUPPLY)],
    });

    const result = await client.devInspectTransactionBlock({
      sender:
        "0x0000000000000000000000000000000000000000000000000000000000000000",
      transactionBlock: tx,
    });

    if (result.results && result.results[0]?.returnValues) {
      const [currentBatch, displayBatch, previousBatchCompleted] =
        result.results[0].returnValues;

      // Helper function to decode byte array to number
      const decodeBytesToNumber = (bytes: number[]): number => {
        if (!bytes || bytes.length === 0) return 0;
        let result = 0;
        for (let i = 0; i < bytes.length; i++) {
          result += bytes[i] * Math.pow(2, 8 * i);
        }
        return result;
      };

      return {
        currentBatch: decodeBytesToNumber(currentBatch[0] as any),
        displayBatch: decodeBytesToNumber(displayBatch[0] as any),
        previousBatchCompleted: (previousBatchCompleted[0] as any)[0] === 1,
      };
    }
    return null;
  } catch (error) {
    console.error("Error fetching batch display info:", error);
    return null;
  }
}
