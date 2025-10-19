'use client';

import { useState, useEffect } from 'react';
import { collection, onSnapshot, query, orderBy } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import type { MenuItem } from '@/types';
import menuSample from '@/lib/menu_sample.json';

export function useMenu() {
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    setLoading(true);
    const q = query(collection(db, 'menu'), orderBy('category'), orderBy('name_lower'));

    const unsubscribe = onSnapshot(
      q,
      (querySnapshot) => {
        const items: MenuItem[] = [];
        querySnapshot.forEach((doc) => {
          items.push({ id: doc.id, ...doc.data() } as MenuItem);
        });
        setMenuItems(items);
        setLoading(false);
        setError(null);
      },
      (err) => {
        console.error('Firestore snapshot error:', err);
        console.warn('Falling back to local menu_sample.json');
        setError(err);
        setMenuItems(menuSample.map(item => ({...item, id: item.name_lower})));
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  return { menuItems, loading, error };
}
