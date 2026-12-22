import { Award, CheckCircle2, TrendingUp, XCircle } from 'lucide-react';
import SectionWrapper from './SectionWrapper.jsx';

function computeStats(questions, answers) {
  const total = questions.length;
  const correct = questions.reduce(
    (score, q) => (answers[q.id] === q.correctIndex ? score + 1 : score),
    0
  );
  const incorrect = total - correct;
  const percentage = total > 0 ? Math.round((correct / total) * 100) : 0;
  return { total, correct, incorrect, percentage };
}

function SummaryCard({ title, stats, completed }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
      <div className="flex items-center justify-between gap-2">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-600">
          {title}
        </p>
        {completed && (
          <span className="rounded-full bg-indigo-600 px-2.5 py-0.5 text-[11px] font-bold text-white">
            {stats.percentage}%
          </span>
        )}
      </div>

      {completed ? (
        <div className="mt-3 space-y-3">
          <p className="text-2xl font-bold tracking-tight text-slate-900">
            {stats.correct} / {stats.total}
          </p>
          <div className="flex flex-wrap gap-3 text-xs font-semibold">
            <span className="inline-flex items-center gap-1 text-emerald-700">
              <CheckCircle2 className="h-3.5 w-3.5" />
              {stats.correct} correct
            </span>
            <span className="inline-flex items-center gap-1 text-rose-700">
              <XCircle className="h-3.5 w-3.5" />
              {stats.incorrect} incorrect
            </span>
          </div>
        </div>
      ) : (
        <p className="mt-3 text-sm font-medium text-slate-500">
          Not completed yet
        </p>
      )}
    </div>
  );
}

function AssessmentBreakdown({ label, questions, answers }) {
  const stats = computeStats(questions, answers);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 px-5 py-3.5">
        <h3 className="text-sm font-bold text-slate-900">{label}</h3>
        <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
          <span className="rounded-full bg-indigo-600 px-3 py-1 text-white">
            Score: {stats.correct}/{stats.total} ({stats.percentage}%)
          </span>
          <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-emerald-800">
            {stats.correct} Correct
          </span>
          <span className="rounded-full bg-rose-100 px-2.5 py-1 text-rose-800">
            {stats.incorrect} Incorrect
          </span>
        </div>
      </div>

      <div className="space-y-3">
        {questions.map((item, idx) => {
          const userIndex = answers[item.id];
          const isCorrect = userIndex === item.correctIndex;
          return (
            <div
              key={item.id}
              className={`rounded-xl border p-4 text-sm ${
                isCorrect
                  ? 'border-emerald-200 bg-emerald-50/40'
                  : 'border-rose-200 bg-rose-50/40'
              }`}
            >
              <div className="flex items-start gap-2.5">
                {isCorrect ? (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                ) : (
                  <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
                )}
                <div className="space-y-1.5">
                  <p className="font-semibold text-slate-900">
                    Q{idx + 1}. {item.question}
                  </p>
                  <p className="text-xs text-slate-700">
                    <span className="font-semibold">Your answer:</span>{' '}
                    {item.options[userIndex] ?? '—'}
                    {!isCorrect && (
                      <>
                        {' · '}
                        <span className="font-semibold text-emerald-800">
                          Correct answer: {item.options[item.correctIndex]}
                        </span>
                      </>
                    )}
                  </p>
                  <p className="text-xs leading-relaxed text-slate-600">
                    <span className="font-semibold text-slate-800">
                      Explanation:
                    </span>{' '}
                    {item.explanation}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function ResultsSection({
  number = '10',
  preQuestions = [],
  postQuestions = [],
  preAnswers = {},
  postAnswers = {},
  preSubmitted = false,
  postSubmitted = false,
}) {
  const hasAnyResult = preSubmitted || postSubmitted;

  const preStats = computeStats(preQuestions, preAnswers);
  const postStats = computeStats(postQuestions, postAnswers);
  const canCompare =
    preSubmitted &&
    postSubmitted &&
    preQuestions.length > 0 &&
    postQuestions.length > 0;
  const delta = canCompare ? postStats.percentage - preStats.percentage : 0;

  return (
    <SectionWrapper
      id="results"
      number={number}
      title="Results and Explanations"
      subtitle="Separate in-session results and question explanations for Pre-Assessment and Post-Assessment."
      icon={Award}
    >
      {!hasAnyResult ? (
        <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 px-5 py-8 text-center text-sm text-slate-600">
          Complete the Pre-Assessment or Post-Assessment above to view your
          final score, percentage, correct/incorrect counts, and explanations.
          Results are kept only for this session and are not saved persistently.
        </div>
      ) : (
        <div className="space-y-8">
          <div className="grid gap-4 sm:grid-cols-2">
            <SummaryCard
              title="Pre-Assessment"
              stats={preStats}
              completed={preSubmitted}
            />
            <SummaryCard
              title="Post-Assessment"
              stats={postStats}
              completed={postSubmitted}
            />
          </div>

          {canCompare && (
            <div className="rounded-2xl border border-indigo-200 bg-indigo-50/50 p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-indigo-700" />
                  <h3 className="text-sm font-bold text-slate-900">
                    Pre-Test vs Post-Test Comparison
                  </h3>
                </div>
                <span
                  className={`rounded-full px-3 py-1 text-xs font-bold ${
                    delta > 0
                      ? 'bg-emerald-100 text-emerald-800'
                      : delta < 0
                        ? 'bg-amber-100 text-amber-800'
                        : 'bg-slate-200 text-slate-700'
                  }`}
                >
                  {delta > 0
                    ? `+${delta}% improvement`
                    : delta < 0
                      ? `${delta}% change`
                      : 'No change (0%)'}
                </span>
              </div>

              <div className="mt-4 space-y-3">
                <div>
                  <div className="mb-1 flex justify-between text-xs font-semibold text-slate-700">
                    <span>Pre-Assessment</span>
                    <span>
                      {preStats.correct}/{preStats.total} ({preStats.percentage}%)
                    </span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-white">
                    <div
                      className="h-full rounded-full bg-slate-500 transition-all duration-300"
                      style={{ width: `${preStats.percentage}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="mb-1 flex justify-between text-xs font-semibold text-indigo-900">
                    <span>Post-Assessment</span>
                    <span>
                      {postStats.correct}/{postStats.total} ({postStats.percentage}%)
                    </span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-white">
                    <div
                      className="h-full rounded-full bg-indigo-600 transition-all duration-300"
                      style={{ width: `${postStats.percentage}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {preSubmitted && preQuestions.length > 0 && (
            <AssessmentBreakdown
              label="Pre-Assessment Results & Explanations"
              questions={preQuestions}
              answers={preAnswers}
            />
          )}

          {postSubmitted && postQuestions.length > 0 && (
            <AssessmentBreakdown
              label="Post-Assessment Results & Explanations"
              questions={postQuestions}
              answers={postAnswers}
            />
          )}
        </div>
      )}
    </SectionWrapper>
  );
}
