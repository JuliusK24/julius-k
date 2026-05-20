import { useEffect, useState } from 'react';

const BASE_TITLE = 'Julius Kampmann';
const BASE_DESCRIPTION = 'Fachinformatiker für Systemintegration – Portfolio mit Fokus auf Kubernetes, CCNA und Künstliche Intelligenz.';

export function useSEO({ title, description }: { title?: string; description?: string }) {
  useEffect(() => {
    document.title = title ? `${title} | ${BASE_TITLE}` : BASE_TITLE;
    const metaDescription = document.querySelector('meta[name="description"]');
    const desc = description || BASE_DESCRIPTION;
    if (metaDescription) {
      metaDescription.setAttribute('content', desc);
    } else {
      const meta = document.createElement('meta');
      meta.name = 'description';
      meta.content = desc;
      document.head.appendChild(meta);
    }
  }, [title, description]);
}

export function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(() => typeof window !== 'undefined' && window.matchMedia(query).matches);
  useEffect(() => {
    const media = window.matchMedia(query);
    setMatches(media.matches);
    const listener = () => setMatches(media.matches);
    media.addEventListener('change', listener);
    return () => media.removeEventListener('change', listener);
  }, [query]);
  return matches;
}