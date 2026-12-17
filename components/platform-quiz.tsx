"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Check, ChevronRight, RotateCcw } from "lucide-react";
import { closingLine, getResult, questions, quizTitle } from "@/lib/platform-quiz";

export function PlatformQuiz() {
  const [answers, setAnswers] = useState<number[]>([]);
  const [step, setStep] = useState(-1);
  const heading = useRef<HTMLHeadingElement>(null);
  const started = useRef(false);
  const finished = step === questions.length;
  const question = questions[step];

  useEffect(() => {
    if (started.current) {
      heading.current?.focus({ preventScroll: true });
      if (heading.current && heading.current.getBoundingClientRect().top < 0) {
        heading.current.scrollIntoView({ block: "start" });
      }
    }
    started.current = true;
  }, [step]);

  function choose(answer: number) {
    setAnswers((current) => [...current.slice(0, step), answer]);
    setStep(step + 1);
  }

  const result = finished ? getResult(answers) : null;

  if (step === -1) return (
    <section className="mx-auto flex w-full max-w-xl flex-col items-center pb-12 pt-[clamp(48px,12svh,128px)] text-center">
      <h1 className="w-full text-center text-[38px] font-semibold leading-[1.12] tracking-[-0.045em] sm:text-[56px]">
        iOS, Android or Web?
        <span className="mt-4 block w-full text-center text-2xl font-normal leading-tight tracking-[-0.025em] text-muted-foreground sm:text-[30px]">What should you build first?</span>
      </h1>
      <p className="mt-6 max-w-[360px] text-base leading-7 text-muted-foreground">Answer 8 quick questions to find the right platform for your first version.</p>
      <button type="button" onClick={() => setStep(0)} className="mt-9 inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-foreground px-6 py-3 text-base font-medium text-background transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground">Start the quiz <ArrowRight aria-hidden="true" className="h-4 w-4" /></button>
      <p className="mt-4 text-xs leading-6 text-muted-foreground">About 2 minutes · No sign-up</p>
    </section>
  );

  return (
    <section aria-label="Platform quiz" className="mx-auto max-w-[560px] pb-6 pt-10 sm:pt-16">
      <h1 className="sr-only">{quizTitle}</h1>
      <div className="mb-4 flex items-center justify-between gap-4 text-sm text-muted-foreground">
        <p role="status">{finished ? "Your starting point" : `${step + 1} of ${questions.length}`}</p>
        <span>{finished ? "8 questions answered" : "About 2 minutes"}</span>
      </div>
      <div className="mb-9 flex gap-1.5" role="progressbar" aria-label="Questions answered" aria-valuemin={0} aria-valuemax={8} aria-valuenow={finished ? 8 : step}>
        {questions.map((_, i) => <span key={i} className={`h-0.5 flex-1 rounded-full ${i < step ? "bg-foreground" : "bg-border"}`} />)}
      </div>

      {result ? (
        <div>
          <h2 ref={heading} tabIndex={-1} className="text-3xl font-semibold tracking-[-0.035em] outline-none sm:text-4xl">{result.title}</h2>
          <p className="mt-4 text-sm leading-6 text-muted-foreground">Based on your answers, this is the best place to test your first version.</p>
          <ul className="mt-8 space-y-5">
            {result.reasons.map((reason) => <li key={reason} className="flex gap-3 text-[15px] leading-7"><Check aria-hidden="true" className="mt-1.5 h-4 w-4 shrink-0" strokeWidth={1.8} /><span>{reason}</span></li>)}
          </ul>
          {result.closeCall && <p className="mt-7 text-sm leading-6 text-muted-foreground">It&apos;s a close call. {result.closeCall}</p>}
          <div className="mt-10">
            <h3 className="text-lg font-semibold tracking-tight">Your first step this week</h3>
            <p className="mt-3 text-[15px] leading-7 text-muted-foreground">{result.step}</p>
          </div>
          <p className="mt-10 text-lg font-medium leading-7 tracking-tight">{closingLine}</p>
          <div className="mt-9 flex flex-wrap gap-x-8 gap-y-2">
            <button type="button" onClick={() => setStep(7)} className="inline-flex min-h-12 items-center gap-2 text-sm text-muted-foreground hover:text-foreground"><ArrowLeft className="h-4 w-4" /> Review answers</button>
            <button type="button" onClick={() => { setAnswers([]); setStep(0); }} className="inline-flex min-h-12 items-center gap-2 text-sm text-muted-foreground hover:text-foreground"><RotateCcw className="h-4 w-4" /> Take it again</button>
          </div>
        </div>
      ) : (
        <div>
          <h2 ref={heading} tabIndex={-1} className="text-2xl font-semibold leading-tight tracking-[-0.035em] outline-none sm:text-3xl">{question.title}</h2>
          <p className="mt-3 text-[15px] leading-7 text-muted-foreground">{question.hint}</p>
          <div className="mt-7 space-y-3">
            {question.options.map((option, index) => (
              <button type="button" key={option.label} aria-pressed={answers[step] === index} onClick={() => choose(index)} className="group flex min-h-[72px] w-full items-center justify-between gap-4 rounded-lg border border-border px-5 py-4 text-left transition-colors hover:border-foreground/40 hover:bg-muted focus-visible:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground aria-pressed:border-foreground aria-pressed:bg-muted">
                <span><span className="text-base font-medium leading-6">{option.label}</span>{option.detail && <span className="mt-1 block text-sm leading-6 text-muted-foreground">{option.detail}</span>}</span>
                {answers[step] === index ? <Check aria-hidden="true" className="h-4 w-4 shrink-0" /> : <ChevronRight aria-hidden="true" className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5" />}
              </button>
            ))}
          </div>
          <div className="mt-7 flex min-h-12 items-center justify-between gap-4">
            {step > 0 ? <button type="button" onClick={() => setStep(step - 1)} className="inline-flex min-h-12 items-center gap-2 text-sm text-muted-foreground hover:text-foreground"><ArrowLeft className="h-4 w-4" /> Back</button> : <span className="text-xs text-muted-foreground">Tap an answer to continue</span>}
            {answers[step] !== undefined && <button type="button" onClick={() => setStep(step + 1)} className="inline-flex min-h-12 items-center gap-2 text-sm">{step === 7 ? "See result" : "Next"}<ArrowRight className="h-4 w-4" /></button>}
          </div>
        </div>
      )}
    </section>
  );
}
