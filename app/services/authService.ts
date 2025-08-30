import { User, LoginCredentials, SignupCredentials } from '../types';
import { safeLocalStorage, validateEmail, validatePassword } from '../lib/utils';
import { STORAGE_KEYS, ERROR_MESSAGES } from '../lib/constants';

class AuthService {
  private static instance: AuthService;
  private currentUser: User | null = null;

  private constructor() {
    this.loadUserFromStorage();
  }

  public static getInstance(): AuthService {
    if (!AuthService.instance) {
      AuthService.instance = new AuthService();
    }
    return AuthService.instance;
  }

  private loadUserFromStorage(): void {
    try {
      const userData = safeLocalStorage.get(STORAGE_KEYS.USER_DATA);
      if (userData) {
        this.currentUser = JSON.parse(userData);
      }
    } catch (error) {
      console.error('Failed to load user from storage:', error);
      this.currentUser = null;
    }
  }

  private saveUserToStorage(user: User): void {
    safeLocalStorage.set(STORAGE_KEYS.USER_DATA, JSON.stringify(user));
  }

  private clearUserFromStorage(): void {
    safeLocalStorage.remove(STORAGE_KEYS.USER_DATA);
  }

  public async login(credentials: LoginCredentials): Promise<{ success: boolean; user?: User; error?: string }> {
    try {
      // Validate input
      if (!validateEmail(credentials.email)) {
        return { success: false, error: 'Please enter a valid email address' };
      }

      if (!credentials.password) {
        return { success: false, error: 'Password is required' };
      }

      // Simulate API call - replace with actual API call
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Mock user data - replace with actual API response
      const user: User = {
        id: '1',
        username: 'vivekkumar',
        email: credentials.email,
        profileImageUrl: '/profiles/vivekkumar.jpg'
      };

      this.currentUser = user;
      this.saveUserToStorage(user);

      return { success: true, user };
    } catch (error) {
      console.error('Login error:', error);
      return { success: false, error: ERROR_MESSAGES.GENERIC_ERROR };
    }
  }

  public async signup(credentials: SignupCredentials): Promise<{ success: boolean; user?: User; error?: string }> {
    try {
      // Validate input
      if (!credentials.username || credentials.username.length < 3) {
        return { success: false, error: 'Username must be at least 3 characters long' };
      }

      if (!validateEmail(credentials.email)) {
        return { success: false, error: 'Please enter a valid email address' };
      }

      const passwordValidation = validatePassword(credentials.password);
      if (!passwordValidation.isValid) {
        return { success: false, error: passwordValidation.errors.join(', ') };
      }

      // Simulate API call - replace with actual API call
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Mock user data - replace with actual API response
      const user: User = {
        id: '1',
        username: credentials.username,
        email: credentials.email,
        profileImageUrl: '/profiles/vivekkumar.jpg'
      };

      this.currentUser = user;
      this.saveUserToStorage(user);

      return { success: true, user };
    } catch (error) {
      console.error('Signup error:', error);
      return { success: false, error: ERROR_MESSAGES.GENERIC_ERROR };
    }
  }

  public async logout(): Promise<{ success: boolean; error?: string }> {
    try {
      this.currentUser = null;
      this.clearUserFromStorage();
      return { success: true };
    } catch (error) {
      console.error('Logout error:', error);
      return { success: false, error: ERROR_MESSAGES.GENERIC_ERROR };
    }
  }

  public getCurrentUser(): User | null {
    return this.currentUser;
  }

  public isAuthenticated(): boolean {
    return this.currentUser !== null;
  }

  public async refreshUser(): Promise<{ success: boolean; user?: User; error?: string }> {
    try {
      // Simulate API call to refresh user data
      await new Promise(resolve => setTimeout(resolve, 500));
      
      if (this.currentUser) {
        return { success: true, user: this.currentUser };
      } else {
        return { success: false, error: 'No user to refresh' };
      }
    } catch (error) {
      console.error('Refresh user error:', error);
      return { success: false, error: ERROR_MESSAGES.GENERIC_ERROR };
    }
  }
}

export default AuthService;
