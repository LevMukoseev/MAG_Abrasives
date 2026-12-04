'use client';

import { useCallback, useRef, useState } from 'react';
import Image from 'next/image';
import Reveal from './Reveal';
import CategoryModal from './CategoryModal';
import { catalogCategories, type CatalogCategory } from '@/lib/catalogCategories';
import { searchCatalog } from '@/lib/catalogSearch';

// The leaflet covers grinding and cutting wheels, not all 13 categories.
const CATALOG_PDF = '/Лифлет по кругам GD-Abrasives 2026.pdf';

export default function CatalogSection() {
  const [openCategory, setOpenCategory] = useState<CatalogCategory | null>(null);
  const [query, setQuery] = useState('');
  const searchInput = useRef<HTMLInputElement>(null);
  const results = searchCatalog(catalogCategories, query);
  const resetSearch = () => {
    setQuery('');
    searchInput.current?.focus();
  };
  const closeCategory = useCallback(() => setOpenCategory(null), []);

  return (
    <section id="catalog" className="scroll-mt-24 bg-paper py-16 md:py-20">
      <div className="container mx-auto px-4">
        <Reveal>
          <div className="mb-9 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-[0.14em] text-accent">
                Каталог продукции
              </span>
              <h2 className="mt-2 text-3xl font-black leading-tight text-ink md:text-4xl">
                Абразивы и оборудование для производства
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink/75">Найдите нужную категорию по названию, размеру или задаче. В карточке можно посмотреть характеристики и перейти к заявке.</p>
            </div>
            <a
              href={CATALOG_PDF}
              download
              className="inline-flex shrink-0 items-center gap-2 rounded-lg border-2 border-ink/10 px-5 py-3 text-sm font-extrabold text-ink transition hover:border-accent hover:text-accent"
            >
              <svg aria-hidden viewBox="0 0 20 20" className="h-4 w-4" fill="currentColor">
                <path d="M10 2a1 1 0 0 1 1 1v7.586l2.293-2.293a1 1 0 1 1 1.414 1.414l-4 4a1 1 0 0 1-1.414 0l-4-4a1 1 0 1 1 1.414-1.414L9 10.586V3a1 1 0 0 1 1-1Z" />
                <path d="M3 14a1 1 0 0 1 1 1v1h12v-1a1 1 0 1 1 2 0v2a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1v-2a1 1 0 0 1 1-1Z" />
              </svg>
              Лифлет по кругам · PDF
            </a>
          </div>
        </Reveal>

        <div role="search" aria-label="Каталог продукции" className="mb-5 rounded-xl2 border border-ink/10 bg-paper-soft p-4 sm:p-5">
          <label htmlFor="catalog-search" className="mb-2 block text-sm font-bold text-ink">Поиск по каталогу</label>
          <div className="flex flex-wrap items-center gap-3 sm:flex-nowrap">
            <div className="relative w-full min-w-0 max-w-xl">
              <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-ink/60">
                <circle cx="10.5" cy="10.5" r="5.5" /><path d="m15 15 4 4" strokeLinecap="round" />
              </svg>
              <input
                ref={searchInput}
                type="search"
                id="catalog-search"
                value={query}
                maxLength={100}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Например: валки, 1400 мм, LDCO"
                aria-controls="catalog-results"
                className="form-input !pl-10"
              />
            </div>
            {query && (
              <button type="button" onClick={resetSearch} className="min-h-11 shrink-0 rounded-lg px-3 text-sm font-bold text-accent-dark hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent">Сбросить</button>
            )}
            <p role="status" className="shrink-0 text-sm tabular-nums text-ink/75">
              {query.trim() ? `Найдено: ${results.length} из ${catalogCategories.length}` : `Всего категорий: ${catalogCategories.length}`}
            </p>
          </div>
        </div>

        <div id="catalog-results" className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {results.length === 0 && (
            <div className="col-span-full rounded-xl2 border border-dashed border-ink/20 px-5 py-8 text-center">
              <p className="font-extrabold text-ink">Подходящих категорий нет</p>
              <p className="mt-2 text-sm text-ink/75">Попробуйте другое название или опишите задачу для подбора.</p>
              <a href="#form" className="mt-3 inline-flex py-2 text-sm font-bold text-accent-dark underline">Перейти к заявке</a>
            </div>
          )}
          {results.map((c) => (
            <Reveal key={c.slug} className="h-full">
              <button
                type="button"
                onClick={() => setOpenCategory(c)}
                aria-haspopup="dialog"
                className="group flex h-full w-full flex-col overflow-hidden rounded-xl2 border border-ink/10 bg-white text-left shadow-sm transition hover:border-accent/40 hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                {/* Обложка — примерно 40% высоты карточки */}
                <div className="relative h-[132px] sm:h-[152px] shrink-0 overflow-hidden bg-gradient-to-br from-paper-soft to-[#ece7e0]">
                  {c.cover ? (
                    <Image
                      src={c.cover}
                      alt=""
                      aria-hidden
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                      className="object-contain p-3 transition-transform duration-300 group-hover:scale-[1.06]"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center">
                      <span className="font-mono text-4xl font-bold text-accent/20">{c.num}</span>
                    </div>
                  )}
                  <span className="absolute left-3 top-3 rounded-md bg-white/90 px-2 py-1 font-mono text-[11px] font-bold text-accent backdrop-blur-sm">
                    {c.num}
                  </span>
                  {c.gallery.length > 0 && (
                    <span className="absolute bottom-3 right-3 rounded-md bg-ink/70 px-2 py-1 text-[11px] font-bold text-white">
                      {c.gallery.length} фото
                    </span>
                  )}
                </div>

                <div className="flex min-w-0 flex-1 flex-col p-5">
                  <h3 className="break-words text-[15.5px] font-extrabold leading-snug text-ink">{c.title}</h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-ink/70">{c.desc}</p>
                  <div className="mt-auto flex min-w-0 items-center justify-between gap-2 pt-4">
                    <span className="min-w-0 break-words font-mono text-[12px] font-semibold text-accent-dark">{c.range}</span>
                    <span
                      aria-hidden
                      className="shrink-0 rounded-md bg-paper-soft px-2 py-1 text-xs font-bold text-ink/80 transition group-hover:text-accent-dark"
                    >
                      Подробнее →
                    </span>
                  </div>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {openCategory && (
        <CategoryModal key={openCategory.slug} category={openCategory} onClose={closeCategory} />
      )}
    </section>
  );
}
