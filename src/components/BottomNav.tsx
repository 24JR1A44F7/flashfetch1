import Link from 'next/link';
import { Home, LayoutGrid, Package, User } from 'lucide-react';

export function BottomNav() {
  const navItems = [
    { href: '/', icon: Home, label: 'Home' },
    { href: '/#categories', icon: LayoutGrid, label: 'Categories' },
    { href: '/orders', icon: Package, label: 'Orders' },
    { href: '/profile', icon: User, label: 'Profile' },
  ];

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-background border-t z-50">
      <div className="container mx-auto flex justify-around h-16 items-center">
        {navItems.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            className="flex flex-col items-center justify-center text-muted-foreground hover:text-primary transition-colors gap-1"
          >
            <item.icon className="h-6 w-6" />
            <span className="text-xs font-medium">{item.label}</span>
          </Link>
        ))}
      </div>
    </nav>
  );
}
