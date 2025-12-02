/* eslint-disable @typescript-eslint/no-explicit-any */
import BuyCard from "@/components/game/buy-card";
import { RarityType, usePayNow } from "@/lib/store/pay-now";
import Image from "next/image";
import SuccessMint from "./success-mint";
// import { Transaction } from "@mysten/sui/transactions";
import { useCurrentAccount, useSuiClient } from "@mysten/dapp-kit";

import { useState } from "react";
import { cn } from "@/lib/utils";
import {
  useCooldownStatus,
  useGenesisPackPrices,
  useLaunchEventStatus,
  usePackPrices,
  usePackSupplyStatus,
  usePerTypeSupplyStatus,
  useUserDucks,
  useUserKiosk,
  useUserKioskNFTs,
} from "@/lib/hooks/useContractQuery";
import {
  getUserKiosk,
  getUserSHTCoins,
  getUserSUICoins,
} from "@/lib/contracts/queries";
import {
  createHatchBasicEggTransaction,
  createHatchGenesisBasicEggTransaction,
  createHatchGenesisGoldenEggTransaction,
  createHatchGenesisRareEggTransaction,
  createHatchGoldenEggTransaction,
  createHatchRareEggTransaction,
  createKioskTransaction,
} from "@/lib/contracts/transactions";
import { useTransaction } from "@/lib/hooks/useContract";
import { CONTRACTS } from "@/constants/contracts";
import { useToasterStore } from "@/lib/store/toaster.store";
import Toaster from "@/components/game/toaster";
import useSounds from "@/hooks/useSounds";
import { useIncrementStore } from "@/lib/store/increment-store";

const parseTransactionError = (error: any, cooldownStatus: any): string => {
  const errorStr = error?.message || error?.toString() || "";

  // Check for cooldown error (EInCooldown = error code 16)
  if (
    errorStr.includes("EInCooldown") ||
    (errorStr.includes("error") && errorStr.includes("16"))
  ) {
    const cooldownInfo = cooldownStatus?.timeRemaining
      ? ` Cooldown ends in ${Math.floor(
          cooldownStatus.timeRemaining / (1000 * 60 * 60)
        )}h ${Math.floor(
          (cooldownStatus.timeRemaining % (1000 * 60 * 60)) / (1000 * 60)
        )}m`
      : "";
    return `⏰ Sale is in cooldown period! Please wait for the next batch to start.${cooldownInfo}`;
  }

  // Check for sold out (EPackSoldOut = error code 3)
  if (
    errorStr.includes("EPackSoldOut") ||
    (errorStr.includes("error") && errorStr.includes("3"))
  ) {
    return `😔 All packs sold out! The batch will enter a 24-hour cooldown, then a new batch will start automatically.`;
  }

  // Check for rate limiting errors (NEW)
  if (
    errorStr.includes("EPublicRateLimitExceeded") ||
    (errorStr.includes("error") && errorStr.includes("19"))
  ) {
    return `⚠️ Rate limit exceeded: Maximum 5 packs per transaction during public sale!`;
  }

  if (
    errorStr.includes("EUserCooldownActive") ||
    (errorStr.includes("error") && errorStr.includes("20"))
  ) {
    return `⏰ Please wait 5 seconds between purchases! This prevents spam and ensures fair access for all players.`;
  }

  // Check for insufficient funds
  if (
    errorStr.includes("EInsufficientSHT") ||
    (errorStr.includes("error") && errorStr.includes("1"))
  ) {
    return `Insufficient SHT tokens. You need more SHT to purchase this pack.`;
  }
  if (
    errorStr.includes("EInsufficientSUI") ||
    (errorStr.includes("error") && errorStr.includes("2"))
  ) {
    return `Insufficient SUI. You need more SUI to complete this transaction.`;
  }

  return `Failed to hatch pack: ${error}`;
};

const PayNow = ({ maxLimit, egg_market }: any) => {
  const {
    isShowBuy,
    reset,
    rarity,
    setIsPayNow,
    setIsSuccess,
    setIsShowBuy,
    setAmount,
    setRarity,
    amount,
  } = usePayNow((store) => store);
  const { data: kioskData, refetch: refetchKiosk } = useUserKiosk();
  // const { data: hasKiosk } = useHasUserKiosk();
  const { data: launchStatus } = useLaunchEventStatus();
  const { data: perTypeSupply } = usePerTypeSupplyStatus();

  const client: any = useSuiClient();
  const currentAccount = useCurrentAccount();
  const [newlyMintedDucks, setNewlyMintedDucks] = useState<any[]>([]);
  const { data: genesisPricesData } = useGenesisPackPrices();

  const { execute, isLoading: isHatching } = useTransaction();
  const { data: cooldownStatus } = useCooldownStatus();
  const { data: supplyData } = usePackSupplyStatus();
  const { handleIncrement: increment } = useIncrementStore();

  const { setTextToaster } = useToasterStore((store) => store);

  const { data: pricesData } = usePackPrices();

  const { refetch: refetchDucks } = useUserDucks();
  const { refetch: refetchKioskNFTs } = useUserKioskNFTs();

  const { hover, btnClick } = useSounds();

  const isGenesisBatch = launchStatus?.isActive || false;
  const isWhitelistPhase = launchStatus?.isWhitelistPhase || false;

  const handleHatch = async (packType: RarityType) => {
    if (!currentAccount) {
      // alert("Please connect your wallet");
      return;
    }

    if (isGenesisBatch && !genesisPricesData) {
      setTextToaster({
        status: "Success",
        text: `Loading genesis prices, please wait a moment...`,
      });
      return;
    }

    if (cooldownStatus?.inCooldown) {
      const hours = Math.floor(cooldownStatus.timeRemaining / (1000 * 60 * 60));
      const minutes = Math.floor(
        (cooldownStatus.timeRemaining % (1000 * 60 * 60)) / (1000 * 60)
      );

      setTextToaster({
        status: "Success",
        text: `Cannot purchase during cooldown! Next batch starts in: ${hours}h ${minutes}m`,
      });
      return;
    }

    const cooldownEnded =
      !cooldownStatus?.inCooldown && cooldownStatus?.timeRemaining === 0;
    if (supplyData && supplyData.remainingPacks === 0 && !cooldownEnded) {
      alert("😔 All packs sold out! Waiting for cooldown to start...");
      return;
    }

    // Validate per-type supply limits
    if (perTypeSupply) {
      let availableForType = 0;
      let packTypeName = "";

      if (packType === "basic") {
        availableForType =
          perTypeSupply.maxBasicPerBatch === 0
            ? Infinity
            : perTypeSupply.basicRemaining;
        packTypeName = "Basic";
      } else if (packType === "rare") {
        availableForType =
          perTypeSupply.maxRarePerBatch === 0
            ? Infinity
            : perTypeSupply.rareRemaining;
        packTypeName = "Rare";
      } else {
        availableForType =
          perTypeSupply.maxGoldenPerBatch === 0
            ? Infinity
            : perTypeSupply.goldenRemaining;
        packTypeName = "Golden";
      }

      if (availableForType === 0) {
        setTextToaster({
          status: "Error",
          text: `${packTypeName} packs are sold out for this batch.`,
        });
        return;
      }

      if (amount > availableForType) {
        setTextToaster({
          status: "Error",
          text: `Cannot mint ${amount} ${packTypeName} pack(s). Only ${availableForType} remaining for this pack type.`,
        });
        return;
      }
    }

    setRarity(packType);

    try {
      const suiCoins = await getUserSUICoins(client, currentAccount.address);

      let shtCoins: any[] = [];
      let totalShtBalance = BigInt(0);

      if (!isGenesisBatch) {
        shtCoins = await getUserSHTCoins(client, currentAccount.address);
        console.log("SHT coins:", shtCoins);

        if (shtCoins.length === 0) {
          setTextToaster({
            status: "Error",
            text: `No SHT tokens found. Please get SHT tokens from the admin first.`,
          });
          return;
        }

        totalShtBalance = shtCoins.reduce(
          (sum, coin) => sum + BigInt(coin.balance),
          BigInt(0)
        );
        console.log("Total SHT balance:", totalShtBalance.toString());
      }

      console.log("SUI coins:", suiCoins);

      if (suiCoins.length === 0) {
        setTextToaster({
          status: "Error",
          text: `No SUI found. Please get SUI from the testnet faucet: https://faucet.testnet.sui.io`,
        });
        return;
      }

      // Check total balances
      const totalSuiBalance = suiCoins.reduce(
        (sum, coin) => sum + BigInt(coin.balance),
        BigInt(0)
      );
      console.log("Total SUI balance:", totalSuiBalance.toString());

      // Determine actual SUI cost based on phase
      let packSuiCostPerUnit: bigint;
      if (isGenesisBatch && genesisPricesData) {
        // Genesis batch pricing
        if (isWhitelistPhase) {
          if (packType === "basic") {
            packSuiCostPerUnit = genesisPricesData.whitelistBasicSuiCost;
          } else if (packType === "rare") {
            packSuiCostPerUnit = genesisPricesData.whitelistRareSuiCost;
          } else {
            packSuiCostPerUnit = genesisPricesData.whitelistGoldenSuiCost;
          }
        } else {
          // Public phase
          if (packType === "basic") {
            packSuiCostPerUnit = genesisPricesData.publicBasicSuiCost;
          } else if (packType === "rare") {
            packSuiCostPerUnit = genesisPricesData.publicRareSuiCost;
          } else {
            packSuiCostPerUnit = genesisPricesData.publicGoldenSuiCost;
          }
        }
      } else {
        // Regular game pricing
        if (packType === "basic") {
          packSuiCostPerUnit =
            pricesData?.basicSuiCost || BigInt(3_000_000_000);
        } else if (packType === "rare") {
          packSuiCostPerUnit = pricesData?.rareSuiCost || BigInt(8_000_000_000);
        } else {
          packSuiCostPerUnit =
            pricesData?.goldenSuiCost || BigInt(15_000_000_000);
        }
      }

      // Minimum SUI needed: (pack cost × quantity) + gas (estimate 0.1 SUI for gas)
      const totalPackCost = packSuiCostPerUnit * BigInt(amount);
      const minSuiNeeded = totalPackCost + BigInt(100_000_000); // pack cost + 0.1 SUI gas

      if (totalSuiBalance < minSuiNeeded) {
        setTextToaster({
          status: "Error",
          text: `Insufficient SUI. You need at least ${
            Number(minSuiNeeded) / 1e9
          } SUI (including gas). Get more from: https://faucet.testnet.sui.io`,
        });
        return;
      }

      // Use the first available coin objects
      const shtCoinId =
        !isGenesisBatch && shtCoins.length > 0 ? shtCoins[0].coinObjectId : "";
      const suiCoinId = suiCoins[0].coinObjectId;

      // Get dynamic SUI cost - use genesis prices during genesis batch
      let suiCostAmount: bigint;
      if (isGenesisBatch && genesisPricesData) {
        // Use genesis prices based on whitelist phase
        if (isWhitelistPhase) {
          if (packType === "basic") {
            suiCostAmount = genesisPricesData.whitelistBasicSuiCost;
          } else if (packType === "rare") {
            suiCostAmount = genesisPricesData.whitelistRareSuiCost;
          } else {
            suiCostAmount = genesisPricesData.whitelistGoldenSuiCost;
          }
        } else {
          // Public phase of genesis
          if (packType === "basic") {
            suiCostAmount = genesisPricesData.publicBasicSuiCost;
          } else if (packType === "rare") {
            suiCostAmount = genesisPricesData.publicRareSuiCost;
          } else {
            suiCostAmount = genesisPricesData.publicGoldenSuiCost;
          }
        }
      } else {
        // Regular game prices
        if (packType === "basic") {
          suiCostAmount = pricesData?.basicSuiCost || BigInt(3_000_000_000);
        } else if (packType === "rare") {
          suiCostAmount = pricesData?.rareSuiCost || BigInt(8_000_000_000);
        } else {
          suiCostAmount = pricesData?.goldenSuiCost || BigInt(15_000_000_000);
        }
      }

      // Check if user needs to create kiosk first
      if (!kioskData) {
        // Step 1: Create kiosk first
        console.log("User does not have a kiosk, creating one first...");
        const kioskTx = createKioskTransaction(currentAccount.address);

        try {
          await execute(kioskTx, {
            onSuccess: async () => {
              console.log(
                "Kiosk created successfully! Waiting for data to propagate..."
              );
              // Wait a bit for the blockchain state to update
              await new Promise((resolve) => setTimeout(resolve, 2000));
              // Refetch kiosk data
              await refetchKiosk();
            },
            onError: (error) => {
              alert(`Failed to create kiosk: ${error}`);
              return;
            },
          });
        } catch (error) {
          console.error("Error creating kiosk:", error);
          alert("Failed to create kiosk. Please try again.");
          return;
        }

        // After kiosk is created, fetch the kiosk data directly (allowing any kiosk, even empty ones)
        const updatedKioskData = await getUserKiosk(
          client,
          currentAccount.address,
          true
        );
        if (!updatedKioskData) {
          alert(
            "Kiosk created but could not retrieve kiosk data. Please try hatching again."
          );
          return;
        }

        console.log("Kiosk data:", updatedKioskData);

        // Now proceed with hatching using the newly created kiosk
        let tx;
        if (isGenesisBatch) {
          // Genesis batch: SUI-only, no SHT required
          if (packType === "basic") {
            tx = createHatchGenesisBasicEggTransaction(
              updatedKioskData.kioskId,
              updatedKioskData.capId,
              suiCostAmount,
              amount
            );
          } else if (packType === "rare") {
            tx = createHatchGenesisRareEggTransaction(
              updatedKioskData.kioskId,
              updatedKioskData.capId,
              suiCostAmount,
              amount
            );
          } else {
            tx = createHatchGenesisGoldenEggTransaction(
              updatedKioskData.kioskId,
              updatedKioskData.capId,
              suiCostAmount,
              amount
            );
          }
        } else {
          // Regular game: SHT + SUI required
          if (packType === "basic") {
            tx = createHatchBasicEggTransaction(
              updatedKioskData.kioskId,
              updatedKioskData.capId,
              shtCoinId,
              suiCoinId,
              suiCostAmount,
              amount
            );
          } else if (packType === "rare") {
            tx = createHatchRareEggTransaction(
              updatedKioskData.kioskId,
              updatedKioskData.capId,
              shtCoinId,
              suiCoinId,
              suiCostAmount,
              amount
            );
          } else {
            tx = createHatchGoldenEggTransaction(
              updatedKioskData.kioskId,
              updatedKioskData.capId,
              shtCoinId,
              suiCoinId,
              suiCostAmount,
              amount
            );
          }
        }

        await execute(tx, {
          onSuccess: async (response) => {
            // refetchSupply();
            setTextToaster({
              status: "Success",
              text: `Successfully hatched ${amount} ${packType} pack(s)!`,
            });
            fetchDucks(response);
            setIsPayNow(true);
            // Immediately refresh duck data so new ducks appear right away
            await Promise.all([refetchDucks(), refetchKioskNFTs()]);
            // setAmount(1);
          },
          onError: (error) => {
            setTextToaster({
              status: "Error",
              text: `${parseTransactionError(error, cooldownStatus)}`,
            });
          },
        });
      } else {
        // User has a kiosk - use existing kiosk
        let tx;
        if (isGenesisBatch) {
          // Genesis batch: SUI-only, no SHT required
          if (packType === "basic") {
            tx = createHatchGenesisBasicEggTransaction(
              kioskData.kioskId,
              kioskData.capId,
              suiCostAmount,
              amount
            );
          } else if (packType === "rare") {
            tx = createHatchGenesisRareEggTransaction(
              kioskData.kioskId,
              kioskData.capId,
              suiCostAmount,
              amount
            );
          } else {
            tx = createHatchGenesisGoldenEggTransaction(
              kioskData.kioskId,
              kioskData.capId,
              suiCostAmount,
              amount
            );
          }
        } else {
          // Regular game: SHT + SUI required
          if (packType === "basic") {
            tx = createHatchBasicEggTransaction(
              kioskData.kioskId,
              kioskData.capId,
              shtCoinId,
              suiCoinId,
              suiCostAmount,
              amount
            );
          } else if (packType === "rare") {
            tx = createHatchRareEggTransaction(
              kioskData.kioskId,
              kioskData.capId,
              shtCoinId,
              suiCoinId,
              suiCostAmount,
              amount
            );
          } else {
            tx = createHatchGoldenEggTransaction(
              kioskData.kioskId,
              kioskData.capId,
              shtCoinId,
              suiCoinId,
              suiCostAmount,
              amount
            );
          }
        }

        await execute(tx, {
          onSuccess: async (response) => {
            setTextToaster({
              status: "Success",
              text: `Successfully hatched ${amount} ${packType} pack(s)!`,
            });
            fetchDucks(response);
            setIsPayNow(true);
            // Immediately refresh duck data so new ducks appear right away
            await Promise.all([refetchDucks(), refetchKioskNFTs()]);
            // setQuantity(1);
          },
          onError: (error) => {
            setTextToaster({
              status: "Error",
              text: `${parseTransactionError(error, cooldownStatus)}`,
            });
          },
        });
      }
    } catch (error) {
      console.error("Error hatching:", error);
      setTextToaster({
        status: "Error",
        text: `Error preparing transaction. Please try again.`,
      });
    }
  };

  const fetchDucks = async (txResponse: any) => {
    if (!currentAccount?.address) {
      return;
    }

    try {
      const objectChanges = txResponse?.objectChanges || [];

      const duckNftType = `${CONTRACTS.PACKAGE_ID}::duck_nft::DuckNFT`;
      const newlyCreatedDucks = objectChanges.filter(
        (change: any) =>
          change.type === "created" && change.objectType === duckNftType
      );

      if (newlyCreatedDucks.length === 0) {
        return;
      }

      const newDucksWithDetails = await Promise.all(
        newlyCreatedDucks.map(async (change: any) => {
          try {
            const objectId = change.objectId;
            const objectData = await client.getObject({
              id: objectId,
              options: {
                showContent: true,
              },
            });

            return {
              data: objectData.data,
            };
          } catch (error) {
            console.error("[fetchDucks] Error fetching duck details:", error);
            return null;
          }
        })
      );

      const validNewDucks = newDucksWithDetails.filter((duck) => duck !== null);

      if (validNewDucks.length > 0) {
        setNewlyMintedDucks(validNewDucks);
      }
    } catch (error) {
      console.error("[fetchDucks] Error fetching ducks:", error);
    }
  };

  const handleIncrement = (tiers: string) => {
    if (!isShowBuy) return;

    if (rarity && tiers === rarity) {
      const limit = maxLimit;

      if (amount >= limit) return;

      setAmount(amount + 1);
      increment(tiers);
    }
  };

  return (
    <>
      <Toaster />
      <SuccessMint newlyMintedDucks={newlyMintedDucks} />
      {isShowBuy && rarity !== null && (
        <>
          <button
            onMouseEnter={hover}
            onMouseDown={btnClick}
            disabled={isHatching}
            onClick={() => {
              reset();
            }}
          >
            <Image
              src={"/assets/game/egg-market/cancel.png"}
              alt={"cancel"}
              height={86}
              width={153}
              className={cn(
                "z-[99] absolute bottom-[8rem] left-0 hover:opacity-50 ease-out duration-200 max-w-[100px] md:max-w-[153px] w-full",
                `${
                  isHatching
                    ? "opacity-50 cursor-not-allowed"
                    : "opacity-100 cursor-pointer"
                }`
              )}
            />
          </button>
          <button
            onMouseEnter={hover}
            onMouseDown={btnClick}
            disabled={isHatching}
            onClick={() => {
              // reset();
              // setIsShowBuy(!isShowBuy);
              setIsSuccess(false);
              handleHatch(rarity);
              // setIsPayNow(!isPayNow);
            }}
          >
            <Image
              src={"/assets/game/egg-market/pay-now.png"}
              alt={"pay now"}
              height={86}
              width={175}
              className={cn(
                "z-[99] absolute bottom-[8rem] right-0 hover:opacity-50 ease-out duration-200 max-w-[110px] md:max-w-[175px]",
                `${
                  isHatching
                    ? "opacity-50 cursor-not-allowed"
                    : "opacity-100 cursor-pointer"
                }`
              )}
            />
          </button>
        </>
      )}

      <div className="absolute bottom-[0rem] pb-[13rem] flex flex-row justify-center items-center z-[98] w-full">
        {egg_market.map((data: any, index: any) => {
          // const isVisible = isTierVisible(data.tiers as RarityType);

          const isVisible = rarity == null || rarity === data.tiers;

          // Basic sold out?

          return (
            <BuyCard
              key={index}
              image={data?.btnImage}
              rarity_tiers={data?.tiers}
              height={79}
              width={198}
              maxLimit={amount >= maxLimit}
              disabled={
                !isShowBuy ||
                !isVisible ||
                amount > maxLimit ||
                (perTypeSupply?.basicRemaining === 0 &&
                  data?.tiers === "basic") ||
                (perTypeSupply?.rareRemaining === 0 &&
                  data?.tiers === "rare") ||
                (perTypeSupply?.goldenRemaining === 0 &&
                  data?.tiers === "golden")
              }
              handleIncrement={() => {
                if (isVisible) {
                  setRarity(data.tiers as RarityType);
                  setIsShowBuy(true);
                }
                if (isShowBuy) {
                  handleIncrement(data.tiers);
                }
              }}
            />
          );
        })}
      </div>
    </>
  );
};

export default PayNow;
