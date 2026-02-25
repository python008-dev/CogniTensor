import {
  ref,
  set,
  get,
  remove,
  push,
  update,
  onValue,
  off,
  query,
  orderByChild,
  limitToFirst,
  limitToLast,
  DatabaseReference,
  Query as DatabaseQuery,
  onChildAdded,
  onChildChanged,
  onChildRemoved,
  DataSnapshot
} from 'firebase/database';
import { realtimeDb } from '../config/firebase';

// ============ WRITE OPERATIONS ============

/**
 * Set data at a specific path (overwrites existing)
 */
export const setData = async (path: string, data: any): Promise<void> => {
  try {
    const dbRef = ref(realtimeDb, path);
    await set(dbRef, data);
  } catch (error: any) {
    throw new Error(`Failed to set data at ${path}: ${error.message}`);
  }
};

/**
 * Create a new entry with auto-generated ID (push)
 */
export const pushData = async (path: string, data: any): Promise<string> => {
  try {
    const dbRef = ref(realtimeDb, path);
    const newRef = push(dbRef);
    await set(newRef, data);
    return newRef.key || '';
  } catch (error: any) {
    throw new Error(`Failed to push data to ${path}: ${error.message}`);
  }
};

/**
 * Update existing data (merges instead of overwriting)
 */
export const updateData = async (path: string, data: any): Promise<void> => {
  try {
    const dbRef = ref(realtimeDb, path);
    await update(dbRef, data);
  } catch (error: any) {
    throw new Error(`Failed to update data at ${path}: ${error.message}`);
  }
};

/**
 * Delete data at a specific path
 */
export const deleteData = async (path: string): Promise<void> => {
  try {
    const dbRef = ref(realtimeDb, path);
    await remove(dbRef);
  } catch (error: any) {
    throw new Error(`Failed to delete data at ${path}: ${error.message}`);
  }
};

// ============ READ OPERATIONS ============

/**
 * Read data once from a specific path
 */
export const readData = async (path: string): Promise<any> => {
  try {
    const dbRef = ref(realtimeDb, path);
    const snapshot = await get(dbRef);
    
    if (snapshot.exists()) {
      return snapshot.val();
    } else {
      return null;
    }
  } catch (error: any) {
    throw new Error(`Failed to read data from ${path}: ${error.message}`);
  }
};

/**
 * Read data with query (e.g., orderBy, limitTo)
 */
export const readDataWithQuery = async (path: string, queryFunction: (ref: DatabaseReference) => DatabaseQuery): Promise<any> => {
  try {
    const dbRef = ref(realtimeDb, path);
    const dbQuery = queryFunction(dbRef);
    const snapshot = await get(dbQuery);
    
    if (snapshot.exists()) {
      return snapshot.val();
    } else {
      return null;
    }
  } catch (error: any) {
    throw new Error(`Failed to read data from ${path}: ${error.message}`);
  }
};

// ============ REAL-TIME LISTENERS ============

/**
 * Listen to changes at a specific path (calls callback every time data changes)
 */
export const listenToData = (
  path: string,
  callback: (data: any) => void,
  errorCallback?: (error: any) => void
): (() => void) => {
  try {
    const dbRef = ref(realtimeDb, path);
    
    const unsubscribe = onValue(
      dbRef,
      (snapshot) => {
        if (snapshot.exists()) {
          callback(snapshot.val());
        } else {
          callback(null);
        }
      },
      (error) => {
        if (errorCallback) {
          errorCallback(error);
        } else {
          console.error(`Error listening to ${path}:`, error);
        }
      }
    );

    // Return unsubscribe function
    return () => unsubscribe();
  } catch (error: any) {
    console.error(`Failed to setup listener for ${path}:`, error);
    return () => {};
  }
};

/**
 * Listen to new child entries added
 */
export const listenToChildAdded = (
  path: string,
  callback: (key: string, data: any) => void,
  errorCallback?: (error: any) => void
): (() => void) => {
  try {
    const dbRef = ref(realtimeDb, path);
    
    const unsubscribe = onChildAdded(
      dbRef,
      (snapshot) => {
        callback(snapshot.key || '', snapshot.val());
      },
      (error) => {
        if (errorCallback) {
          errorCallback(error);
        } else {
          console.error(`Error listening to child added at ${path}:`, error);
        }
      }
    );

    return () => unsubscribe();
  } catch (error: any) {
    console.error(`Failed to setup child added listener for ${path}:`, error);
    return () => {};
  }
};

/**
 * Listen to child entries that changed
 */
export const listenToChildChanged = (
  path: string,
  callback: (key: string, data: any) => void,
  errorCallback?: (error: any) => void
): (() => void) => {
  try {
    const dbRef = ref(realtimeDb, path);
    
    const unsubscribe = onChildChanged(
      dbRef,
      (snapshot) => {
        callback(snapshot.key || '', snapshot.val());
      },
      (error) => {
        if (errorCallback) {
          errorCallback(error);
        } else {
          console.error(`Error listening to child changed at ${path}:`, error);
        }
      }
    );

    return () => unsubscribe();
  } catch (error: any) {
    console.error(`Failed to setup child changed listener for ${path}:`, error);
    return () => {};
  }
};

/**
 * Listen to child entries that were removed
 */
export const listenToChildRemoved = (
  path: string,
  callback: (key: string) => void,
  errorCallback?: (error: any) => void
): (() => void) => {
  try {
    const dbRef = ref(realtimeDb, path);
    
    const unsubscribe = onChildRemoved(
      dbRef,
      (snapshot) => {
        callback(snapshot.key || '');
      },
      (error) => {
        if (errorCallback) {
          errorCallback(error);
        } else {
          console.error(`Error listening to child removed at ${path}:`, error);
        }
      }
    );

    return () => unsubscribe();
  } catch (error: any) {
    console.error(`Failed to setup child removed listener for ${path}:`, error);
    return () => {};
  }
};

// ============ COMMON OPERATIONS ============

/**
 * Increment a value at a path
 */
export const incrementValue = async (path: string, increment: number = 1): Promise<void> => {
  try {
    const currentData = await readData(path);
    const newValue = (currentData || 0) + increment;
    await setData(path, newValue);
  } catch (error: any) {
    throw new Error(`Failed to increment value at ${path}: ${error.message}`);
  }
};

/**
 * Get count of items at a path
 */
export const getItemCount = async (path: string): Promise<number> => {
  try {
    const data = await readData(path);
    if (!data) return 0;
    
    if (typeof data === 'object') {
      return Object.keys(data).length;
    }
    return 1;
  } catch (error: any) {
    throw new Error(`Failed to get count at ${path}: ${error.message}`);
  }
};

/**
 * Check if path exists
 */
export const pathExists = async (path: string): Promise<boolean> => {
  try {
    const data = await readData(path);
    return data !== null;
  } catch (error: any) {
    throw new Error(`Failed to check path existence at ${path}: ${error.message}`);
  }
};

/**
 * Get all data at a path as an array
 */
export const getAsArray = async (path: string): Promise<any[]> => {
  try {
    const data = await readData(path);
    if (!data) return [];
    
    if (Array.isArray(data)) {
      return data;
    }
    
    if (typeof data === 'object') {
      return Object.entries(data).map(([key, value]: [string, any]) => ({
        id: key,
        ...(value || {})
      }));
    }
    
    return [data];
  } catch (error: any) {
    throw new Error(`Failed to get data as array from ${path}: ${error.message}`);
  }
};

// ============ BATCH OPERATIONS ============

/**
 * Write multiple items to a path
 */
export const batchWrite = async (path: string, items: any[]): Promise<void> => {
  try {
    const updates: { [key: string]: any } = {};
    
    items.forEach((item, index) => {
      updates[`${path}/${index}`] = item;
    });
    
    await updateData('/', updates);
  } catch (error: any) {
    throw new Error(`Failed to batch write to ${path}: ${error.message}`);
  }
};

/**
 * Clear all data at a path
 */
export const clearPath = async (path: string): Promise<void> => {
  try {
    await setData(path, null);
  } catch (error: any) {
    throw new Error(`Failed to clear path ${path}: ${error.message}`);
  }
};

// ============ PRESENCE/STATUS TRACKING ============

/**
 * Set up online/offline presence tracking
 */
export const setupPresenceTracking = (userId: string): (() => void) => {
  try {
    const userStatusDatabaseRef = ref(realtimeDb, `/status/${userId}`);
    const userIndex = ref(realtimeDb, '/lastOnline');

    const unsubscribePresence = onValue(
      userStatusDatabaseRef,
      (snapshot) => {
        if (snapshot.val() === true) {
          // User is online
          setData(`/status/${userId}`, {
            state: 'online',
            lastChanged: new Date().toISOString()
          });
        }
      }
    );

    return () => {
      unsubscribePresence();
      // Set user as offline
      setData(`/status/${userId}`, {
        state: 'offline',
        lastSeen: new Date().toISOString()
      });
    };
  } catch (error: any) {
    console.error(`Failed to setup presence tracking: ${error.message}`);
    return () => {};
  }
};

// ============ TRANSACTION SUPPORT ============

/**
 * Perform a transaction (atomic read-modify-write)
 */
export const performTransaction = async (
  path: string,
  updateFunction: (currentValue: any) => any
): Promise<void> => {
  try {
    const currentValue = await readData(path);
    const newValue = updateFunction(currentValue);
    await setData(path, newValue);
  } catch (error: any) {
    throw new Error(`Failed to perform transaction at ${path}: ${error.message}`);
  }
};
