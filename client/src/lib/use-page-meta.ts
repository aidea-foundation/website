import { useEffect } from "react";

// The site is a single-page app, so every route shares client/index.html.
// A route other than "/" calls this to give itself its own title, description
// and canonical URL (Google reads them after running the page's JavaScript),
// and the home page's values come back when the visitor leaves.
export function usePageMeta({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}) {
  useEffect(() => {
    const descEl = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    const canonicalEl = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    const prev = {
      title: document.title,
      description: descEl?.content,
      canonical: canonicalEl?.href,
    };

    document.title = title;
    if (descEl) descEl.content = description;
    if (canonicalEl) canonicalEl.href = `https://aideafoundation.org${path}`;

    return () => {
      document.title = prev.title;
      if (descEl && prev.description !== undefined) descEl.content = prev.description;
      if (canonicalEl && prev.canonical !== undefined) canonicalEl.href = prev.canonical;
    };
  }, [title, description, path]);
}
