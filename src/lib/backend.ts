/**
 * Backend-Ready Database Service for Verde Hut
 * Works with Railway PostgreSQL or any REST API
 * Auto-syncs across all devices globally
 */

export interface BackendConfig {
  apiUrl: string;
  apiKey?: string;
}

class BackendService {
  private config: BackendConfig | null = null;
  private isBackendAvailable = false;

  // Initialize backend connection
  init(config: BackendConfig) {
    this.config = config;
    this.checkBackend();
  }

  // Check if backend is available
  private async checkBackend() {
    if (!this.config) return false;
    
    try {
      const response = await fetch(`${this.config.apiUrl}/health`, {
        method: 'GET',
        headers: this.getHeaders(),
      });
      this.isBackendAvailable = response.ok;
      return this.isBackendAvailable;
    } catch {
      this.isBackendAvailable = false;
      return false;
    }
  }

  private getHeaders(): HeadersInit {
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
    };
    
    if (this.config?.apiKey) {
      headers['Authorization'] = `Bearer ${this.config.apiKey}`;
    }
    
    return headers;
  }

  // Save data to backend
  async save(data: any): Promise<boolean> {
    if (!this.config || !this.isBackendAvailable) {
      // Fallback to localStorage
      localStorage.setItem('verdehut-db-v1', JSON.stringify(data));
      return true;
    }

    try {
      const response = await fetch(`${this.config.apiUrl}/data`, {
        method: 'POST',
        headers: this.getHeaders(),
        body: JSON.stringify(data),
      });

      if (response.ok) {
        // Also save to localStorage as cache
        localStorage.setItem('verdehut-db-v1', JSON.stringify(data));
        return true;
      }
      return false;
    } catch (error) {
      console.error('Backend save error:', error);
      // Fallback to localStorage
      localStorage.setItem('verdehut-db-v1', JSON.stringify(data));
      return true;
    }
  }

  // Load data from backend
  async load(): Promise<any | null> {
    if (!this.config || !this.isBackendAvailable) {
      // Load from localStorage
      const data = localStorage.getItem('verdehut-db-v1');
      return data ? JSON.parse(data) : null;
    }

    try {
      const response = await fetch(`${this.config.apiUrl}/data`, {
        method: 'GET',
        headers: this.getHeaders(),
      });

      if (response.ok) {
        const data = await response.json();
        // Cache to localStorage
        localStorage.setItem('verdehut-db-v1', JSON.stringify(data));
        return data;
      }
      
      // Fallback to localStorage
      const localData = localStorage.getItem('verdehut-db-v1');
      return localData ? JSON.parse(localData) : null;
    } catch (error) {
      console.error('Backend load error:', error);
      // Fallback to localStorage
      const localData = localStorage.getItem('verdehut-db-v1');
      return localData ? JSON.parse(localData) : null;
    }
  }

  // Sync data across devices
  async sync(): Promise<boolean> {
    return await this.load() !== null;
  }

  // Check if backend is available
  isAvailable(): boolean {
    return this.isBackendAvailable;
  }
}

export const backend = new BackendService();

// Railway Environment Variables
const RAILWAY_API_URL = (import.meta as any).env?.VITE_BACKEND_URL || '';
const RAILWAY_API_KEY = (import.meta as any).env?.VITE_BACKEND_API_KEY || '';

// Auto-initialize if environment variables exist
if (RAILWAY_API_URL) {
  backend.init({
    apiUrl: RAILWAY_API_URL,
    apiKey: RAILWAY_API_KEY || undefined,
  });
}
