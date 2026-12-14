import { ArrowRight, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { InsightArticle } from '../../data/insights';

interface BlogCardProps {
  article: InsightArticle;
  categoryTitle: string;
}

export function BlogCard({ article, categoryTitle }: BlogCardProps) {
  return (
    <article className="group flex flex-col overflow-hidden border border-[#D9D9D9] bg-white transition-colors duration-200 hover:border-[#5366A8]">
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#202735]">
        {article.thumbnailUrl ? (
          <img
            src={article.thumbnailUrl}
            alt={article.thumbnailAlt ?? article.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
        ) : (
          <div className="bg-architectural-grid flex h-full w-full items-end p-5">
            <span className="border border-[#9DA8CF]/40 bg-[#202735]/80 px-3 py-1 text-[11px] font-semibold tracking-[0.15em] text-[#9DA8CF] uppercase">
              {categoryTitle}
            </span>
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <div className="flex items-center gap-3 text-xs text-[#7186B8]">
            <span className="font-semibold tracking-[0.12em] text-[#5366A8] uppercase">
              {categoryTitle}
            </span>
            <span aria-hidden="true">•</span>
            <span className="inline-flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
              {article.publishDate}
            </span>
          </div>
          <h3 className="mt-3 text-xl font-semibold text-[#202735] group-hover:text-[#5366A8]">
            {article.title}
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-[#202735]/75">{article.summary}</p>
        </div>
        <div className="mt-6 pt-4 border-t border-[#D9D9D9]/70">
          <Link
            to={`/insights/${article.slug}`}
            className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.12em] text-[#202735] uppercase transition-colors hover:text-[#FF5C07]"
          >
            <span>Read More</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
