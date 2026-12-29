import { supabase } from '../supabase';
import { preloadImages } from './mediaPreload';

const BUCKET = 'gallery';
const FOLDER = 'about';

let cachedPhotos = null;
let inflight = null;

export function getCachedAboutPhotos() {
  return cachedPhotos;
}

export async function prefetchAboutPhotos({ force = false } = {}) {
  if (!force && cachedPhotos) return cachedPhotos;
  if (!force && inflight) return inflight;

  inflight = (async () => {
    const { data, error } = await supabase.storage
      .from(BUCKET)
      .list(FOLDER, { limit: 20, sortBy: { column: 'name', order: 'asc' } });

    if (error || !data) {
      inflight = null;
      return [];
    }

    const files = data
      .filter(
        (f) =>
          f.name &&
          !f.name.startsWith('.') &&
          /\.(jpe?g|png|webp)$/i.test(f.name)
      )
      .slice(0, 3)
      .reverse()
      .map((f, idx) => {
        const path = `${FOLDER}/${f.name}`;
        const { data: pub } = supabase.storage.from(BUCKET).getPublicUrl(path);
        const v = encodeURIComponent(f.updated_at || f.id || '1');
        const sep = pub.publicUrl.includes('?') ? '&' : '?';
        return {
          name: f.name,
          url: `${pub.publicUrl}${sep}v=${v}`,
          alt: `SectorHub — ${idx + 1}`,
        };
      });

    cachedPhotos = files;
    preloadImages(
      files.map((p) => p.url),
      { priority: 'low', limit: 3 }
    );
    inflight = null;
    return files;
  })();

  return inflight;
}
