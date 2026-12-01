import { useState } from 'react';
import { ArrowRight, BookMarked, CalendarClock, CheckCircle2, Users } from 'lucide-react';
import { CURRICULUM_TRACKS } from '../data/funnelData';

interface CurriculumSectionProps {
  onSelectTrackForConsult: (trackTitle: string) => void;
}

export default function CurriculumSection({ onSelectTrackForConsult }: CurriculumSectionProps) {
  const [activeId, setActiveId] = useState(CURRICULUM_TRACKS[1].id);
  const current = CURRICULUM_TRACKS.find((t) => t.id === activeId) ?? CURRICULUM_TRACKS[0];

  return (
    <section id="curriculum" className="scroll-mt-20 bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-brand-yellow-soft px-4 py-1.5 text-xs font-extrabold text-brand-ink sm:text-sm">
            학년별 · 목표별 맞춤 수업 과정
          </span>
          <h2 className="mt-4 text-2xl font-black leading-tight text-brand-ink sm:text-4xl">
            지금 우리 아이에게 꼭 필요한
            <br />
            연구 과정을 확인해 보세요.
          </h2>
          <p className="mt-3 text-base text-brand-muted">
            모든 정규 과정은 소수 정예로 운영되며, 주간 일대일 오답 클리닉이 기본 포함됩니다.
          </p>
        </div>

        {/* 반응형 탭 버튼 */}
        <div
          role="tablist"
          aria-label="수업 과정 선택"
          className="mt-10 grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3"
        >
          {CURRICULUM_TRACKS.map((track) => {
            const isSelected = track.id === activeId;
            return (
              <button
                key={track.id}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => setActiveId(track.id)}
                className={`rounded-2xl border px-4 py-3.5 text-sm font-extrabold transition-all sm:text-base ${
                  isSelected
                    ? 'border-brand-ink bg-brand-ink text-brand-yellow shadow-card'
                    : 'border-brand-line bg-brand-paper text-brand-ink-soft hover:border-brand-ink/40 hover:bg-brand-paper-warm'
                }`}
              >
                {track.tabLabel}
              </button>
            );
          })}
        </div>

        {/* 선택된 과정 상세 카드 */}
        <div
          key={current.id}
          role="tabpanel"
          className="animate-fade-in-up mt-8 overflow-hidden rounded-3xl border border-brand-line bg-brand-paper shadow-editorial"
        >
          <div className="grid lg:grid-cols-12">
            {/* 왼쪽 과정 핵심 설명 */}
            <div className="p-6 sm:p-9 lg:col-span-7">
              <span className="inline-block rounded-full bg-brand-crimson px-3.5 py-1 text-xs font-extrabold text-white">
                {current.badge}
              </span>
              <h3 className="mt-4 text-2xl font-black leading-snug text-brand-ink sm:text-[1.7rem]">
                {current.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-brand-muted sm:text-base">
                {current.summary}
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-brand-line bg-white p-4">
                  <div className="flex items-center gap-2 text-xs font-extrabold text-brand-crimson">
                    <Users className="h-4 w-4" />
                    추천 대상
                  </div>
                  <p className="mt-1.5 text-sm font-semibold leading-snug text-brand-ink">
                    {current.target}
                  </p>
                </div>
                <div className="rounded-2xl border border-brand-line bg-white p-4">
                  <div className="flex items-center gap-2 text-xs font-extrabold text-brand-crimson">
                    <BookMarked className="h-4 w-4" />
                    자체 연구 교재
                  </div>
                  <p className="mt-1.5 text-sm font-semibold leading-snug text-brand-ink">
                    {current.textbook}
                  </p>
                </div>
              </div>

              <ul className="mt-6 space-y-2.5">
                {current.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm font-semibold text-brand-ink-soft sm:text-[15px]">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-crimson" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* 오른쪽 주간 운영 흐름 & 바로 상담 예약 */}
            <div className="flex flex-col justify-between bg-brand-ink p-6 text-white sm:p-9 lg:col-span-5">
              <div>
                <div className="flex items-center gap-2 text-xs font-extrabold text-brand-yellow">
                  <CalendarClock className="h-4 w-4" />
                  주간 수업 · 관리 시스템
                </div>
                <p className="mt-2 text-sm font-semibold text-white/85">{current.schedule}</p>

                <div className="mt-6 space-y-3.5">
                  {current.weeklyFlow.map((flow, idx) => (
                    <div
                      key={flow.day}
                      className="rounded-2xl border border-white/10 bg-white/5 p-4"
                    >
                      <div className="flex items-center gap-2">
                        <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-brand-yellow text-xs font-black text-brand-ink">
                          {idx + 1}
                        </span>
                        <span className="text-xs font-extrabold text-brand-yellow">{flow.day}</span>
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-white/90">{flow.content}</p>
                    </div>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => onSelectTrackForConsult(current.tabLabel)}
                className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-brand-yellow px-6 py-4 text-sm font-black text-brand-ink transition-all hover:bg-brand-yellow-deep active:scale-[0.98] sm:text-base"
              >
                &lsquo;{current.tabLabel}&rsquo; 시간표 · 입학 상담 받기
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
