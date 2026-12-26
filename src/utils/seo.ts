import { useEffect } from 'react';

interface PageMetaOptions {
  title: string;
  description: string;
}

export function useDocumentMeta({ title, description }: PageMetaOptions) {
  useEffect(() => {
    document.title = title;

    const setMetaTag = (selector: string, content: string) => {
      const el = document.querySelector<HTMLMetaElement>(selector);
      if (el) {
        el.setAttribute('content', content);
      }
    };

    setMetaTag('meta[name="description"]', description);
    setMetaTag('meta[property="og:title"]', title);
    setMetaTag('meta[property="og:description"]', description);
    setMetaTag('meta[name="twitter:title"]', title);
    setMetaTag('meta[name="twitter:description"]', description);
  }, [title, description]);
}
