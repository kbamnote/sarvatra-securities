'use client';

import { useEffect } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function SectionNavigation() {
  useEffect(() => {
    let frame = 0;
    let readyFrame = 0;
    let disposed = false;

    function destination(hash: string) {
      const id = hash.slice(1);
      if (id === 'home') return 0;

      if (id === 'about') {
        const handover = ScrollTrigger.getById('handover-story');
        if (handover) return handover.end;
      }

      if (id === 'industries') {
        const industries = ScrollTrigger.getById('industry-story');
        if (industries) return industries.start;
      }

      const section = document.getElementById(id);
      if (!section) return null;

      const header = document.querySelector<HTMLElement>('.cinematic-header');
      const headerOffset = (header?.getBoundingClientRect().bottom ?? 0) + 16;
      let content: Element = section;

      if (id === 'about') content = document.querySelector('.logbook') ?? section;
      if (id === 'services') content = section.querySelector('.cine-section-intro .section-label') ?? section;
      if (id === 'industries') content = section.querySelector('.journey-intro') ?? section;
      if (id === 'hiring') content = section.querySelector('.hiring-copy .section-label') ?? section;
      if (id === 'quotation') content = section.querySelector('.form-panel') ?? section;
      if (id === 'contact') return section.getBoundingClientRect().top + window.scrollY;

      return content.getBoundingClientRect().top + window.scrollY - headerOffset;
    }

    function navigate(hash: string, smooth: boolean) {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const top = destination(hash);
        if (top === null) return;
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        window.scrollTo({
          top: Math.max(0, Math.min(top, max)),
          behavior: smooth && !reduceMotion ? 'smooth' : 'instant',
        });
      });
    }

    function handleClick(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const element = event.target;
      if (!(element instanceof Element)) return;
      const link = element.closest<HTMLAnchorElement>('a[href]');
      if (!link || link.download || (link.target && link.target !== '_self')) return;
      const url = new URL(link.href, window.location.href);
      if (url.origin !== window.location.origin || url.pathname !== '/' || !url.hash) return;
      if (!document.getElementById(url.hash.slice(1))) return;

      event.preventDefault();
      if (window.location.hash !== url.hash) {
        window.history.pushState(null, '', window.location.pathname + window.location.search + url.hash);
      }
      navigate(url.hash, true);
    }

    function handleHistory() {
      if (window.location.hash) navigate(window.location.hash, false);
    }

    // Wait for the parent effect to establish the pinned sections before resolving a deep link.
    readyFrame = requestAnimationFrame(() => {
      if (disposed) return;
      ScrollTrigger.refresh();
      handleHistory();
    });

    document.addEventListener('click', handleClick);
    window.addEventListener('popstate', handleHistory);
    window.addEventListener('hashchange', handleHistory);

    return () => {
      disposed = true;
      cancelAnimationFrame(readyFrame);
      cancelAnimationFrame(frame);
      document.removeEventListener('click', handleClick);
      window.removeEventListener('popstate', handleHistory);
      window.removeEventListener('hashchange', handleHistory);
    };
  }, []);

  return null;
}
