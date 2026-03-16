'use client';

import { Category, CATEGORIES } from '@/lib/types';
import { categoryIcons } from '@/lib/categoryIcons';

interface CategorySelectorProps {
  isOpen: boolean;
  onClose: () => void;
  selectedCategory: Category;
  onSelectCategory: (category: Category) => void;
}

export default function CategorySelector({
  isOpen,
  onClose,
  selectedCategory,
  onSelectCategory,
}: CategorySelectorProps) {
  if (!isOpen) return null;

  const handleSelect = (category: Category) => {
    onSelectCategory(category);
    onClose();
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/40 z-50 lg:hidden"
        onClick={onClose}
      />

      {/* Slide-up Panel */}
      <div className="fixed bottom-0 left-0 right-0 bg-white rounded-t-2xl z-50 lg:hidden animate-slide-up max-h-[70vh] overflow-y-auto">
        {/* Handle bar */}
        <div className="flex justify-center py-3">
          <div className="w-10 h-1 bg-[#E5E5E5] rounded-full" />
        </div>

        {/* Title */}
        <div className="px-4 pb-4">
          <h2 className="text-lg font-semibold text-[#000000]">Select Category</h2>
        </div>

        {/* Category Grid - 3x3 */}
        <div className="grid grid-cols-3 gap-3 px-4 pb-8">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              onClick={() => handleSelect(category)}
              className={`flex flex-col items-center justify-center p-4 rounded-xl transition-all ${
                selectedCategory === category
                  ? 'bg-[#0066FF] text-white'
                  : 'bg-[#F5F5F5] text-[#666666] hover:bg-[#E6F0FF]'
              }`}
            >
              <div className="mb-2">
                {selectedCategory === category ? (
                  <span className="text-2xl">{categoryIcons[category]}</span>
                ) : (
                  <span className="text-2xl opacity-70">{categoryIcons[category]}</span>
                )}
              </div>
              <span className="text-xs font-medium text-center leading-tight">
                {category}
              </span>
            </button>
          ))}
        </div>
      </div>

      <style jsx global>{`
        @keyframes slide-up {
          from {
            transform: translateY(100%);
          }
          to {
            transform: translateY(0);
          }
        }
        .animate-slide-up {
          animation: slide-up 0.3s ease-out;
        }
      `}</style>
    </>
  );
}
