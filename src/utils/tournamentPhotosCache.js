import { supabase } from '../supabase';
import { preloadImages } from './mediaPreload';

const BUCKET = 'gallery';

const TOURNAMENT_ALBUMS = {
  t2: 'dec-21',
  t1: 'nov-30',
};

const cacheByKey = new Map();
const inflightByKey = new Map();

export function resolveTournamentKey(tournamentId) {
  return tournamentId === 't1' ? 't1' : 't2';
}

export function getCachedTournamentPhotos(tournamentId) {
  const key = resolveTournamentKey(tournamentId);
  return cacheByKey.get(key) || null;
}

export async function prefetchTournamentPhotos(tournamentId, { preloadLimit = 6 } = {}) {
  const key = resolveTournamentKey(tournamentId);
  const albumId = TOURNAMENT_ALBUMS[key];

  if (cacheByKey.has(key)) return cacheByKey.get(key);
  if (inflightByKey.has(key)) return inflightByKey.get(key);

  const promise = (async () => {
    const { data, error } = await supabase.storage
      .from(BUCKET)
      .list(albumId, { limit: 200, sortBy: { column: 'name', order: 'asc' } });

    if (error || !data) {
      inflightByKey.delete(key);
      return [];
    }

    const files = data
      .filter(
        (f) =>
          f.name &&
          !f.name.startsWith('.') &&
          /\.(jpe?g|png|webp)$/i.test(f.name)
      )
      .map((f) => {
        const path = `${albumId}/${f.name}`;
        const { data: pub } = supabase.storage.from(BUCKET).getPublicUrl(path);
        return { name: f.name, url: pub.publicUrl };
      });

    cacheByKey.set(key, files);
    preloadImages(
      files.slice(0, preloadLimit).map((p) => p.url),
      { priority: 'low', limit: preloadLimit }
    );
    inflightByKey.delete(key);
    return files;
  })();

  inflightByKey.set(key, promise);
  return promise;
}
