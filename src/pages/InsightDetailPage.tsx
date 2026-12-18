import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronRight,
  Clock,
  Link2,
  Linkedin,
  Share2,
} from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { PUBLISHED_ARTICLES } from '../data/insights';
import { usePageMeta } from '../hooks/usePageMeta';
import { Button } from '../components/ui/Button';

export function InsightDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const article = PUBLISHED_ARTICLES.find((item) => item.slug === slug);
  const [copied, setCopied] = useState(false);

  usePageMeta(
    article ? article.seoTitle.replace(' | Prime Pitch', '') : 'Insight Not Found',
    article ? article.seoDescription : 'The requested insight article could not be found.'
  );

  if (!article) {
    return (
      <section className="bg-white py-24">
        <div className="mx-auto max-w-3xl px-6 text-center lg:px-8">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#FF5C07] uppercase">
            Insights
          </p>
          <h1 className="mt-3 font-display text-3xl font-medium text-[#202735]">
            Article Not Found
          </h1>
          <p className="mt-4 text-sm text-[#202735]/75">
            The requested publication is not available. Please return to the Insights library.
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

  const currentUrl =
    typeof window !== 'undefined'
      ? window.location.href
      : `https://primepitch.vercel.app/insights/${article.slug}`;

  const encodedUrl = encodeURIComponent(currentUrl);
  const encodedTitle = encodeURIComponent(article.title);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(currentUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const relatedArticles = PUBLISHED_ARTICLES.filter((a) => a.id !== article.id).slice(0, 3);

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.seoDescription,
    image: article.featuredImage,
    url: currentUrl,
    publisher: {
      '@type': 'Organization',
      name: 'Prime Pitch Consulting',
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <article className="bg-white">
        {/* Editorial Header */}
        <header className="border-b border-[#202735]/10 bg-[#F4F5F8] py-14 lg:py-20">
          <div className="mx-auto max-w-4xl px-6 lg:px-8">
            {/* Breadcrumb Navigation */}
            <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-xs">
              <Link to="/" className="text-[#5366A8] hover:text-[#FF5C07]">
                Home
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-[#202735]/40" aria-hidden="true" />
              <Link to="/insights" className="text-[#5366A8] hover:text-[#FF5C07]">
                Insights
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-[#202735]/40" aria-hidden="true" />
              <span className="text-[#202735]/70">{article.category}</span>
            </nav>

            <div className="flex flex-wrap items-center gap-3 text-xs">
              <span className="font-semibold tracking-[0.18em] text-[#FF5C07] uppercase">
                {article.category}
              </span>
              <span className="text-[#202735]/30" aria-hidden="true">
                •
              </span>
              <span className="inline-flex items-center gap-1 text-[#5366A8]">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                {article.readingTime}
              </span>
              {article.publicationDate && (
                <>
                  <span className="text-[#202735]/30" aria-hidden="true">
                    •
                  </span>
                  <span className="text-[#202735]/65">{article.publicationDate}</span>
                </>
              )}
              {article.author && (
                <>
                  <span className="text-[#202735]/30" aria-hidden="true">
                    •
                  </span>
                  <span className="text-[#202735]/75">{article.author}</span>
                </>
              )}
            </div>

            <h1 className="mt-4 font-display text-3xl leading-[1.15] font-medium text-[#202735] sm:text-5xl">
              {article.title}
            </h1>

            <p className="mt-5 text-base leading-relaxed text-[#202735]/80 sm:text-lg">
              {article.shortDescription}
            </p>

            {/* Social Share Bar */}
            <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[#202735]/10 pt-6">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.12em] text-[#5366A8] uppercase">
                <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Share</span>
              </span>
              <a
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 border border-[#202735]/15 bg-white px-3.5 py-1.5 text-xs font-medium text-[#202735] transition-colors hover:border-[#FF5C07] hover:text-[#FF5C07]"
              >
                <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
              <a
                href={`https://wa.me/?text=${encodedTitle}%20${encodedUrl}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 border border-[#202735]/15 bg-white px-3.5 py-1.5 text-xs font-medium text-[#202735] transition-colors hover:border-[#25D366] hover:text-[#25D366]"
              >
                <span>WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={handleCopyLink}
                className="inline-flex cursor-pointer items-center gap-1.5 border border-[#202735]/15 bg-white px-3.5 py-1.5 text-xs font-medium text-[#202735] transition-colors hover:border-[#FF5C07] hover:text-[#FF5C07]"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#FF5C07]" aria-hidden="true" />
                    <span>Link Copied</span>
                  </>
                ) : (
                  <>
                    <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy Link</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </header>

        {/* Featured Image */}
        <div className="mx-auto max-w-5xl px-6 pt-10 lg:px-8">
          <div className="overflow-hidden bg-[#202735]">
            <img
              src={article.featuredImage}
              alt={article.imageAlt}
              className="aspect-[16/9] w-full object-cover"
            />
          </div>
        </div>

        {/* Main Article Content */}
        <div className="mx-auto max-w-3xl px-6 py-14 lg:px-8 lg:py-20">
          <div className="space-y-10">
            {article.content.map((section) => (
              <section key={section.heading}>
                <h2 className="font-heading text-2xl font-semibold text-[#202735]">
                  {section.heading}
                </h2>
                <div className="mt-4 space-y-4 text-base leading-relaxed text-[#202735]/85">
                  {section.paragraphs.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>

          <div className="mt-14 border-t border-[#202735]/15 pt-8">
            <Link
              to="/insights"
              className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-[#5366A8] uppercase transition-colors hover:text-[#FF5C07]"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to All Insights</span>
            </Link>
          </div>
        </div>
      </article>

      {/* Related Insights */}
      <section className="border-t border-[#202735]/10 bg-[#F4F5F8] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-semibold text-[#202735] sm:text-3xl">
            Related Insights
          </h2>
          <div className="mt-8 grid gap-8 md:grid-cols-3">
            {relatedArticles.map((related) => (
              <article
                key={related.id}
                className="group flex flex-col border border-[#202735]/10 bg-white transition-colors hover:border-[#5366A8]"
              >
                <Link
                  to={`/insights/${related.slug}`}
                  className="aspect-[16/9] overflow-hidden bg-[#202735]"
                >
                  <img
                    src={related.thumbnailImage}
                    alt={related.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </Link>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <span className="text-[11px] font-semibold tracking-[0.14em] text-[#FF5C07] uppercase">
                      {related.category}
                    </span>
                    <h3 className="mt-2 font-heading text-base font-semibold text-[#202735] group-hover:text-[#5366A8]">
                      <Link to={`/insights/${related.slug}`}>{related.title}</Link>
                    </h3>
                  </div>
                  <Link
                    to={`/insights/${related.slug}`}
                    className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.14em] text-[#202735] uppercase hover:text-[#FF5C07]"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Minimal Closing CTA */}
      <section className="border-t border-[#202735]/10 bg-white py-16 lg:py-20">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-6 sm:flex-row sm:items-center lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-medium text-[#202735]">
              Let&apos;s Navigate What&apos;s Next.
            </h2>
            <p className="mt-2 text-base text-[#202735]/75">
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
