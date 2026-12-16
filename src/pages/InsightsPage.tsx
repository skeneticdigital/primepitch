import { useState } from 'react';
import { BookOpen } from 'lucide-react';
import { INSIGHT_CATEGORIES, PUBLISHED_ARTICLES } from '../data/insights';
import { usePageMeta } from '../hooks/usePageMeta';
import { BlogCard } from '../components/ui/BlogCard';
import { CtaSection } from '../components/ui/CtaSection';
import { GeometricWaveBg } from '../components/ui/GeometricWaveBg';
import { SectionHeading } from '../components/ui/SectionHeading';

export function InsightsPage() {
  usePageMeta(
    'Insights',
    'Perspectives for a changing business landscape across capital, people, digital transformation, infrastructure and supply chain.'
  );

  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const filteredArticles =
    selectedCategory === 'all'
      ? PUBLISHED_ARTICLES
      : PUBLISHED_ARTICLES.filter((article) => article.categoryId === selectedCategory);

  const getCategoryTitle = (categoryId: string) =>
    INSIGHT_CATEGORIES.find((cat) => cat.id === categoryId)?.title ?? 'Insights';

  return (
    <>
      {/* Editorial Journal Masthead Hero */}
      <section className="relative overflow-hidden border-b-2 border-[#101D35] bg-white py-20 lg:py-24">
        <GeometricWaveBg variant="light" position="top-right" />
        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <div className="mb-4 flex items-center gap-3">
                <span className="h-[2px] w-8 bg-[#C5A36A]" aria-hidden="true" />
                <span className="text-[11px] font-semibold tracking-[0.22em] text-[#203D65] uppercase">
                  Insights & Perspectives
                </span>
              </div>
              <h1 className="text-4xl leading-[1.1] font-medium text-[#101D35] sm:text-5xl lg:text-[56px]">
                Perspectives for a Changing Business Landscape.
              </h1>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#101D35]/75 sm:text-base">
              Business decisions are shaped by evolving markets, emerging technologies, capital
              dynamics and operational challenges.
            </p>
          </div>
        </div>
      </section>

      {/* Five Editorial Themes — Ruled Journal Index */}
      <section className="border-b border-[#101D35]/15 bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading
            eyebrow="Editorial Focus Areas"
            title="Five Core Themes"
            description="Our perspectives focus on the strategic dimensions that define modern enterprise performance."
          />

          <div className="mt-12 divide-y divide-[#101D35]/10 border-y border-[#101D35]">
            {INSIGHT_CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() =>
                    setSelectedCategory((prev) => (prev === category.id ? 'all' : category.id))
                  }
                  className={`grid w-full cursor-pointer items-baseline gap-4 px-4 py-7 text-left transition-colors sm:grid-cols-12 ${
                    isSelected
                      ? 'bg-[#101D35] text-white'
                      : 'bg-white text-[#101D35] hover:bg-[#F5F4F0]'
                  }`}
                >
                  <div className="flex items-baseline gap-4 sm:col-span-5">
                    <span className="font-[var(--font-heading)] text-2xl text-[#C5A36A]">
                      {category.number}
                    </span>
                    <h2
                      className={`text-xl font-medium sm:text-2xl ${
                        isSelected ? 'text-white' : 'text-[#101D35]'
                      }`}
                    >
                      {category.title}
                    </h2>
                  </div>
                  <p
                    className={`text-sm leading-relaxed sm:col-span-7 ${
                      isSelected ? 'text-[#D9D9D9]' : 'text-[#101D35]/75'
                    }`}
                  >
                    {category.description}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Highlight Banner */}
          <div className="mt-14 border-l-4 border-[#C5A36A] bg-[#101D35] px-8 py-7 text-white">
            <p className="font-[var(--font-heading)] text-xl font-medium tracking-[0.04em] sm:text-2xl">
              INFORMED PERSPECTIVES. BETTER BUSINESS CONVERSATIONS.
            </p>
          </div>
        </div>
      </section>

      {/* Published Articles / Dignified Empty State */}
      <section className="bg-[#F5F4F0] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Publications"
              title="Latest Insights"
              description={
                selectedCategory === 'all'
                  ? 'Viewing all insight categories.'
                  : `Filtered by: ${getCategoryTitle(selectedCategory)}`
              }
            />
            {selectedCategory !== 'all' && (
              <button
                type="button"
                onClick={() => setSelectedCategory('all')}
                className="cursor-pointer text-xs font-semibold tracking-[0.14em] text-[#203D65] uppercase underline underline-offset-4 hover:text-[#C5A36A]"
              >
                Show All Categories
              </button>
            )}
          </div>

          {filteredArticles.length > 0 ? (
            <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {filteredArticles.map((article) => (
                <BlogCard
                  key={article.slug}
                  article={article}
                  categoryTitle={getCategoryTitle(article.categoryId)}
                />
              ))}
            </div>
          ) : (
            <div className="mt-12 border border-[#101D35]/15 bg-white p-12 text-center sm:p-16">
              <div className="mx-auto flex h-12 w-12 items-center justify-center bg-[#101D35] text-white">
                <BookOpen className="h-5 w-5 text-[#C5A36A]" aria-hidden="true" />
              </div>
              <h3 className="mt-6 text-2xl font-medium text-[#101D35]">
                Editorial Publications Coming Soon
              </h3>
              <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#101D35]/75">
                Prime Pitch Consulting is preparing approved perspectives across our five core
                themes. Published research, briefings and commentary will appear here once released.
              </p>
            </div>
          )}
        </div>
      </section>

      <CtaSection
        eyebrow="Advisory Dialogue"
        heading="Looking for Perspective on a Specific Business Mandate?"
        description="Connect directly with our team to discuss your strategic, financial, technological or operational priorities."
        ctaLabel="Initiate a Confidential Discussion"
        ctaTo="/contact"
      />
    </>
  );
}
