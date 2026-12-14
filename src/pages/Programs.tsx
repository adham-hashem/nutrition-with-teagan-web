import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
type Programme = {
  id: string; title: string; subtitle: string; duration_weeks: number; price_pence: number;
  description: string; image_url: string; suitable_for: string[]; includes: string[]; outcomes: string[];
};
import { usePageContent } from '../lib/content';
import { Link } from '../router';
import { ArrowRight } from 'lucide-react';
import SEO from '../components/SEO';
import ScrollReveal from '../components/ScrollReveal';

export default function Programs() {
  const { copy } = usePageContent('Programs');

  const enabled = copy('Catalogue Enabled') === 'yes';
  const [programmes, setProgrammes] = useState<Programme[]>([]);
  useEffect(() => {
    if (!enabled) return;
    let active = true;
    const refresh = async () => {
      const { data, error } = await supabase.from('programmes').select('*')
        .eq('is_active', true).order('display_order').order('id');
      if (active && !error) setProgrammes(data);
    };
    refresh();
    window.addEventListener('focus', refresh);
    return () => { active = false; window.removeEventListener('focus', refresh); };
  }, [enabled]);
  if (enabled && programmes.length) {
    return <div className="pt-36 pb-20 px-6 max-w-6xl mx-auto">
      <h1 className="section-title text-center mb-10">{copy('Catalogue Heading')}</h1>
      <div className="grid md:grid-cols-2 gap-6">
        {programmes.map(item => <article key={item.id} className="bg-white rounded-3xl shadow-card overflow-hidden">
          {item.image_url && <img className="w-full h-60 object-cover" src={item.image_url} alt={item.title} />}
          <div className="p-7 space-y-4">
            <p className="section-tag">{item.subtitle}</p>
            <h2 className="font-playfair text-2xl">{item.title}</h2>
            <p>{item.duration_weeks} weeks · {new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP' }).format(item.price_pence / 100)}</p>
            <p className="whitespace-pre-line">{item.description}</p>
            <details>
              <summary className="cursor-pointer text-sage-dark">{copy('Catalogue Details')}</summary>
              {([['Catalogue Suitable', item.suitable_for], ['Catalogue Includes', item.includes], ['Catalogue Outcomes', item.outcomes]] as const)
                .map(([label, lines]) => lines?.length ? <div key={label} className="mt-4">
                  <h3 className="font-semibold">{copy(label)}</h3>
                  <ul className="list-disc pl-5">{lines.map((line, index) => <li key={index}>{line}</li>)}</ul>
                </div> : null)}
            </details>
          </div>
        </article>)}
      </div>
    </div>;
  }
  return (
    <div className="pt-24 min-h-screen overflow-x-hidden" style={{ background: '#FAF8F3' }}>
      <SEO
        title="Wellness Programmes | Nutrition with Teagan"
        description="Wellness programmes are coming soon. Book an initial or follow-up naturopathic nutrition consultation in the meantime."
      />
      <section className="py-16 px-6 text-center relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full opacity-15" style={{ background: 'radial-gradient(ellipse, #D8C26D 0%, transparent 70%)' }} />
        </div>
        <ScrollReveal>
          <div className="relative z-10 max-w-3xl mx-auto">
            <p className="section-tag">{copy("Section 1 p 1")}</p>
            <h1 className="section-title mb-5">
              {copy("Section 1 h1 2")}<br />
              <em className="not-italic text-sage">{copy("Section 1 em 3")}</em>
            </h1>
            <p className="section-subtitle mb-9">
              {copy("Section 1 p 4")}
            </p>
            <Link to="/booking" className="btn-booking btn-pulse">
              {copy("Section 1 Link 5")} <ArrowRight size={15} />
            </Link>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
