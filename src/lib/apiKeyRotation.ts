/**
 * API Key Rotation Utility with Automatic Fallback
 * Manages multiple Gemini API keys and automatically switches to the next key
 * when one exhausts its token limit or errors.
 */

interface KeyStatus {
  key: string;
  isActive: boolean;
  failureCount: number;
  lastFailure?: Date;
}

class APIKeyRotation {
  private keys: KeyStatus[] = [];
  private currentIndex: number = 0;
  private maxFailures: number = 3;
  private cooldownPeriod: number = 15 * 60 * 1000; // 15 minutes

  constructor() {
    this.initializeKeys();
  }

  public initializeKeys() {
    const keyNames = [
      'GEMINI_API_KEY',
      'GOOGLE_GENERATIVE_AI_API_KEY',
      'GOOGLE_API_KEY',
      'GEMINI_API_KEY_1',
      'GEMINI_API_KEY_2',
      'GEMINI_API_KEY_3',
      'NEXT_PUBLIC_GEMINI_API_KEY',
      'GEMINI_KEY',
    ];

    for (const name of keyNames) {
      const keyValue = process.env[name];
      if (
        keyValue &&
        !keyValue.includes('your-gemini-api-key') &&
        !keyValue.includes('your_gemini_key') &&
        keyValue.length > 10
      ) {
        // Avoid duplicate entries
        if (!this.keys.find((k) => k.key === keyValue)) {
          this.keys.push({
            key: keyValue,
            isActive: true,
            failureCount: 0,
          });
        }
      }
    }

    if (this.keys.length === 0) {
      console.warn('No valid Gemini API keys found in environment variables');
    } else {
      console.log(`Initialized ${this.keys.length} Gemini API key(s)`);
    }
  }

  /**
   * Re-inspect process.env in case env vars were populated after module load
   */
  refreshKeys() {
    if (this.keys.length === 0) {
      this.initializeKeys();
    }
  }

  /**
   * Get the current active API key
   */
  getCurrentKey(): string | null {
    this.refreshKeys();
    if (this.keys.length === 0) return null;
    return this.keys[this.currentIndex].key;
  }

  /**
   * Get the current key index and status
   */
  getCurrentKeyIndex(): number {
    return this.currentIndex;
  }

  /**
   * Report a failure for the current key and rotate if needed
   */
  reportFailure(error: any): boolean {
    if (this.keys.length === 0) return false;

    const currentKey = this.keys[this.currentIndex];
    currentKey.failureCount++;
    currentKey.lastFailure = new Date();

    const errorMessage = error?.message || '';
    const isRateLimitError =
      errorMessage.includes('429') ||
      errorMessage.includes('RESOURCE_EXHAUSTED') ||
      errorMessage.includes('rate limit') ||
      errorMessage.includes('quota');

    const isAuthError =
      errorMessage.includes('401') ||
      errorMessage.includes('403') ||
      errorMessage.includes('UNAUTHENTICATED') ||
      errorMessage.includes('API_KEY_INVALID');

    // Rotate key on rate limit or auth errors
    if (isRateLimitError || isAuthError || currentKey.failureCount >= this.maxFailures) {
      return this.rotateToNextKey();
    }

    return false;
  }

  /**
   * Rotate to the next available key
   */
  private rotateToNextKey(): boolean {
    const startIndex = this.currentIndex;
    let attempts = 0;

    while (attempts < this.keys.length) {
      this.currentIndex = (this.currentIndex + 1) % this.keys.length;
      attempts++;

      const nextKey = this.keys[this.currentIndex];

      // Check if key is available (not in cooldown)
      if (this.isKeyAvailable(nextKey)) {
        console.log(`Rotated to API key ${this.currentIndex + 1} (was ${startIndex + 1})`);
        return true;
      }
    }

    console.warn('No available API keys - all keys exhausted');
    return false;
  }

  /**
   * Check if a key is available for use
   */
  private isKeyAvailable(keyStatus: KeyStatus): boolean {
    if (!keyStatus.isActive) return false;

    // Check if key is in cooldown period
    if (keyStatus.lastFailure && keyStatus.failureCount > 0) {
      const timeSinceFailure = Date.now() - keyStatus.lastFailure.getTime();
      if (timeSinceFailure < this.cooldownPeriod) {
        return false;
      }
      // Reset failure count after cooldown
      keyStatus.failureCount = 0;
      keyStatus.lastFailure = undefined;
    }

    return true;
  }

  /**
   * Report a successful API call
   */
  reportSuccess() {
    if (this.keys.length === 0) return;
    const currentKey = this.keys[this.currentIndex];
    currentKey.failureCount = 0;
    currentKey.lastFailure = undefined;
  }

  /**
   * Get key status information
   */
  getKeyStatus(): { total: number; active: number; current: number } {
    return {
      total: this.keys.length,
      active: this.keys.filter((k) => k.isActive).length,
      current: this.currentIndex + 1,
    };
  }

  /**
   * Get number of available keys
   */
  getAvailableKeyCount(): number {
    return this.keys.filter((k) => this.isKeyAvailable(k)).length;
  }
}

// Export singleton instance
export const apiKeyRotation = new APIKeyRotation();
export { APIKeyRotation };
