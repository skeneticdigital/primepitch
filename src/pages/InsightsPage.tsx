import { useMemo, useState } from 'react';
import { ArrowRight, Clock, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import { INSIGHT_CATEGORIES, PUBLISHED_ARTICLES } from '../data/insights';
import { CORPORATE_MEDIA } from '../data/media';
import { usePageMeta } from '../hooks/usePageMeta';
import { Button } from '../components/ui/Button';
import { GeometricWaveBg } from '../components/ui/GeometricWaveBg';

const PAGE_SIZE = 3;

export function InsightsPage() {
  usePageMeta(
    'Insights & Perspectives',
    'Explore Prime Pitch insights and perspectives on business strategy, transformation, leadership, growth and operational excellence.'
  );

  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [visibleCount, setVisibleCount] = useState<number>(PAGE_SIZE);

  const featuredArticle =
    PUBLISHED_ARTICLES.find((a) => a.featured) ?? PUBLISHED_ARTICLES[0];

  const latestArticles = PUBLISHED_ARTICLES.filter(
    (a) => a.id !== featuredArticle?.id
  ).slice(0, 3);

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PUBLISHED_ARTICLES.filter((article) => {
      const matchesCat =
        selectedCategory === 'all' || article.categoryId === selectedCategory;
      const matchesQuery =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.shortDescription.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [selectedCategory, searchQuery]);

  const displayedArticles = filteredArticles.slice(0, visibleCount);
  const hasMore = visibleCount < filteredArticles.length;

  const handleSelectTopic = (categoryId: string, scrollToAll = false) => {
    setSelectedCategory(categoryId);
    setVisibleCount(PAGE_SIZE);
    if (scrollToAll) {
      document.getElementById('all-insights')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* SECTION 01 — INSIGHTS HERO (Two-Column Editorial Layout) */}
      <section className="relative overflow-hidden border-b border-[#202735]/10 bg-white py-16 lg:py-24">
        <GeometricWaveBg variant="light" position="top-right" />
        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="mb-4 flex items-center gap-3">
                <span className="h-[2px] w-8 bg-[#FF5C07]" aria-hidden="true" />
                <span className="text-[11px] font-semibold tracking-[0.22em] text-[#5366A8] uppercase">
                  Insights &amp; Perspectives
                </span>
              </div>
              <h1 className="font-display text-4xl leading-[1.1] font-medium text-[#202735] sm:text-5xl lg:text-[54px]">
                Ideas That Shape Better Business Decisions.
              </h1>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-[#202735]/75 sm:text-lg">
                Explore ideas, perspectives and practical insights that help businesses navigate
                change, make informed decisions and create sustainable growth.
              </p>
              <div className="mt-8">
                <a
                  href="#featured-insight"
                  className="inline-flex items-center gap-2 bg-[#202735] px-6 py-3 text-xs font-semibold tracking-[0.14em] text-white uppercase transition-colors hover:bg-[#FF5C07]"
                >
                  <span>Explore Insights</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden bg-[#202735]">
                <img
                  src={CORPORATE_MEDIA.insightsHero.url}
                  alt={CORPORATE_MEDIA.insightsHero.alt}
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 02 — FEATURED INSIGHT */}
      {featuredArticle && (
        <section
          id="featured-insight"
          className="scroll-mt-24 border-b border-[#202735]/10 bg-[#F4F5F8] py-20 lg:py-24"
        >
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mb-8 flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[#FF5C07]" aria-hidden="true" />
              <span className="text-[11px] font-semibold tracking-[0.22em] text-[#5366A8] uppercase">
                Featured Perspective
              </span>
            </div>

            <article className="group grid overflow-hidden border border-[#202735]/10 bg-white lg:grid-cols-12">
              <Link
                to={`/insights/${featuredArticle.slug}`}
                className="overflow-hidden bg-[#202735] lg:col-span-7"
              >
                <img
                  src={featuredArticle.featuredImage}
                  alt={featuredArticle.imageAlt}
                  loading="lazy"
                  className="h-full min-h-[300px] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </Link>
              <div className="flex flex-col justify-between p-8 sm:p-10 lg:col-span-5 lg:p-12">
                <div>
                  <div className="flex flex-wrap items-center gap-3 text-xs">
                    <span className="font-semibold tracking-[0.16em] text-[#FF5C07] uppercase">
                      {featuredArticle.category}
                    </span>
                    <span className="text-[#202735]/30" aria-hidden="true">
                      •
                    </span>
                    <span className="inline-flex items-center gap-1 text-[#5366A8]">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      {featuredArticle.readingTime}
                    </span>
                    {featuredArticle.publicationDate && (
                      <>
                        <span className="text-[#202735]/30" aria-hidden="true">
                          •
                        </span>
                        <span className="text-[#202735]/60">
                          {featuredArticle.publicationDate}
                        </span>
                      </>
                    )}
                  </div>

                  <h2 className="mt-4 font-display text-2xl leading-snug font-medium text-[#202735] sm:text-3xl">
                    <Link
                      to={`/insights/${featuredArticle.slug}`}
                      className="transition-colors hover:text-[#5366A8]"
                    >
                      {featuredArticle.title}
                    </Link>
                  </h2>

                  <p className="mt-4 text-sm leading-relaxed text-[#202735]/75 sm:text-base">
                    {featuredArticle.shortDescription}
                  </p>
                </div>

                <div className="mt-8 border-t border-[#202735]/10 pt-6">
                  <Link
                    to={`/insights/${featuredArticle.slug}`}
                    className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-[#202735] uppercase transition-colors hover:text-[#FF5C07]"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </article>
          </div>
        </section>
      )}

      {/* SECTION 03 — LATEST INSIGHTS (3-Column Desktop Grid) */}
      <section className="border-b border-[#202735]/10 bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-2xl">
            <div className="mb-3 flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[#FF5C07]" aria-hidden="true" />
              <span className="text-[11px] font-semibold tracking-[0.22em] text-[#5366A8] uppercase">
                Editorial Collection
              </span>
            </div>
            <h2 className="font-heading text-3xl font-semibold text-[#202735] sm:text-4xl">
              Latest Insights
            </h2>
            <p className="mt-3 text-base text-[#202735]/70">
              Explore perspectives on the business challenges, opportunities and changes shaping
              organisations.
            </p>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {latestArticles.map((article) => (
              <article
                key={article.id}
                className="group flex flex-col border border-[#202735]/10 bg-white transition-colors hover:border-[#5366A8]"
              >
                <Link
                  to={`/insights/${article.slug}`}
                  className="aspect-[16/9] overflow-hidden bg-[#202735]"
                >
                  <img
                    src={article.thumbnailImage}
                    alt={article.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </Link>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-[11px]">
                      <span className="font-semibold tracking-[0.14em] text-[#FF5C07] uppercase">
                        {article.category}
                      </span>
                      <span className="text-[#5366A8]">{article.readingTime}</span>
                    </div>
                    <h3 className="mt-3 font-heading text-lg leading-snug font-semibold text-[#202735] group-hover:text-[#5366A8]">
                      <Link to={`/insights/${article.slug}`}>{article.title}</Link>
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#202735]/75">
                      {article.shortDescription}
                    </p>
                  </div>
                  <div className="mt-6 border-t border-[#202735]/10 pt-4">
                    <Link
                      to={`/insights/${article.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.14em] text-[#202735] uppercase transition-colors hover:text-[#FF5C07]"
                    >
                      <span>Read Article</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 04 — BROWSE BY TOPICS */}
      <section className="border-b border-[#202735]/10 bg-[#F4F5F8] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="mb-3 flex items-center gap-3">
                <span className="h-[2px] w-8 bg-[#FF5C07]" aria-hidden="true" />
                <span className="text-[11px] font-semibold tracking-[0.22em] text-[#5366A8] uppercase">
                  Topics
                </span>
              </div>
              <h2 className="font-heading text-3xl font-semibold text-[#202735] sm:text-4xl">
                Explore by Topic
              </h2>
            </div>
            <button
              type="button"
              onClick={() => handleSelectTopic('all', true)}
              className="cursor-pointer text-xs font-semibold tracking-[0.16em] text-[#5366A8] uppercase underline underline-offset-4 hover:text-[#FF5C07]"
            >
              All Insights
            </button>
          </div>

          <div className="mt-10 grid gap-px bg-[#202735]/10 sm:grid-cols-2 lg:grid-cols-3">
            {INSIGHT_CATEGORIES.map((topic) => {
              const isSelected = selectedCategory === topic.id;
              return (
                <button
                  key={topic.id}
                  type="button"
                  onClick={() => handleSelectTopic(topic.id, true)}
                  className={`flex cursor-pointer flex-col justify-between p-7 text-left transition-colors ${
                    isSelected
                      ? 'bg-[#202735] text-white'
                      : 'bg-white text-[#202735] hover:bg-[#202735] hover:text-white'
                  }`}
                >
                  <div>
                    <span className="font-display text-xl text-[#FF5C07]">{topic.number}</span>
                    <h3 className="mt-3 font-heading text-lg font-semibold">{topic.title}</h3>
                    <p
                      className={`mt-2 text-xs leading-relaxed ${
                        isSelected ? 'text-white/75' : 'text-[#202735]/70 group-hover:text-white/75'
                      }`}
                    >
                      {topic.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 05 — ALL INSIGHTS (Filter + Search + Load More) */}
      <section id="all-insights" className="scroll-mt-24 border-b border-[#202735]/10 bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <div className="mb-3 flex items-center gap-3">
                <span className="h-[2px] w-8 bg-[#FF5C07]" aria-hidden="true" />
                <span className="text-[11px] font-semibold tracking-[0.22em] text-[#5366A8] uppercase">
                  Complete Library
                </span>
              </div>
              <h2 className="font-heading text-3xl font-semibold text-[#202735] sm:text-4xl">
                Explore All Insights
              </h2>
            </div>

            {/* Functional Search Input */}
            <div className="relative w-full lg:w-80">
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#202735]/45"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setVisibleCount(PAGE_SIZE);
                }}
                placeholder="Search insights..."
                aria-label="Search insights by title or description"
                className="w-full border border-[#202735]/20 bg-white py-2.5 pr-4 pl-10 text-sm text-[#202735] placeholder-[#202735]/45 focus:border-[#5366A8] focus:outline-none"
              />
            </div>
          </div>

          {/* Category Filter Row */}
          <div className="mt-8 flex flex-wrap items-center gap-2 border-b border-[#202735]/10 pb-6">
            <button
              type="button"
              onClick={() => handleSelectTopic('all')}
              className={`cursor-pointer px-4 py-2 text-xs font-semibold tracking-[0.1em] uppercase transition-colors ${
                selectedCategory === 'all'
                  ? 'bg-[#202735] text-white'
                  : 'border border-[#202735]/15 bg-white text-[#202735] hover:border-[#FF5C07]'
              }`}
            >
              All Insights
            </button>
            {INSIGHT_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleSelectTopic(cat.id)}
                className={`cursor-pointer px-4 py-2 text-xs font-semibold tracking-[0.1em] uppercase transition-colors ${
                  selectedCategory === cat.id
                    ? 'bg-[#FF5C07] text-white'
                    : 'border border-[#202735]/15 bg-white text-[#202735] hover:border-[#FF5C07]'
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>

          {/* Filtered Article Grid or Empty State */}
          {displayedArticles.length > 0 ? (
            <>
              <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {displayedArticles.map((article) => (
                  <article
                    key={article.id}
                    className="group flex flex-col border border-[#202735]/10 bg-white transition-colors hover:border-[#5366A8]"
                  >
                    <Link
                      to={`/insights/${article.slug}`}
                      className="aspect-[16/9] overflow-hidden bg-[#202735]"
                    >
                      <img
                        src={article.thumbnailImage}
                        alt={article.imageAlt}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </Link>
                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <div className="flex items-center justify-between gap-2 text-[11px]">
                          <span className="font-semibold tracking-[0.14em] text-[#FF5C07] uppercase">
                            {article.category}
                          </span>
                          <span className="text-[#5366A8]">{article.readingTime}</span>
                        </div>
                        <h3 className="mt-3 font-heading text-lg leading-snug font-semibold text-[#202735] group-hover:text-[#5366A8]">
                          <Link to={`/insights/${article.slug}`}>{article.title}</Link>
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-[#202735]/75">
                          {article.shortDescription}
                        </p>
                      </div>
                      <div className="mt-6 border-t border-[#202735]/10 pt-4">
                        <Link
                          to={`/insights/${article.slug}`}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.14em] text-[#202735] uppercase transition-colors hover:text-[#FF5C07]"
                        >
                          <span>Read Article</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>

              {hasMore && (
                <div className="mt-12 text-center">
                  <Button
                    type="button"
                    variant="outline-dark"
                    size="md"
                    onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                  >
                    Load More Insights
                  </Button>
                </div>
              )}
            </>
          ) : (
            <div className="mt-10 border border-[#202735]/15 bg-[#F4F5F8] p-12 text-center">
              <h3 className="font-heading text-xl font-semibold text-[#202735]">
                No Matching Insights Found
              </h3>
              <p className="mx-auto mt-2 max-w-md text-sm text-[#202735]/70">
                Try adjusting your search term or selecting another topic category.
              </p>
              <div className="mt-6">
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={() => {
                    setSelectedCategory('all');
                    setSearchQuery('');
                    setVisibleCount(PAGE_SIZE);
                  }}
                >
                  Reset Filters
                </Button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* SECTION 06 — MINIMAL CLOSING CTA */}
      <section className="bg-[#F4F5F8] py-16 lg:py-20">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-6 sm:flex-row sm:items-center lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-medium text-[#202735] sm:text-4xl">
              Let&apos;s Navigate What&apos;s Next.
            </h2>
            <p className="mt-3 text-base text-[#202735]/75">
              Have a business challenge or an idea worth exploring? Start a conversation with our
              team.
            </p>
          </div>
          <Button to="/contact" variant="primary" size="lg">
            <span>Let&apos;s Talk</span>
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </section>
    </>
  );
}
