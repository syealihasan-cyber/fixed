/**
 * Sync Service - Multi-Device Data Synchronization
 * This service handles data sync across multiple devices
 * 
 * CURRENT: Uses localStorage + Backup/Restore
 * FUTURE: Integrate with Firebase/Supabase for real-time sync
 */

export interface SyncStatus {
  lastSynced: Date | null;
  deviceId: string;
  hasUnsyncedChanges: boolean;
  syncProvider: 'local' | 'firebase' | 'supabase' | 'custom';
}

export interface CloudBackup {
  id: string;
  timestamp: number;
  data: any;
  deviceId: string;
  deviceName: string;
}

class SyncService {
  private deviceId: string;
  private pendingChanges: boolean = false;

  constructor() {
    this.deviceId = this.getDeviceId();
  }

  /**
   * Get or create unique device ID
   */
  private getDeviceId(): string {
    let id = localStorage.getItem('verdehut-device-id');
    if (!id) {
      id = 'device-' + Math.random().toString(36).substr(2, 9);
      localStorage.setItem('verdehut-device-id', id);
    }
    return id;
  }

  /**
   * Get device name (browser + OS info)
   */
  private getDeviceName(): string {
    const userAgent = navigator.userAgent;
    if (userAgent.includes('Mobile')) return 'Mobile Device';
    if (userAgent.includes('Tablet')) return 'Tablet';
    return 'Desktop';
  }

  /**
   * Save data with sync tracking
   */
  saveData(key: string, data: any): void {
    try {
      localStorage.setItem(key, JSON.stringify(data));
      this.pendingChanges = true;
      
      // Update sync timestamp
      const syncStatus: SyncStatus = {
        lastSynced: new Date(),
        deviceId: this.deviceId,
        hasUnsyncedChanges: true,
        syncProvider: 'local'
      };
      localStorage.setItem('verdehut-sync-status', JSON.stringify(syncStatus));
      
      console.log('[SyncService] Data saved locally:', key);
    } catch (error) {
      console.error('[SyncService] Save error:', error);
    }
  }

  /**
   * Load data with sync tracking
   */
  loadData(key: string): any {
    try {
      const data = localStorage.getItem(key);
      if (data) {
        return JSON.parse(data);
      }
      return null;
    } catch (error) {
      console.error('[SyncService] Load error:', error);
      return null;
    }
  }

  /**
   * Create backup with metadata
   */
  createBackup(): { success: boolean; backup?: CloudBackup; error?: string } {
    try {
      const db = this.loadData('verdehut-editor-db-v1');
      if (!db) {
        return { success: false, error: 'No data to backup' };
      }

      const backup: CloudBackup = {
        id: 'backup-' + Date.now(),
        timestamp: Date.now(),
        data: db,
        deviceId: this.deviceId,
        deviceName: this.getDeviceName()
      };

      // Save backup to localStorage
      const backups = this.getBackups();
      backups.push(backup);
      localStorage.setItem('verdehut-backups', JSON.stringify(backups));

      // Mark as synced
      this.pendingChanges = false;
      this.updateSyncStatus(false);

      console.log('[SyncService] Backup created:', backup.id);
      return { success: true, backup };
    } catch (error) {
      console.error('[SyncService] Backup error:', error);
      return { success: false, error: 'Failed to create backup' };
    }
  }

  /**
   * Get all backups
   */
  getBackups(): CloudBackup[] {
    try {
      const backups = localStorage.getItem('verdehut-backups');
      return backups ? JSON.parse(backups) : [];
    } catch (error) {
      console.error('[SyncService] Get backups error:', error);
      return [];
    }
  }

  /**
   * Restore from backup
   */
  restoreBackup(backupId: string): { success: boolean; error?: string } {
    try {
      const backups = this.getBackups();
      const backup = backups.find(b => b.id === backupId);
      
      if (!backup) {
        return { success: false, error: 'Backup not found' };
      }

      // Restore data
      this.saveData('verdehut-editor-db-v1', backup.data);
      
      // Update sync status
      this.updateSyncStatus(true);
      this.pendingChanges = false;

      console.log('[SyncService] Backup restored:', backupId);
      return { success: true };
    } catch (error) {
      console.error('[SyncService] Restore error:', error);
      return { success: false, error: 'Failed to restore backup' };
    }
  }

  /**
   * Export backup as downloadable file
   */
  exportBackup(backupId?: string): { success: boolean; blob?: Blob; filename?: string; error?: string } {
    try {
      let backupData;
      
      if (backupId) {
        const backups = this.getBackups();
        const backup = backups.find(b => b.id === backupId);
        if (!backup) {
          return { success: false, error: 'Backup not found' };
        }
        backupData = backup.data;
      } else {
        backupData = this.loadData('verdehut-editor-db-v1');
      }

      const blob = new Blob([JSON.stringify(backupData, null, 2)], { 
        type: 'application/json' 
      });
      
      const filename = `verdehut-backup-${new Date().toISOString().split('T')[0]}.json`;
      
      return { success: true, blob, filename };
    } catch (error) {
      console.error('[SyncService] Export error:', error);
      return { success: false, error: 'Failed to export backup' };
    }
  }

  /**
   * Import backup from file
   */
  importBackup(file: File): Promise<{ success: boolean; backup?: CloudBackup; error?: string }> {
    return new Promise((resolve) => {
      const reader = new FileReader();
      
      reader.onload = (e) => {
        try {
          const data = JSON.parse(e.target?.result as string);
          
          const backup: CloudBackup = {
            id: 'backup-' + Date.now(),
            timestamp: Date.now(),
            data: data,
            deviceId: this.deviceId,
            deviceName: this.getDeviceName()
          };

          // Save backup
          const backups = this.getBackups();
          backups.push(backup);
          localStorage.setItem('verdehut-backups', JSON.stringify(backups));

          console.log('[SyncService] Backup imported:', backup.id);
          resolve({ success: true, backup });
        } catch (error) {
          console.error('[SyncService] Import error:', error);
          resolve({ success: false, error: 'Invalid backup file' });
        }
      };
      
      reader.onerror = () => {
        resolve({ success: false, error: 'Failed to read file' });
      };
      
      reader.readAsText(file);
    });
  }

  /**
   * Update sync status
   */
  private updateSyncStatus(synced: boolean): void {
    const status: SyncStatus = {
      lastSynced: synced ? new Date() : null,
      deviceId: this.deviceId,
      hasUnsyncedChanges: !synced,
      syncProvider: 'local'
    };
    localStorage.setItem('verdehut-sync-status', JSON.stringify(status));
  }

  /**
   * Get sync status
   */
  getSyncStatus(): SyncStatus | null {
    try {
      const status = localStorage.getItem('verdehut-sync-status');
      if (status) {
        const parsed = JSON.parse(status);
        return {
          ...parsed,
          lastSynced: parsed.lastSynced ? new Date(parsed.lastSynced) : null
        };
      }
      return null;
    } catch (error) {
      console.error('[SyncService] Get status error:', error);
      return null;
    }
  }

  /**
   * Check if there are pending changes
   */
  hasPendingChanges(): boolean {
    return this.pendingChanges;
  }

  /**
   * Clear all data (for testing)
   */
  clearAll(): void {
    localStorage.removeItem('verdehut-editor-db-v1');
    localStorage.removeItem('verdehut-backups');
    localStorage.removeItem('verdehut-sync-status');
    this.pendingChanges = false;
    console.log('[SyncService] All data cleared');
  }

  /**
   * Migrate data from old storage key to new one
   */
  migrateData(oldKey: string, newKey: string): boolean {
    try {
      const oldData = localStorage.getItem(oldKey);
      if (oldData) {
        localStorage.setItem(newKey, oldData);
        localStorage.removeItem(oldKey);
        console.log('[SyncService] Data migrated from', oldKey, 'to', newKey);
        return true;
      }
      return false;
    } catch (error) {
      console.error('[SyncService] Migration error:', error);
      return false;
    }
  }
}

// Export singleton instance
export const syncService = new SyncService();

/**
 * FUTURE: Firebase Integration Example
 * 
 * To enable real-time multi-device sync:
 * 
 * 1. Install Firebase: npm install firebase
 * 2. Create Firebase project at console.firebase.google.com
 * 3. Add your config below
 * 4. Uncomment the Firebase code
 * 
 * ```typescript
 * import { initializeApp } from 'firebase/app';
 * import { getFirestore, doc, setDoc, getDoc, onSnapshot } from 'firebase/firestore';
 * 
 * const firebaseConfig = {
 *   apiKey: "YOUR_API_KEY",
 *   authDomain: "YOUR_PROJECT.firebaseapp.com",
 *   projectId: "YOUR_PROJECT_ID",
 *   storageBucket: "YOUR_PROJECT.appspot.com",
 *   messagingSenderId: "YOUR_SENDER_ID",
 *   appId: "YOUR_APP_ID"
 * };
 * 
 * const app = initializeApp(firebaseConfig);
 * const db = getFirestore(app);
 * 
 * // Real-time sync
 * export const syncWithFirebase = async (data: any) => {
 *   await setDoc(doc(db, 'verdehut', 'main'), data);
 * };
 * 
 * export const listenForChanges = (callback: (data: any) => void) => {
 *   onSnapshot(doc(db, 'verdehut', 'main'), (doc) => {
 *     callback(doc.data());
 *   });
 * };
 * ```
 */
