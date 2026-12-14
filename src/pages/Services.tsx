import { usePageContent } from '../lib/content';
import { useState, useEffect } from 'react';
import { Link } from '../router';
import { ArrowRight, Loader2 } from 'lucide-react';
import SEO from '../components/SEO';
import ScrollReveal from '../components/ScrollReveal';
import { supabase } from '../lib/supabase';

interface ServiceCategory {
  id: string;
  title: string;
  tagline: string;
  color: string;
  bgColor: string;
  image: string;
  description: string;
  conditions: string[];
  benefits: string[];
}

interface ConsultationOption {
  id: string;
  title: string;
  duration: string;
  price: string;
  description: string;
  included: string[];
  featured: boolean;
}



export default function Services() {
  const { copy, ordered } = usePageContent('Services');
  const categories: ServiceCategory[] = ordered("categories", [
    {
    id: 'skin',
    title: copy("categories Text 1"),
    tagline: copy("categories Text 2"),
    color: '#D8C26D',
    bgColor: '#D8C26D20',
    image: copy("categories Image 3"),
    description: copy("categories Text 4"),
    conditions: [copy("categories Text 5"), copy("categories Text 6"), copy("categories Text 7"), copy("categories Text 8"), copy("categories Text 9"), copy("categories Text 10")],
    benefits: [
      copy("categories Text 11"),
      copy("categories Text 12"),
      copy("categories Text 13"),
      copy("categories Text 14"),
    ],
  },
    {
    id: 'hormones',
    title: copy("categories Text 15"),
    tagline: copy("categories Text 16"),
    color: '#A999C2',
    bgColor: '#A999C220',
    image: copy("categories Image 17"),
    description: copy("categories Text 18"),
    conditions: [copy("categories Text 19"), copy("categories Text 20"), copy("categories Text 21"), copy("categories Text 22"), copy("categories Text 23"), copy("categories Text 24"), copy("categories Text 25"), copy("categories Text 26")],
    benefits: [
      copy("categories Text 27"),
      copy("categories Text 28"),
      copy("categories Text 29"),
      copy("categories Text 30"),
    ],
  },
    {
    id: 'gut',
    title: copy("categories Text 31"),
    tagline: copy("categories Text 32"),
    color: '#9FAF93',
    bgColor: '#9FAF9320',
    image: copy("categories Image 33"),
    description: copy("categories Text 34"),
    conditions: [copy("categories Text 35"), copy("categories Text 36"), copy("categories Text 37"), copy("categories Text 38"), copy("categories Text 39"), copy("categories Text 40")],
    benefits: [
      copy("categories Text 41"),
      copy("categories Text 42"),
      copy("categories Text 43"),
      copy("categories Text 44"),
    ],
  },
    {
    id: 'metabolic',
    title: copy("categories Text 45"),
    tagline: copy("categories Text 46"),
    color: '#D8C89B',
    bgColor: '#D8C89B20',
    image: copy("categories Image 47"),
    description: copy("categories Text 48"),
    conditions: [copy("categories Text 49"), copy("categories Text 50"), copy("categories Text 51"), copy("categories Text 52"), copy("categories Text 53"), copy("categories Text 54")],
    benefits: [
      copy("categories Text 55"),
      copy("categories Text 56"),
      copy("categories Text 57"),
      copy("categories Text 58"),
    ],
  }
  ]);
  const [consultationTypes, setConsultationTypes] = useState<ConsultationOption[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchServices() {
      try {
        setLoading(true);
        const { data, error } = await supabase
          .from('services')
          .select('*')
          .eq('is_active', true)
          .order('display_order', { ascending: true }).order('id');

        if (error) throw error;

        if (data) {
          const mapped: ConsultationOption[] = data.map((s) => {
            const formattedPrice = new Intl.NumberFormat('en-GB', {
              style: 'currency',
              currency: 'GBP',
              minimumFractionDigits: 0,
            }).format(s.price_pence / 100);

            // Determine dynamic list based on common services
            let includedList = [copy("Details Text 78"), copy("Details Text 79"), copy("Details Text 80")];
            if (s.title.toLowerCase().includes('initial')) {
              includedList = [copy("Details Text 81"), copy("Details Text 82"), copy("Details Text 83"), copy("Details Text 84"), copy("Details Text 85")];
            } else if (s.title.toLowerCase().includes('follow')) {
              includedList = [copy("Details Text 86"), copy("Details Text 87"), copy("Details Text 88"), copy("Details Text 89"), copy("Details Text 90")];
            } else if (s.title.toLowerCase().includes('intensive') || s.title.toLowerCase().includes('package')) {
              includedList = [copy("Details Text 91"), copy("Details Text 92"), copy("Details Text 93"), copy("Details Text 94"), copy("Details Text 95")];
            }

            return {
              id: s.id,
              title: s.title,
              duration: s.duration_minutes ? `${s.duration_minutes} Minutes` : '60 Minutes',
              price: formattedPrice,
              description: s.description || '',
              included: includedList,
              featured: s.is_featured || false,
            };
          });
          setConsultationTypes(mapped);
        }
      } catch (error) {
        console.error('Error fetching services:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchServices();
  }, [copy]);

  if (loading) {
    return (
      <div className="pt-24 min-h-screen flex items-center justify-center" style={{ background: '#FAF8F3' }}>
        <div className="text-center">
          <Loader2 className="w-10 h-10 animate-spin text-sage mx-auto mb-4" />
          <p className="font-montserrat text-sm text-text-body">{copy("Intro p 1")}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-24 overflow-x-hidden" style={{ background: '#FAF8F3' }}>
      <SEO
        title="Naturopathic Nutrition Services | Hormone, Gut & Skin Health"
        description="Explore evidence-based nutrition consultation services. Tailored health packages, individual assessments, and hormone, gut, and metabolic wellness therapy."
        keywords="naturopathic nutrition, gut health services, hormone clinic, skin wellness consultation, personalised nutrition packages, Teagan nutrition"
        schema={{
          "@context": "https://schema.org",
          "@type": "Service",
          "serviceType": "Naturopathic Nutrition Consultation",
          "provider": {
            "@type": "HealthAndBeautyBusiness",
            "name": "Nutrition with Teagan",
            "url": "https://nutritionwithteagan.co.uk"
          },
          "description": "Evidence-based, personalised nutrition consultations to support hormone health, gut health, skin conditions, and overall metabolic wellness.",
          "areaServed": "Online"
        }}
      />
      {/* Header */}
      <section className="py-16 px-6 text-center relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] rounded-full opacity-15" style={{ background: 'radial-gradient(ellipse, #9FAF93 0%, transparent 70%)' }} />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto">
          <p className="section-tag">{copy("Section 1 p 1")}</p>
          <h1 className="section-title mb-5">
            {copy("Section 1 h1 2")}<br />
            <em className="not-italic text-sage">{copy("Section 1 em 3")}</em>
          </h1>
          <p className="section-subtitle">
            {copy("Section 1 p 4")}
          </p>
        </div>
      </section>

      {/* Service Categories */}
      <section className="pb-20 px-6">
        <div className="max-w-7xl mx-auto space-y-10">
          {categories.map((cat, i) => (
            <ScrollReveal key={cat.id} delay={i * 80}>
              <div className="bg-white rounded-3xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-500">
                <div className={`grid ${i % 2 === 0 ? 'lg:grid-cols-[1fr_400px]' : 'lg:grid-cols-[400px_1fr]'} gap-0`}>
                  {/* Content */}
                  <div className={`p-10 lg:p-12 ${i % 2 !== 0 ? 'lg:order-2' : ''}`}>
                    <div className="inline-flex items-center gap-2 rounded-full px-4 py-2 mb-6" style={{ background: cat.bgColor }}>
                      <span className="font-montserrat text-xs font-semibold tracking-[0.15em] uppercase" style={{ color: cat.color === '#9FAF93' ? '#4a6b40' : cat.color === '#D8C26D' ? '#7a6820' : cat.color === '#A999C2' ? '#5d4d7a' : '#7a6030' }}>
                        {cat.tagline}
                      </span>
                    </div>
                    <h2 className="font-playfair text-3xl md:text-4xl font-medium text-text-primary mb-4">{cat.title}</h2>
                    <p className="font-montserrat text-sm text-text-secondary leading-relaxed mb-7">{cat.description}</p>

                    <div className="grid sm:grid-cols-2 gap-6 mb-8">
                      <div>
                        <h4 className="font-montserrat text-xs font-semibold tracking-widest uppercase text-text-primary mb-3">{copy("Section 2 h4 1")}</h4>
                        <ul className="space-y-2">
                          {cat.conditions.map((c) => (
                            <li key={c} className="flex items-center gap-2">
                              <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: cat.color }} />
                              <span className="font-montserrat text-sm text-text-secondary">{c}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-montserrat text-xs font-semibold tracking-widest uppercase text-text-primary mb-3">{copy("Section 2 h4 2")}</h4>
                        <ul className="space-y-2">
                          {cat.benefits.map((b) => (
                            <li key={b} className="flex items-start gap-2">
                              <div className="w-1.5 h-1.5 rounded-full flex-shrink-0 mt-1.5" style={{ background: cat.color }} />
                              <span className="font-montserrat text-sm text-text-secondary">{b}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <Link to="/booking" className="btn-booking btn-pulse">
                      {copy("Section 2 Link 3")} <ArrowRight size={15} />
                    </Link>
                  </div>

                  {/* Image */}
                  <div className={`hidden lg:block relative overflow-hidden ${i % 2 !== 0 ? 'lg:order-1' : ''}`}>
                    <img
                      src={cat.image}
                      alt={cat.title}
                      className="w-full h-full object-cover min-h-[420px]"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/5" />
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Consultation Types */}
      <section className="py-20 px-6" style={{ background: '#F4EFE6' }}>
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <div className="text-center mb-14">
              <p className="section-tag">{copy("Section 3 p 1")}</p>
              <h2 className="section-title mb-4">
                {copy("Section 3 h2 2")}
              </h2>
              <p className="section-subtitle max-w-xl mx-auto">
                {copy("Section 3 p 3")}
              </p>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-8">
            {consultationTypes.map((type, i) => (
              <ScrollReveal key={type.id || type.title} delay={i * 100}>
                <div className={`h-full flex flex-col rounded-3xl p-9 shadow-card transition-all duration-500 hover:shadow-card-hover hover:-translate-y-1 ${
                  type.featured
                    ? 'bg-sage text-white'
                    : 'bg-white'
                }`}>
                  {type.featured && (
                    <span className="self-start font-montserrat text-xs font-semibold tracking-wider uppercase bg-white/20 text-white px-3 py-1.5 rounded-full mb-5">
                      {copy("Section 3 span 4")}
                    </span>
                  )}
                  <div className="mb-6">
                    <p className={`font-montserrat text-xs font-semibold tracking-wider uppercase mb-3 ${type.featured ? 'text-white/70' : 'text-text-light'}`}>
                      {type.duration}
                    </p>
                    <h3 className={`font-playfair text-2xl font-medium mb-2 ${type.featured ? 'text-white' : 'text-text-primary'}`}>{type.title}</h3>
                    <p className={`font-playfair text-3xl font-medium ${type.featured ? 'text-white' : 'text-sage'}`}>{type.price}</p>
                  </div>
                  <p className={`font-montserrat text-sm leading-relaxed mb-7 flex-1 ${type.featured ? 'text-white/85' : 'text-text-secondary'}`}>{type.description}</p>
                  <ul className="space-y-3 mb-8">
                    {type.included.map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <div className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${type.featured ? 'bg-white/70' : 'bg-sage'}`} />
                        <span className={`font-montserrat text-sm ${type.featured ? 'text-white/85' : 'text-text-secondary'}`}>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    to="/booking"
                    className={`mt-auto w-full text-center font-montserrat text-xs font-semibold tracking-[0.15em] uppercase px-6 py-4 rounded-full transition-all duration-300 ${
                      type.featured
                        ? 'bg-white text-text-primary hover:bg-cream-warm'
                        : 'border border-sage text-sage hover:bg-sage hover:text-white'
                    }`}
                  >
                    {copy("Section 3 Link 5")}
                  </Link>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6" style={{ background: '#FAF8F3' }}>
        <div className="max-w-3xl mx-auto text-center">
          <ScrollReveal>
            <p className="section-tag">{copy("Section 4 p 1")}</p>
            <h2 className="section-title mb-5">
              {copy("Section 4 h2 2")}<br />
              <em className="not-italic text-sage">{copy("Section 4 em 3")}</em>
            </h2>
            <p className="section-subtitle mb-9">
              {copy("Section 4 p 4")}
            </p>
            <Link to="/booking" className="btn-booking btn-pulse">
              {copy("Section 4 Link 5")} <ArrowRight size={15} />
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
