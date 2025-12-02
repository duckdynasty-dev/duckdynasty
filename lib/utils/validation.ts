/**
 * Validation utility functions for Sui addresses and whitelist management
 */

/**
 * Check if a string is a valid Sui address
 * @param address - Address string to validate
 * @returns true if valid Sui address format
 */
export function isValidSuiAddress(address: string): boolean {
  if (!address) return false;

  // Trim whitespace and convert to lowercase
  const cleaned = address.trim().toLowerCase();

  // Sui addresses start with 0x and are 64-66 characters (including 0x)
  // Mainnet/testnet addresses are typically 66 chars (0x + 64 hex chars)
  if (!cleaned.startsWith("0x")) return false;

  // Check length (should be 66 for full address, but accept 64+ for flexibility)
  if (cleaned.length < 64 || cleaned.length > 66) return false;

  // Check if remaining characters are valid hex
  const hexPart = cleaned.slice(2);
  const hexPattern = /^[0-9a-f]+$/;

  return hexPattern.test(hexPart);
}

/**
 * Clean and normalize a Sui address
 * @param address - Address to clean
 * @returns Cleaned address or empty string if invalid
 */
export function cleanAddress(address: string): string {
  const cleaned = address.trim().toLowerCase();

  if (!isValidSuiAddress(cleaned)) {
    return "";
  }

  return cleaned;
}

/**
 * Parse a list of addresses from textarea input
 * @param text - Multi-line text with addresses
 * @returns Object with valid addresses, invalid addresses, and validation result
 */
export function parseAddressList(text: string): {
  valid: string[];
  invalid: string[];
  isValid: boolean;
} {
  if (!text || !text.trim()) {
    return { valid: [], invalid: [], isValid: false };
  }

  // Split by newlines and filter empty lines
  const lines = text
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line.length > 0);

  const valid: string[] = [];
  const invalid: string[] = [];

  lines.forEach((line) => {
    const cleaned = cleanAddress(line);
    if (cleaned) {
      valid.push(cleaned);
    } else {
      invalid.push(line);
    }
  });

  return {
    valid,
    invalid,
    isValid: valid.length > 0 && invalid.length === 0,
  };
}

/**
 * Remove duplicate addresses from a list
 * @param addresses - Array of addresses
 * @returns Array with duplicates removed
 */
export function removeDuplicates(addresses: string[]): string[] {
  return Array.from(new Set(addresses.map((addr) => addr.toLowerCase())));
}

/**
 * Validate and clean a batch of addresses
 * @param addresses - Array of addresses to validate
 * @returns Object with valid and invalid addresses
 */
export function validateAddressBatch(addresses: string[]): {
  valid: string[];
  invalid: string[];
} {
  const valid: string[] = [];
  const invalid: string[] = [];

  addresses.forEach((addr) => {
    const cleaned = cleanAddress(addr);
    if (cleaned) {
      valid.push(cleaned);
    } else {
      invalid.push(addr);
    }
  });

  return {
    valid: removeDuplicates(valid),
    invalid,
  };
}
