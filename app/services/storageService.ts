import { safeLocalStorage } from '../lib/utils';
import { STORAGE_KEYS } from '../lib/constants';

class StorageService {
  private static instance: StorageService;

  private constructor() {}

  public static getInstance(): StorageService {
    if (!StorageService.instance) {
      StorageService.instance = new StorageService();
    }
    return StorageService.instance;
  }

  // Generic storage methods
  public get<T>(key: string, defaultValue?: T): T | null {
    try {
      const item = safeLocalStorage.get(key);
      if (item === null) {
        return defaultValue || null;
      }
      return JSON.parse(item) as T;
    } catch (error) {
      console.error(`Failed to get item from storage with key: ${key}`, error);
      return defaultValue || null;
    }
  }

  public set<T>(key: string, value: T): boolean {
    try {
      const serializedValue = JSON.stringify(value);
      return safeLocalStorage.set(key, serializedValue);
    } catch (error) {
      console.error(`Failed to set item in storage with key: ${key}`, error);
      return false;
    }
  }

  public remove(key: string): boolean {
    return safeLocalStorage.remove(key);
  }

  public clear(): void {
    try {
      // Only clear our app's keys, not all localStorage
      Object.values(STORAGE_KEYS).forEach(key => {
        safeLocalStorage.remove(key);
      });
    } catch (error) {
      console.error('Failed to clear storage', error);
    }
  }

  // Specific storage methods for common use cases
  public getAuthToken(): string | null {
    return this.get<string>(STORAGE_KEYS.AUTH_TOKEN);
  }

  public setAuthToken(token: string): boolean {
    return this.set(STORAGE_KEYS.AUTH_TOKEN, token);
  }

  public removeAuthToken(): boolean {
    return this.remove(STORAGE_KEYS.AUTH_TOKEN);
  }

  public getUserData(): unknown | null {
    return this.get(STORAGE_KEYS.USER_DATA);
  }

  public setUserData(userData: unknown): boolean {
    return this.set(STORAGE_KEYS.USER_DATA, userData);
  }

  public removeUserData(): boolean {
    return this.remove(STORAGE_KEYS.USER_DATA);
  }

  public getTheme(): 'light' | 'dark' | null {
    return this.get<'light' | 'dark'>(STORAGE_KEYS.THEME);
  }

  public setTheme(theme: 'light' | 'dark'): boolean {
    return this.set(STORAGE_KEYS.THEME, theme);
  }

  // Check if storage is available
  public isStorageAvailable(): boolean {
    try {
      const testKey = '__storage_test__';
      safeLocalStorage.set(testKey, 'test');
      safeLocalStorage.remove(testKey);
      return true;
    } catch {
      return false;
    }
  }

  // Get storage size (approximate)
  public getStorageSize(): number {
    try {
      let total = 0;
      for (const key in localStorage) {
        if (localStorage.hasOwnProperty(key)) {
          total += localStorage[key].length + key.length;
        }
      }
      return total;
    } catch {
      return 0;
    }
  }

  // Clean up expired items (if you implement TTL)
  public cleanup(): void {
    try {
      // This is a placeholder for future TTL implementation
      // You could add expiration timestamps to stored items
      // and remove them here if they're expired
      console.log('Storage cleanup completed');
    } catch (error) {
      console.error('Storage cleanup failed', error);
    }
  }
}

export default StorageService;
