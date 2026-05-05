'use client';

import { useState, useEffect } from 'react';

const VIEWED_KEY = 'viewed_notifications';

export function useViewed() {
  const [viewedIds, setViewedIds] = useState<Set<string>>(new Set());

  useEffect(() => {
    const stored = localStorage.getItem(VIEWED_KEY);
    if (stored) {
      try {
        setViewedIds(new Set(JSON.parse(stored)));
      } catch (e) {
        console.error('Storage error', e);
      }
    }
  }, []);

  const markViewed = (id: string) => {
    setViewedIds((prev) => {
      if (prev.has(id)) return prev;
      const next = new Set(prev).add(id);
      localStorage.setItem(VIEWED_KEY, JSON.stringify(Array.from(next)));
      return next;
    });
  };

  return { isViewed: (id: string) => viewedIds.has(id), markViewed };
}
