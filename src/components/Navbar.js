// components/Navbar.js
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import clsx from 'clsx';

const navItems = [
  { href: '/upload', label: 'Data Feed' },
  // { href: '/dashboard', label: 'Dashboard' },
  // { href: '/admin', label: 'Admin' },
  { href: '/login', label: 'Login' },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="bg-white shadow-sm">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">

        <img alt="deloitte_logo" src="https://www.deloitte.com/content/dam/assets-shared/logos/png/a-d/deloitte-print.png" width="182" height="34"></img>

        <h1 className='text-xl font-bold'>Sales Pipeline Dashboard</h1>

        <nav className="flex space-x-6">
          {navItems.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={clsx(
                'text-sm font-medium hover:text-blue-700 transition-colors',
                pathname === href ? 'text-blue-700 underline' : 'text-gray-700'
              )}
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
