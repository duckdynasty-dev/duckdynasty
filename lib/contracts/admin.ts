import { SuiClient } from '@mysten/sui/client';
import { CONTRACTS, NETWORK_CONFIG } from '@/constants/contracts';

/**
 * Check if an address has AdminCap
 */
export async function checkAdminAccess(address: string): Promise<boolean> {
  try {
    const client = new SuiClient({ url: NETWORK_CONFIG.fullnode });

    const ownedObjects = await client.getOwnedObjects({
      owner: address,
      filter: {
        StructType: `${CONTRACTS.PACKAGE_ID}::duck_nft::AdminCap`,
      },
    });

    return ownedObjects.data.length > 0;
  } catch (error) {
    console.error('Error checking admin access:', error);
    return false;
  }
}

/**
 * Check if user has a nest
 */
export async function checkHasNest(address: string): Promise<boolean> {
  try {
    const client = new SuiClient({ url: NETWORK_CONFIG.fullnode });

    const ownedObjects = await client.getOwnedObjects({
      owner: address,
      filter: {
        StructType: `${CONTRACTS.PACKAGE_ID}::nest::Nest`,
      },
    });

    return ownedObjects.data.length > 0;
  } catch (error) {
    console.error('Error checking nest ownership:', error);
    return false;
  }
}
