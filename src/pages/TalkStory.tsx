import { Link, useParams } from "react-router-dom";
import { FiArrowLeft, FiArrowRight, FiExternalLink, FiMonitor } from "react-icons/fi";
import SmartImage from "../components/SmartImage";
import { StoryDetails, StoryHighlight, StoryPagination, StorySection, StoryTitle } from "../components/StoryLayout";
import { talks } from "../data/research";
import { usePageTitle } from "../utils/usePageTitle";

const outlineButtonClass =
  "inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-stone-300 dark:border-stone-700 text-stone-800 dark:text-stone-200 text-xs font-bold uppercase tracking-widest hover:border-amber-600 hover:text-amber-700 dark:hover:text-amber-400 transition-colors";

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
          <p className="mb-4 text-sm font-semibold text-amber-800 dark:text-amber-300">Speaking</p>
          <StoryTitle>{talk.title}</StoryTitle>
          {talk.brief && (
            <p className="mb-10 max-w-3xl text-lg leading-relaxed text-stone-700 dark:text-stone-300">{talk.brief}</p>
          )}
          <StoryDetails
            details={[
              { label: "Event", value: talk.event, wide: !talk.date },
              { label: "Format", value: talk.format },
              ...(talk.date ? [{ label: "When", value: talk.date }] : []),
            ]}
          />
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
          <div className="max-w-3xl space-y-12">
            {sections.map((section) => (
              <StorySection key={section.title} title={section.title}>
                <p>{section.text}</p>
              </StorySection>
            ))}

            {story.reflectionOrTakeaway && (
              <StoryHighlight title="What I took away">
                <p className="italic">{story.reflectionOrTakeaway}</p>
              </StoryHighlight>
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

        <StoryPagination
          label="More talks"
          previous={previous && { label: "Previous talk", title: previous.title, to: `/speaking/${previous.slug}` }}
          next={next && { label: "Next talk", title: next.title, to: `/speaking/${next.slug}` }}
        />
      </div>
    </article>
  );
};

export default TalkStory;
