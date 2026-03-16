'use client';

import { Category, CATEGORIES } from '@/lib/types';
import { motion } from 'framer-motion';

interface CategoryBarProps {
  activeCategory: Category;
  onCategoryChange: (category: Category) => void;
}

export default function CategoryBar({ activeCategory, onCategoryChange }: CategoryBarProps) {
  return (
    <div className="w-full overflow-x-auto hide-scrollbar py-3 px-2 md:px-0">
      <div className="flex gap-2 min-w-max">
        {CATEGORIES.map((category) => (
          <motion.button
            key={category}
            onClick={() => onCategoryChange(category)}
            className={`px-4 h-10 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
              activeCategory === category
                ? 'bg-[#0066FF] text-white'
                : 'bg-[#F5F5F5] text-[#666666] hover:bg-[#E5E5E5]'
            }`}
            whileTap={{ scale: 0.95 }}
          >
            {category}
          </motion.button>
        ))}
      </div>
    </div>
  );
}
