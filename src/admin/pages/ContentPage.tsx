import { useEffect, useState } from 'react';
import { pages, positions, readContent, type Fields } from '../../lib/content';
import { supabase } from '../../lib/supabase';
import ImageUploader from '../components/ImageUploader';

export default function ContentPage() {
  const [page, setPage] = useState('Home');
  const [fields, setFields] = useState<Fields | null>(null);
  const [message, setMessage] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let active = true;
    setFields(null);
    setMessage('');
    readContent(page).then(values => {
      if (active) setFields(values);
    }).catch(error => { if (active) setMessage(error.message); });
    return () => { active = false; };
  }, [page]);

  function change(key: string, value: string) {
    setFields(previous => ({ ...previous, [key]: value }));
    setMessage('');
  }

  async function publish() {
    if (!fields || saving) return;
    for (const [key, value] of Object.entries(fields)) {
      if (key.endsWith(' Order') && !positions(value, pages[page][key].split(',').length)) {
        setMessage('Use each position once for ' + key + '. Example: ' + pages[page][key]);
        return;
      }
      if (key.endsWith(' Position') && !/^\d+$/.test(value)) {
        setMessage('Enter a whole number for ' + key);
        return;
      }
    }
    setSaving(true);
    try {
      const { error } = await supabase.from('website_sections').upsert({
        section_key: 'cms.' + page, metadata: fields, updated_at: new Date().toISOString(),
      }, { onConflict: 'section_key' }).select('section_key').single();
      if (error) throw error;
      const channel = new BroadcastChannel('published-content');
      channel.postMessage(page);
      channel.close();
      setMessage('Published changes to ' + page);
    } catch (error) {
      setMessage((error as Error).message);
    } finally {
      setSaving(false);
    }
  }

  const groups = new Map<string, string[]>();
  for (const key of Object.keys(fields || {})) {
    const group = key.match(/^Section \d+/)?.[0] || key.split(' ')[0];
    groups.set(group, [...(groups.get(group) || []), key]);
  }

  return <div className="space-y-5 max-w-4xl">
    <h1 className="font-playfair text-3xl font-bold text-text-heading">Website content</h1>
    <div className="sticky top-0 z-10 flex flex-wrap gap-3 bg-white rounded-xl shadow-card p-4">
      <select aria-label="Page" className="p-2 flex-1 rounded-lg border border-sage/30" disabled={saving}
        value={page} onChange={event => setPage(event.target.value)}>
        {Object.keys(pages).map(name => <option key={name}>{name}</option>)}
      </select>
      <button className="btn-primary" disabled={!fields || saving} onClick={publish}>
        {saving ? 'Saving…' : 'Publish changes'}
      </button>
      {message && <p role="status" className="w-full text-sm">{message}</p>}
    </div>
    {fields && Array.from(groups, ([group, keys]) => {
      const title = keys.find(key => / (h1|h2|p|Text) /.test(key));
      return <details key={page + group} className="bg-white p-5 rounded-2xl shadow-card">
        <summary className="cursor-pointer font-semibold">{group} {title && ' · ' + fields[title].slice(0, 55)}</summary>
        {keys.map(key => <div key={key} className="mt-5">
          <label className="block text-sm mb-2" htmlFor={key}>{key.replace(/\b(h\d|p|span|em|div|strong|li)\b/, 'Text')}</label>
          {key === 'Catalogue Enabled' ?
            <select id={key} value={fields[key]} onChange={event => change(key, event.target.value)}>
              <option value="no">Coming soon</option>
              <option value="yes">Show active programmes</option>
            </select> : key.includes(' Image ') ?
            <ImageUploader folder="website" value={fields[key]} onChange={url => change(key, url || pages[page][key])} /> :
            <textarea id={key} rows={fields[key].length > 100 ? 4 : 1} disabled={saving}
              className="w-full rounded-xl border border-sage/30 p-3" value={fields[key]}
              onChange={event => change(key, event.target.value)} />}
          {key.endsWith(' Order') && <p className="text-xs">Enter the original item numbers in the order you want, separated by commas.</p>}
        </div>)}
      </details>;
    })}
  </div>;
}
