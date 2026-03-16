'use client';

import { useState, useEffect } from 'react';
import { Article } from '@/lib/types';
import { mockArticles } from '@/lib/data';
import Sidebar from '@/components/Sidebar';
import BottomNav from '@/components/BottomNav';
import MasonryGrid from '@/components/MasonryGrid';
import MobileCarousel from '@/components/MobileCarousel';
import { Category } from '@/lib/types';

export default function Saved() {
  const [savedArticles, setSavedArticles] = useState<Article[]>([]);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    const savedIds = localStorage.getItem('savedArticles');
    if (savedIds) {
      const ids = JSON.parse(savedIds) as string[];
      const saved = mockArticles.filter(a => ids.includes(a.id));
      setSavedArticles(saved);
    }
  }, []);

  const handleSave = (article: Article) => {
    const savedIds = JSON.parse(localStorage.getItem('savedArticles') || '[]') as string[];
    let newSaved: string[];
    if (savedIds.includes(article.id)) {
      newSaved = savedIds.filter((id: string) => id !== article.id);
    } else {
      newSaved = [...savedIds, article.id];
    }
    localStorage.setItem('savedArticles', JSON.stringify(newSaved));
    const updated = mockArticles.filter(a => newSaved.includes(a.id));
    setSavedArticles(updated);
  };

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
              Saved
            </h1>
          </div>
        </header>

        {/* Desktop Header */}
        <header className="hidden lg:block px-8 pt-8 pb-4">
          <h1 className="text-3xl font-bold mb-2">Saved Articles</h1>
          <p className="text-[#888888]">Your bookmarked design stories</p>
        </header>

        {/* Content */}
        <div className="px-0">
          {savedArticles.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 px-8 text-center">
              <svg className="w-16 h-16 text-[#E5E5E5] mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
              <h2 className="text-lg font-medium text-[#000000] mb-2">No saved articles yet</h2>
              <p className="text-sm text-[#888888]">Save articles to read them later</p>
            </div>
          ) : (
            <>
              {/* Mobile */}
              <div className="lg:hidden pb-24">
                <MobileCarousel
                  articles={savedArticles}
                  onSave={handleSave}
                  savedIds={new Set(savedArticles.map(a => a.id))}
                />
              </div>

              {/* Desktop */}
              <div className="hidden lg:block px-8 pb-8">
                <MasonryGrid
                  articles={savedArticles}
                  onSave={handleSave}
                  savedIds={new Set(savedArticles.map(a => a.id))}
                />
              </div>
            </>
          )}
        </div>
      </main>

      <BottomNav />
    </div>
  );
}
