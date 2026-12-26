import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";

// The shared pieces of a detail page. Case studies and talk stories both use them, so they stay in step.

export const StoryTitle = ({ children }: { children: ReactNode }) => (
  <h1 className="mb-6 text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-tight text-stone-950 dark:text-white text-balance">
    {children}
  </h1>
);

interface Detail {
  label: string;
  value: string;
  // Takes two of the three columns.
  wide?: boolean;
}

export const StoryDetails = ({ details }: { details: Detail[] }) => (
  <dl className="grid gap-x-8 gap-y-5 border-y border-stone-200 dark:border-stone-800 py-6 sm:grid-cols-3">
    {details.map((detail) => (
      <div key={detail.label} className={detail.wide ? "sm:col-span-2" : ""}>
        <dt className="mb-1 text-sm text-stone-600 dark:text-stone-400">{detail.label}</dt>
        <dd className="font-semibold leading-snug text-stone-900 dark:text-white">{detail.value}</dd>
      </div>
    ))}
  </dl>
);

export const StorySection = ({ title, children }: { title: string; children: ReactNode }) => (
  <section>
    <h2 className="mb-3 text-xl sm:text-2xl font-semibold tracking-tight text-stone-900 dark:text-white">{title}</h2>
    <div className="text-base sm:text-lg leading-relaxed text-stone-700 dark:text-stone-300">{children}</div>
  </section>
);

// The closing thought of the page, beside an amber rule.
export const StoryHighlight = ({ title, children }: { title: string; children: ReactNode }) => (
  <section className="border-l-4 border-amber-500 pl-5 sm:pl-6">
    <h2 className="mb-2 text-sm font-semibold text-amber-800 dark:text-amber-300">{title}</h2>
    <div className="text-lg sm:text-xl leading-relaxed text-stone-800 dark:text-stone-200">{children}</div>
  </section>
);

interface PageLink {
  label: string;
  title: string;
  to: string;
}

const pageLinkClass =
  "group p-5 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 hover:border-amber-500/50 transition-colors flex flex-col gap-2";
const pageLinkLabel = "flex items-center gap-1.5 text-sm text-stone-600 dark:text-stone-400";
const pageLinkTitle =
  "font-bold text-stone-900 dark:text-white group-hover:text-amber-700 dark:group-hover:text-amber-400 transition-colors";

export const StoryPagination = ({ label, previous, next }: { label: string; previous?: PageLink; next?: PageLink }) => (
  <nav
    aria-label={label}
    className="mt-20 pt-10 border-t border-stone-200 dark:border-stone-800 grid grid-cols-1 sm:grid-cols-2 gap-4"
  >
    {previous && (
      <Link to={previous.to} className={pageLinkClass}>
        <span className={pageLinkLabel}>
          <FiArrowLeft aria-hidden="true" /> {previous.label}
        </span>
        <span className={pageLinkTitle}>{previous.title}</span>
      </Link>
    )}
    {next && (
      <Link to={next.to} className={`${pageLinkClass} sm:col-start-2 sm:text-right`}>
        <span className={`${pageLinkLabel} sm:justify-end`}>
          {next.label} <FiArrowRight aria-hidden="true" />
        </span>
        <span className={pageLinkTitle}>{next.title}</span>
      </Link>
    )}
  </nav>
);
