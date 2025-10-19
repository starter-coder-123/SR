'use server';

import { revalidatePath } from 'next/cache';
import { doc, updateDoc, deleteDoc, setDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import type { MenuItem } from '@/types';

export async function updateMenuItemAvailability(
  id: string,
  available: boolean
) {
  try {
    const itemRef = doc(db, 'menu', id);
    await updateDoc(itemRef, { available });
    revalidatePath('/');
    revalidatePath('/unavailable');
    return { success: true };
  } catch (error) {
    console.error('Error updating menu item availability:', error);
    return { success: false, error: 'Failed to update item.' };
  }
}

export async function removeMenuItem(item: MenuItem) {
  try {
    const itemRef = doc(db, 'menu', item.id);
    await deleteDoc(itemRef);
    revalidatePath('/');
    revalidatePath('/unavailable');
    return { success: true, removedItem: item };
  } catch (error) {
    console.error('Error removing menu item:', error);
    return { success: false, error: 'Failed to remove item.' };
  }
}

export async function addMenuItem(item: MenuItem) {
  try {
    const itemRef = doc(db, 'menu', item.id);
    await setDoc(itemRef, item);
    revalidatePath('/');
    revalidatePath('/unavailable');
    return { success: true };
  } catch (error) {
    console.error('Error adding menu item:', error);
    return { success: false, error: 'Failed to add item.' };
  }
}
