'use client';

import { useEffect, useState } from 'react';
import { MoonStarsIcon, Sun2Icon } from '@/components/icons/solar';

interface SiteThemeToggleProps {
  toDarkLabel: string;
  toLightLabel: string;
}

export function SiteThemeToggle({ toDarkLabel, toLightLabel }: SiteThemeToggleProps) {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const syncFromDom = () => {
      setIsDark(document.documentElement.classList.contains('dark'));
    };

    syncFromDom();

    const observer = new MutationObserver(syncFromDom);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });
    return () => observer.disconnect();
  }, []);

  const handleToggle = () => {
    const nextDark = !document.documentElement.classList.contains('dark');
    const nextTheme = nextDark ? 'dark' : 'light';
    document.documentElement.classList.toggle('dark', nextDark);
    document.documentElement.style.colorScheme = nextTheme;
    try {
      window.localStorage.setItem('theme', nextTheme);
      window.dispatchEvent(
        new StorageEvent('storage', {
          key: 'theme',
          newValue: nextTheme,
          storageArea: window.localStorage,
        }),
      );
    } catch {
      // Ignore storage failures in restricted browsing contexts.
    }
    setIsDark(nextDark);
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={isDark ? toLightLabel : toDarkLabel}
      title={isDark ? toLightLabel : toDarkLabel}
      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#d3cfc6] bg-[#f8f7f4] text-[#464e5e] shadow-[inset_0_1px_0_rgba(255,255,255,0.92)] transition hover:border-[#1b5cff]/45 hover:text-[#1b5cff] dark:border-[#2e3647] dark:bg-[#1b202b] dark:text-[#a5aec0] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] dark:hover:border-[#5b8eff]/60 dark:hover:text-[#7aa8ff]"
    >
      <Sun2Icon size={16} className="hidden dark:block" />
      <MoonStarsIcon size={16} className="block dark:hidden" />
    </button>
  );
}
