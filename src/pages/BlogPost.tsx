import { usePageContent } from '../lib/content';
import { useState, useEffect } from 'react';
import { Link, usePathname } from '../router';
import { ArrowLeft, Clock, Calendar, Loader2 } from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';
import { supabase } from '../lib/supabase';
import SEO from '../components/SEO';

export default function BlogPost() {
  const { copy } = usePageContent('BlogPost');

  const pathname = usePathname();
  const id = pathname.split('/').filter(Boolean).pop() || '';

  const [article, setArticle] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchArticle() {
      if (!id) return;
      try {
        setLoading(true);
        const isUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id);
        const { data, error } = await supabase
          .from('blog_posts')
          .select('*, blog_categories(name)')
          .eq(isUuid ? 'id' : 'slug', id)
          .single();

        if (error) throw error;
        setArticle(data);
      } catch (err) {
        console.error('Error fetching blog post:', err);
        setError('Article not found');
      } finally {
        setLoading(false);
      }
    }
    fetchArticle();
  }, [id]);

  if (loading) {
    return (
      <div className="pt-28 lg:pt-36 min-h-screen flex items-center justify-center" style={{ background: '#FAF8F3' }}>
        <div className="text-center">
          <Loader2 className="w-10 h-10 animate-spin text-sage mx-auto mb-4" />
          <p className="font-montserrat text-sm text-text-body">{copy("Intro p 1")}</p>
        </div>
      </div>
    );
  }

  if (error || !article) {
    return (
      <div className="pt-28 lg:pt-36 min-h-screen flex items-center justify-center px-6" style={{ background: '#FAF8F3' }}>
        <div className="max-w-lg w-full text-center">
          <h1 className="font-playfair text-2xl font-bold text-text-heading mb-3">{copy("Intro h1 2")}</h1>
          <p className="font-montserrat text-sm text-text-body mb-6">
            {copy("Intro p 3")}
          </p>
          <Link to="/blog" className="btn-primary">
            {copy("Intro Link 4")}
          </Link>
        </div>
      </div>
    );
  }

  const wordCount = article.content?.split(/\s+/).length || 0;
  const readTime = Math.max(3, Math.ceil(wordCount / 200));
  const dateObj = article.published_at ? new Date(article.published_at) : new Date(article.created_at);
  const formattedDate = dateObj.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return (
    <div className="pt-28 lg:pt-36 overflow-x-hidden" style={{ background: '#FAF8F3' }}>
      <SEO
        title={`${article.title} | Nutrition with Teagan`}
        description={article.excerpt || article.meta_description || ''}
      />

      <article className="px-6 pb-20">
        <div className="max-w-3xl mx-auto">
          <ScrollReveal>
            {/* Back Button */}
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-sage hover:text-sage-dark font-montserrat text-xs sm:text-sm font-bold tracking-wider uppercase transition-all duration-300 mb-8 hover:-translate-x-1"
            >
              <ArrowLeft size={16} /> {copy("Intro Link 5")}
            </Link>
          </ScrollReveal>

          <ScrollReveal>
            {/* Featured Image */}
            {article.featured_image_url && (
              <div className="rounded-[2rem] md:rounded-[2.5rem] overflow-hidden shadow-card mb-8 aspect-[16/10] md:h-[450px]">
                <img
                  src={article.featured_image_url}
                  alt={article.title}
                  className="w-full h-full object-cover"
                />
              </div>
            )}
          </ScrollReveal>

          <ScrollReveal>
            {/* Category */}
            <span className="font-montserrat text-xs font-semibold text-sage uppercase tracking-wider px-3.5 py-1.5 bg-sage/10 rounded-full mb-5 inline-block">
              {article.blog_categories?.name || 'Nutrition'}
            </span>

            {/* Title */}
            <h1 className="font-playfair text-3xl sm:text-4xl md:text-5xl font-medium text-text-primary mb-6 leading-tight">
              {article.title}
            </h1>

            {/* Meta Details */}
            <div className="flex items-center gap-4 sm:gap-6 flex-wrap border-y border-sage/15 py-4 mb-8">
              {article.author_name && (
                <span className="font-montserrat text-xs text-text-light">
                  {copy("Intro span 6")} <strong className="text-text-primary font-semibold">{article.author_name}</strong>
                </span>
              )}
              {article.author_name && <span className="w-1 h-1 rounded-full bg-sage/30" />}
              <span className="font-montserrat text-xs text-text-light flex items-center gap-1.5">
                <Calendar size={12} className="text-sage" /> {formattedDate}
              </span>
              <span className="w-1 h-1 rounded-full bg-sage/30" />
              <span className="font-montserrat text-xs text-text-light flex items-center gap-1.5">
                <Clock size={12} className="text-sage" /> {readTime} {copy("Intro span 7")}
              </span>
            </div>
          </ScrollReveal>

          <ScrollReveal>
            {/* Content Body */}
            <div className="prose prose-sage max-w-none">
              <div
                className="font-montserrat text-text-secondary text-sm sm:text-base md:text-lg leading-relaxed whitespace-pre-wrap"
                style={{ whiteSpace: 'pre-wrap' }}
              >
                {article.content}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </article>

    </div>
  );
}
