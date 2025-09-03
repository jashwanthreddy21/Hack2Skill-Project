import { useState, useCallback } from 'react';
import { getFirestore, collection, doc, updateDoc, addDoc, deleteDoc } from 'firebase/firestore';

/**
 * Custom hook for Firebase operations with offline support
 * Provides functionality for executing Firestore operations with error handling and offline detection
 */
const useFirebaseOperation = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isOffline, setIsOffline] = useState(false);

  // Check network status on hook initialization
  useState(() => {
    const handleOnlineStatus = () => setIsOffline(!navigator.onLine);
    setIsOffline(!navigator.onLine);
    
    window.addEventListener('online', handleOnlineStatus);
    window.addEventListener('offline', handleOnlineStatus);
    
    return () => {
      window.removeEventListener('online', handleOnlineStatus);
      window.removeEventListener('offline', handleOnlineStatus);
    };
  }, []);

  /**
   * Execute a Firebase operation with error handling and offline detection
   * @param {Function} operation - The Firebase operation to execute
   * @param {Object} options - Options for the operation
   * @param {Function} onSuccess - Callback on successful operation
   * @param {Function} onError - Callback on operation error
   */
  const executeOperation = useCallback(async (operation, options = {}, onSuccess, onError) => {
    if (isOffline) {
      setError('You are currently offline. Changes will be synced when you reconnect.');
      if (onError) onError('offline');
      return;
    }

    setLoading(true);
    setError(null);
    
    try {
      const db = getFirestore();
      const result = await operation(db, options);
      
      if (onSuccess) onSuccess(result);
      setLoading(false);
      return result;
    } catch (err) {
      console.error('Firebase operation error:', err);
      setError(err.message || 'An error occurred during the operation');
      if (onError) onError(err);
      setLoading(false);
      return null;
    }
  }, [isOffline]);

  /**
   * Helper function to update a document
   */
  const updateDocument = useCallback((collectionName, docId, data, onSuccess, onError) => {
    return executeOperation(
      async (db) => {
        const docRef = doc(db, collectionName, docId);
        await updateDoc(docRef, data);
        return { id: docId, ...data };
      },
      {},
      onSuccess,
      onError
    );
  }, [executeOperation]);

  /**
   * Helper function to add a document
   */
  const addDocument = useCallback((collectionName, data, onSuccess, onError) => {
    return executeOperation(
      async (db) => {
        const collectionRef = collection(db, collectionName);
        const docRef = await addDoc(collectionRef, data);
        return { id: docRef.id, ...data };
      },
      {},
      onSuccess,
      onError
    );
  }, [executeOperation]);

  /**
   * Helper function to delete a document
   */
  const deleteDocument = useCallback((collectionName, docId, onSuccess, onError) => {
    return executeOperation(
      async (db) => {
        const docRef = doc(db, collectionName, docId);
        await deleteDoc(docRef);
        return { id: docId };
      },
      {},
      onSuccess,
      onError
    );
  }, [executeOperation]);

  return {
    loading,
    error,
    isOffline,
    executeOperation,
    updateDocument,
    addDocument,
    deleteDocument
  };
};

export default useFirebaseOperation;