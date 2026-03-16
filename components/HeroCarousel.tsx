'use client';

import { Article } from '@/lib/types';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import { useState, useEffect } from 'react';

interface HeroCarouselProps {
  articles: Article[];
}

export default function HeroCarousel({ articles }: HeroCarouselProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted || articles.length === 0) {
    return null;
  }

  return (
    <div className="hidden lg:block w-full mb-8">
      <Swiper
        modules={[Autoplay, Pagination, Navigation]}
        spaceBetween={0}
        slidesPerView={1}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
          bulletActiveClass: '!bg-[#0066FF] !opacity-100',
          bulletClass: '!bg-white/50 !opacity-50 !w-2 !h-2',
        }}
        navigation
        className="!h-[500px] rounded-xl overflow-hidden"
        wrapperClass="!h-full"
      >
        {articles.slice(0, 5).map((article, index) => (
          <SwiperSlide key={article.id} className="!h-full">
            <div className="relative h-full w-full">
              {/* Background Image */}
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url(${article.imageUrl})` }}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
              </div>

              {/* Content */}
              <div className="relative h-full max-w-2xl flex flex-col justify-center px-12">
                {/* Featured Tag */}
                <span className="inline-block px-3 py-1 bg-[#0066FF] text-white text-xs font-bold tracking-wider uppercase mb-4 w-fit">
                  Featured
                </span>

                {/* Title */}
                <h2 className="text-4xl font-bold text-white leading-tight mb-4 line-clamp-2">
                  {article.title}
                </h2>

                {/* Description */}
                <p className="text-white/80 text-base mb-6 line-clamp-2">
                  {article.description}
                </p>

                {/* Meta & Button */}
                <div className="flex items-center gap-6">
                  <a
                    href={article.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[#0066FF] font-semibold hover:gap-3 transition-all"
                  >
                    Read Story
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </a>
                  <span className="text-white/60 text-sm">
                    {article.source}
                  </span>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
