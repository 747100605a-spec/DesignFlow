'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Category, CATEGORIES } from '@/lib/types';
import { categoryIcons } from '@/lib/categoryIcons';

interface SidebarProps {
  activeCategory: Category;
  onCategoryChange: (category: Category) => void;
}

export default function Sidebar({ activeCategory, onCategoryChange }: SidebarProps) {
  const pathname = usePathname();

  const navItems = [
    { href: '/', label: 'Home' },
    { href: '/saved', label: 'Saved' },
    { href: '/profile', label: 'Profile' },
  ];

  return (
    <aside className="hidden lg:flex flex-col w-[280px] h-screen fixed left-0 top-0 bg-white border-r border-[#F5F5F5] z-50">
      {/* Logo */}
      <div className="px-8 py-8">
        <Link href="/" className="text-2xl tracking-tight">
          <span className="font-extralight">Design</span>
          <span className="font-bold text-[#0066FF]">Flow</span>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-6">
        <div className="mb-8">
          <h3 className="text-xs font-medium text-[#888888] uppercase tracking-wider mb-4 px-2">
            Menu
          </h3>
          <ul className="space-y-1">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    pathname === item.href
                      ? 'bg-[#0066FF] text-white'
                      : 'text-[#666666] hover:bg-[#F5F5F5]'
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Categories with Icons */}
        <div>
          <h3 className="text-xs font-medium text-[#888888] uppercase tracking-wider mb-4 px-2">
            Categories
          </h3>
          <ul className="space-y-1">
            {CATEGORIES.map((category) => (
              <li key={category}>
                <button
                  onClick={() => onCategoryChange(category)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    activeCategory === category
                      ? 'bg-[#E6F0FF] text-[#0066FF]'
                      : 'text-[#666666] hover:bg-[#F5F5F5]'
                  }`}
                >
                  {categoryIcons[category]}
                  {category}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* User Profile */}
      <div className="p-6 border-t border-[#F5F5F5]">
        <Link href="/login" className="flex items-center gap-3 p-2 -m-2 rounded-lg hover:bg-[#F5F5F5] transition-colors">
          <div className="w-10 h-10 bg-[#F5F5F5] rounded-full flex items-center justify-center">
            <svg className="w-5 h-5 text-[#888888]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </div>
          <div>
            <p className="text-sm font-medium text-[#000000]">Sign In</p>
            <p className="text-xs text-[#888888]">Access your saved items</p>
          </div>
        </Link>
      </div>
    </aside>
  );
}
