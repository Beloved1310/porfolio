import { Link, useParams } from "react-router-dom";
import { FiArrowLeft, FiArrowRight, FiExternalLink, FiMonitor } from "react-icons/fi";
import SmartImage from "../components/SmartImage";
import { talks } from "../data/research";
import { usePageTitle } from "../utils/usePageTitle";

const outlineButtonClass =
  "inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-stone-300 dark:border-stone-700 text-stone-800 dark:text-stone-200 text-xs font-bold uppercase tracking-widest hover:border-amber-600 hover:text-amber-700 dark:hover:text-amber-400 transition-colors";

const paginationCardClass =
  "group p-5 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 hover:border-amber-500/50 transition-colors flex flex-col gap-2";

// The full story behind one talk, at /speaking/:slug.
const TalkStory = () => {
  const { slug } = useParams();
  const index = talks.findIndex((t) => t.slug === slug);
  const talk = index >= 0 ? talks[index] : null;

  usePageTitle(talk ? talk.title : "Talk Not Found");

  if (!talk) {
    return (
      <div className="min-h-screen pt-36 pb-24 px-4 text-center bg-stone-50 dark:bg-stone-950 flex flex-col items-center justify-center">
        <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-stone-900 dark:text-white mb-4">
          Talk Not Found
        </h1>
        <p className="text-stone-600 dark:text-stone-400 mb-8 max-w-md">I could not find that talk.</p>
        <Link to="/speaking" className={outlineButtonClass}>
          <FiArrowLeft aria-hidden="true" /> All talks
        </Link>
      </div>
    );
  }

  const { story } = talk;
  const previous = talks[index - 1];
  const next = talks[index + 1];
  const sections = story
    ? [
        { title: story.mistakeOrContextTitle || "The problem", text: story.mistakeOrContextText },
        { title: story.solutionOrArchitectureTitle || "The solution", text: story.solutionOrArchitectureText },
      ]
    : [];

  return (
    <article className="min-h-screen pt-24 pb-28 bg-stone-50 dark:bg-stone-950 text-stone-900 dark:text-stone-100 transition-colors duration-300">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 pb-4 border-b border-stone-200/80 dark:border-stone-800">
          <Link
            to="/speaking"
            className="group inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-stone-500 hover:text-amber-700 dark:text-stone-400 dark:hover:text-amber-400 transition-colors"
          >
            <FiArrowLeft aria-hidden="true" className="group-hover:-translate-x-1 transition-transform" />
            All talks
          </Link>
        </div>

        <header className="mb-10">
          <p className="mb-4 text-sm font-semibold text-amber-800 dark:text-amber-300">
            {[talk.format, talk.event, talk.date].filter(Boolean).join(" · ")}
          </p>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-[1.1] text-stone-950 dark:text-white mb-6 text-balance">
            {talk.title}
          </h1>
          {talk.brief && (
            <p className="text-lg sm:text-xl text-stone-600 dark:text-stone-300 leading-relaxed max-w-3xl">{talk.brief}</p>
          )}
          {(talk.slides || talk.link) && (
            <div className="mt-8 flex flex-wrap items-center gap-3">
              {talk.slides && (
                <a
                  href={talk.slides}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-amber-400 text-stone-950 text-xs font-bold uppercase tracking-widest hover:bg-amber-300 transition-colors shadow-sm"
                >
                  <FiMonitor aria-hidden="true" /> See the slides
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              )}
              {talk.link && (
                <a href={talk.link} target="_blank" rel="noopener noreferrer" className={outlineButtonClass}>
                  Read the post <FiExternalLink aria-hidden="true" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              )}
            </div>
          )}
        </header>

        {talk.image && (
          <SmartImage
            key={talk.slug}
            sources={talk.image}
            eager
            wrapperClassName="mb-14 w-full rounded-3xl overflow-hidden bg-stone-100 dark:bg-stone-900 border border-stone-200 dark:border-stone-800 shadow-sm"
            className="block w-full max-h-[70vh] object-contain"
          />
        )}

        {story && (
          <div className="max-w-3xl space-y-10">
            {sections.map((section) => (
              <section key={section.title}>
                <h2 className="mb-3 text-xl sm:text-2xl font-semibold tracking-tight text-stone-900 dark:text-white">
                  {section.title}
                </h2>
                <p className="text-base sm:text-lg leading-relaxed text-stone-700 dark:text-stone-300">{section.text}</p>
              </section>
            ))}

            {story.reflectionOrTakeaway && (
              <section className="border-l-4 border-amber-500 pl-5 sm:pl-6">
                <h2 className="mb-2 text-sm font-semibold text-amber-800 dark:text-amber-300">What I took away</h2>
                <p className="text-lg sm:text-xl italic leading-relaxed text-stone-800 dark:text-stone-200">
                  {story.reflectionOrTakeaway}
                </p>
              </section>
            )}

            {story.caseStudyUrl && (
              <Link
                to={story.caseStudyUrl}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-stone-900 dark:bg-white text-white dark:text-stone-900 text-xs font-bold uppercase tracking-widest hover:bg-amber-700 dark:hover:bg-amber-400 transition-colors shadow-sm"
              >
                {story.caseStudyLabel || "Read the case study"} <FiArrowRight aria-hidden="true" />
              </Link>
            )}
          </div>
        )}

        <nav
          aria-label="More talks"
          className="mt-20 pt-10 border-t border-stone-200 dark:border-stone-800 grid grid-cols-1 sm:grid-cols-2 gap-4"
        >
          {previous && (
            <Link to={`/speaking/${previous.slug}`} className={paginationCardClass}>
              <span className="flex items-center gap-1.5 text-xs font-semibold text-stone-500 dark:text-stone-400">
                <FiArrowLeft aria-hidden="true" /> Previous talk
              </span>
              <span className="font-bold text-stone-900 dark:text-white">{previous.title}</span>
            </Link>
          )}
          {next && (
            <Link to={`/speaking/${next.slug}`} className={`${paginationCardClass} sm:col-start-2 sm:text-right`}>
              <span className="flex items-center sm:justify-end gap-1.5 text-xs font-semibold text-stone-500 dark:text-stone-400">
                Next talk <FiArrowRight aria-hidden="true" />
              </span>
              <span className="font-bold text-stone-900 dark:text-white">{next.title}</span>
            </Link>
          )}
        </nav>
      </div>
    </article>
  );
};

export default TalkStory;
