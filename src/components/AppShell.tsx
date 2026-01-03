'use client';

import { usePathname } from 'next/navigation';
import { AppHeader } from './AppHeader';
import { BottomNav } from './BottomNav';

const noNavRoutes = ['/login', '/signup'];
const storeRoutes = ['/store', '/delivery']

export default function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const showAppNav = !noNavRoutes.some(path => pathname.startsWith(path)) && !storeRoutes.some(path => pathname.startsWith(path));

  return (
    <div className="relative flex min-h-screen flex-col">
      {showAppNav && <AppHeader />}
      <main className={`flex-1 ${showAppNav ? 'pb-16 md:pb-0' : ''}`}>
        {children}
      </main>
      {showAppNav && <BottomNav />}
    </div>
  );
}
