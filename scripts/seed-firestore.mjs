import admin from 'firebase-admin';
import { readFile } from 'fs/promises';
import { resolve } from 'path';
import { config } from 'dotenv';

// Load environment variables from .env.local
config({ path: resolve(process.cwd(), '.env.local') });

async function seed() {
  console.log('Seeding Firestore database...');

  try {
    const serviceAccountPath = resolve(process.cwd(), 'serviceAccountKey.json');
    const serviceAccount = JSON.parse(await readFile(serviceAccountPath, 'utf8'));

    const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
    if (!projectId) {
      throw new Error('NEXT_PUBLIC_FIREBASE_PROJECT_ID is not set in .env.local');
    }
    
    // Check if app is already initialized
    if (!admin.apps.length) {
      admin.initializeApp({
        credential: admin.credential.cert(serviceAccount),
        projectId: projectId,
      });
    }

    const db = admin.firestore();
    const menuCollection = db.collection('menu');

    console.log('Reading menu_sample.json...');
    const menuSamplePath = resolve(process.cwd(), 'src/lib/menu_sample.json');
    const menuData = JSON.parse(await readFile(menuSamplePath, 'utf8'));

    console.log(`Found ${menuData.length} items to seed.`);
    
    // Check if collection is empty
    const snapshot = await menuCollection.limit(1).get();
    if (!snapshot.empty) {
        console.log('Menu collection is not empty. Deleting existing documents...');
        const deleteBatch = db.batch();
        const allDocs = await menuCollection.get();
        allDocs.forEach(doc => deleteBatch.delete(doc.ref));
        await deleteBatch.commit();
        console.log('Existing documents deleted.');
    }


    const batch = db.batch();
    menuData.forEach((item) => {
      // Use name_lower as document ID for easy lookup and to prevent duplicates
      const docRef = menuCollection.doc(item.name_lower);
      batch.set(docRef, item);
    });

    console.log('Writing batch to Firestore...');
    await batch.commit();

    console.log('✅ Firestore seeding completed successfully!');
  } catch (error) {
    console.error('❌ Error seeding Firestore:', error);
    if (error.code === 'ENOENT' && error.path.includes('serviceAccountKey.json')) {
      console.error('\n🚨 serviceAccountKey.json not found. Please follow the setup instructions in README.md to create and place it in the project root.');
    }
    process.exit(1);
  }
}

seed();
