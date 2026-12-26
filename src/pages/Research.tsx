import { Link } from "react-router-dom";
import {
  FiArrowLeft,
  FiArrowRight,
  FiArrowUpRight,
  FiBookOpen,
} from "react-icons/fi";
import { liveSeries, talks } from "../data/research";
import SmartImage from "../components/SmartImage";
import { usePageTitle } from "../utils/usePageTitle";
import RelatedLinks from "../components/RelatedLinks";

const storyButtonClass =
  "group inline-flex items-center gap-2 rounded-xl border border-stone-300 dark:border-stone-700 bg-transparent px-5 py-2.5 text-xs font-mono font-bold uppercase tracking-wider text-stone-800 dark:text-stone-200 transition-colors hover:border-amber-600 hover:text-amber-700 dark:hover:text-amber-400";

const Research = () => {
  usePageTitle("Speaking & Community");

  return (
    <div className="min-h-screen pt-24 pb-28 bg-stone-50 dark:bg-stone-950 text-stone-900 dark:text-stone-100 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Navigation Breadcrumb */}
        <div className="mb-8 pb-4 border-b border-stone-200/80 dark:border-stone-800">
          <Link
            to="/#speaking"
            className="group inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-stone-500 hover:text-amber-700 dark:text-stone-400 dark:hover:text-amber-400 transition-colors"
          >
            <FiArrowLeft className="group-hover:-translate-x-1 transition-transform" />
            Home
          </Link>
        </div>

        {/* Narrative Intro */}
        <header className="mb-14 max-w-3xl">
          <p className="mb-3 text-sm font-semibold text-amber-800 dark:text-amber-300">Sharing with communities</p>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-tight text-stone-950 dark:text-white mb-6 text-balance">
            I speak about what went wrong and how I fixed it.
          </h1>
          <div className="max-w-2xl space-y-4 text-lg leading-relaxed text-stone-700 dark:text-stone-300">
            <p>
              Every talk is personal. I share the systems that broke, the mistakes we made and the fixes that worked in production.
            </p>
            <p>No product pitches. Just an honest conversation with other engineers.</p>
          </div>
        </header>

        {/* PHOTO-FIRST TALKS GALLERY: HORIZONTALLY BIGGER WITH VARIED DIMENSIONS */}
        <section aria-label="Speaking Engagements" className="space-y-12 mb-24">
          {/* 1. PAIR: live series (7 cols, square poster) & LLMday London (5 cols, portrait photo) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 rounded-3xl border border-stone-200/90 dark:border-stone-800 bg-white dark:bg-stone-900 overflow-hidden shadow-sm hover:border-amber-500/50 transition-all">
              <SmartImage sources={liveSeries.image} eager wrapperClassName="w-full" className="block h-auto w-full" />
              <div className="p-6 sm:p-7">
                <p className="mb-1 text-sm font-semibold text-amber-800 dark:text-amber-300">{liveSeries.meta}</p>
                <h2 className="text-xl sm:text-2xl font-bold text-stone-950 dark:text-white mb-2 leading-snug">
                  {liveSeries.title}
                </h2>
                <p className="text-sm text-stone-600 dark:text-stone-300 leading-relaxed mb-6">{liveSeries.brief}</p>
                <div className="flex flex-wrap gap-3">
                  {liveSeries.links.map((link) => (
                    <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className={storyButtonClass}>
                      {link.label} <FiArrowUpRight aria-hidden="true" />
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {talks[0] && (
              <div className="lg:col-span-5 rounded-3xl border border-stone-200/90 dark:border-stone-800 bg-white dark:bg-stone-900 overflow-hidden shadow-sm hover:border-amber-500/50 transition-all">
                <Link
                  to={`/speaking/${talks[0].slug}`}
                  className="relative block w-full overflow-hidden bg-stone-100 dark:bg-stone-800 group"
                >
                  {talks[0].image && (
                    <SmartImage sources={talks[0].image} wrapperClassName="w-full" className="block h-auto w-full" />
                  )}
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-wider bg-black/75 backdrop-blur-md text-amber-300 border border-white/10">
                      LLMday London
                    </span>
                  </div>
                </Link>
                <div className="p-6 sm:p-7">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400 block mb-1">
                    {talks[0].format} · London
                  </span>
                  <h2 className="text-xl sm:text-2xl font-bold text-stone-950 dark:text-white mb-2 leading-snug">
                    {talks[0].title}
                  </h2>
                  <p className="text-sm text-stone-600 dark:text-stone-300 leading-relaxed font-normal mb-6">{talks[0].brief}</p>
                  <Link to={`/speaking/${talks[0].slug}`} className={storyButtonClass}>
                    <FiBookOpen className="text-amber-700 dark:text-amber-400" aria-hidden="true" />
                    <span>Read Talk Story</span>
                    <FiArrowRight className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* 2. ASYMMETRICAL PAIR: Talk 1 (Bitwise - 7 Cols, 16:9) & Talk 2 (DTX Panel - 5 Cols, 4:3) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {talks[1] && (
              <div className="lg:col-span-7 rounded-3xl border border-stone-200/90 dark:border-stone-800 bg-white dark:bg-stone-900 overflow-hidden shadow-sm hover:border-amber-500/50 transition-all flex flex-col justify-between">
                <div>
                  <Link
                    to={`/speaking/${talks[1].slug}`}
                    className="relative block w-full overflow-hidden bg-stone-100 dark:bg-stone-800 group"
                  >
                    {talks[1].image && (
                      <SmartImage
                        sources={talks[1].image}
                        wrapperClassName="w-full"
                        className="block h-auto max-h-[70vh] w-full object-contain"
                      />
                    )}
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-wider bg-black/75 backdrop-blur-md text-amber-300 border border-white/10">
                        {talks[1].event}
                      </span>
                    </div>
                  </Link>

                  <div className="p-6 sm:p-7">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400 block mb-1">
                      {talks[1].format} · Technical Architecture
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold text-stone-950 dark:text-white mb-2 leading-snug">
                      {talks[1].title}
                    </h3>
                    <p className="text-sm text-stone-600 dark:text-stone-300 leading-relaxed font-normal mb-6">
                      {talks[1].brief}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-0">
                  <Link
                    to={`/speaking/${talks[1].slug}`}
                    className={storyButtonClass}
                  >
                    <FiBookOpen className="text-amber-700 dark:text-amber-400" aria-hidden="true" />
                    <span>Read Talk Story</span>
                    <FiArrowRight className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            )}

            {talks[2] && (
              <div className="lg:col-span-5 rounded-3xl border border-stone-200/90 dark:border-stone-800 bg-white dark:bg-stone-900 overflow-hidden shadow-sm hover:border-amber-500/50 transition-all flex flex-col justify-between">
                <div>
                  <Link
                    to={`/speaking/${talks[2].slug}`}
                    className="relative block w-full overflow-hidden bg-stone-100 dark:bg-stone-800 group"
                  >
                    {talks[2].image && (
                      <SmartImage
                        sources={talks[2].image}
                        wrapperClassName="w-full"
                        className="block h-auto max-h-[70vh] w-full object-contain"
                      />
                    )}
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-wider bg-black/75 backdrop-blur-md text-amber-300 border border-white/10">
                        {talks[2].event}
                      </span>
                    </div>
                  </Link>

                  <div className="p-6 sm:p-7">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400 block mb-1">
                      {talks[2].format} {talks[2].date ? `· ${talks[2].date}` : ""}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold text-stone-950 dark:text-white mb-2 leading-snug">
                      {talks[2].title}
                    </h3>
                    <p className="text-sm text-stone-600 dark:text-stone-300 leading-relaxed font-normal mb-6">
                      {talks[2].brief}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-0">
                  <Link
                    to={`/speaking/${talks[2].slug}`}
                    className={storyButtonClass}
                  >
                    <FiBookOpen className="text-amber-700 dark:text-amber-400" aria-hidden="true" />
                    <span>Read Panel Story</span>
                    <FiArrowRight className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* 3. WIDE CINEMATIC BANNER: Talk 3 (DevFest Google Developer Group - 16:7 panoramic) */}
          {talks[3] && (
            <div className="rounded-3xl border border-stone-200/90 dark:border-stone-800 bg-white dark:bg-stone-900 overflow-hidden shadow-sm hover:border-amber-500/50 transition-all">
              <Link
                to={`/speaking/${talks[3].slug}`}
                className="relative block w-full overflow-hidden bg-stone-100 dark:bg-stone-800 group"
              >
                {talks[3].image && (
                  <SmartImage
                    sources={talks[3].image}
                    wrapperClassName="w-full"
                    className="block h-auto max-h-[70vh] w-full object-contain"
                  />
                )}
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-wider bg-black/75 backdrop-blur-md text-amber-300 border border-white/10">
                    {talks[3].event}
                  </span>
                </div>
              </Link>

              <div className="p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="max-w-2xl">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400 block mb-1">
                    {talks[3].format} · Engineering Observability
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-stone-950 dark:text-white mb-2">
                    {talks[3].title}
                  </h3>
                  <p className="text-sm sm:text-base text-stone-600 dark:text-stone-300 leading-relaxed font-normal">
                    {talks[3].brief}
                  </p>
                </div>

                <Link
                  to={`/speaking/${talks[3].slug}`}
                  className={storyButtonClass}
                >
                  <FiBookOpen className="text-amber-700 dark:text-amber-400" aria-hidden="true" />
                  <span>Read Talk Story</span>
                  <FiArrowRight className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          )}

          {/* 4. ASYMMETRICAL PAIR: Talk 4 (Web3 Lagos - 5 Cols, 4:3) & Talk 5 (Web3 Global - 7 Cols, 16:9) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {talks[4] && (
              <div className="lg:col-span-5 rounded-3xl border border-stone-200/90 dark:border-stone-800 bg-white dark:bg-stone-900 overflow-hidden shadow-sm hover:border-amber-500/50 transition-all flex flex-col justify-between">
                <div>
                  <Link
                    to={`/speaking/${talks[4].slug}`}
                    className="relative block w-full overflow-hidden bg-stone-100 dark:bg-stone-800 group"
                  >
                    {talks[4].image && (
                      <SmartImage
                        sources={talks[4].image}
                        wrapperClassName="w-full"
                        className="block h-auto max-h-[70vh] w-full object-contain"
                      />
                    )}
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-wider bg-black/75 backdrop-blur-md text-amber-300 border border-white/10">
                        {talks[4].event}
                      </span>
                    </div>
                  </Link>

                  <div className="p-6 sm:p-7">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400 block mb-1">
                      {talks[4].format} · Developer Ecosystems
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold text-stone-950 dark:text-white mb-2 leading-snug">
                      {talks[4].title}
                    </h3>
                    <p className="text-sm text-stone-600 dark:text-stone-300 leading-relaxed font-normal mb-6">
                      {talks[4].brief}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-0">
                  <Link
                    to={`/speaking/${talks[4].slug}`}
                    className={storyButtonClass}
                  >
                    <FiBookOpen className="text-amber-700 dark:text-amber-400" aria-hidden="true" />
                    <span>Read Talk Story</span>
                    <FiArrowRight className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            )}

            {talks[5] && (
              <div className="lg:col-span-7 rounded-3xl border border-stone-200/90 dark:border-stone-800 bg-white dark:bg-stone-900 overflow-hidden shadow-sm hover:border-amber-500/50 transition-all flex flex-col justify-between">
                <div>
                  <Link
                    to={`/speaking/${talks[5].slug}`}
                    className="relative block w-full overflow-hidden bg-stone-100 dark:bg-stone-800 group"
                  >
                    {talks[5].image && (
                      <SmartImage
                        sources={talks[5].image}
                        wrapperClassName="w-full"
                        className="block h-auto max-h-[70vh] w-full object-contain"
                      />
                    )}
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-wider bg-black/75 backdrop-blur-md text-amber-300 border border-white/10">
                        {talks[5].event}
                      </span>
                    </div>
                  </Link>

                  <div className="p-6 sm:p-7">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400 block mb-1">
                      {talks[5].format} · Community Panel
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold text-stone-950 dark:text-white mb-2 leading-snug">
                      {talks[5].title}
                    </h3>
                    <p className="text-sm text-stone-600 dark:text-stone-300 leading-relaxed font-normal mb-6">
                      {talks[5].brief}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-0">
                  <Link
                    to={`/speaking/${talks[5].slug}`}
                    className={storyButtonClass}
                  >
                    <FiBookOpen className="text-amber-700 dark:text-amber-400" aria-hidden="true" />
                    <span>Read Panel Story</span>
                    <FiArrowRight className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* 5. WIDE EXPANSIVE CARD: Talk 6 (The Multicall Plugin - 16:8) */}
          {talks[6] && (
            <div className="rounded-3xl border border-stone-200/90 dark:border-stone-800 bg-white dark:bg-stone-900 overflow-hidden shadow-sm hover:border-amber-500/50 transition-all">
              <Link
                to={`/speaking/${talks[6].slug}`}
                className="relative block w-full overflow-hidden bg-stone-100 dark:bg-stone-800 group"
              >
                {talks[6].image && (
                  <SmartImage
                    sources={talks[6].image}
                    wrapperClassName="w-full"
                    className="block h-auto max-h-[70vh] w-full object-contain"
                  />
                )}
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-wider bg-black/75 backdrop-blur-md text-amber-300 border border-white/10">
                    {talks[6].event}
                  </span>
                </div>
              </Link>

              <div className="p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="max-w-2xl">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400 block mb-1">
                    {talks[6].format} · Protocol Optimization
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-stone-950 dark:text-white mb-2">
                    {talks[6].title}
                  </h3>
                  <p className="text-sm sm:text-base text-stone-600 dark:text-stone-300 leading-relaxed font-normal">
                    {talks[6].brief}
                  </p>
                </div>

                <Link
                  to={`/speaking/${talks[6].slug}`}
                  className={storyButtonClass}
                >
                  <FiBookOpen className="text-amber-700 dark:text-amber-400" aria-hidden="true" />
                  <span>Read Talk Story</span>
                  <FiArrowRight className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          )}
        </section>

        {/* BOTTOM NAVIGATION AFFORDANCE */}
        <RelatedLinks
          title="KEEP EXPLORING"
          links={[
            {
              label: "Work & Production Systems",
              description: "Case studies, how things were built and research papers.",
              to: "/projects",
            },
            {
              label: "Life Album",
              description: "The full story from a classroom in Nigeria to engineering in London.",
              to: "/album",
            },
          ]}
        />
      </div>
    </div>
  );
};

export default Research;
