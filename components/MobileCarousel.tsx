'use client';

import { Article } from '@/lib/types';
import ArticleCard from './ArticleCard';
import { Swiper, SwiperSlide } from 'swiper/react';
import { FreeMode } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/free-mode';

interface MobileCarouselProps {
  articles: Article[];
  onSave?: (article: Article) => void;
  savedIds?: Set<string>;
}

export default function MobileCarousel({ articles, onSave, savedIds = new Set() }: MobileCarouselProps) {
  return (
    <Swiper
      slidesPerView="auto"
      spaceBetween={12}
      freeMode={true}
      modules={[FreeMode]}
      className="!px-2 !overflow-visible"
      wrapperClass="!overflow-visible"
    >
      {articles.map((article) => (
        <SwiperSlide
          key={article.id}
          className="!w-[280px] !overflow-visible"
        >
          <ArticleCard
            article={article}
            onSave={onSave}
            isSaved={savedIds.has(article.id)}
          />
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
