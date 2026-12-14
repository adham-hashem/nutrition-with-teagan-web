import { useCallback, useEffect, useState } from 'react';
import defaults from './contentDefaults.json';
import { supabase } from './supabase';

export const pages: Record<string, Record<string, string>> = defaults;
export type Fields = Record<string, string>;

export async function readContent(page: string): Promise<Fields> {
  const { data, error } = await supabase.from('website_sections')
    .select('metadata').eq('section_key', 'cms.' + page).maybeSingle();
  if (error) throw error;
  const fields = { ...pages[page] };
  for (const key of Object.keys(fields)) {
    const value = data?.metadata?.[key];
    if (typeof value === 'string') fields[key] = value;
  }
  return fields;
}

export function positions(value: string, size: number) {
  const ids = value.split(',').map(Number);
  if (ids.length !== size || new Set(ids).size !== size ||
      ids.some(id => !Number.isInteger(id) || id < 1 || id > size)) return null;
  return ids;
}

export function usePageContent(page: string) {
  const [fields, setFields] = useState(pages[page]);
  useEffect(() => {
    let active = true;
    const refresh = () => readContent(page).then(values => {
      if (active) setFields(values);
    }).catch(error => console.error('Loading page content failed', error));
    refresh();
    window.addEventListener('focus', refresh);
    const channel = new BroadcastChannel('published-content');
    channel.onmessage = event => { if (event.data === page) refresh(); };
    return () => {
      active = false;
      channel.close();
      window.removeEventListener('focus', refresh);
    };
  }, [page]);
  const copy = useCallback((key: string) => fields[key] ?? pages[page][key], [fields, page]);
  function ordered<T>(name: string, items: T[]): T[] {
    const order = positions(copy(name + ' Order'), items.length);
    return order ? order.map(id => items[id - 1]) : items;
  }
  return { copy, ordered };
}
