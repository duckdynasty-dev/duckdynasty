/* eslint-disable @next/next/no-img-element */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import Image from "next/image";
import { useState } from "react";
import { useSuiClient, useCurrentAccount } from "@mysten/dapp-kit";
import { useTransaction } from "@/lib/hooks/useContract";
import {
  useUserNests,
  useUserDucks,
  useUserKioskNFTs,
  useUserKiosk,
} from "@/lib/hooks/useContractQuery";
import { getUserSHTCoins } from "@/lib/contracts/queries";
import {
  createNestTransaction,
  stakeNestTransaction,
  unstakeNestTransaction,
  harvestNestTransaction,
  upgradeNestTransaction,
} from "@/lib/contracts/transactions";
import { NestCard } from "@/components/game/the-nest/nest-card";
import { cn } from "@/lib/utils";
import { jersey } from "@/public/fonts";
import { useUpgradeNest } from "@/lib/store/upgrade-nest-store";
import Toaster from "@/components/game/toaster";
import { useToasterStore } from "@/lib/store/toaster.store";

// Duck stats by rarity
const DUCK_STATS = {
  0: { baseLuck: 40, multiplier: 1, reward: 100 }, // Common
  1: { baseLuck: 50, multiplier: 3, reward: 300 }, // Queen
  2: { baseLuck: 60, multiplier: 5, reward: 500 }, // King
  3: { baseLuck: 85, multiplier: 7, reward: 700 }, // Golden
};

const NEST_BONUSES = [0, 5, 10, 15]; // Level 1-4 bonuses
const UPGRADE_COSTS = { 2: 20000, 3: 30000, 4: 50000 };
// const HARVEST_INTERVAL = 14400000; // 4 hours in ms

interface NestData {
  id: string;
  nestIndex: number;
  level: number;
  hasDuck: boolean;
  pendingHarvest?: {
    committedAtEpoch: number;
    committedAtTime: number;
    cyclesToHarvest: number;
  };
  duck?: {
    id: string;
    name: string;
    rarity: number;
    rarityName: string;
    imageUrl?: string;
    description?: string;
    luck: number;
    multiplier: number;
    timeUntilHarvest: string;
    canHarvest: boolean;
    lastHarvest: number;
    stakeTime?: number;
  };
}

const GetNest = () => {
  const currentAccount = useCurrentAccount();
  const client: any = useSuiClient();
  const { execute, isLoading } = useTransaction();
  const {
    data: nestsData,
    refetch: refetchNests,
    isLoading: nestsLoading,
  } = useUserNests();
  const { data: walletDucks, refetch: refetchDucks } = useUserDucks();

  // IMPORTANT: Also fetch ducks from kiosk (where most ducks are stored)
  const { data: kioskDucks } = useUserKioskNFTs();
  const { data: userKiosk } = useUserKiosk();
  const { setUpgradeNest } = useUpgradeNest((store) => store);

  // Combine wallet ducks and kiosk ducks
  const ducksData = [...(walletDucks || []), ...(kioskDucks || [])];
  const { setTextToaster } = useToasterStore((store) => store);

  // Upgrade Nest

  const [showDuckModal, setShowDuckModal] = useState(false);
  const [selectedNestForStaking, setSelectedNestForStaking] = useState<{
    id: string;
    index: number;
  } | null>(null);

  const openStakeModal = (nestId: string, nestIndex: number) => {
    setSelectedNestForStaking({ id: nestId, index: nestIndex });
    setShowDuckModal(true);
  };

  const handleUnstake = async (nestId: string) => {
    if (
      !confirm(
        "Unstake this duck? Any accumulated harvest cycles will be claimed automatically."
      )
    )
      return;

    console.log("[Nest] handleUnstake - userKiosk:", userKiosk);

    // Note: getUserKiosk returns { kioskId, capId }, not kioskCapId
    if (!userKiosk?.kioskId || !userKiosk?.capId) {
      console.error("[Nest] Kiosk not found. userKiosk data:", userKiosk);

      if (
        confirm(
          "You need a kiosk to unstake ducks (they will be returned to your kiosk). Would you like to create a kiosk now?"
        )
      ) {
        try {
          const { createKioskTransaction } = await import(
            "@/lib/contracts/transactions"
          );
          const tx = createKioskTransaction(currentAccount?.address || "");
          await execute(tx, {
            onSuccess: () => {
              alert(
                "Kiosk created successfully! Please try unstaking again in a few seconds."
              );
            },
            onError: (error) => {
              alert(`Failed to create kiosk: ${error}`);
            },
          });
        } catch (error) {
          console.error("Error creating kiosk:", error);
          alert("Error creating kiosk");
        }
      }
      return;
    }

    try {
      console.log("[Nest] Creating unstake transaction with:", {
        nestId,
        kioskId: userKiosk.kioskId,
        kioskCapId: userKiosk.capId,
      });

      const tx = unstakeNestTransaction(
        nestId,
        userKiosk.kioskId,
        userKiosk.capId
      );
      await execute(tx, {
        onSuccess: () => {
          alert(
            "Duck unstaked successfully! Duck returned to your kiosk. Any available harvest rewards have been claimed."
          );
          refetchNests();
          refetchDucks();
        },
        onError: (error) => {
          console.error("[Nest] Unstake transaction failed:", error);
          alert(`Failed to unstake duck: ${error}`);
        },
      });
    } catch (error) {
      console.error("Error preparing unstake transaction:", error);
      alert("Error preparing transaction");
    }
  };

  const handleHarvest = async (nestId: string) => {
    try {
      const tx = harvestNestTransaction(nestId);
      await execute(tx, {
        onSuccess: () => {
          alert("Harvest successful! SHT rewards claimed.");
          refetchNests();
        },
        onError: (error) => {
          alert(`Harvest failed: ${error}`);
        },
      });
    } catch (error) {
      console.error("Error harvesting:", error);
      alert("Error preparing transaction");
    }
  };

  // Process nest data into UI format
  const processedNests: (NestData | null)[] = Array(5).fill(null);

  if (nestsData && nestsData.length > 0) {
    nestsData.forEach((nest, idx) => {
      if (nest && nest.slots && nest.slots.length > 0) {
        // For now, we'll just display the first slot's data
        // In the actual contract, each nest can have multiple slots
        const slot = nest.slots[0];
        processedNests[idx] = {
          id: nest.id,
          nestIndex: idx,
          level: slot.level || 1,
          hasDuck: !!slot.duck,
          pendingHarvest: nest.pendingHarvest,
          duck: slot.duck
            ? {
                id: slot.duck.id,
                name: slot.duck.name || `Duck #${slot.duck.id.slice(0, 6)}`,
                rarity: slot.duck.rarity,
                rarityName:
                  slot.duck.rarityName ||
                  ["Common", "Queen", "King", "Golden"][slot.duck.rarity] ||
                  "Unknown",
                imageUrl: slot.duck.imageUrl || "",
                description: slot.duck.description || "",
                luck:
                  DUCK_STATS[slot.duck.rarity as keyof typeof DUCK_STATS]
                    ?.baseLuck + NEST_BONUSES[slot.level - 1] || 0,
                multiplier:
                  DUCK_STATS[slot.duck.rarity as keyof typeof DUCK_STATS]
                    ?.multiplier || 1,
                timeUntilHarvest: "",
                canHarvest: false,
                lastHarvest: slot.duck.lastHarvest || 0,
                stakeTime: slot.duck.stakeTime || 0,
              }
            : undefined,
        };
      }
    });
  }

  const handleUpgradeNest = async (nestId: string, currentLevel: number) => {
    const nextLevel = currentLevel + 1;
    const cost = UPGRADE_COSTS[nextLevel as keyof typeof UPGRADE_COSTS];

    if (!cost) {
      alert("Nest is already at max level");
      return;
    }

    if (
      !confirm(
        `Upgrade nest to level ${nextLevel} for ${cost.toLocaleString()} SHT?`
      )
    )
      return;

    try {
      const shtCoins = await getUserSHTCoins(client, currentAccount!.address);
      if (shtCoins.length === 0) {
        alert("Insufficient SHT balance");
        return;
      }

      const shtCoinId = shtCoins[0].coinObjectId;
      const tx = upgradeNestTransaction(nestId, shtCoinId);

      await execute(tx, {
        onSuccess: () => {
          alert(`Nest upgraded to level ${nextLevel}!`);
          setUpgradeNest(false);
          refetchNests();
        },
        onError: (error) => {
          alert(`Failed to upgrade nest: ${error}`);
        },
      });
    } catch (error) {
      console.error("Error upgrading nest:", error);
      alert("Error preparing transaction");
    }
  };

  const handleCreateNest = async (slotIndex: number) => {
    if (!currentAccount) {
      alert("Please connect your wallet");
      return;
    }

    try {
      const createTx = createNestTransaction(slotIndex);
      await execute(createTx, {
        onSuccess: async () => {
          alert(`Nest created successfully in slot ${slotIndex + 1}!`);
          refetchNests();
        },
        onError: (error) => {
          alert(`Failed to create nest: ${error}`);
        },
      });
    } catch (error) {
      console.error("Error creating nest:", error);
      alert("Error preparing transaction");
    }
  };

  const handleStake = async (nestId: string, duckId: string) => {
    if (!currentAccount) {
      return;
    }

    try {
      // All ducks must be staked from kiosk (enforces royalties)
      if (!userKiosk?.kioskId || !userKiosk?.capId) {
        setTextToaster({
          status: "Error",
          text: `Error: Cannot access your kiosk. Please refresh the page.`,
        });
        return;
      }

      // Verify duck is in the kiosk
      const isKioskDuck = kioskDucks?.some((d) => d.id === duckId);
      if (!isKioskDuck) {
        setTextToaster({
          status: "Error",
          text: `Error: Duck must be in your kiosk to stake. Please refresh.`,
        });
        return;
      }

      const tx = stakeNestTransaction(
        duckId,
        nestId,
        userKiosk.kioskId,
        userKiosk.capId
      );

      await execute(tx, {
        onSuccess: () => {
          setTextToaster({
            status: "Success",
            text: `Duck staked successfully!`,
          });
          refetchNests();
          refetchDucks();
          setShowDuckModal(false);
        },
        onError: (error) => {
          setTextToaster({
            status: "Error",
            text: `Failed to stake duck: ${error}`,
          });
        },
      });
    } catch (error: any) {
      setTextToaster({
        status: "Error",
        text: `Error preparing transaction: ${error?.message || error}`,
      });
    }
  };

  if (nestsLoading) {
    return (
      <div className="text-center py-12">
        <div className="text-6xl mb-4 animate-pulse">🪺</div>
        <h3 className="text-xl font-semibold text-gray-700 mb-2">
          Loading Nests...
        </h3>
      </div>
    );
  }

  const availableDucks =
    ducksData?.filter((duck: any) => {
      // Filter out ducks that are already staked
      return !processedNests.some((nest) => nest?.duck?.id === duck.id);
    }) || [];

  return (
    <>
      <Toaster />
      <div className="flex flex-row items-end justify-center gap-2">
        {processedNests.map((nest, index) => (
          <NestCard
            key={index}
            nestIndex={index}
            nest={nest}
            onCreateNest={handleCreateNest}
            onStake={(id) => openStakeModal(id, index)}
            onUnstake={(id) => handleUnstake(id)}
            onHarvest={(id) => handleHarvest(id)}
            onUpgrade={(id, level) => handleUpgradeNest(id, level)}
            isLoading={isLoading}
          />
        ))}

        {/* Duck Selection Modal - Only for Staking */}
        {showDuckModal && selectedNestForStaking && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[99999999] p-4 backdrop-blur-md">
            <div className="flex flex-col justify-start items-center max-w-[1200px] w-full relative min-h-[600px] ">
              <h3 className={cn(jersey.className, "p-8 text-accent-01 ty-h4")}>
                Choose an NFT Duck to Hatch {availableDucks.length}
              </h3>

              {availableDucks.length === 0 ? (
                <div className="text-center py-12">
                  <div className="text-6xl mb-4">🥚</div>
                  <p className="text-gray-600">No unstaked ducks available</p>
                  <p className="text-sm text-gray-500 mt-2">
                    Hatch some packs or unstake a duck first
                  </p>
                </div>
              ) : (
                <div className="flex flex-wrap items-center justify-center gap-2 w-full min-h-[420px] py-4 max-h-[400px] overflow-y-auto">
                  {availableDucks.map((duck: any) => (
                    <button
                      key={duck.id}
                      onClick={() =>
                        handleStake(selectedNestForStaking.id, duck.id)
                      }
                      disabled={isLoading}
                    >
                      <div className="flex items-center justify-center relative bg-[#50361B] border-2 border-transparent hover:border-[#FFA413] ease-out duration-200 hover:scale-105">
                        {duck.imageUrl ? (
                          <Image
                            src={
                              // duckData?.image_url ||
                              (() => {
                                if (duck?.rarityName === "Golden")
                                  return "/cards/golden.png";
                                else if (duck?.rarityName === "King")
                                  return "/cards/king.png";
                                else if (duck?.rarityName === "Queen")
                                  return "/cards/queen.png";
                                else return "/cards/common.png";
                              })()
                            }
                            alt={
                              // duckData?.image_url ||
                              (() => {
                                if (duck?.rarityName === "Golden")
                                  return "/cards/golden.png";
                                else if (duck?.rarityName === "King")
                                  return "/cards/king.png";
                                else if (duck?.rarityName === "Queen")
                                  return "/cards/queen.png";
                                else return "/cards/common.png";
                              })()
                            }
                            height={195.2}
                            width={136}
                            onError={(e) => {
                              // Fallback to local images if Walrus URL fails
                              const localImage = (() => {
                                if (duck?.rarityName === "Golden")
                                  return "/cards/golden.png";
                                else if (duck?.rarityName === "King")
                                  return "/cards/king.png";
                                else if (duck?.rarityName === "Queen")
                                  return "/cards/queen.png";
                                else return "/cards/common.png";
                              })();

                              // Try local image first
                              if (
                                e.currentTarget.src !==
                                window.location.origin + localImage
                              ) {
                                e.currentTarget.src = localImage;
                              } else {
                                // Final fallback to emoji if local images also fail
                                e.currentTarget.style.display = "none";
                                const fallback = document.createElement("div");
                                fallback.className =
                                  "w-full h-40 flex items-center justify-center text-5xl bg-white/10 rounded-lg";

                                e.currentTarget.parentNode?.appendChild(
                                  fallback
                                );
                              }
                            }}
                          />
                        ) : (
                          <span className="text-4xl">🦆</span>
                        )}
                      </div>
                      {/* <p className="font-bold text-sm truncate">{duck.name}</p>
                    <p className="text-xs text-gray-600">{duck.rarityName}</p> */}
                    </button>
                  ))}
                </div>
              )}

              <button onClick={() => setShowDuckModal(false)}>
                <Image
                  src={"/icon/cross.png"}
                  alt={"cross"}
                  height={79}
                  width={81}
                  className="z-[99] absolute top-0 right-0 hover:opacity-50 ease-out duration-200"
                />
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default GetNest;
