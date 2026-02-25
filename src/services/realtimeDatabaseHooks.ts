import { useEffect, useState, useCallback } from 'react';
import {
  listenToData,
  listenToChildAdded,
  listenToChildChanged,
  listenToChildRemoved,
  readData,
  setData,
  updateData,
  deleteData,
  pushData,
  getAsArray
} from './realtimeDatabaseService';

/**
 * Hook to listen to real-time changes at a database path
 */
export const useRealtimeData = (path: string | null) => {
  const [data, setDataState] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!path) {
      setLoading(false);
      return;
    }

    try {
      const unsubscribe = listenToData(
        path,
        (newData) => {
          setDataState(newData);
          setLoading(false);
          setError(null);
        },
        (err) => {
          setError(err.message);
          setLoading(false);
        }
      );

      return () => unsubscribe();
    } catch (err: any) {
      setError(err.message);
      setLoading(false);
    }
  }, [path]);

  return { data, loading, error };
};

/**
 * Hook to listen to data as an array
 */
export const useRealtimeArray = (path: string | null) => {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!path) {
      setLoading(false);
      return;
    }

    try {
      const unsubscribe = listenToData(
        path,
        async (data) => {
          const arrayData = await getAsArray(path);
          setItems(arrayData);
          setLoading(false);
          setError(null);
        },
        (err) => {
          setError(err.message);
          setLoading(false);
        }
      );

      return () => unsubscribe();
    } catch (err: any) {
      setError(err.message);
      setLoading(false);
    }
  }, [path]);

  return { items, loading, error };
};

/**
 * Hook to listen to new child additions
 */
export const useRealtimeChildAdded = (path: string | null) => {
  const [newItems, setNewItems] = useState<{ key: string; data: any }[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!path) {
      setLoading(false);
      return;
    }

    try {
      const unsubscribe = listenToChildAdded(
        path,
        (key, data) => {
          setNewItems((prev) => [...prev, { key, data }]);
          setLoading(false);
          setError(null);
        },
        (err) => {
          setError(err.message);
          setLoading(false);
        }
      );

      return () => unsubscribe();
    } catch (err: any) {
      setError(err.message);
      setLoading(false);
    }
  }, [path]);

  return { newItems, loading, error };
};

/**
 * Hook to listen to child changes
 */
export const useRealtimeChildChanged = (path: string | null) => {
  const [changedItems, setChangedItems] = useState<{ key: string; data: any }[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!path) {
      setLoading(false);
      return;
    }

    try {
      const unsubscribe = listenToChildChanged(
        path,
        (key, data) => {
          setChangedItems((prev) => {
            const filtered = prev.filter((item) => item.key !== key);
            return [...filtered, { key, data }];
          });
          setLoading(false);
          setError(null);
        },
        (err) => {
          setError(err.message);
          setLoading(false);
        }
      );

      return () => unsubscribe();
    } catch (err: any) {
      setError(err.message);
      setLoading(false);
    }
  }, [path]);

  return { changedItems, loading, error };
};

/**
 * Hook to listen to child removals
 */
export const useRealtimeChildRemoved = (path: string | null) => {
  const [removedKeys, setRemovedKeys] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!path) {
      setLoading(false);
      return;
    }

    try {
      const unsubscribe = listenToChildRemoved(
        path,
        (key) => {
          setRemovedKeys((prev) => [...prev, key]);
          setLoading(false);
          setError(null);
        },
        (err) => {
          setError(err.message);
          setLoading(false);
        }
      );

      return () => unsubscribe();
    } catch (err: any) {
      setError(err.message);
      setLoading(false);
    }
  }, [path]);

  return { removedKeys, loading, error };
};

/**
 * Hook to read data once (not realtime)
 */
export const useReadOnce = (path: string | null) => {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!path) {
      setLoading(false);
      return;
    }

    const fetchData = async () => {
      try {
        const result = await readData(path);
        setData(result);
        setLoading(false);
        setError(null);
      } catch (err: any) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchData();
  }, [path]);

  return { data, loading, error };
};

/**
 * Hook to write data to realtime database
 */
export const useRealtimeWrite = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const write = useCallback(async (path: string, data: any) => {
    setLoading(true);
    setError(null);
    try {
      await setData(path, data);
      setLoading(false);
    } catch (err: any) {
      setError(err.message);
      setLoading(false);
      throw err;
    }
  }, []);

  const updateValue = useCallback(async (path: string, data: any) => {
    setLoading(true);
    setError(null);
    try {
      await updateData(path, data);
      setLoading(false);
    } catch (err: any) {
      setError(err.message);
      setLoading(false);
      throw err;
    }
  }, []);

  const pushValue = useCallback(async (path: string, data: any) => {
    setLoading(true);
    setError(null);
    try {
      const id = await pushData(path, data);
      setLoading(false);
      return id;
    } catch (err: any) {
      setError(err.message);
      setLoading(false);
      throw err;
    }
  }, []);

  const deleteValue = useCallback(async (path: string) => {
    setLoading(true);
    setError(null);
    try {
      await deleteData(path);
      setLoading(false);
    } catch (err: any) {
      setError(err.message);
      setLoading(false);
      throw err;
    }
  }, []);

  return { write, updateValue, pushValue, deleteValue, loading, error };
};

/**
 * Combined hook for reading and writing
 */
export const useRealtimeValue = (path: string | null) => {
  const { data, loading: readLoading, error: readError } = useRealtimeData(path);
  const { write, updateValue, loading: writeLoading, error: writeError } = useRealtimeWrite();

  return {
    data,
    loading: readLoading || writeLoading,
    error: readError || writeError,
    write,
    updateValue
  };
};
