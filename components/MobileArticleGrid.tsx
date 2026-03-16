'use client';

import { Article } from '@/lib/types';
import Image from 'next/image';
import Link from 'next/link';

interface MobileArticleGridProps {
  articles: Article[];
  savedIds: Set<string>;
  onSave: (article: Article) => void;
}

export default function MobileArticleGrid({
  articles,
  savedIds,
  onSave,
}: MobileArticleGridProps) {
  return (
    <div className="grid grid-cols-2 gap-3 px-4 pb-24">
      {articles.map((article) => (
        <Link
          key={article.id}
          href={article.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group block"
        >
          <div className="relative aspect-[4/3] bg-[#F5F5F5] rounded-xl overflow-hidden mb-2">
            {/* Image */}
            {article.imageUrl && (
              <Image
                src={article.imageUrl}
                alt={article.title}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 50vw, 33vw"
              />
            )}

            {/* Save button */}
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                onSave(article);
              }}
              className="absolute top-2 right-2 w-8 h-8 bg-white/90 rounded-full flex items-center justify-center shadow-sm hover:bg-white transition-colors"
            >
              <svg
                className={`w-4 h-4 ${
                  savedIds.has(article.id) ? 'text-red-500 fill-red-500' : 'text-gray-600'
                }`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                />
              </svg>
            </button>
          </div>

          {/* Title */}
          <h3 className="text-sm font-medium text-[#000000] line-clamp-2 leading-tight mb-1 group-hover:text-[#0066FF] transition-colors">
            {article.title}
          </h3>

          {/* Source */}
          <p className="text-xs text-[#888888]">{article.source}</p>
        </Link>
      ))}
    </div>
  );
}
