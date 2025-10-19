import { NextRequest, NextResponse } from 'next/server';
import { collection, getDocs, query, where } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import type { MenuItem } from '@/types';
import { intelligentOrderingAssistant } from '@/ai/flows/intelligent-ordering-assistant';

export async function POST(req: NextRequest) {
  try {
    const { orderRequest } = await req.json();

    if (!orderRequest) {
      return NextResponse.json({ error: 'orderRequest is required' }, { status: 400 });
    }

    // Fetch available menu items from Firestore
    const menuCollection = collection(db, 'menu');
    const q = query(menuCollection, where('available', '==', true));
    const querySnapshot = await getDocs(q);

    const menu: MenuItem[] = [];
    querySnapshot.forEach((doc) => {
      menu.push({ id: doc.id, ...doc.data() } as MenuItem);
    });

    if (menu.length === 0) {
      return NextResponse.json(
        { orderConfirmation: "I'm sorry, but there are no items available on the menu right now." },
        { status: 200 }
      );
    }

    // Call the Genkit AI flow
    const assistantResponse = await intelligentOrderingAssistant({
      orderRequest,
      menu,
    });
    
    return NextResponse.json(assistantResponse, { status: 200 });

  } catch (error) {
    console.error('Error in /api/chat:', error);
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
    return NextResponse.json({ error: 'Internal Server Error', details: errorMessage }, { status: 500 });
  }
}
