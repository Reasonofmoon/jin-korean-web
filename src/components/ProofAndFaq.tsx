import { useState } from 'react';
import { ArrowRight, ChevronDown, Quote, TrendingUp } from 'lucide-react';
import { FAQ_ITEMS, REVIEWS } from '../data/funnelData';

export default function ProofAndFaq() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <>
      {/* 성적 변화 및 수강 후기 */}
      <section id="reviews" className="scroll-mt-20 bg-brand-paper py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-crimson-soft px-4 py-1.5 text-xs font-extrabold text-brand-crimson sm:text-sm">
              <TrendingUp className="h-4 w-4" />
              실제 수강생 성적 변화와 후기
            </span>
            <h2 className="mt-4 text-2xl font-black leading-tight text-brand-ink sm:text-4xl">
              글을 읽는 기준이 바뀌면,
              <br />
              등급은 결과로 증명됩니다.
            </h2>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {REVIEWS.map((review) => (
              <article
                key={review.student}
                className="flex flex-col justify-between rounded-3xl border border-brand-line bg-white p-6 shadow-card sm:p-7"
              >
                <div>
                  {/* 성적 변화 배지 */}
                  <div className="flex items-center justify-between gap-2 rounded-2xl bg-brand-paper-warm px-4 py-3">
                    <span className="text-xs font-bold text-brand-muted">{review.before}</span>
                    <ArrowRight className="h-4 w-4 shrink-0 text-brand-crimson" />
                    <span className="rounded-lg bg-brand-yellow px-2.5 py-1 text-xs font-black text-brand-ink">
                      {review.after}
                    </span>
                  </div>

                  <Quote className="mt-5 h-7 w-7 text-brand-yellow" />
                  <p className="mt-3 text-sm leading-relaxed text-brand-ink sm:text-[15px]">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-6 border-t border-brand-line pt-4">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-extrabold text-brand-ink">{review.student}</p>
                    <span className="text-xs font-bold text-brand-crimson">{review.track}</span>
                  </div>
                  <p className="mt-2.5 rounded-xl bg-brand-paper p-3 text-xs leading-relaxed text-brand-muted">
                    {review.parentNote}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 자주 묻는 질문 */}
      <section id="faq" className="scroll-mt-20 bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="inline-block rounded-full bg-brand-yellow-soft px-4 py-1.5 text-xs font-extrabold text-brand-ink sm:text-sm">
              자주 묻는 질문
            </span>
            <h2 className="mt-4 text-2xl font-black leading-tight text-brand-ink sm:text-4xl">
              입학 전 가장 많이 물어보시는
              <br />
              내용을 모았습니다.
            </h2>
          </div>

          <div className="mt-10 space-y-3">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={item.question}
                  className={`overflow-hidden rounded-2xl border transition-colors ${
                    isOpen ? 'border-brand-crimson/40 bg-brand-paper' : 'border-brand-line bg-white'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-6"
                  >
                    <span className="text-base font-extrabold text-brand-ink sm:text-[17px]">
                      <span className="mr-2 text-brand-crimson">문.</span>
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-brand-crimson transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-brand-line/70 px-5 pb-5 pt-4 text-sm leading-relaxed text-brand-ink-soft sm:px-6 sm:text-[15px]">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
