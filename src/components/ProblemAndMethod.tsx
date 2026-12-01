import { AlertCircle, BookOpenCheck, Check, Compass, Microscope } from 'lucide-react';
import { METHOD_STEPS, PROBLEM_CASES, TRUST_METRICS } from '../data/funnelData';

const METHOD_ICONS = [Microscope, Compass, BookOpenCheck];

export default function ProblemAndMethod() {
  return (
    <>
      {/* 신뢰 지표 띠 (먹색 배경) */}
      <section className="bg-brand-ink py-10 text-white sm:py-12" aria-label="진 국어 연구소 핵심 지표">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-6 sm:gap-8 lg:grid-cols-4">
            {TRUST_METRICS.map((metric) => (
              <div
                key={metric.label}
                className="border-l-2 border-brand-yellow/80 pl-4 sm:pl-5"
              >
                <p className="tabular-nums text-2xl font-black tracking-tight text-brand-yellow sm:text-3xl">
                  {metric.value}
                </p>
                <p className="mt-1 text-sm font-bold text-white sm:text-base">{metric.label}</p>
                <p className="mt-0.5 text-xs text-white/65">{metric.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 공감 & 문제 제기 섹션 */}
      <section id="problem" className="scroll-mt-20 bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-block rounded-full bg-brand-crimson-soft px-4 py-1.5 text-xs font-extrabold text-brand-crimson sm:text-sm">
              왜 열심히 해도 국어 점수는 제자리일까요?
            </span>
            <h2 className="mt-4 text-2xl font-black leading-tight text-brand-ink sm:text-4xl">
              우리 아이가 겪고 있는 국어 고민,
              <br />
              혹시 이 세 가지 중 하나인가요?
            </h2>
            <p className="mt-4 text-base leading-relaxed text-brand-muted">
              단순히 문제 양을 늘리는 공부법으로는 시험장에서의 습관이 바뀌지 않습니다.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {PROBLEM_CASES.map((item) => (
              <article
                key={item.tag}
                className="flex flex-col justify-between rounded-3xl border border-brand-line bg-brand-paper p-6 transition-all hover:-translate-y-1 hover:border-brand-crimson/40 hover:shadow-card sm:p-7"
              >
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-extrabold text-brand-crimson shadow-sm">
                    <AlertCircle className="h-3.5 w-3.5" />
                    {item.tag}
                  </span>
                  <h3 className="mt-4 text-lg font-extrabold leading-snug text-brand-ink sm:text-xl">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-brand-muted">{item.symptom}</p>
                </div>

                <div className="mt-6 rounded-2xl border border-brand-crimson/15 bg-white p-4">
                  <p className="text-xs font-extrabold text-brand-crimson">진짜 원인 분석</p>
                  <p className="mt-1.5 text-sm font-semibold leading-relaxed text-brand-ink-soft">
                    {item.rootCause}
                  </p>
                </div>
              </article>
            ))}
          </div>

          {/* 핵심 전환 문구 띠 */}
          <div className="mt-12 rounded-3xl bg-brand-yellow px-6 py-7 text-center shadow-card sm:px-10 sm:py-8">
            <p className="text-lg font-black leading-snug text-brand-ink sm:text-2xl">
              &ldquo;문제는 공부량이 부족해서가 아니라, 글을 읽는{' '}
              <span className="underline decoration-brand-crimson decoration-4 underline-offset-4">
                객관적인 기준
              </span>
              이 없기 때문입니다.&rdquo;
            </p>
          </div>
        </div>
      </section>

      {/* 진 국어 연구소 3단계 연구 체계 */}
      <section id="method" className="scroll-mt-20 bg-brand-paper py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-brand-line bg-white px-4 py-1.5 text-xs font-extrabold text-brand-crimson sm:text-sm">
                <img src="/assets/symbol-bold-default.svg" alt="" aria-hidden="true" className="h-3.5 w-auto" />
                진 국어 연구소 3단계 연구 체계
              </span>
              <h2 className="mt-4 text-2xl font-black leading-tight text-brand-ink sm:text-4xl">
                돋보기로 지문을 해부하듯,
                <br />
                진단부터 오답 교정까지 빈틈없이 설계합니다.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-brand-muted sm:text-base">
              진 국어 연구소의 심볼인 &lsquo;책과 돋보기&rsquo;처럼, 텍스트의 본질을 정밀하게
              들여다보는 3단계 훈련이 흔들리지 않는 1등급을 만듭니다.
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {METHOD_STEPS.map((step, index) => {
              const Icon = METHOD_ICONS[index];
              return (
                <div
                  key={step.step}
                  className="relative flex flex-col justify-between rounded-3xl border border-brand-line bg-white p-7 shadow-card"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="rounded-xl bg-brand-ink px-3.5 py-1.5 text-xs font-extrabold text-brand-yellow">
                        {step.step}
                      </span>
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-yellow-soft text-brand-crimson">
                        <Icon className="h-5 w-5" />
                      </span>
                    </div>

                    <h3 className="mt-5 text-xl font-black text-brand-ink sm:text-2xl">{step.title}</h3>
                    <p className="mt-1 text-sm font-bold text-brand-crimson">{step.subtitle}</p>
                    <p className="mt-4 text-sm leading-relaxed text-brand-muted">{step.description}</p>
                  </div>

                  <ul className="mt-6 space-y-2.5 border-t border-brand-line pt-5">
                    {step.points.map((point) => (
                      <li key={point} className="flex items-start gap-2.5 text-sm font-semibold text-brand-ink-soft">
                        <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-yellow/40 text-brand-crimson">
                          <Check className="h-3.5 w-3.5 stroke-[3]" />
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
