'use client';

import { Article } from '@/lib/types';
import ArticleCard from './ArticleCard';
import { motion } from 'framer-motion';

interface MasonryGridProps {
  articles: Article[];
  onSave?: (article: Article) => void;
  savedIds?: Set<string>;
}

export default function MasonryGrid({ articles, onSave, savedIds = new Set() }: MasonryGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
      {articles.map((article, index) => (
        <motion.div
          key={article.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: index * 0.05 }}
        >
          <ArticleCard
            article={article}
            onSave={onSave}
            isSaved={savedIds.has(article.id)}
          />
        </motion.div>
      ))}
    </div>
  );
}
