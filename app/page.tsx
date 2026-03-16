'use client';

import { useState, useEffect } from 'react';
import { Category, Article } from '@/lib/types';
import { mockArticles } from '@/lib/data';
import Sidebar from '@/components/Sidebar';
import BottomNav from '@/components/BottomNav';
import MasonryGrid from '@/components/MasonryGrid';
import HeroCarousel from '@/components/HeroCarousel';
import ProfileDrawer from '@/components/ProfileDrawer';
import CategorySelector from '@/components/CategorySelector';
import CategoryChips from '@/components/CategoryChips';
import MobileArticleGrid from '@/components/MobileArticleGrid';

export default function Home() {
  const [activeCategory, setActiveCategory] = useState<Category>('Product Design');
  const [savedArticles, setSavedArticles] = useState<Set<string>>(new Set());
  const [filteredArticles, setFilteredArticles] = useState<Article[]>(mockArticles);
  const [isClient, setIsClient] = useState(false);
  const [profileDrawerOpen, setProfileDrawerOpen] = useState(false);
  const [categorySelectorOpen, setCategorySelectorOpen] = useState(false);

  useEffect(() => {
    setIsClient(true);
    const saved = localStorage.getItem('savedArticles');
    if (saved) {
      setSavedArticles(new Set(JSON.parse(saved)));
    }
  }, []);

  useEffect(() => {
    setFilteredArticles(mockArticles.filter(a => a.category === activeCategory));
  }, [activeCategory]);

  const handleSave = (article: Article) => {
    const newSaved = new Set(savedArticles);
    if (newSaved.has(article.id)) {
      newSaved.delete(article.id);
    } else {
      newSaved.add(article.id);
    }
    setSavedArticles(newSaved);
    localStorage.setItem('savedArticles', JSON.stringify([...newSaved]));
  };

  if (!isClient) {
    return null;
  }

  return (
    <div className="min-h-screen bg-white w-full">
      {/* Desktop Sidebar - hidden on mobile, fixed on desktop */}
      <Sidebar
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
      />

      {/* Main Content */}
      <main className="lg:ml-[280px] min-h-screen pb-20 lg:pb-0 px-0 lg:px-10 w-full">
        {/* Mobile Header - DesignFlow logo, search, notification */}
        <header className="lg:hidden sticky top-0 bg-white z-40 px-4 pt-4">
          <div className="flex items-center justify-between mb-2">
            {/* Logo */}
            <h1 className="text-xl font-bold">
              <span className="font-extralight">Design</span>
              <span className="font-bold text-[#0066FF]">Flow</span>
            </h1>

            {/* Right side icons */}
            <div className="flex items-center gap-2">
              {/* Search Icon */}
              <button className="w-8 h-8 bg-[#F5F5F5] rounded-full flex items-center justify-center">
                <svg className="w-4 h-4 text-[#888888]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>

              {/* Notification Bell */}
              <button className="w-8 h-8 bg-[#F5F5F5] rounded-full flex items-center justify-center relative">
                <svg className="w-4 h-4 text-[#888888]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>

              {/* Avatar */}
              <button
                onClick={() => setProfileDrawerOpen(true)}
                className="w-8 h-8 bg-[#F5F5F5] rounded-full flex items-center justify-center"
              >
                <svg className="w-5 h-5 text-[#888888]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </button>
            </div>
          </div>
        </header>

        {/* Desktop Header */}
        <header className="hidden lg:block px-8 pt-8 pb-0">
          <h1 className="text-3xl font-bold mb-2">Discover</h1>
          <p className="text-[#888888]">Curated design news for designers</p>
        </header>

        {/* Hero Carousel - Both Mobile and Desktop */}
        <div className="lg:px-8">
          <HeroCarousel articles={mockArticles} />
        </div>

        {/* Category Chips - Mobile */}
        <div className="lg:hidden">
          <CategoryChips
            selectedCategory={activeCategory}
            onSelectCategory={setActiveCategory}
            onExploreClick={() => setCategorySelectorOpen(true)}
          />
        </div>

        {/* Content */}
        <div className="px-0">
          {/* Mobile: Double Column Grid */}
          <div className="lg:hidden">
            <MobileArticleGrid
              articles={filteredArticles}
              onSave={handleSave}
              savedIds={savedArticles}
            />
          </div>

          {/* Desktop: Masonry Grid */}
          <div className="hidden lg:block px-8 pb-8">
            <MasonryGrid
              articles={filteredArticles}
              onSave={handleSave}
              savedIds={savedArticles}
            />
          </div>
        </div>
      </main>

      {/* Bottom Navigation - Mobile Only */}
      <BottomNav
        onCategoriesClick={() => setCategorySelectorOpen(true)}
        onProfileClick={() => setProfileDrawerOpen(true)}
      />

      {/* Category Selector - Slide-up Panel */}
      <CategorySelector
        isOpen={categorySelectorOpen}
        onClose={() => setCategorySelectorOpen(false)}
        selectedCategory={activeCategory}
        onSelectCategory={setActiveCategory}
      />

      {/* Profile Drawer */}
      <ProfileDrawer
        isOpen={profileDrawerOpen}
        onClose={() => setProfileDrawerOpen(false)}
      />
    </div>
  );
}
