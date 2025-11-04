/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState, useCallback } from "react";
import {
  useSignAndExecuteTransaction,
  useSuiClient,
  useCurrentAccount,
} from "@mysten/dapp-kit";
import { Transaction } from "@mysten/sui/transactions";
import { SuiTransactionBlockResponse } from "@mysten/sui/client";

interface UseContractReturn {
  execute: (tx: Transaction) => Promise<SuiTransactionBlockResponse | null>;
  isLoading: boolean;
  error: string | null;
  reset: () => void;
}

/**
 * Generic hook for executing Sui transactions
 */
export function useContract(): UseContractReturn {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { mutateAsync: signAndExecute } = useSignAndExecuteTransaction();
  const client = useSuiClient();
  const currentAccount = useCurrentAccount();

  const execute = useCallback(
    async (tx: Transaction): Promise<SuiTransactionBlockResponse | null> => {
      if (!currentAccount) {
        setError("Please connect your wallet");
        return null;
      }

      setIsLoading(true);
      setError(null);

      try {
        const result = await signAndExecute({
          transaction: tx as any,
        });

        // Wait for transaction to be confirmed
        const response = await client.waitForTransaction({
          digest: result.digest,
          options: {
            showEffects: true,
            showEvents: true,
            showObjectChanges: true,
          },
        });

        setIsLoading(false);
        return response;
      } catch (err: any) {
        console.error("Transaction error:", err);
        setError(err.message || "Transaction failed");
        setIsLoading(false);
        return null;
      }
    },
    [currentAccount, signAndExecute, client]
  );

  const reset = useCallback(() => {
    setIsLoading(false);
    setError(null);
  }, []);

  return { execute, isLoading, error, reset };
}

/**
 * Hook for handling transaction with success/error callbacks
 */
export function useTransaction() {
  const { execute, isLoading, error, reset } = useContract();
  const [success, setSuccess] = useState(false);

  const executeWithCallbacks = useCallback(
    async (
      tx: Transaction,
      options?: {
        onSuccess?: (response: SuiTransactionBlockResponse) => void;
        onError?: (error: string) => void;
      }
    ) => {
      setSuccess(false);
      const response = await execute(tx);

      if (response) {
        setSuccess(true);
        options?.onSuccess?.(response);
      } else if (error) {
        options?.onError?.(error);
      }

      return response;
    },
    [execute, error]
  );

  return {
    execute: executeWithCallbacks,
    isLoading,
    error,
    success,
    reset,
  };
}
