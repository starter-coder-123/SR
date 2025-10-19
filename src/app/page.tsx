import MenuDashboard from '@/components/menu/MenuDashboard';
import { Suspense } from 'react';

export default function Home() {
  return (
    <div className="container mx-auto p-4 md:p-8">
      <Suspense fallback={<p>Loading Menu...</p>}>
        <MenuDashboard />
      </Suspense>
    </div>
  );
}
