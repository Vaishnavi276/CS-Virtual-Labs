import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Layers,
  Lock,
} from 'lucide-react';
import { getTopicById } from '../data/subjects.js';
import { getCachedTopicContent, loadTopicContent } from '../data/topics/index.js';
import { hasSimulation as isSimulationRegistered } from '../simulations/index.js';
import LoadingFallback from '../components/LoadingFallback.jsx';
import TopicSectionNav from '../components/learning/TopicSectionNav.jsx';
import IntroductionSection from '../components/learning/IntroductionSection.jsx';
import LearningObjectivesSection from '../components/learning/LearningObjectivesSection.jsx';
import TheorySection from '../components/learning/TheorySection.jsx';
import DefinitionsSection from '../components/learning/DefinitionsSection.jsx';
import DiagramsSection from '../components/learning/DiagramsSection.jsx';
import SolvedExamplesSection from '../components/learning/SolvedExamplesSection.jsx';
import VirtualLabSection from '../components/learning/VirtualLabSection.jsx';
import AssessmentSection from '../components/learning/AssessmentSection.jsx';
import ResultsSection from '../components/learning/ResultsSection.jsx';

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function TopicModuleContent({ subject, topic, content }) {
  const [stage, setStage] = useState('pre');
  const [learningCompleted, setLearningCompleted] = useState(false);

  const [preAnswers, setPreAnswers] = useState({});
  const [preSubmitted, setPreSubmitted] = useState(false);
  const [postAnswers, setPostAnswers] = useState({});
  const [postSubmitted, setPostSubmitted] = useState(false);

  const currentIndex = subject.topics.findIndex((item) => item.id === topic.id);
  const previousTopic = subject.topics[currentIndex - 1] || null;
  const nextTopic = subject.topics[currentIndex + 1] || null;

  const simIds = content?.simulationIds?.length
    ? content.simulationIds
    : content?.simulationId
    ? [content.simulationId]
    : [];
  const hasSimulation = simIds.some((id) => isSimulationRegistered(id));

  const preQuestions = content?.preAssessment || [];
  const postQuestions = content?.postAssessment || [];

  const preDone = preSubmitted || preQuestions.length === 0;
  const postDone = postSubmitted || postQuestions.length === 0;

  const learnSections = [
    { id: 'introduction', label: 'Introduction' },
    { id: 'objectives', label: 'Learning Objectives' },
    { id: 'theory', label: 'Theory & Notes' },
    { id: 'definitions', label: 'Definitions & Key Concepts' },
    { id: 'diagrams', label: 'Diagrams & Visuals' },
    { id: 'examples', label: 'Solved Examples' },
    ...(hasSimulation ? [{ id: 'virtual-lab', label: 'Virtual Lab' }] : []),
  ].map((item, idx) => ({
    ...item,
    number: String(idx + 2).padStart(2, '0'),
  }));

  const sectionNumber = (id) =>
    learnSections.find((item) => item.id === id)?.number || '';

  const totalSectionCount = learnSections.length + 3; // Pre + Learn + Post + Results
  const postSectionNumber = String(learnSections.length + 2).padStart(2, '0');
  const resultsSectionNumber = String(learnSections.length + 3).padStart(2, '0');

  const introParagraphs = content?.introduction?.paragraphs || [topic.summary];
  const introHighlights = content?.introduction?.highlights || [
    { label: 'Subject', value: subject.shortName },
    { label: 'Syllabus Code', value: subject.code },
    { label: 'Module Status', value: 'Core Outline Ready' },
  ];

  const objectives = content?.objectives || [];
  const theory = content?.theory || [];
  const definitions = content?.definitions || [];
  const keyConcepts = content?.keyConcepts || topic.concepts || [];
  const diagrams = content?.diagrams || [];
  const examples = content?.examples || [];

  const stages = [
    {
      id: 'pre',
      step: 1,
      label: 'Pre-Assessment',
      unlocked: true,
      completed: preSubmitted,
    },
    {
      id: 'learn',
      step: 2,
      label: hasSimulation ? 'Learn & Practice' : 'Learn Content',
      unlocked: preDone,
      completed: learningCompleted,
    },
    {
      id: 'post',
      step: 3,
      label: 'Post-Assessment',
      unlocked: preDone && learningCompleted,
      completed: postSubmitted,
    },
    {
      id: 'results',
      step: 4,
      label: 'Final Results',
      unlocked: preDone && learningCompleted && postDone,
      completed: preSubmitted && postSubmitted,
    },
  ];

  const goToStage = (targetStage) => {
    const meta = stages.find((s) => s.id === targetStage);
    if (!meta || !meta.unlocked) return;
    setStage(targetStage);
    scrollToTop();
  };

  const handleStartLearning = () => {
    if (!preDone) return;
    setStage('learn');
    scrollToTop();
  };

  const handleContinueToPost = () => {
    setLearningCompleted(true);
    setStage('post');
    scrollToTop();
  };

  const handleViewResults = () => {
    if (!postDone) return;
    setStage('results');
    scrollToTop();
  };

  const handleSubmitPreAnswer = (questionId, optionIndex) => {
    setPreAnswers((prev) =>
      Object.prototype.hasOwnProperty.call(prev, questionId)
        ? prev
        : { ...prev, [questionId]: optionIndex }
    );
  };

  const handleSubmitPostAnswer = (questionId, optionIndex) => {
    setPostAnswers((prev) =>
      Object.prototype.hasOwnProperty.call(prev, questionId)
        ? prev
        : { ...prev, [questionId]: optionIndex }
    );
  };

  const handleResetPre = () => {
    setPreAnswers({});
    setPreSubmitted(false);
  };

  const handleResetPost = () => {
    setPostAnswers({});
    setPostSubmitted(false);
  };

  const navSections = stage === 'learn' ? learnSections : [];

  return (
    <div className="space-y-8">
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-2 text-sm text-slate-500"
      >
        <Link to="/subjects" className="hover:text-slate-900">
          Subjects
        </Link>
        <span>/</span>
        <Link to={`/subjects/${subject.id}`} className="hover:text-slate-900">
          {subject.name}
        </Link>
        <span>/</span>
        <span className="font-medium text-slate-900">{topic.title}</span>
      </nav>

      <header className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
        <div className="flex flex-wrap items-center gap-2.5 text-xs font-semibold uppercase tracking-wider text-indigo-700">
          <span className="inline-flex items-center gap-1.5">
            <BookOpen className="h-3.5 w-3.5" />
            {subject.code} · {subject.name}
          </span>
          {content?.meta?.level && (
            <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-[11px] text-indigo-700 ring-1 ring-indigo-100">
              {content.meta.level}
            </span>
          )}
        </div>

        <h1 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          {topic.title}
        </h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base">
          {topic.summary}
        </p>

        {content?.meta && (
          <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-slate-100 pt-4 text-xs font-medium text-slate-600">
            {content.meta.estimatedTime && (
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-slate-400" />
                {content.meta.estimatedTime}
              </span>
            )}
            <span className="inline-flex items-center gap-1.5">
              <Layers className="h-3.5 w-3.5 text-slate-400" />
              {totalSectionCount} structured sections
            </span>
            {content.meta.prerequisites?.length > 0 && (
              <span>
                Prerequisites: {content.meta.prerequisites.join(', ')}
              </span>
            )}
          </div>
        )}
      </header>

      <nav
        aria-label="Learning flow stages"
        className="grid gap-2 rounded-2xl border border-slate-200 bg-white p-3 shadow-xs sm:grid-cols-2 lg:grid-cols-4"
      >
        {stages.map((item) => {
          const isCurrent = stage === item.id;
          return (
            <button
              key={item.id}
              type="button"
              disabled={!item.unlocked}
              onClick={() => goToStage(item.id)}
              aria-current={isCurrent ? 'step' : undefined}
              className={`flex items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-left text-xs font-semibold transition-all ${
                isCurrent
                  ? 'border-indigo-600 bg-indigo-600 text-white shadow-xs'
                  : item.unlocked
                    ? 'border-slate-200 bg-slate-50 text-slate-700 hover:border-indigo-300 hover:bg-indigo-50/50 hover:text-indigo-800'
                    : 'cursor-not-allowed border-slate-100 bg-slate-50/60 text-slate-400'
              }`}
            >
              <span
                className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${
                  isCurrent
                    ? 'bg-white/20 text-white'
                    : item.completed
                      ? 'bg-emerald-100 text-emerald-700'
                      : item.unlocked
                        ? 'bg-white text-slate-700 ring-1 ring-slate-200'
                        : 'bg-slate-200/70 text-slate-400'
                }`}
              >
                {item.completed && !isCurrent ? (
                  <CheckCircle2 className="h-3.5 w-3.5" />
                ) : !item.unlocked ? (
                  <Lock className="h-3 w-3" />
                ) : (
                  item.step
                )}
              </span>
              <span className="truncate">{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="grid gap-8 lg:grid-cols-[260px_minmax(0,1fr)]">
        <TopicSectionNav
          sections={navSections}
          subject={subject}
          activeTopicId={topic.id}
        />

        <div className="min-w-0 space-y-6">
          {stage === 'pre' && (
            <AssessmentSection
              id="pre-assessment"
              number="01"
              title="Pre-Assessment"
              subtitle="Test your baseline understanding first before unlocking the lesson and virtual lab."
              questions={preQuestions}
              submittedAnswers={preAnswers}
              completed={preSubmitted}
              onSubmitAnswer={handleSubmitPreAnswer}
              onComplete={() => setPreSubmitted(true)}
              onReset={handleResetPre}
              proceedLabel="Start Learning"
              onProceed={handleStartLearning}
            />
          )}

          {stage === 'learn' && (
            <>
              <IntroductionSection
                number={sectionNumber('introduction')}
                paragraphs={introParagraphs}
                highlights={introHighlights}
              />

              <LearningObjectivesSection
                number={sectionNumber('objectives')}
                objectives={objectives}
              />

              <TheorySection
                number={sectionNumber('theory')}
                sections={theory}
              />

              <DefinitionsSection
                number={sectionNumber('definitions')}
                definitions={definitions}
                keyConcepts={keyConcepts}
              />

              <DiagramsSection
                number={sectionNumber('diagrams')}
                diagrams={diagrams}
              />

              <SolvedExamplesSection
                number={sectionNumber('examples')}
                examples={examples}
              />

              {hasSimulation && (
                <VirtualLabSection
                  number={sectionNumber('virtual-lab')}
                  simulationId={content.simulationId}
                  simulationIds={content.simulationIds}
                  topicTitle={topic.title}
                />
              )}

              <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-indigo-200 bg-indigo-50/60 p-6 sm:flex-row sm:items-center">
                <div className="space-y-1">
                  <h2 className="text-base font-bold text-slate-900">
                    Finished reviewing {hasSimulation ? 'the lesson and virtual lab' : 'the lesson'}?
                  </h2>
                  <p className="text-sm text-slate-600">
                    Proceed to the Post-Assessment to measure what you learned and compare your results.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleContinueToPost}
                  className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-indigo-700"
                >
                  Continue to Post-Assessment
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </>
          )}

          {stage === 'post' && (
            <div className="space-y-4">
              <AssessmentSection
                id="post-assessment"
                number={postSectionNumber}
                title="Post-Assessment"
                subtitle="Test your mastery with a separate set of GATE-oriented questions after completing the lesson."
                questions={postQuestions}
                submittedAnswers={postAnswers}
                completed={postSubmitted}
                onSubmitAnswer={handleSubmitPostAnswer}
                onComplete={() => setPostSubmitted(true)}
                onReset={handleResetPost}
                proceedLabel="View Final Results"
                onProceed={handleViewResults}
              />
              <div>
                <button
                  type="button"
                  onClick={() => goToStage('learn')}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-indigo-700"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  Back to Learning Content
                </button>
              </div>
            </div>
          )}

          {stage === 'results' && (
            <div className="space-y-4">
              <ResultsSection
                number={resultsSectionNumber}
                preQuestions={preQuestions}
                postQuestions={postQuestions}
                preAnswers={preAnswers}
                postAnswers={postAnswers}
                preSubmitted={preSubmitted}
                postSubmitted={postSubmitted}
              />

              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-5">
                <button
                  type="button"
                  onClick={() => goToStage('learn')}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  Review Learning Content
                </button>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => goToStage('pre')}
                    className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                  >
                    Pre-Assessment
                  </button>
                  <button
                    type="button"
                    onClick={() => goToStage('post')}
                    className="rounded-lg border border-indigo-200 bg-indigo-50 px-4 py-2 text-xs font-semibold text-indigo-700 hover:bg-indigo-100"
                  >
                    Post-Assessment
                  </button>
                </div>
              </div>
            </div>
          )}

          <div className="flex flex-col justify-between gap-3 border-t border-slate-200 pt-6 sm:flex-row">
            {previousTopic ? (
              <Link
                to={`/subjects/${subject.id}/topics/${previousTopic.id}`}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition-colors hover:border-indigo-300 hover:text-indigo-700"
              >
                <ArrowLeft className="h-4 w-4 shrink-0" />
                <span>
                  <span className="block text-[11px] font-medium text-slate-400">
                    Previous Topic
                  </span>
                  {previousTopic.title}
                </span>
              </Link>
            ) : (
              <Link
                to={`/subjects/${subject.id}`}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition-colors hover:border-indigo-300 hover:text-indigo-700"
              >
                <ArrowLeft className="h-4 w-4 shrink-0" />
                <span>Back to {subject.shortName}</span>
              </Link>
            )}

            {nextTopic && (
              <Link
                to={`/subjects/${subject.id}/topics/${nextTopic.id}`}
                className="inline-flex items-center justify-end gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-right text-sm font-semibold text-slate-700 transition-colors hover:border-indigo-300 hover:text-indigo-700"
              >
                <span>
                  <span className="block text-[11px] font-medium text-slate-400">
                    Next Topic
                  </span>
                  {nextTopic.title}
                </span>
                <ArrowRight className="h-4 w-4 shrink-0" />
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function TopicLearning() {
  const { subjectId, topicId } = useParams();
  const result = getTopicById(subjectId, topicId);
  const routeKey = `${subjectId}/${topicId}`;
  const [loadedState, setLoadedState] = useState(() => ({
    key: routeKey,
    content: getCachedTopicContent(subjectId, topicId),
    loading: !getCachedTopicContent(subjectId, topicId) && Boolean(result),
    error: false,
  }));

  useEffect(() => {
    if (!result) return;
    const cached = getCachedTopicContent(subjectId, topicId);
    if (cached) {
      setLoadedState({ key: routeKey, content: cached, loading: false, error: false });
      return;
    }
    let cancelled = false;
    setLoadedState({ key: routeKey, content: null, loading: true, error: false });
    loadTopicContent(subjectId, topicId)
      .then((lesson) => {
        if (!cancelled) {
          setLoadedState({ key: routeKey, content: lesson, loading: false, error: false });
        }
      })
      .catch(() => {
        if (!cancelled) {
          setLoadedState({ key: routeKey, content: null, loading: false, error: true });
        }
      });
    return () => {
      cancelled = true;
    };
  }, [subjectId, topicId, routeKey, result]);

  if (!result) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-8 text-center">
        <h1 className="text-xl font-semibold text-slate-900">Topic not found</h1>
        <p className="mt-2 text-sm text-slate-600">
          The requested topic could not be found under this subject.
        </p>
        <Link
          to="/subjects"
          className="mt-5 inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Subjects
        </Link>
      </div>
    );
  }

  const { subject, topic } = result;
  const isCurrentKey = loadedState.key === routeKey;

  if (!isCurrentKey || loadedState.loading) {
    return <LoadingFallback label={`Loading ${topic.title}...`} />;
  }

  if (loadedState.error) {
    return (
      <div className="rounded-xl border border-rose-200 bg-rose-50 p-8 text-center">
        <h1 className="text-lg font-semibold text-rose-900">Unable to load topic</h1>
        <p className="mt-2 text-sm text-rose-700">
          Please refresh the page or return to the subject catalogue.
        </p>
        <Link
          to={`/subjects/${subject.id}`}
          className="mt-5 inline-flex items-center gap-2 rounded-lg bg-rose-700 px-4 py-2 text-sm font-medium text-white hover:bg-rose-800"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to {subject.shortName}
        </Link>
      </div>
    );
  }

  return (
    <TopicModuleContent
      key={routeKey}
      subject={subject}
      topic={topic}
      content={loadedState.content}
    />
  );
}
