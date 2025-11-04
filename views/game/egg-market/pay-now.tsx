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
  useHasUserKiosk,
  usePackPrices,
  useUserKiosk,
  // usePackSupplyStatus,
  // useSHTBalance,
  // useSUIBalance,
} from "@/lib/hooks/useContractQuery";
import {
  getUserKiosk,
  getUserKioskNFTs,
  getUserSHTCoins,
  getUserSUICoins,
} from "@/lib/contracts/queries";
import {
  createHatchBasicEggTransaction,
  createHatchGoldenEggTransaction,
  createHatchRareEggTransaction,
  createKioskTransaction,
} from "@/lib/contracts/transactions";
import { useTransaction } from "@/lib/hooks/useContract";
import { CONTRACTS } from "@/constants/contracts";

const PayNow = () => {
  const {
    isShowBuy,
    reset,
    rarity,
    setIsPayNow,
    // isPayNow,
    setIsSuccess,
    setRarity,
    setAmount,
    amount,
  } = usePayNow((store: any) => store);
  const { data: kioskData, refetch: refetchKiosk } = useUserKiosk();
  const { data: hasKiosk } = useHasUserKiosk();

  const suiClient: any = useSuiClient();
  const currentAccount = useCurrentAccount();
  const [newlyMintedDucks, setNewlyMintedDucks] = useState<any[]>([]);

  const {
    execute,
    isLoading: isHatching,
    // error: txError,
    // success,
  } = useTransaction();

  // const { data: supplyData, refetch: refetchSupply } = usePackSupplyStatus();
  const { data: pricesData } = usePackPrices();
  // const { data: shtBalance } = useSHTBalance();
  // const { data: suiBalance } = useSUIBalance();

  const handleHatch = async (packType: RarityType) => {
    if (!currentAccount) {
      alert("Please connect your wallet");
      return;
    }

    setRarity(packType);

    try {
      // Get user's coin objects
      const shtCoins = await getUserSHTCoins(suiClient, currentAccount.address);
      const suiCoins = await getUserSUICoins(suiClient, currentAccount.address);

      console.log("SHT coins:", shtCoins);
      console.log("SUI coins:", suiCoins);

      if (shtCoins.length === 0) {
        alert(
          "No SHT tokens found. Please get SHT tokens from the admin first."
        );

        return;
      }

      if (suiCoins.length === 0) {
        alert(
          "No SUI found. Please get SUI from the testnet faucet: https://faucet.testnet.sui.io"
        );

        return;
      }

      // Check total balances
      const totalShtBalance = shtCoins.reduce(
        (sum, coin) => sum + BigInt(coin.balance),
        BigInt(0)
      );
      const totalSuiBalance = suiCoins.reduce(
        (sum, coin) => sum + BigInt(coin.balance),
        BigInt(0)
      );

      console.log("Total SHT balance:", totalShtBalance.toString());
      console.log("Total SUI balance:", totalSuiBalance.toString());

      // Minimum SUI needed: pack cost + gas (estimate 0.1 SUI for gas)
      const packSuiCost =
        packType === "basic"
          ? 10_000_000
          : packType === "rare"
          ? 1_000_000_000
          : 15_000_000_000;
      const minSuiNeeded = BigInt(packSuiCost) + BigInt(100_000_000); // pack cost + 0.1 SUI gas

      if (totalSuiBalance < minSuiNeeded) {
        alert(
          `Insufficient SUI. You need at least ${
            Number(minSuiNeeded) / 1e9
          } SUI (including gas). Get more from: https://faucet.testnet.sui.io`
        );

        return;
      }

      // Use the first available coin objects
      const shtCoinId = shtCoins[0].coinObjectId;
      const suiCoinId = suiCoins[0].coinObjectId;

      // Get dynamic SUI cost from pricesData
      let suiCostAmount: bigint;
      if (packType === "basic") {
        suiCostAmount = pricesData?.basicSuiCost || BigInt(3_000_000_000);
      } else if (packType === "rare") {
        suiCostAmount = pricesData?.rareSuiCost || BigInt(8_000_000_000);
      } else {
        suiCostAmount = pricesData?.goldenSuiCost || BigInt(15_000_000_000);
      }

      // Check if user needs to create kiosk first
      if (!hasKiosk || !kioskData) {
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

        // After kiosk is created, refetch the data to get the kiosk IDs
        const updatedKioskData = await refetchKiosk();
        if (!updatedKioskData || !updatedKioskData.data) {
          alert(
            "Kiosk created but could not retrieve kiosk data. Please try hatching again."
          );

          return;
        }

        console.log("Kiosk data:", updatedKioskData.data);

        // Now proceed with hatching using the newly created kiosk
        let tx;
        if (packType === "basic") {
          tx = createHatchBasicEggTransaction(
            updatedKioskData.data.kioskId,
            updatedKioskData.data.capId,
            shtCoinId,
            suiCoinId,
            suiCostAmount,
            amount
          );
        } else if (packType === "rare") {
          tx = createHatchRareEggTransaction(
            updatedKioskData.data.kioskId,
            updatedKioskData.data.capId,
            shtCoinId,
            suiCoinId,
            suiCostAmount,
            amount
          );
        } else {
          tx = createHatchGoldenEggTransaction(
            updatedKioskData.data.kioskId,
            updatedKioskData.data.capId,
            shtCoinId,
            suiCoinId,
            suiCostAmount,
            amount
          );
        }

        await execute(tx, {
          onSuccess: () => {
            setIsPayNow(true);
            setTimeout(() => {
              fetchDucks();
            }, 300);
            setAmount(1);
          },
          onError: (error) => {
            alert(`Failed to hatch pack: ${error}`);
          },
        });
      } else {
        // User has a kiosk - use existing kiosk
        let tx;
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

        await execute(tx, {
          onSuccess: () => {
            setIsPayNow(true);
            setTimeout(() => {
              fetchDucks();
            }, 300);
            // refetchSupply();
            setAmount(1);
          },
          onError: (error) => {
            alert(`Failed to hatch pack: ${error}`);
          },
        });
      }
    } catch (error) {
      console.error("Error hatching:", error);
      alert("Error preparing transaction. Please try again.");
    }
  };

  const fetchDucks = async () => {
    console.log(
      "[fetchDucks] START - currentAccount:",
      currentAccount?.address
    );
    if (!currentAccount?.address) {
      console.log("[fetchDucks] No current account, returning early");
      return;
    }

    try {
      // All ducks are minted directly into kiosks, so we only fetch from kiosks
      console.log(
        "[fetchDucks] Fetching ducks for address:",
        currentAccount!.address
      );
      console.log("[fetchDucks] Looking for contract:", CONTRACTS.PACKAGE_ID);

      // Fetch ducks from user's kiosk
      let kioskDucks: any[] = [];
      console.log("[fetchDucks] Calling getUserKiosk...");
      const kioskData = await getUserKiosk(suiClient, currentAccount!.address);
      console.log("[fetchDucks] getUserKiosk returned:", kioskData);

      if (kioskData) {
        console.log(
          "[fetchDucks] Calling getUserKioskNFTs for kiosk:",
          kioskData.kioskId
        );
        kioskDucks = await getUserKioskNFTs(suiClient, kioskData.kioskId);
        console.log(
          "[fetchDucks] Found ducks in kiosk:",
          kioskDucks.length,
          "ducks:",
          kioskDucks
        );
      } else {
        console.log("[fetchDucks] User has no kiosk yet (no ducks minted)");
      }

      // Convert kiosk ducks to expected format
      console.log(
        "[fetchDucks] Converting",
        kioskDucks.length,
        "ducks to expected format"
      );
      const currentDucks = kioskDucks.map((duck) => ({
        data: {
          objectId: duck.id,
          content: {
            dataType: "moveObject" as const,
            type: `${CONTRACTS.PACKAGE_ID}::duck_nft::DuckNFT`,
            hasPublicTransfer: false,
            fields: {
              name: duck.name,
              rarity: duck.rarity,
              image_url: duck.imageUrl,
              description: duck.description,
              mint_timestamp: duck.mintTimestamp,
              pack_type: duck.packType,
            },
          },
        },
      }));

      console.log(
        "[fetchDucks] Total converted ducks:",
        currentDucks.length,
        "ducks:",
        currentDucks
      );

      // Get previously seen duck IDs from localStorage
      const storageKey = `seenDuckIds_${currentAccount!.address}`;
      const previousDuckIds = JSON.parse(
        localStorage.getItem(storageKey) || "[]"
      );
      const currentDuckIds = currentDucks
        .map((duck) => duck.data?.objectId)
        .filter(Boolean);

      // Find newly minted ducks (IDs that weren't in the previous list)
      const newDuckIds = currentDuckIds.filter(
        (id) => !previousDuckIds.includes(id)
      );

      if (newDuckIds.length > 0) {
        console.log("🎉 Found new ducks:", newDuckIds);
        const newDucks = currentDucks.filter((duck) =>
          newDuckIds.includes(duck.data?.objectId)
        );
        setNewlyMintedDucks(newDucks);
      }

      // Update localStorage with current duck IDs
      localStorage.setItem(storageKey, JSON.stringify(currentDuckIds));

      console.log(
        "[fetchDucks] Setting ownedDucks to:",
        currentDucks.length,
        "ducks"
      );
      // setOwnedDucks(currentDucks);
      console.log("[fetchDucks] COMPLETE");
    } catch (error) {
      console.error("[fetchDucks] Error fetching ducks:", error);
      // setOwnedDucks([]);
    }
  };

  return (
    <>
      <SuccessMint newlyMintedDucks={newlyMintedDucks} />
      {isShowBuy && rarity !== null && (
        <>
          <button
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
                "z-[99] absolute bottom-[8rem] left-0 hover:opacity-50 ease-out duration-200",
                `${
                  isHatching
                    ? "opacity-50 cursor-not-allowed"
                    : "opacity-100 cursor-pointer"
                }`
              )}
            />
          </button>
          <button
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
                "z-[99] absolute bottom-[8rem] right-0 hover:opacity-50 ease-out duration-200",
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

      <div className="absolute bottom-[0rem] pb-[8rem] flex flex-row justify-center items-center z-[98] w-full">
        <BuyCard
          image={"/assets/game/egg-market/buy-basic.png"}
          rarity_tiers={"basic"}
          height={79}
          width={198}
        />

        <BuyCard
          image={"/assets/game/egg-market/buy-rare.png"}
          rarity_tiers={"rare"}
          height={79}
          width={198}
        />

        <BuyCard
          image={"/assets/game/egg-market/buy-golden.png"}
          rarity_tiers={"golden"}
          height={79}
          width={221}
        />
      </div>
    </>
  );
};

export default PayNow;
