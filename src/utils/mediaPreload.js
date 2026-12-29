const preloaded = new Set();

export function preloadImages(urls = [], { priority = 'low', limit = 12 } = {}) {
  if (typeof window === 'undefined' || !Array.isArray(urls) || !urls.length) return;
  if (navigator.connection && navigator.connection.saveData) return;

  const unique = [...new Set(urls.filter(Boolean))].slice(0, limit);

  const run = () => {
    for (const src of unique) {
      if (preloaded.has(src)) continue;
      preloaded.add(src);

      const img = new Image();
      img.decoding = 'async';
      if ('fetchPriority' in img) img.fetchPriority = priority;
      img.src = src;
    }
  };

  if ('requestIdleCallback' in window) {
    window.requestIdleCallback(run, { timeout: 1800 });
  } else {
    setTimeout(run, 350);
  }
}
