import { useEffect, useState } from 'react';
import { User } from '../types';
import { onAuthChange } from '../services/authService';
import { doc, onSnapshot } from 'firebase/firestore';
import { db } from '../config/firebase';

/**
 * Hook to monitor authentication changes
 */
export const useAuth = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      const unsubscribe = onAuthChange((authUser) => {
        setUser(authUser);
        setLoading(false);
      });
      return () => unsubscribe();
    } catch (err: any) {
      setError(err.message);
      setLoading(false);
    }
  }, []);

  return { user, loading, error };
};

/**
 * Hook to listen to real-time updates for a document
 */
export const useFirestoreDocument = (collectionName: string, docId: string) => {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!docId) {
      setLoading(false);
      return;
    }

    try {
      const unsubscribe = onSnapshot(
        doc(db, collectionName, docId),
        (doc) => {
          if (doc.exists()) {
            setData({
              id: doc.id,
              ...doc.data()
            });
          } else {
            setData(null);
          }
          setLoading(false);
        },
        (error) => {
          setError(error.message);
          setLoading(false);
        }
      );

      return () => unsubscribe();
    } catch (err: any) {
      setError(err.message);
      setLoading(false);
    }
  }, [collectionName, docId]);

  return { data, loading, error };
};

/**
 * Hook to listen to real-time updates for a collection query
 */
export const useFirestoreCollection = (
  collectionName: string,
  queryConstraints?: any[]
) => {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      const collectionRef = doc(db, 'collections', collectionName);
      
      const unsubscribe = onSnapshot(
        collectionRef,
        (snapshot: any) => {
          const docs = snapshot.docs?.map((doc: any) => ({
            id: doc.id,
            ...doc.data()
          })) || [];
          setData(docs);
          setLoading(false);
        },
        (error) => {
          setError(error.message);
          setLoading(false);
        }
      );

      return () => unsubscribe();
    } catch (err: any) {
      setError(err.message);
      setLoading(false);
    }
  }, [collectionName]);

  return { data, loading, error };
};
