import { ArrowLeft, Calendar } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { INSIGHT_CATEGORIES, PUBLISHED_ARTICLES } from '../data/insights';
import { usePageMeta } from '../hooks/usePageMeta';
import { CtaSection } from '../components/ui/CtaSection';

export function InsightDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const article = PUBLISHED_ARTICLES.find((item) => item.slug === slug);

  usePageMeta(
    article ? article.title : 'Insight Not Found',
    article ? article.summary : 'The requested insight article could not be found.'
  );

  if (!article) {
    return (
      <section className="bg-white py-24">
        <div className="mx-auto max-w-3xl px-6 text-center lg:px-8">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#FF5C07] uppercase">
            Insights
          </p>
          <h1 className="mt-3 text-3xl font-semibold text-[#202735]">Article Not Found</h1>
          <p className="mt-4 text-sm text-[#202735]/80">
            The requested publication is not available. Please return to the Insights overview.
          </p>
          <div className="mt-8">
            <Link
              to="/insights"
              className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-[#5366A8] uppercase hover:text-[#FF5C07]"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Insights</span>
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const categoryTitle =
    INSIGHT_CATEGORIES.find((cat) => cat.id === article.categoryId)?.title ?? 'Insights';

  return (
    <>
      <article>
        <header className="bg-architectural-grid bg-[#202735] py-20 text-white">
          <div className="mx-auto max-w-4xl px-6 lg:px-8">
            <Link
              to="/insights"
              className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-[#9DA8CF] uppercase hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to Insights</span>
            </Link>
            <div className="mt-6 flex flex-wrap items-center gap-4 text-xs text-[#9DA8CF]">
              <span className="font-semibold tracking-[0.16em] text-[#FF5C07] uppercase">
                {categoryTitle}
              </span>
              <span aria-hidden="true">•</span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                {article.publishDate}
              </span>
            </div>
            <h1 className="mt-4 text-3xl leading-tight font-semibold text-white sm:text-5xl">
              {article.title}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#D9D9D9] sm:text-lg">
              {article.summary}
            </p>
          </div>
        </header>

        <div className="bg-white py-16 lg:py-20">
          <div className="mx-auto max-w-3xl space-y-6 px-6 text-base leading-relaxed text-[#202735]/90 lg:px-8">
            {article.body.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
        </div>
      </article>

      <CtaSection
        eyebrow="Continue the Conversation"
        heading="Discuss This Topic with Our Advisory Team."
        description="Connect with Prime Pitch Consulting to explore how these perspectives apply to your organisation."
        ctaLabel="Initiate a Confidential Discussion"
        ctaTo="/contact"
      />
    </>
  );
}
