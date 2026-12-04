import { useEffect, useState } from 'react';

import { getDatabase } from '@/lib/db';

export function useDatabaseReady() {
  const [attempt, setAttempt] = useState(0);
  const [isReady, setIsReady] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    let isActive = true;

    void getDatabase().then(
      () => {
        if (isActive) setIsReady(true);
      },
      (cause: unknown) => {
        if (isActive) {
          setError(cause instanceof Error ? cause : new Error(String(cause)));
        }
      },
    );

    return () => {
      isActive = false;
    };
  }, [attempt]);

  return {
    isReady,
    error,
    retry: () => {
      setError(null);
      setAttempt((current) => current + 1);
    },
  };
}
