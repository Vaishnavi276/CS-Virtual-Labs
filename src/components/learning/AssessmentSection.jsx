import { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import SectionWrapper from './SectionWrapper.jsx';

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

export default function AssessmentSection({
  id,
  number,
  title,
  subtitle,
  questions = [],
  submittedAnswers = {},
  completed = false,
  onSubmitAnswer,
  onComplete,
  onReset,
  proceedLabel,
  onProceed,
}) {
  const [currentIndex, setCurrentIndex] = useState(() => {
    const firstUnanswered = questions.findIndex(
      (q) => !Object.prototype.hasOwnProperty.call(submittedAnswers, q.id)
    );
    return firstUnanswered >= 0 ? firstUnanswered : 0;
  });
  const [selectedOption, setSelectedOption] = useState(null);

  const total = questions.length;
  const safeIndex = Math.min(currentIndex, Math.max(total - 1, 0));
  const currentQuestion = questions[safeIndex];

  const isCurrentSubmitted = currentQuestion
    ? Object.prototype.hasOwnProperty.call(submittedAnswers, currentQuestion.id)
    : false;

  const lockedAnswer = isCurrentSubmitted
    ? submittedAnswers[currentQuestion.id]
    : null;

  const activeChoice = isCurrentSubmitted ? lockedAnswer : selectedOption;
  const isLastQuestion = safeIndex === total - 1;
  const answeredCount = questions.filter((q) =>
    Object.prototype.hasOwnProperty.call(submittedAnswers, q.id)
  ).length;

  const correctCount = questions.reduce(
    (sum, q) => (submittedAnswers[q.id] === q.correctIndex ? sum + 1 : sum),
    0
  );
  const incorrectCount = answeredCount - correctCount;
  const percentage = total > 0 ? Math.round((correctCount / total) * 100) : 0;

  const handleSubmitCurrent = () => {
    if (!currentQuestion || isCurrentSubmitted || selectedOption === null) {
      return;
    }
    onSubmitAnswer(currentQuestion.id, selectedOption);
  };

  const handleNext = () => {
    if (!isCurrentSubmitted) return;
    if (isLastQuestion) {
      onComplete();
      return;
    }
    setCurrentIndex((prev) => prev + 1);
    setSelectedOption(null);
  };

  const handleRetake = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    onReset();
  };

  return (
    <SectionWrapper
      id={id}
      number={number}
      title={title}
      subtitle={subtitle}
      icon={ClipboardList}
    >
      {total === 0 ? (
        <div className="space-y-4">
          <p className="text-sm text-slate-500">
            Assessment questions for this topic have not been added yet.
          </p>
          {onProceed && (
            <button
              type="button"
              onClick={onProceed}
              className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-indigo-700"
            >
              {proceedLabel || 'Continue'}
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      ) : completed ? (
        <div className="space-y-6">
          <div className="rounded-2xl border border-indigo-100 bg-indigo-50/50 p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-indigo-700">
                  {title} Completed
                </p>
                <h3 className="mt-1 text-2xl font-bold text-slate-900">
                  {correctCount} / {total}{' '}
                  <span className="text-base font-semibold text-indigo-700">
                    ({percentage}%)
                  </span>
                </h3>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 ring-1 ring-slate-200">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                Submitted
              </span>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-4">
              <div className="rounded-xl border border-slate-200 bg-white p-3.5">
                <p className="text-[11px] font-medium text-slate-500">
                  Final Score
                </p>
                <p className="mt-0.5 text-lg font-bold text-slate-900">
                  {correctCount}/{total}
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-3.5">
                <p className="text-[11px] font-medium text-slate-500">
                  Percentage
                </p>
                <p className="mt-0.5 text-lg font-bold text-indigo-700">
                  {percentage}%
                </p>
              </div>
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3.5">
                <p className="text-[11px] font-medium text-emerald-700">
                  Correct
                </p>
                <p className="mt-0.5 text-lg font-bold text-emerald-800">
                  {correctCount}
                </p>
              </div>
              <div className="rounded-xl border border-rose-200 bg-rose-50/70 p-3.5">
                <p className="text-[11px] font-medium text-rose-700">
                  Incorrect
                </p>
                <p className="mt-0.5 text-lg font-bold text-rose-800">
                  {incorrectCount}
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={handleRetake}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Retake Assessment
            </button>

            {onProceed ? (
              <button
                type="button"
                onClick={onProceed}
                className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-indigo-700"
              >
                {proceedLabel || 'Continue'}
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            ) : (
              <a
                href="#results"
                className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-indigo-700"
              >
                View Explanations
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-slate-600">
              <span>
                Question {safeIndex + 1} of {total}
              </span>
              <span>
                {answeredCount} of {total} submitted
              </span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-indigo-600 transition-all duration-300"
                style={{ width: `${(answeredCount / total) * 100}%` }}
              />
            </div>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {questions.map((q, idx) => {
                const answered = Object.prototype.hasOwnProperty.call(
                  submittedAnswers,
                  q.id
                );
                const right = answered && submittedAnswers[q.id] === q.correctIndex;
                const isCurrent = idx === safeIndex;

                let pillStyle = 'border-slate-200 bg-white text-slate-500';
                if (answered && right) {
                  pillStyle = 'border-emerald-300 bg-emerald-50 text-emerald-800';
                } else if (answered && !right) {
                  pillStyle = 'border-rose-300 bg-rose-50 text-rose-800';
                }
                if (isCurrent) {
                  pillStyle += ' ring-2 ring-indigo-500/40 font-bold';
                }

                return (
                  <span
                    key={q.id}
                    aria-current={isCurrent ? 'step' : undefined}
                    className={`inline-flex h-7 w-7 items-center justify-center rounded-md border text-xs ${pillStyle}`}
                  >
                    {idx + 1}
                  </span>
                );
              })}
            </div>
          </div>

          <fieldset className="space-y-4 rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5">
            <legend className="text-sm font-semibold leading-relaxed text-slate-900 sm:text-base">
              <span className="mr-2 text-indigo-700">Q{safeIndex + 1}.</span>
              {currentQuestion.question}
            </legend>

            <div className="grid gap-2.5 sm:grid-cols-2">
              {currentQuestion.options.map((option, optIndex) => {
                const isSelected = activeChoice === optIndex;
                const isCorrectOption = optIndex === currentQuestion.correctIndex;

                let optionClass =
                  'border-slate-200 bg-white text-slate-700 hover:border-indigo-300';

                if (isCurrentSubmitted) {
                  if (isCorrectOption) {
                    optionClass =
                      'border-emerald-500 bg-emerald-50 font-medium text-emerald-950';
                  } else if (isSelected && !isCorrectOption) {
                    optionClass =
                      'border-rose-500 bg-rose-50 font-medium text-rose-950';
                  } else {
                    optionClass =
                      'border-slate-200 bg-white text-slate-500 opacity-80';
                  }
                } else if (isSelected) {
                  optionClass =
                    'border-indigo-600 bg-indigo-50 font-medium text-indigo-950';
                }

                return (
                  <label
                    key={`${currentQuestion.id}-${optIndex}`}
                    className={`flex items-start gap-3 rounded-xl border px-4 py-3 text-sm transition-colors ${optionClass} ${
                      isCurrentSubmitted ? 'cursor-not-allowed' : 'cursor-pointer'
                    }`}
                  >
                    <input
                      type="radio"
                      name={`${id}-${currentQuestion.id}`}
                      value={optIndex}
                      checked={isSelected}
                      disabled={isCurrentSubmitted}
                      onChange={() => {
                        if (!isCurrentSubmitted) {
                          setSelectedOption(optIndex);
                        }
                      }}
                      className="mt-0.5 h-4 w-4 shrink-0 accent-indigo-600"
                    />
                    <span className="flex-1 leading-snug">
                      <span className="mr-1.5 font-semibold text-slate-500">
                        {OPTION_LETTERS[optIndex] ?? optIndex + 1}.
                      </span>
                      {option}
                    </span>
                    {isCurrentSubmitted && isCorrectOption && (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    )}
                    {isCurrentSubmitted && isSelected && !isCorrectOption && (
                      <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
                    )}
                  </label>
                );
              })}
            </div>
          </fieldset>

          {isCurrentSubmitted && (
            <div
              role="status"
              aria-live="polite"
              className={`rounded-xl border p-4 text-sm ${
                lockedAnswer === currentQuestion.correctIndex
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-950'
                  : 'border-rose-200 bg-rose-50 text-rose-950'
              }`}
            >
              <p className="flex items-center gap-2 font-bold">
                {lockedAnswer === currentQuestion.correctIndex ? (
                  <>
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    Correct Answer
                  </>
                ) : (
                  <>
                    <XCircle className="h-4 w-4 text-rose-600" />
                    Incorrect — Correct answer is{' '}
                    {OPTION_LETTERS[currentQuestion.correctIndex]}.{' '}
                    {currentQuestion.options[currentQuestion.correctIndex]}
                  </>
                )}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed opacity-90 sm:text-sm">
                <span className="font-semibold">Explanation:</span>{' '}
                {currentQuestion.explanation}
              </p>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
            <button
              type="button"
              onClick={handleRetake}
              disabled={answeredCount === 0 && selectedOption === null}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-600 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Retake Assessment
            </button>

            <div className="flex items-center gap-2.5">
              {!isCurrentSubmitted ? (
                <button
                  type="button"
                  disabled={selectedOption === null}
                  onClick={handleSubmitCurrent}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-slate-300"
                >
                  Submit Answer
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-indigo-700"
                >
                  {isLastQuestion ? 'View Final Score' : 'Next Question'}
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </SectionWrapper>
  );
}
