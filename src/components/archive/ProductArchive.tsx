'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ARCHIVE_CATEGORIES,
  ARCHIVE_PRODUCTS,
  type ArchiveCategory,
} from '@/data/products';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export function ProductArchive() {
  const [activeCategory, setActiveCategory] = useState<ArchiveCategory>('All');
  const sectionRef = useRef<HTMLElement | null>(null);
  const reducedMotion = useReducedMotion();

  const filteredItems = useMemo(() => {
    if (activeCategory === 'All') return ARCHIVE_PRODUCTS;
    return ARCHIVE_PRODUCTS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  useEffect(() => {
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.archive-card-anim',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.05,
          duration: 0.65,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        }
      );
    }, sectionRef);

    const raf = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => {
      cancelAnimationFrame(raf);
      ctx.revert();
    };
  }, [activeCategory, reducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="archive"
      data-chapter="8"
      data-theme="light"
      className="relative w-full bg-white px-[var(--gutter)] py-24 text-[#1D1D1F] sm:py-32"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-[#E8E8ED] pb-10">
          <div>
            <span className="tech-label text-[#86868B]">CHAPTER 08 · THE ARCHIVE</span>
            <h2 className="display-chapter mt-2 text-[#1D1D1F]">
              A collection of ideas.
            </h2>
          </div>
          <p className="max-w-md text-[15px] leading-relaxed text-[#424245] sm:text-[17px]">
            Verified hardware across Apple’s current lineup — curated as an industrial design index
            with direct links to official specifications.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter hardware archive by product family"
          className="mt-8 flex flex-wrap items-center gap-2"
        >
          {ARCHIVE_CATEGORIES.map((category) => {
            const active = category === activeCategory;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(category)}
                className={`rounded-full px-4 py-2 text-[13px] font-medium tracking-[-0.01em] transition ${
                  active
                    ? 'bg-[#1D1D1F] text-white'
                    : 'bg-[#F5F5F7] text-[#424245] hover:bg-[#E8E8ED] hover:text-[#1D1D1F]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Asymmetric Editorial Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-12">
          {filteredItems.map((item) => {
            const isLead = item.featured && activeCategory !== 'Vision Pro';
            const useContain =
              item.transparent ||
              item.id === 'arch-macbook-pro' ||
              item.id === 'arch-mac-mini' ||
              item.id === 'arch-iphone-17e';

            return (
              <article
                key={item.id}
                className={`archive-card-anim group flex flex-col justify-between overflow-hidden rounded-3xl border border-[#E8E8ED] bg-[#FAFAFA] transition duration-500 hover:border-[#86868B]/40 hover:bg-[#F5F5F7] ${
                  isLead ? 'md:col-span-6 lg:col-span-8' : 'md:col-span-6 lg:col-span-4'
                }`}
              >
                <div className="p-6 pb-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="tech-label text-[#86868B]">{item.category}</span>
                    <span className="tech-label text-[#86868B]">{item.generation}</span>
                  </div>
                  <h3 className="font-display mt-2 text-2xl font-semibold tracking-[-0.02em] text-[#1D1D1F] sm:text-[28px]">
                    {item.name}
                  </h3>
                  <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#424245]">
                    {item.summary}
                  </p>
                </div>

                <div
                  className={`relative mx-4 overflow-hidden rounded-2xl bg-white ${
                    isLead ? 'h-64 sm:h-80' : 'h-56 sm:h-64'
                  } flex items-center justify-center`}
                >
                  <img
                    src={item.image}
                    alt={`${item.name} — ${item.generation}`}
                    loading="lazy"
                    className={
                      useContain
                        ? 'max-h-[82%] max-w-[88%] object-contain transition-transform duration-700 ease-out group-hover:scale-[1.03]'
                        : 'h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]'
                    }
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-5">
                  <div className="flex flex-wrap gap-1.5">
                    {item.highlights.map((tag) => (
                      <span
                        key={tag}
                        className="compact-spec rounded-full border border-black/8 bg-white px-2.5 py-1 text-[#424245]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <a
                    href={item.officialUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="tech-label inline-flex items-center gap-1.5 text-[#1D1D1F] transition group-hover:translate-x-0.5"
                  >
                    <span>OFFICIAL PAGE</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
