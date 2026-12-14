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
      {/* Page Introduction */}
      <section className="bg-architectural-grid relative overflow-hidden bg-[#202735] py-20 text-white lg:py-24">
        <GeometricWaveBg variant="dark" position="top-right" />
        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-[2px] w-7 bg-[#FF5C07]" aria-hidden="true" />
              <span className="text-xs font-semibold tracking-[0.2em] text-[#9DA8CF] uppercase">
                Insights & Perspectives
              </span>
            </div>
            <h1 className="text-3xl leading-tight font-semibold text-white sm:text-5xl">
              Perspectives for a Changing Business Landscape
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#D9D9D9] sm:text-lg">
              Business decisions are shaped by evolving markets, emerging technologies, capital
              dynamics and operational challenges.
            </p>
          </div>
        </div>
      </section>

      {/* Five Content Categories */}
      <section className="border-b border-[#D9D9D9] bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading
            eyebrow="Editorial Focus Areas"
            title="Five Core Themes"
            description="Our perspectives focus on the strategic dimensions that define modern enterprise performance."
          />

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {INSIGHT_CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() =>
                    setSelectedCategory((prev) => (prev === category.id ? 'all' : category.id))
                  }
                  className={`flex cursor-pointer flex-col border p-7 text-left transition-colors ${
                    isSelected
                      ? 'border-[#FF5C07] bg-[#202735] text-white'
                      : 'border-[#D9D9D9] bg-white text-[#202735] hover:border-[#5366A8]'
                  }`}
                >
                  <span
                    className={`text-xs font-semibold tracking-[0.2em] uppercase ${
                      isSelected ? 'text-[#FF5C07]' : 'text-[#FF5C07]'
                    }`}
                  >
                    {category.number}
                  </span>
                  <h2
                    className={`mt-3 text-lg font-semibold ${
                      isSelected ? 'text-white' : 'text-[#202735]'
                    }`}
                  >
                    {category.title}
                  </h2>
                  <p
                    className={`mt-2.5 text-sm leading-relaxed ${
                      isSelected ? 'text-[#D9D9D9]' : 'text-[#202735]/80'
                    }`}
                  >
                    {category.description}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Highlight Banner */}
          <div className="mt-12 border-l-4 border-[#FF5C07] bg-[#202735] px-8 py-6 text-white">
            <p className="font-[var(--font-heading)] text-base font-semibold tracking-[0.14em] uppercase sm:text-lg">
              INFORMED PERSPECTIVES. BETTER BUSINESS CONVERSATIONS.
            </p>
          </div>
        </div>
      </section>

      {/* Published Articles / Professional Empty State */}
      <section className="bg-[#D9D9D9]/20 py-20 lg:py-24">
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
                className="cursor-pointer text-xs font-semibold tracking-[0.14em] text-[#5366A8] uppercase underline underline-offset-4 hover:text-[#FF5C07]"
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
            <div className="mt-12 border border-[#D9D9D9] bg-white p-10 text-center sm:p-14">
              <div className="mx-auto flex h-12 w-12 items-center justify-center bg-[#202735] text-white">
                <BookOpen className="h-5 w-5 text-[#FF5C07]" aria-hidden="true" />
              </div>
              <h3 className="mt-5 text-xl font-semibold text-[#202735]">
                Editorial Publications Coming Soon
              </h3>
              <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#202735]/80">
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
