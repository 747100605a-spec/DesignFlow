'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { mockArticles } from '@/lib/data';
import Sidebar from '@/components/Sidebar';
import BottomNav from '@/components/BottomNav';

export default function Profile() {
  const [savedCount, setSavedCount] = useState(0);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    const savedIds = localStorage.getItem('savedArticles');
    if (savedIds) {
      setSavedCount(JSON.parse(savedIds).length);
    }
  }, []);

  if (!isClient) {
    return null;
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Desktop Sidebar */}
      <Sidebar
        activeCategory="Product Design"
        onCategoryChange={() => {}}
      />

      {/* Main Content */}
      <main className="lg:ml-[280px] min-h-screen pb-20 lg:pb-0 px-4 lg:px-10">
        {/* Mobile Header */}
        <header className="lg:hidden sticky top-0 bg-white z-40 px-4 pt-4 pb-2">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-xl font-bold">
              Profile
            </h1>
          </div>
        </header>

        {/* Desktop Header */}
        <header className="hidden lg:block px-8 pt-8 pb-4">
          <h1 className="text-3xl font-bold mb-2">Profile</h1>
        </header>

        {/* Content */}
        <div className="px-8">
          {/* User Card */}
          <div className="bg-white rounded-xl p-6 border border-[#F5F5F5] mb-8">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-[#F5F5F5] rounded-full flex items-center justify-center">
                <svg className="w-8 h-8 text-[#888888]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <div>
                <h2 className="text-lg font-semibold text-[#000000]">Guest User</h2>
                <p className="text-sm text-[#888888]">Sign in to sync your saved articles</p>
              </div>
            </div>

            <Link
              href="/login"
              className="block w-full py-3 bg-[#0066FF] text-white text-center font-medium rounded-lg hover:bg-[#0052CC] transition-colors"
            >
              Sign In
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="bg-[#F5F5F5] rounded-xl p-4 text-center">
              <p className="text-2xl font-bold text-[#000000]">{savedCount}</p>
              <p className="text-sm text-[#888888]">Saved Articles</p>
            </div>
            <div className="bg-[#F5F5F5] rounded-xl p-4 text-center">
              <p className="text-2xl font-bold text-[#000000]">8</p>
              <p className="text-sm text-[#888888]">Categories</p>
            </div>
          </div>

          {/* Menu */}
          <div className="space-y-2">
            <Link
              href="/saved"
              className="flex items-center justify-between p-4 bg-white border border-[#F5F5F5] rounded-xl hover:bg-[#F5F5F5] transition-colors"
            >
              <div className="flex items-center gap-3">
                <svg className="w-5 h-5 text-[#888888]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
                <span className="font-medium text-[#000000]">Saved Articles</span>
              </div>
              <svg className="w-5 h-5 text-[#888888]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
              </svg>
            </Link>

            <button className="w-full flex items-center justify-between p-4 bg-white border border-[#F5F5F5] rounded-xl hover:bg-[#F5F5F5] transition-colors">
              <div className="flex items-center gap-3">
                <svg className="w-5 h-5 text-[#888888]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="font-medium text-[#000000]">Help & Feedback</span>
              </div>
              <svg className="w-5 h-5 text-[#888888]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </main>

      <BottomNav />
    </div>
  );
}
