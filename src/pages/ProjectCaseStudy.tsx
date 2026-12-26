import { useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import {
  FiArrowLeft,
  FiArrowUpRight,
  FiAward,
  FiExternalLink,
  FiGithub,
  FiMonitor,
} from "react-icons/fi";
import AccentList from "../components/AccentList";
import SmartImage from "../components/SmartImage";
import { StoryDetails, StoryHighlight, StoryPagination, StorySection, StoryTitle } from "../components/StoryLayout";
import { findProject, projects, type CaseStudy, type ChallengeStory, type ImageSource, type SlideLink } from "../data/projects";
import { findWorkRole, workRoles } from "../data/work";
import { usePageTitle } from "../utils/usePageTitle";

interface UnifiedItem {
  slug: string;
  type: "work" | "project";
  title: string;
  company?: string;
  role: string;
  period?: string;
  summary: string;
  // Work roles only: the summary laid out as a line and a list.
  card?: { intro: string; points: string[] };
  images: ImageSource[];
  technologies: string[];
  categories: string[];
  liveUrl?: string;
  liveLabel?: string;
  githubUrl?: string;
  highlight?: { label: string; postUrl?: string };
  slides?: SlideLink[];
  caseStudy: CaseStudy;
}

const ProjectCaseStudy = () => {
  const { slug = "" } = useParams();

  // Unified lookup across projects and professional work roles
  const item: UnifiedItem | null = useMemo(() => {
    const project = findProject(slug);
    if (project) {
      return {
        slug: project.slug,
        type: "project",
        title: project.title,
        company: project.company,
        role: project.caseStudy.role || "Software Engineer",
        period: project.period,
        summary: project.summary,
        images: project.images,
        technologies: project.technologies,
        categories: project.categories,
        liveUrl: project.liveUrl,
        liveLabel: project.liveLabel,
        githubUrl: project.githubUrl,
        highlight: project.highlight,
        slides: project.slides,
        caseStudy: project.caseStudy,
      };
    }

    const work = findWorkRole(slug);
    if (work) {
      return {
        slug: work.slug,
        type: "work",
        title:
          work.id === "dti"
            ? "Prayer Bud: Admin Activity and Community Platform"
            : `${work.company}: ${work.role}`,
        company: work.company,
        role: work.role,
        period: work.period,
        summary: work.summary,
        card: work.card,
        images: work.images,
        technologies: work.technologies,
        categories: ["Full-Stack", "Production Work"],
        liveUrl: work.liveUrl,
        liveLabel: work.liveLabel,
        caseStudy: work.caseStudy,
      };
    }

    return null;
  }, [slug]);

  // Compute all unified items for next/previous navigation
  const allStories: { slug: string; title: string; route: string; type: string }[] = useMemo(() => {
    const workItems = workRoles.map((w) => ({
      slug: w.slug,
      title: w.id === "dti" ? "Prayer Bud (DTI)" : w.company,
      route: `/work/${w.slug}`,
      type: "job",
    }));
    const projectItems = projects.map((p) => ({
      slug: p.slug,
      title: p.title,
      route: `/projects/${p.slug}`,
      type: "project",
    }));
    return [...workItems, ...projectItems];
  }, []);

  const currentIndex = allStories.findIndex((s) => s.slug === slug);
  const prevStory = currentIndex > 0 ? allStories[currentIndex - 1] : null;
  const nextStory = currentIndex >= 0 && currentIndex < allStories.length - 1 ? allStories[currentIndex + 1] : null;

  usePageTitle(item ? `${item.title} | Case Study` : "Case Study Not Found");

  if (!item) {
    return (
      <div className="min-h-screen pt-36 pb-24 px-4 text-center bg-white dark:bg-stone-950 flex flex-col items-center justify-center">
        <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-stone-900 dark:text-white mb-4">
          Story Not Found
        </h1>
        <p className="text-stone-500 dark:text-stone-400 mb-8 max-w-md">
          We could not find that project.
        </p>
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-stone-900 dark:bg-white text-white dark:text-stone-900 text-xs font-bold uppercase tracking-widest hover:bg-amber-600 transition-colors"
        >
          <FiArrowLeft /> Back to all projects
        </Link>
      </div>
    );
  }

  const { caseStudy } = item;
  const challengeStories: ChallengeStory[] = caseStudy.challenges.map((ch) => ({
    ...ch,
    engineeringSolution: ch.engineeringSolution || ch.engineeringDecision || "See the linked implementation for the engineering details.",
  }));

  return (
    <article className="min-h-screen pt-24 pb-28 bg-stone-50 dark:bg-stone-950 text-stone-900 dark:text-stone-100 transition-colors duration-300">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Breadcrumb & Back Affordance */}
        <div className="mb-8 pb-4 border-b border-stone-200/80 dark:border-stone-800">
          <Link
            to={item.type === "work" ? "/projects#work" : "/projects"}
            className="group inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-stone-500 hover:text-amber-700 dark:text-stone-400 dark:hover:text-amber-400 transition-colors"
          >
            <FiArrowLeft className="group-hover:-translate-x-1 transition-transform" />
            {item.type === "work" ? "All Work Experience" : "All Projects"}
          </Link>
        </div>

        {/* Hero Header Zone */}
        <header className="mb-12">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="text-sm font-semibold text-amber-800 dark:text-amber-300">
              {item.type === "work" ? "Work case study" : "Case Study"} · {item.categories.join(" · ")}
            </span>
            {item.highlight && (
              <a
                href={item.highlight.postUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-amber-400/90 text-stone-950 px-3 py-1 text-[10px] font-black uppercase tracking-widest hover:bg-amber-300 transition-colors"
              >
                <FiAward aria-hidden="true" /> {item.highlight.label}
                <FiArrowUpRight aria-hidden="true" />
              </a>
            )}
          </div>

          <StoryTitle>{item.title}</StoryTitle>

          <div className="mb-10 max-w-3xl text-lg leading-relaxed text-stone-700 dark:text-stone-300">
            <p>{item.card?.intro ?? item.summary}</p>
            {item.card && <AccentList items={item.card.points} className="mt-5" />}
          </div>

          {/* Company, role and dates. A project role is a full sentence, so it takes two columns. */}
          <StoryDetails
            details={[
              ...(item.company ? [{ label: "Company", value: item.company }] : []),
              { label: "Role", value: item.role, wide: !item.company },
              ...(item.period ? [{ label: "When", value: item.period }] : []),
            ]}
          />

          {/* Action Links Toolbar */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            {item.liveUrl && (
              <a
                href={item.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-stone-900 text-white dark:bg-white dark:text-stone-900 text-xs font-bold uppercase tracking-widest hover:bg-amber-700 dark:hover:bg-amber-400 transition-colors shadow-sm"
              >
                <FiExternalLink aria-hidden="true" /> {item.liveLabel ?? "Visit Live Platform"}
              </a>
            )}
            {item.githubUrl && (
              <a
                href={item.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-stone-300 dark:border-stone-700 text-stone-800 dark:text-stone-200 text-xs font-bold uppercase tracking-widest hover:border-amber-600 hover:text-amber-700 dark:hover:text-amber-400 transition-colors"
              >
                <FiGithub aria-hidden="true" /> Source Code
              </a>
            )}
            {item.slides?.map((deck) => (
              <a
                key={deck.url}
                href={deck.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-stone-300 dark:border-stone-700 text-stone-800 dark:text-stone-200 text-xs font-bold uppercase tracking-widest hover:border-amber-600 transition-colors"
              >
                <FiMonitor aria-hidden="true" /> {deck.label}
              </a>
            ))}
          </div>
        </header>

        {/* Featured Visual Media Frame */}
        {item.images.length > 0 && (
          <div className="mb-16">
            <SmartImage
              key={item.slug}
              sources={item.images}
              eager
              wrapperClassName="w-full flex justify-center rounded-3xl overflow-hidden bg-stone-100 dark:bg-stone-900 border border-stone-200 dark:border-stone-800 shadow-sm"
              className="block w-full max-h-[70vh] object-contain"
            />
            <p className="mt-2.5 text-sm text-stone-500 dark:text-stone-400">
              {item.images[0]?.alt || `${item.title} interface preview`}
            </p>
          </div>
        )}

        <div className="max-w-3xl space-y-12">
          <StorySection title="The problem">
            <p>{caseStudy.problem}</p>
          </StorySection>

          {challengeStories.slice(0, 2).map((story) => (
            <StorySection key={story.title} title={story.title}>
              <p>{story.problem}</p>
              <h3 className="mt-5 mb-1 text-sm font-semibold text-amber-800 dark:text-amber-300">What I did</h3>
              <p>{story.engineeringSolution}</p>
              <h3 className="mt-5 mb-1 text-sm font-semibold text-amber-800 dark:text-amber-300">What changed</h3>
              <p>{story.impact}</p>
            </StorySection>
          ))}

          <StoryHighlight title="The result">
            <p>{caseStudy.impact}</p>
          </StoryHighlight>

          {item.technologies.length > 0 && (
            <StorySection title="Tools used">
              <p>{item.technologies.join(", ")}</p>
            </StorySection>
          )}
        </div>

        <StoryPagination
          label="More case studies"
          previous={prevStory ? { label: `Previous ${prevStory.type}`, title: prevStory.title, to: prevStory.route } : undefined}
          next={nextStory ? { label: `Next ${nextStory.type}`, title: nextStory.title, to: nextStory.route } : undefined}
        />
      </div>

    </article>
  );
};

export default ProjectCaseStudy;
