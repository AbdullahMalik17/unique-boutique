/**
 * Privacy-Conscious Customer Memory & Preference Management
 */

export interface CustomerPreferences {
  favoriteColors?: string[];
  preferredCategories?: string[];
  preferredFabrics?: string[];
  budgetRange?: { min: number; max: number };
  typicalOccasions?: string[];
  preferredSizes?: string[];
  lastInteractionsCount?: number;
}

export class CustomerMemoryManager {
  private static STORAGE_KEY = 'unique_boutique_customer_prefs';

  /**
   * Get current stored preferences from localStorage safely
   */
  static getPreferences(): CustomerPreferences {
    if (typeof window === 'undefined') return {};
    try {
      const data = localStorage.getItem(this.STORAGE_KEY);
      return data ? JSON.parse(data) : {};
    } catch {
      return {};
    }
  }

  /**
   * Merge and update preferences
   */
  static updatePreferences(newPrefs: Partial<CustomerPreferences>): CustomerPreferences {
    if (typeof window === 'undefined') return {};
    try {
      const current = this.getPreferences();
      const updated: CustomerPreferences = {
        ...current,
        ...newPrefs,
        favoriteColors: Array.from(new Set([...(current.favoriteColors || []), ...(newPrefs.favoriteColors || [])])),
        preferredCategories: Array.from(new Set([...(current.preferredCategories || []), ...(newPrefs.preferredCategories || [])])),
        preferredFabrics: Array.from(new Set([...(current.preferredFabrics || []), ...(newPrefs.preferredFabrics || [])])),
        typicalOccasions: Array.from(new Set([...(current.typicalOccasions || []), ...(newPrefs.typicalOccasions || [])])),
        lastInteractionsCount: (current.lastInteractionsCount || 0) + 1,
      };

      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(updated));
      return updated;
    } catch {
      return {};
    }
  }

  /**
   * Completely clear stored user preferences
   */
  static clearPreferences(): void {
    if (typeof window === 'undefined') return;
    try {
      localStorage.removeItem(this.STORAGE_KEY);
    } catch (e) {
      console.warn('Failed to clear customer memory', e);
    }
  }
}
