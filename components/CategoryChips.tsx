'use client';

import { Category, CATEGORIES } from '@/lib/types';
import { categoryIcons } from '@/lib/categoryIcons';

interface CategoryChipsProps {
  selectedCategory: Category;
  onSelectCategory: (category: Category) => void;
  onExploreClick: () => void;
}

export default function CategoryChips({
  selectedCategory,
  onSelectCategory,
  onExploreClick,
}: CategoryChipsProps) {
  return (
    <div className="flex items-center gap-2 py-3 px-4 overflow-x-auto scrollbar-hide">
      {/* Explore button */}
      <button
        onClick={onExploreClick}
        className="flex items-center gap-1.5 px-3 py-2 bg-[#0066FF] text-white rounded-full text-sm font-medium whitespace-nowrap flex-shrink-0"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
        </svg>
        Explore
      </button>

      {/* Category chips */}
      {CATEGORIES.map((category) => (
        <button
          key={category}
          onClick={() => onSelectCategory(category)}
          className={`flex items-center gap-1.5 px-3 py-2 rounded-full text-sm font-medium whitespace-nowrap flex-shrink-0 transition-colors ${
            selectedCategory === category
              ? 'bg-[#0066FF] text-white'
              : 'bg-[#F5F5F5] text-[#666666] hover:bg-[#E6F0FF]'
          }`}
        >
          <span className="text-base">{categoryIcons[category]}</span>
          <span>{category}</span>
        </button>
      ))}

      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
}
