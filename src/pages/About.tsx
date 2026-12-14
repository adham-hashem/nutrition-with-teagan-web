import { usePageContent } from '../lib/content';
import { Link } from '../router';
import { ArrowRight, CheckCircle2, Leaf, Heart, BookOpen, Award } from 'lucide-react';
import SEO from '../components/SEO';
import ScrollReveal from '../components/ScrollReveal';





export default function About() {
  const { copy, ordered } = usePageContent('About');
  const qualifications = ordered("qualifications", [
    { icon: <Award size={18} />, title: copy("qualifications Text 1"), body: copy("qualifications Text 2") },
    { icon: <BookOpen size={18} />, title: copy("qualifications Text 3"), body: copy("qualifications Text 4") },
    { icon: <Leaf size={18} />, title: copy("qualifications Text 5"), body: copy("qualifications Text 6") },
    { icon: <Heart size={18} />, title: copy("qualifications Text 7"), body: copy("qualifications Text 8") }
  ]);
  const values = ordered("values", [
    { title: copy("values Text 1"), description: copy("values Text 2") },
    { title: copy("values Text 3"), description: copy("values Text 4") },
    { title: copy("values Text 5"), description: copy("values Text 6") },
    { title: copy("values Text 7"), description: copy("values Text 8") }
  ]);
  return (
    <div className="pt-28 lg:pt-36 overflow-x-hidden" style={{ background: '#FAF8F3' }}>
      <SEO
        title="About Teagan | Qualified Naturopathic Nutritionist"
        description="Meet Teagan, a qualified Diploma in Nutritional Therapy Naturopathic Nutritionist. Discover her holistic approach to hormone health, gut restoration, and women's metabolic wellness."
        keywords="naturopathic nutritionist, womens health specialist, Diploma in Nutritional Therapy, hormone balancing, gut health, holistic nutrition, Teagan"
        schema={{
          "@context": "https://schema.org",
          "@type": "AboutPage",
          "mainEntity": {
            "@type": "Person",
            "name": "Teagan",
            "jobTitle": "Naturopathic Nutritionist",
            "alumniOf": {
              "@type": "EducationalOrganization",
              "name": "Diploma in Nutritional Therapy"
            },
            "description": "Qualified Naturopathic Nutritionist supporting women through clinical experience and evidence-based medicine.",
            "knowsAbout": ["Nutrition", "Hormone Health", "Gut Health", "Naturopathy", "Skin Health"]
          }
        }}
      />
      {/* Page Header */}
      <section className="py-16 px-6 text-center relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full opacity-15" style={{ background: 'radial-gradient(ellipse, #A999C2 0%, transparent 70%)' }} />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto">
          <p className="section-tag">{copy("Section 1 p 1")}</p>
          <h1 className="section-title mb-5">
            {copy("Section 1 h1 2")}
          </h1>
          <p className="section-subtitle">
            {copy("Section 1 p 3")}
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <ScrollReveal>
            <div className="relative">
              <div className="rounded-[2.5rem] overflow-hidden shadow-luxury">
                <img
                  src={copy("Section 2 Image 1")}
                  alt={copy("Section 2 alt 2")}
                  className="w-full h-[560px] object-cover"
                />
              </div>
              {/* Decorative badge */}
              <div className="absolute -bottom-6 -right-4 bg-white rounded-2xl p-5 shadow-luxury">
                <p className="font-playfair text-3xl font-medium text-sage mb-1">200+</p>
                <p className="font-montserrat text-xs text-text-secondary">{copy("Section 2 p 3")}</p>
              </div>
              <div className="absolute top-8 -left-4 bg-lilac/15 border border-lilac/25 rounded-2xl p-4 shadow-soft">
                <p className="font-montserrat text-xs font-semibold text-text-primary">{copy("Section 2 p 4")}</p>
                <p className="font-montserrat text-xs text-text-secondary">{copy("Section 2 p 5")}</p>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={150}>
            <div>
              <p className="section-tag">{copy("Section 2 p 6")}</p>
              <h2 className="font-playfair text-3xl md:text-4xl font-medium text-text-primary mb-6 leading-tight">
                {copy("Section 2 h2 7")}<br />
                <em className="not-italic text-sage">{copy("Section 2 em 8")}</em>
              </h2>
              <div className="space-y-5 font-montserrat text-base text-text-secondary leading-[1.85]">
                <p>
                  {copy("Section 2 p 9")}
                </p>
                <p>
                  {copy("Section 2 p 10")}
                </p>
                <p>
                  {copy("Section 2 p 11")}
                </p>
                <p>
                  {copy("Section 2 p 12")}
                </p>
              </div>
              <div className="mt-8">
                <Link to="/booking" className="btn-primary">
                  {copy("Section 2 Link 13")} <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Qualifications */}
      <section className="py-20 px-6" style={{ background: '#F4EFE6' }}>
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <div className="text-center mb-14">
              <p className="section-tag">{copy("Section 3 p 1")}</p>
              <h2 className="section-title">
                {copy("Section 3 h2 2")}<br />
                <em className="not-italic text-sage">{copy("Section 3 em 3")}</em>
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {qualifications.map((q, i) => (
              <ScrollReveal key={q.title} delay={i * 80}>
                <div className="bg-white rounded-3xl p-7 shadow-card h-full">
                  <div className="w-12 h-12 rounded-2xl bg-sage/10 flex items-center justify-center text-sage mb-5">
                    {q.icon}
                  </div>
                  <h3 className="font-playfair text-lg font-medium text-text-primary mb-3">{q.title}</h3>
                  <p className="font-montserrat text-sm text-text-secondary leading-relaxed">{q.body}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy / Values */}
      <section className="py-20 px-6" style={{ background: '#FAF8F3' }}>
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <div className="text-center mb-14">
              <p className="section-tag">{copy("Section 4 p 1")}</p>
              <h2 className="section-title">
                {copy("Section 4 h2 2")}<br />
                <em className="not-italic text-sage">{copy("Section 4 em 3")}</em>
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 gap-8">
            {values.map((v, i) => (
              <ScrollReveal key={v.title} delay={i * 80}>
                <div className="flex gap-5 bg-white rounded-3xl p-8 shadow-card">
                  <div className="flex-shrink-0 mt-1">
                    <CheckCircle2 size={22} className="text-sage" />
                  </div>
                  <div>
                    <h3 className="font-playfair text-xl font-medium text-text-primary mb-3">{v.title}</h3>
                    <p className="font-montserrat text-sm text-text-secondary leading-relaxed">{v.description}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Online Process */}
      <section className="py-20 px-6" style={{ background: '#F4EFE6' }}>
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <ScrollReveal>
            <div>
              <p className="section-tag">{copy("Section 5 p 1")}</p>
              <h2 className="font-playfair text-3xl md:text-4xl font-medium text-text-primary mb-6 leading-tight">
                {copy("Section 5 h2 2")}<br />
                <em className="not-italic text-sage">{copy("Section 5 em 3")}</em>
              </h2>
              <p className="font-montserrat text-base text-text-secondary leading-[1.85] mb-6">
                {copy("Section 5 p 4")}
              </p>
              <ul className="space-y-4 mb-8">
                {[
                  copy("Details Text 53"),
                  copy("Details Text 54"),
                  copy("Details Text 55"),
                  copy("Details Text 56"),
                  copy("Details Text 57"),
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-sage flex-shrink-0" />
                    <span className="font-montserrat text-sm text-text-secondary">{item}</span>
                  </li>
                ))}
              </ul>
              <Link to="/booking" className="btn-primary">
                {copy("Section 5 Link 5")} <ArrowRight size={15} />
              </Link>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={150}>
            <div className="rounded-[2.5rem] overflow-hidden shadow-luxury">
              <img
                src={copy("Section 5 Image 6")}
                alt={copy("Section 5 alt 7")}
                className="w-full h-[480px] object-cover"
                loading="lazy"
              />
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Mission CTA */}
      <section className="py-20 px-6" style={{ background: '#FAF8F3' }}>
        <div className="max-w-3xl mx-auto text-center">
          <ScrollReveal>
            <div className="bg-sage/10 border border-sage/20 rounded-[2.5rem] p-12">
              <p className="section-tag">{copy("Section 6 p 1")}</p>
              <blockquote className="font-playfair text-2xl md:text-3xl font-medium text-text-primary leading-relaxed mb-8 italic">
                {copy("Section 6 blockquote 2")}
              </blockquote>
              <p className="font-montserrat text-sm text-text-secondary mb-2">{copy("Section 6 p 3")}</p>
              <p className="font-montserrat text-xs text-sage uppercase tracking-widest">{copy("Section 6 p 4")}</p>
              <div className="mt-10">
                <Link to="/booking" className="btn-primary">
                  {copy("Section 6 Link 5")} <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
