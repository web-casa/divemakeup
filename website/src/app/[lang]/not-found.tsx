import Link from 'next/link';
import { ArrowLeftIcon, BookBookmarkIcon, EyeScanIcon } from '@/components/icons/solar';

export default function NotFound() {
  return (
    <div className="glacier-hero-surface flex flex-1 flex-col items-center justify-center px-4 py-28 text-center">
      <div className="bezel-outer max-w-md w-full">
        <div className="bezel-inner flex flex-col items-center px-8 py-12">
          <span className="flex size-14 items-center justify-center rounded-2xl bg-sky-50 text-[#2563EB] dark:bg-sky-950/70 dark:text-sky-400">
            <EyeScanIcon size={30} />
          </span>
          <div className="mt-5 font-mono text-xs font-semibold tracking-wider text-fd-muted-foreground tabular-nums">
            HTTP 404
          </div>
          <h1 className="mt-2 text-2xl font-bold tracking-tight text-fd-foreground sm:text-3xl">
            Page not found · 页面未找到
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-fd-muted-foreground">
            The requested Dive Makeup page or documentation route does not exist or has moved.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1D4ED8] active:scale-[0.98] dark:bg-sky-400 dark:text-[#051324]"
            >
              <ArrowLeftIcon size={17} />
              Back to dive.makeup
            </Link>
            <Link
              href="/docs"
              className="inline-flex items-center gap-2 rounded-full border border-fd-border bg-fd-card px-5 py-2.5 text-sm font-semibold text-fd-foreground transition hover:border-sky-300"
            >
              <BookBookmarkIcon size={17} />
              Docs
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
