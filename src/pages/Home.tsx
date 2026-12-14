import { usePageContent } from '../lib/content';
import { useEffect, useState } from 'react';
import { Link } from '../router';
import { ArrowRight, Star, Leaf, CheckCircle2, Sparkles, Sprout, Flower2 } from 'lucide-react';
import SEO from '../components/SEO';
import ScrollReveal from '../components/ScrollReveal';
import { supabase } from '../lib/supabase';

function BotanicalDivider() {
  return (
    <div className="botanical-divider mt-0 mb-8 lg:mb-10" aria-hidden="true">
      <Flower2 size={16} className="opacity-60" />
    </div>
  );
}

function useParallax() {
  const [offset, setOffset] = useState(0);
  useEffect(() => {
    if (window.matchMedia('(max-width: 1023px)').matches) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setOffset(window.scrollY));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(raf); };
  }, []);
  return offset;
}





const staticTestimonials = [
  {
    quote: 'Working with Teagan completely transformed my relationship with my hormones. After 3 months, my PCOS symptoms are practically gone.',
    name: 'Sarah M.',
    tag: 'PCOS & Hormonal Health',
  },
  {
    quote: 'I spent years struggling with IBS and nothing worked. Teagan\'s personalised approach finally gave me my life back.',
    name: 'Emma R.',
    tag: 'Gut Health',
  },
  {
    quote: 'My skin has never looked better. The inside-out approach to treating my acne was exactly what I needed.',
    name: 'Olivia K.',
    tag: 'Skin Health',
  },
];

interface ArticleItem {
  id?: string;
  slug?: string;
  category: string;
  title: string;
  excerpt: string;
  image: string;
  date: string;
}

export default function Home() {
  const { copy, ordered } = usePageContent('Home');
  const specialisations = ordered("specialisations", [
    {
    title: copy("specialisations Text 1"),
    icon: '✦',
    color: '#D6C27A', // Rich Mellow Yellow
    items: [copy("specialisations Text 2"), copy("specialisations Text 3"), copy("specialisations Text 4"), copy("specialisations Text 5"), copy("specialisations Text 6")],
    description: copy("specialisations Text 7"),
  },
    {
    title: copy("specialisations Text 8"),
    icon: '◈',
    color: '#9C8AB8', // Dark Pastel Lilac
    items: [copy("specialisations Text 9"), copy("specialisations Text 10"), copy("specialisations Text 11"), copy("specialisations Text 12"), copy("specialisations Text 13")],
    description: copy("specialisations Text 14"),
  },
    {
    title: copy("specialisations Text 15"),
    icon: '❋',
    color: '#8A9C7A', // Sage Green
    items: [copy("specialisations Text 16"), copy("specialisations Text 17"), copy("specialisations Text 18"), copy("specialisations Text 19"), copy("specialisations Text 20")],
    description: copy("specialisations Text 21"),
  },
    {
    title: copy("specialisations Text 22"),
    icon: '◉',
    color: '#C4B07A', // Gold
    items: [copy("specialisations Text 23"), copy("specialisations Text 24"), copy("specialisations Text 25"), copy("specialisations Text 26"), copy("specialisations Text 27")],
    description: copy("specialisations Text 28"),
  }
  ]);
  const steps = ordered("steps", [
    {
    number: copy("steps Text 1"),
    title: copy("steps Text 2"),
    description: copy("steps Text 3"),
  },
    {
    number: copy("steps Text 4"),
    title: copy("steps Text 5"),
    description: copy("steps Text 6"),
  },
    {
    number: copy("steps Text 7"),
    title: copy("steps Text 8"),
    description: copy("steps Text 9"),
  },
    {
    number: copy("steps Text 10"),
    title: copy("steps Text 11"),
    description: copy("steps Text 12"),
  }
  ]);
  const offset = useParallax();
  const [recentArticles, setRecentArticles] = useState<ArticleItem[]>([]);
  const [recentTestimonials, setRecentTestimonials] = useState(staticTestimonials);

  useEffect(() => {
    async function fetchHomeData() {
      try {
        const [postsRes, testRes] = await Promise.all([
          supabase
            .from('blog_posts')
            .select('*, blog_categories(name)')
            .eq('is_published', true)
            .order('published_at', { ascending: false })
            .limit(3),
          supabase
            .from('testimonials')
            .select('*')
            .eq('is_approved', true)
            .order('display_order', { ascending: true })
            .limit(3),
        ]);

        if (postsRes && postsRes.data && postsRes.data.length > 0) {
          setRecentArticles(postsRes.data.map(p => {
            const dateObj = p.published_at ? new Date(p.published_at) : new Date(p.created_at);
            return {
              id: p.id,
              slug: p.slug,
              category: p.blog_categories?.name || 'Nutrition',
              title: p.title,
              excerpt: p.excerpt || '',
              image: p.featured_image_url || 'https://images.pexels.com/photos/5473182/pexels-photo-5473182.jpeg?auto=compress&cs=tinysrgb&w=600',
              date: dateObj.toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
            };
          }));
        }

        if (testRes && testRes.data && testRes.data.length > 0) {
          setRecentTestimonials(testRes.data.map(t => ({
            quote: t.quote,
            name: t.client_name,
            tag: t.programme || 'Wellness Programme',
          })));
        }

      } catch (error) {
        console.error('Error fetching home data:', error);
      }
    }
    fetchHomeData();
  }, []);

  return (
    <div className="overflow-x-hidden flex flex-col lg:block gap-6 lg:gap-0">
      <SEO
        title="Nutrition with Teagan | Naturopathic Nutritionist"
        description="Naturopathic nutritionist supporting women through evidence-based nutrition for hormone health, gut health, skin concerns, and metabolic wellness. Book your personalised consultation today."
        keywords="naturopathic nutritionist, hormone health, gut health, PCOS, PMS, acne, skin health, IBS, bloating, metabolic wellness, online consultation"
        schema={{
          "@context": "https://schema.org",
          "@type": "HealthAndBeautyBusiness",
          "name": "Nutrition with Teagan",
          "description": "Naturopathic nutritionist supporting women through evidence-based nutrition for hormone health, gut health, skin concerns, and metabolic wellness.",
          "url": "https://nutritionwithteagan.co.uk",
          "logo": "https://nutritionwithteagan.co.uk/logo.webp",
          "priceRange": "$$",
          "image": "https://nutritionwithteagan.co.uk/girl image.webp",
          "serviceType": [
            "Naturopathic Nutrition",
            "Hormone Health",
            "Gut Health Assessment",
            "Metabolic Wellness"
          ],
          "areaServed": "Online"
        }}
      />
      {/* ─── HERO ─── */}
      <section className="relative min-h-[88vh] lg:min-h-0 flex items-center pt-28 pb-10 lg:pt-36 lg:pb-10 px-6 order-1 overflow-hidden bg-gradient-warm" style={{ order: Number(copy("Section 1 Position")) }}>
        {/* Decorative botanical blobs — soft organic shapes */}
        <div className="absolute top-20 right-0 w-[500px] h-[500px] rounded-full pointer-events-none hidden md:block animate-float-soft" style={{ background: 'radial-gradient(circle, #9C8AB8 0%, transparent 70%)', transform: `translate(30%, ${offset * -0.04}px)`, opacity: 0.2 }} />
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] rounded-full pointer-events-none hidden md:block animate-drift-slow" style={{ background: 'radial-gradient(circle, #8A9C7A 0%, transparent 70%)', transform: `translate(-30%, ${offset * 0.05}px)`, opacity: 0.18 }} />
        <div className="absolute top-1/2 left-1/4 w-[150px] h-[150px] rounded-full pointer-events-none animate-float-slow hidden lg:block" style={{ background: '#D6C27A', opacity: 0.18 }} />
        {/* Floating leaf-inspired shapes */}
        <Leaf className="absolute top-[18%] right-[8%] text-sage/15 hidden lg:block animate-float-leaf" size={42} />
        <Sprout className="absolute bottom-[22%] left-[6%] text-sage/15 hidden lg:block animate-float-soft" size={38} />
        <Leaf className="absolute top-[40%] left-[2%] text-[#D6C27A]/30 hidden xl:block animate-float-leaf" size={26} />

        <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Left Content */}
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 rounded-full px-4 py-2 mb-6 lg:mb-8 glass" style={{ border: '1.5px solid #8A9C7A' }}>
              <Leaf size={14} className="text-sage" />
              <span className="font-montserrat text-xs font-bold tracking-[0.15em] uppercase text-sage">
                {copy("Section 1 span 1")}
              </span>
            </div>

            <h1 className="font-playfair text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.12] text-text-heading mb-5 lg:mb-6">
              {copy("Section 1 h1 2")}<br />
              <em className="text-sage not-italic">{copy("Section 1 em 3")}</em> {copy("Section 1 h1 4")}<br />
              {copy("Section 1 h1 5")}
            </h1>

            <p className="font-montserrat text-base md:text-lg font-medium text-text-body leading-[1.8] mb-8 lg:mb-10 max-w-lg">
              {copy("Section 1 p 6")}
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/booking" className="btn-booking btn-pulse">
                {copy("Section 1 Link 7")}
                <ArrowRight size={15} />
              </Link>
              <Link to="/services" className="btn-outline">
                {copy("Section 1 Link 8")}
              </Link>
            </div>

          </div>

          {/* Right Image ─ responsive image heights */}
          <div className="relative w-full mt-2 lg:mt-0 lg:w-auto">
            <div className="relative z-10 rounded-[2rem] lg:rounded-[2.5rem] overflow-hidden shadow-luxury">
              <img
                src={copy("Section 1 Image 9")}
                alt={copy("Section 1 alt 10")}
                className="w-full h-[240px] sm:h-[280px] lg:h-[600px] object-cover"
              />
            </div>

            {/* Floating badge — glassmorphism */}
            <div className="hidden lg:block absolute -bottom-6 -left-8 glass rounded-2xl p-5 shadow-card z-20 max-w-[200px]">
              <div className="flex items-center gap-2 mb-2">
                <CheckCircle2 size={16} className="text-sage" />
                <span className="font-montserrat text-xs font-bold text-sage uppercase tracking-wider">{copy("Section 1 span 11")}</span>
              </div>
              <p className="font-playfair text-sm font-medium text-text-heading">{copy("Section 1 p 12")}</p>
            </div>

            {/* Floating badge 2 — glassmorphism */}
            <div className="hidden lg:block absolute -top-6 -right-4 glass-lilac rounded-2xl p-4 shadow-soft z-20">
              <p className="font-playfair text-sm font-medium text-text-heading mb-1">{copy("Section 1 p 13")}</p>
              <p className="font-montserrat text-xs font-medium text-text-body">{copy("Section 1 p 14")}</p>
            </div>

            {/* Decorative element */}
            <div className="absolute -bottom-4 -right-4 w-40 h-40 rounded-full pointer-events-none animate-float hidden xl:block" style={{ background: '#D6C27A', opacity: 0.2 }} />
          </div>
        </div>
      </section>

      {/* ─── SPECIALISATIONS ─── */}
      <section className="relative overflow-hidden py-16 lg:py-10 px-6 order-3 bg-gradient-sage-soft" style={{ order: Number(copy("Section 2 Position")) }}>
        <Leaf className="absolute top-8 left-[8%] text-sage/10 hidden lg:block animate-float-leaf" size={40} />
        <Sparkles className="absolute bottom-10 right-[10%] text-[#D6C27A]/40 hidden lg:block animate-float-soft" size={28} />
        <BotanicalDivider />
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <div className="text-center mb-16">
              <p className="section-tag">{copy("Section 2 p 1")}</p>
              <h2 className="section-title mb-4">
                {copy("Section 2 h2 2")}<br />
                <em className="not-italic text-sage">{copy("Section 2 em 3")}</em>
              </h2>
              <p className="section-subtitle max-w-2xl mx-auto">
                {copy("Section 2 p 4")}
              </p>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {specialisations.map((spec, i) => (
              <ScrollReveal key={spec.title} delay={i * 100}>
                <div className="group bg-white rounded-3xl p-8 shadow-card hover:shadow-card-hover hover:-translate-y-2 transition-all duration-500 h-full flex flex-col" style={{ border: '1px solid rgba(122, 139, 112, 0.08)' }}>
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6 text-2xl transition-transform duration-300 group-hover:scale-110"
                    style={{ background: `${spec.color}30` }}
                  >
                    <span style={{ color: spec.color }}>{spec.icon}</span>
                  </div>
                  <h3 className="font-playfair text-xl font-bold text-text-heading mb-3">{spec.title}</h3>
                  <p className="font-montserrat text-sm font-medium text-text-body leading-relaxed mb-6 flex-1">{spec.description}</p>
                  <ul className="space-y-2">
                    {spec.items.map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: spec.color }} />
                        <span className="font-montserrat text-sm font-medium text-text-body">{item}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    to="/services"
                    className="mt-6 inline-flex items-center gap-1.5 font-montserrat text-xs font-bold tracking-wider uppercase text-sage hover:text-sage-dark transition-all duration-300"
                  >
                    {copy("Section 2 Link 5")} <ArrowRight size={12} />
                  </Link>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─── ABOUT TEAGAN ─── */}
      <section className="relative overflow-hidden py-16 lg:py-10 px-6 order-4 bg-gradient-warm" style={{ order: Number(copy("Section 3 Position")) }}>
        <Flower2 className="absolute top-12 right-[5%] text-sage/10 hidden lg:block animate-float-soft" size={34} />
        <Sprout className="absolute bottom-16 left-[6%] text-[#D6C27A]/30 hidden lg:block animate-float-leaf" size={30} />
        <BotanicalDivider />
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <ScrollReveal>
            <div className="relative">
              <div className="rounded-[2.5rem] overflow-hidden shadow-luxury">
                <img
                  src={copy("Section 3 Image 1")}
                  alt={copy("Section 3 alt 2")}
                  className="w-full h-[320px] sm:h-[450px] lg:h-[520px] object-cover"
                  loading="lazy"
                />
              </div>
              <div className="absolute top-8 -right-6 glass-lilac rounded-2xl p-5 shadow-soft max-w-[180px]">
                <p className="font-playfair text-2xl font-bold text-text-heading mb-1">{copy("Section 3 p 3")}</p>
                <p className="font-montserrat text-xs font-medium text-text-body">{copy("Section 3 p 4")}</p>
              </div>
              <div className="absolute -bottom-6 left-8 glass rounded-2xl p-5 shadow-luxury">
                <div className="flex items-center gap-2 mb-1">
                  <Sparkles size={14} className="text-yellow-mellow-accent" />
                  <p className="font-montserrat text-xs font-bold text-text-heading">{copy("Section 3 p 5")}</p>
                </div>
                <p className="font-montserrat text-xs font-medium text-text-body">{copy("Section 3 p 6")}</p>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={150}>
            <div>
              <p className="section-tag">{copy("Section 3 p 7")}</p>
              <h2 className="section-title mb-6">
                {copy("Section 3 h2 8")}<br />
                <em className="not-italic text-sage-dark">{copy("Section 3 em 9")}</em>
              </h2>
              <p className="font-montserrat text-base font-medium text-text-body leading-[1.85] mb-5">
                {copy("Section 3 p 10")}
              </p>
              <p className="font-montserrat text-base font-medium text-text-body leading-[1.85] mb-8">
                {copy("Section 3 p 11")}
              </p>
              <ul className="space-y-3 mb-10">
                {[
                  copy("Details Text 113"),
                  copy("Details Text 114"),
                  copy("Details Text 115"),
                  copy("Details Text 116"),
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <CheckCircle2 size={16} className="text-sage-dark flex-shrink-0" />
                    <span className="font-montserrat text-sm font-medium text-text-body">{item}</span>
                  </li>
                ))}
              </ul>
              <Link to="/about" className="btn-primary">
                {copy("Section 3 Link 12")} <ArrowRight size={15} />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ─── HOW WE WORK TOGETHER ─── */}
      <section className="relative overflow-hidden py-16 lg:py-10 px-6 order-5 bg-gradient-sage-soft" style={{ order: Number(copy("Section 4 Position")) }}>
        <Leaf className="absolute top-10 left-[5%] text-sage/10 hidden lg:block animate-float-soft" size={36} />
        <Flower2 className="absolute bottom-12 right-[7%] text-[#D6C27A]/30 hidden lg:block animate-float-leaf" size={30} />
        <BotanicalDivider />
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <div className="text-center mb-16">
              <p className="section-tag">{copy("Section 4 p 1")}</p>
              <h2 className="section-title mb-4">{copy("Section 4 h2 2")}</h2>
              <p className="section-subtitle max-w-xl mx-auto">
                {copy("Section 4 p 3")}
              </p>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            {/* Connecting line */}
            <div className="absolute top-12 left-[12%] right-[12%] h-px hidden lg:block" style={{ background: 'rgba(122, 139, 112, 0.35)' }} />

            {steps.map((step, i) => (
              <ScrollReveal key={step.number} delay={i * 100}>
                <div className="relative flex flex-col items-start">
                  <div className="relative z-10 w-24 h-24 rounded-full bg-white shadow-card flex flex-col items-center justify-center mb-6" style={{ border: '2px solid rgba(122, 139, 112, 0.35)' }}>
                    <span className="font-playfair text-2xl font-bold text-sage-dark">{step.number}</span>
                  </div>
                  <h3 className="font-playfair text-xl font-bold text-text-heading mb-3">{step.title}</h3>
                  <p className="font-montserrat text-sm font-medium text-text-body leading-relaxed">{step.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal delay={400}>
            <div className="text-center mt-14">
              <Link to="/booking" className="btn-booking">
                {copy("Section 4 Link 4")} <ArrowRight size={15} />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ─── FEATURED PROGRAMS ─── */}
      <section className="relative overflow-hidden py-16 lg:pt-6 lg:pb-10 px-6 order-2 bg-gradient-cream-beige" style={{ order: Number(copy("Section 5 Position")) }}>
        <Sprout className="absolute top-10 right-[6%] text-sage/10 hidden lg:block animate-float-soft" size={36} />
        <Leaf className="absolute bottom-12 left-[4%] text-[#D6C27A]/30 hidden lg:block animate-float-leaf" size={28} />
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <div className="text-center mb-16">
              <p className="section-tag">{copy("Section 5 p 1")}</p>
              <h2 className="section-title mb-4">{copy("Section 5 h2 2")}</h2>
              <p className="section-subtitle">{copy("Section 5 p 3")}</p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={100}>
            <div className="text-center">
              <p className="font-montserrat text-sm font-medium text-text-body mb-8">{copy("Section 5 p 4")}</p>
              <Link to="/booking" className="btn-booking">{copy("Section 5 Link 5")} <ArrowRight size={15} /></Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ─── TESTIMONIALS ─── */}
      <section className="relative overflow-hidden py-16 lg:py-10 px-6 order-6 bg-gradient-warm" style={{ order: Number(copy("Section 6 Position")) }}>
        <Sparkles className="absolute top-12 right-[8%] text-sage/10 hidden lg:block animate-float-soft" size={30} />
        <Leaf className="absolute bottom-10 left-[9%] text-[#D6C27A]/30 hidden lg:block animate-float-leaf" size={32} />
        <BotanicalDivider />
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <div className="text-center mb-16">
              <p className="section-tag">{copy("Section 6 p 1")}</p>
              <h2 className="section-title mb-4">
                {copy("Section 6 h2 2")}<br />
                <em className="not-italic text-sage-dark">{copy("Section 6 em 3")}</em>
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-8">
            {recentTestimonials.map((t, i) => (
              <ScrollReveal key={t.name} delay={i * 100}>
                <div className="bg-white rounded-3xl p-8 shadow-card hover:shadow-card-hover hover:-translate-y-1.5 transition-all duration-500 h-full flex flex-col" style={{ border: '1px solid rgba(122, 139, 112, 0.08)' }}>
                  <div className="flex items-center gap-1 mb-6">
                    {[...Array(5)].map((_, j) => (
                      <Star key={j} size={14} className="text-yellow-mellow-dark fill-yellow-mellow-dark" />
                    ))}
                  </div>
                  <blockquote className="font-montserrat text-sm text-text-body leading-relaxed flex-1 mb-6">
                    "{t.quote}"
                  </blockquote>
                  <div>
                    <p className="font-montserrat text-sm font-bold text-text-heading">{t.name}</p>
                    <p className="font-montserrat text-xs font-semibold text-sage-dark mt-1">{t.tag}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal delay={300}>
            <div className="text-center mt-12">
              <Link to="/testimonials" className="btn-outline">
                {copy("Section 6 Link 4")} <ArrowRight size={15} />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ─── ONLINE CONSULTATIONS ─── */}
      <section className="relative overflow-hidden py-16 lg:py-10 px-6 order-7 bg-gradient-sage-soft" style={{ order: Number(copy("Section 7 Position")) }}>
        <Flower2 className="absolute top-10 left-[6%] text-sage/10 hidden lg:block animate-float-soft" size={32} />
        <Sprout className="absolute bottom-14 right-[5%] text-[#D6C27A]/30 hidden lg:block animate-float-leaf" size={34} />
        <BotanicalDivider />
        <div className="max-w-7xl mx-auto">
          <div className="rounded-[2.5rem] overflow-hidden" style={{ background: 'linear-gradient(135deg, #8A9B80 0%, #7A8B70 100%)' }}>
            <div className="grid lg:grid-cols-2 gap-0 items-center">
              <div className="p-12 lg:p-16">
                <p className="font-montserrat text-xs font-bold tracking-[0.2em] uppercase text-white mb-5">
                  {copy("Section 7 p 1")}
                </p>
                <h2 className="font-playfair text-3xl md:text-4xl font-bold text-white leading-tight mb-6">
                  {copy("Section 7 h2 2")}<br />{copy("Section 7 h2 3")}
                </h2>
                <p className="font-montserrat text-sm font-medium text-white leading-relaxed mb-8">
                  {copy("Section 7 p 4")}
                </p>
                <ul className="space-y-4 mb-10">
                  {[
                    copy("Details Text 117"),
                    copy("Details Text 118"),
                    copy("Details Text 119"),
                    copy("Details Text 120"),
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-3">
                      <CheckCircle2 size={16} className="text-white flex-shrink-0" />
                      <span className="font-montserrat text-sm font-medium text-white">{item}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  to="/booking"
                  className="inline-flex items-center gap-2 bg-white text-text-heading font-montserrat text-xs font-bold tracking-[0.15em] uppercase px-8 py-4 rounded-full transition-all duration-300 hover:shadow-luxury hover:-translate-y-0.5"
                >
                  {copy("Section 7 Link 5")} <ArrowRight size={15} />
                </Link>
              </div>
              <div className="hidden lg:block h-[480px] relative overflow-hidden">
                <img
                  src={copy("Section 7 Image 6")}
                  alt={copy("Section 7 alt 7")}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── LATEST ARTICLES ─── */}
      {recentArticles.length > 0 && (
        <section className="relative overflow-hidden py-16 lg:py-10 px-6 order-8 bg-gradient-warm" style={{ order: Number(copy("Section 8 Position")) }}>
          <Leaf className="absolute top-12 right-[7%] text-sage/10 hidden lg:block animate-float-leaf" size={34} />
          <Sparkles className="absolute bottom-12 left-[8%] text-[#D6C27A]/40 hidden lg:block animate-float-soft" size={26} />
          <BotanicalDivider />
          <div className="max-w-7xl mx-auto">
            <ScrollReveal>
              <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
                <div>
                  <p className="section-tag">{copy("Section 8 p 1")}</p>
                  <h2 className="section-title">
                    {copy("Section 8 h2 2")}<br />
                    <em className="not-italic text-sage-dark">{copy("Section 8 em 3")}</em>
                  </h2>
                </div>
                <Link to="/blog" className="btn-outline self-start">
                  {copy("Section 8 Link 4")}
                </Link>
              </div>
            </ScrollReveal>

            <div className="grid md:grid-cols-3 gap-8">
              {recentArticles.map((article, i) => (
                <ScrollReveal key={article.title} delay={i * 100}>
                  <Link to={article.slug ? `/blog/${article.slug}` : (article.id ? `/blog/${article.id}` : "/blog")} className="group block bg-white rounded-3xl overflow-hidden shadow-card hover:shadow-card-hover hover:-translate-y-2 transition-all duration-500" style={{ border: '1px solid rgba(122, 139, 112, 0.08)' }}>
                    <div className="overflow-hidden h-52">
                      <img
                        src={article.image}
                        alt={article.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        loading="lazy"
                      />
                    </div>
                    <div className="p-7">
                      <div className="flex items-center justify-between mb-4">
                        <span className="font-montserrat text-xs font-bold text-sage-dark uppercase tracking-wider px-3 py-1 rounded-full" style={{ background: 'rgba(122, 139, 112, 0.2)' }}>
                          {article.category}
                        </span>
                        <span className="font-montserrat text-xs font-medium text-text-small">{article.date}</span>
                      </div>
                      <h3 className="font-playfair text-lg font-bold text-text-heading mb-3 leading-snug group-hover:text-sage-dark transition-colors duration-300">
                        {article.title}
                      </h3>
                      <p className="font-montserrat text-sm font-medium text-text-body leading-relaxed">{article.excerpt}</p>
                    </div>
                  </Link>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ─── LUXURY CTA ─── */}
      <section className="relative overflow-hidden py-16 lg:py-10 px-6 order-9 bg-gradient-sage-soft" style={{ order: Number(copy("Section 9 Position")) }}>
        <Sprout className="absolute top-12 left-[8%] text-sage/10 hidden lg:block animate-float-soft" size={36} />
        <Flower2 className="absolute bottom-12 right-[9%] text-[#D6C27A]/30 hidden lg:block animate-float-leaf" size={32} />
        <BotanicalDivider />
        <div className="max-w-4xl mx-auto text-center">
          <ScrollReveal>
            <div className="relative">
              {/* Background decoration */}
              <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-[500px] h-[300px] rounded-full pointer-events-none" style={{ background: 'radial-gradient(ellipse, #9C8AB8 0%, transparent 70%)', opacity: 0.35 }} />

              <p className="section-tag relative z-10">{copy("Section 9 p 1")}</p>
              <h2 className="section-title mb-6 relative z-10">
                {copy("Section 9 h2 2")}<br />
                <em className="not-italic text-sage-dark">{copy("Section 9 em 3")}</em>
              </h2>
              <p className="section-subtitle mb-10 max-w-2xl mx-auto relative z-10">
                {copy("Section 9 p 4")}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center relative z-10">
                <Link to="/booking" className="btn-booking">
                  {copy("Section 9 Link 5")} <ArrowRight size={15} />
                </Link>
                <Link to="/contact" className="btn-outline">
                  {copy("Section 9 Link 6")}
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
