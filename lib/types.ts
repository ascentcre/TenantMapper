/**
 * Represents a business tenant at a specific location
 */
export interface Tenant {
  placeId: string;
  name: string;
  address: string;
  suite: string | null;
  category: string;
  types: string[];
  phone: string | null;
  website: string | null;
  rating: number | null;
  reviewCount: number | null;
  hours: string[] | null;
  latitude: number;
  longitude: number;
}

/**
 * Search result containing the address and found tenants
 */
export interface SearchResult {
  address: string;
  formattedAddress: string;
  tenants: Tenant[];
  searchedAt: Date;
}

/**
 * Categorized summary of tenant mix
 */
export interface TenantMix {
  category: string;
  count: number;
  percentage: number;
}
