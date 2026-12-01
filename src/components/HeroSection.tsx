import { ArrowRight, CheckCircle2, Search, Sparkles } from 'lucide-react';

interface HeroSectionProps {
  onStartDiagnostic: () => void;
  onNavigateReserve: () => void;
}

export default function HeroSection({ onStartDiagnostic, onNavigateReserve }: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden bg-brand-paper bg-manuscript-grid pb-16 pt-12 sm:pb-24 sm:pt-16 lg:pt-20">
      {/* 은은한 브랜드 진노랑 광원 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-brand-yellow/25 blur-3xl sm:h-[28rem] sm:w-[28rem]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-brand-crimson/5 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* 왼쪽 핵심 메시지 & 퍼널 진입 CTA */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-crimson/20 bg-white px-4 py-1.5 shadow-sm">
              <img
                src="/assets/symbol-bold-default.svg"
                alt=""
                aria-hidden="true"
                className="h-4 w-auto"
              />
              <span className="text-xs font-bold tracking-tight text-brand-crimson sm:text-sm">
                진짜 국어를 연구하다 · 평가원·내신 출제 구조 전문 연구소
              </span>
            </div>

            <h1 className="mt-6 text-[2.1rem] font-black leading-[1.22] tracking-tight text-brand-ink sm:text-[2.9rem] lg:text-[3.35rem]">
              감으로 푸는 국어는 끝났습니다.
              <br />
              <span className="highlight-yellow">지문의 구조를 꿰뚫는</span>
              <br />
              진짜 독해력을 설계합니다.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-[1.75] text-brand-muted sm:text-lg">
              문제집을 많이 푼다고 국어 등급이 오르지 않습니다. 진 국어 연구소는{' '}
              <strong className="font-bold text-brand-ink">출제자의 시선으로 글을 해부하는 기준</strong>과{' '}
              <strong className="font-bold text-brand-ink">매주 일대일 오답 구술 클리닉</strong>으로
              어떤 시험에서도 흔들리지 않는 1등급 사고 체계를 만듭니다.
            </p>

            {/* 이중 전환 버튼 */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={onStartDiagnostic}
                className="group inline-flex items-center justify-center gap-2 rounded-2xl bg-brand-crimson px-7 py-4 text-base font-extrabold text-white shadow-cta transition-all hover:bg-brand-crimson-hover active:scale-[0.98]"
              >
                <Sparkles className="h-5 w-5 text-brand-yellow" />
                30초 국어 약점 자가진단 시작
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </button>
              <button
                type="button"
                onClick={onNavigateReserve}
                className="inline-flex items-center justify-center gap-2 rounded-2xl border-2 border-brand-ink bg-white px-6 py-4 text-base font-extrabold text-brand-ink transition-all hover:bg-brand-ink hover:text-white active:scale-[0.98]"
              >
                무료 입학 진단 상담 예약
              </button>
            </div>

            {/* 신뢰 체크포인트 */}
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-sm font-semibold text-brand-ink-soft">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-brand-crimson" />
                입학 진단 평가 전액 무료
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-brand-crimson" />
                6대 영역 정밀 분석 리포트 제공
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-brand-crimson" />
                학년별 소수 정예 · 주간 일대일 클리닉
              </span>
            </div>
          </div>

          {/* 오른쪽 에디토리얼 비주얼: 지문 구조 해부 연구 노트 카드 */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* 뒤쪽 진노랑 포인트 카드 */}
              <div
                aria-hidden="true"
                className="absolute -bottom-3 -right-3 h-full w-full rounded-3xl bg-brand-yellow sm:-bottom-4 sm:-right-4"
              />

              {/* 메인 연구 노트 카드 */}
              <div className="relative overflow-hidden rounded-3xl border-2 border-brand-ink bg-white p-6 shadow-editorial sm:p-7">
                {/* 워터마크 심볼 */}
                <img
                  src="/assets/symbol-thin-default.svg"
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-6 -right-6 h-36 w-auto opacity-[0.06]"
                />

                {/* 카드 상단 바 */}
                <div className="flex items-center justify-between border-b border-brand-line pb-4">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-brand-yellow text-brand-crimson">
                      <Search className="h-4 w-4 stroke-[2.5]" />
                    </span>
                    <div>
                      <p className="text-xs font-bold text-brand-crimson">진 국어 연구소 · 구조 독해 표본</p>
                      <p className="text-sm font-extrabold text-brand-ink">비문학 지문 해부 리포트</p>
                    </div>
                  </div>
                  <span className="rounded-full bg-brand-crimson-soft px-3 py-1 text-xs font-extrabold text-brand-crimson">
                    실제 수업 방식
                  </span>
                </div>

                {/* 실제 국어 지문 해부 시뮬레이션 */}
                <div className="mt-5 space-y-4">
                  <div className="rounded-2xl border border-brand-line bg-brand-paper p-4">
                    <div className="flex items-center justify-between text-xs font-bold text-brand-muted">
                      <span>1문단 · 핵심 화제 포착</span>
                      <span className="text-brand-crimson">출제 확률 92%</span>
                    </div>
                    <p className="mt-2.5 text-[14px] leading-relaxed text-brand-ink">
                      정보량이 많은 지문일수록 첫 문단에서{' '}
                      <mark className="rounded bg-brand-yellow/75 px-1 font-bold text-brand-ink">
                        대립되는 두 관점의 기준
                      </mark>
                      을 먼저 고정해야 합니다.
                    </p>
                  </div>

                  {/* 구조 화살표 연결 */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-2xl border border-brand-line bg-white p-3.5">
                      <span className="inline-block rounded-md bg-brand-ink px-2 py-0.5 text-[11px] font-bold text-brand-yellow">
                        기준 가
                      </span>
                      <p className="mt-2 text-xs font-bold text-brand-ink">인과 관계 추적</p>
                      <p className="mt-1 text-xs leading-snug text-brand-muted">
                        원인과 결과의 선후를 뒤집는 오답 선지 차단
                      </p>
                    </div>
                    <div className="rounded-2xl border border-brand-crimson/30 bg-brand-crimson-soft/60 p-3.5">
                      <span className="inline-block rounded-md bg-brand-crimson px-2 py-0.5 text-[11px] font-bold text-white">
                        함정 검증
                      </span>
                      <p className="mt-2 text-xs font-bold text-brand-ink">범위·주체 대조</p>
                      <p className="mt-1 text-xs leading-snug text-brand-muted">
                        &ldquo;항상·모든&rdquo; 극단 조건과 주체 치환 즉시 판별
                      </p>
                    </div>
                  </div>

                  {/* 하단 성적 변화 미니 배너 */}
                  <div className="flex items-center justify-between rounded-2xl bg-brand-ink px-4 py-3.5 text-white">
                    <div>
                      <p className="text-[11px] font-semibold text-brand-yellow">6개월 정규 과정 평균 변화</p>
                      <p className="mt-0.5 text-sm font-extrabold">모의고사 평균 +1.8등급 상승</p>
                    </div>
                    <div className="text-right tabular-nums">
                      <p className="text-xl font-black text-brand-yellow">84.6%</p>
                      <p className="text-[11px] text-white/75">1·2등급 달성</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
