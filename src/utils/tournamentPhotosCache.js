import { supabase } from '../supabase';
import { preloadImages } from './mediaPreload';

const BUCKET = 'gallery';

const cacheById = new Map();
const inflightById = new Map();

export function getCachedTournamentPhotos(tournamentId) {
  return cacheById.get(tournamentId) || null;
}

export async function prefetchTournamentPhotos(tournamentId, { preloadLimit = 6 } = {}) {
  if (!tournamentId) return [];
  if (cacheById.has(tournamentId)) return cacheById.get(tournamentId);
  if (inflightById.has(tournamentId)) return inflightById.get(tournamentId);

  const folder = `tournaments/${tournamentId}`;

  const promise = (async () => {
    const { data, error } = await supabase.storage
      .from(BUCKET)
      .list(folder, { limit: 100, sortBy: { column: 'name', order: 'asc' } });

    if (error || !data) {
      inflightById.delete(tournamentId);
      return [];
    }

    const files = data
      .filter(
        (f) =>
          f.name &&
          !f.name.startsWith('.') &&
          /\.(jpe?g|png|webp)$/i.test(f.name)
      )
      .map((f, idx) => {
        const path = `${folder}/${f.name}`;
        const { data: pub } = supabase.storage.from(BUCKET).getPublicUrl(path);
        const v = encodeURIComponent(f.updated_at || f.id || '1');
        const sep = pub.publicUrl.includes('?') ? '&' : '?';
        return {
          name: f.name,
          url: `${pub.publicUrl}${sep}v=${v}`,
          alt: `${tournamentId} — ${idx + 1}`,
        };
      });

    cacheById.set(tournamentId, files);
    preloadImages(
      files.slice(0, preloadLimit).map((p) => p.url),
      { priority: 'low', limit: preloadLimit }
    );
    inflightById.delete(tournamentId);
    return files;
  })();

  inflightById.set(tournamentId, promise);
  return promise;
}
