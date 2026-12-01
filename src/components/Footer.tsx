import { ArrowRight, Sparkles } from 'lucide-react';

interface FooterProps {
  onStartDiagnostic: () => void;
  onNavigateReserve: () => void;
}

export default function Footer({ onStartDiagnostic, onNavigateReserve }: FooterProps) {
  return (
    <>
      <footer className="bg-brand-ink pb-24 pt-14 text-white lg:pb-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-10 border-b border-white/10 pb-10 md:flex-row md:items-start">
            <div className="max-w-sm">
              <img
                src="/assets/logo-horizontal-dark.svg"
                alt="진 국어 연구소 — 진짜 국어를 연구하다"
                className="h-10 w-auto"
              />
              <p className="mt-4 text-sm leading-relaxed text-white/70">
                감으로 푸는 국어에서 벗어나, 지문의 구조를 꿰뚫는 진짜 독해력을 연구합니다.
                중등 심화부터 고1·2 내신·수능 통합, 고3 실전 완성까지 책임집니다.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-8 text-sm sm:gap-14">
              <div>
                <p className="font-extrabold text-brand-yellow">바로가기</p>
                <ul className="mt-3 space-y-2.5 text-white/75">
                  <li>
                    <a href="#problem" className="hover:text-white">
                      연구소 철학
                    </a>
                  </li>
                  <li>
                    <a href="#method" className="hover:text-white">
                      3단계 연구 체계
                    </a>
                  </li>
                  <li>
                    <a href="#diagnostic" className="hover:text-white">
                      30초 자가진단
                    </a>
                  </li>
                  <li>
                    <a href="#curriculum" className="hover:text-white">
                      수업 과정
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <p className="font-extrabold text-brand-yellow">상담 및 운영</p>
                <ul className="mt-3 space-y-2.5 text-white/75">
                  <li>평일 오후 2시 ~ 밤 10시</li>
                  <li>토요일 오전 10시 ~ 오후 7시</li>
                  <li>일요일 · 공휴일 휴무</li>
                  <li className="font-bold text-white">문의 · 02-0000-0000</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-7 flex flex-col justify-between gap-3 text-xs text-white/50 sm:flex-row sm:items-center">
            <p>상호명: 진 국어 연구소 · 진짜 국어를 연구하다</p>
            <p>© 진 국어 연구소. 모든 권리 보유.</p>
          </div>
        </div>
      </footer>

      {/* 모바일 하단 고정 전환 바 */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-brand-line bg-white/95 px-4 py-3 shadow-[0_-8px_24px_rgba(27,21,18,0.1)] backdrop-blur-md lg:hidden">
        <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={onStartDiagnostic}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-brand-ink bg-brand-paper py-3 text-sm font-extrabold text-brand-ink active:scale-[0.98]"
          >
            <Sparkles className="h-4 w-4 text-brand-crimson" />
            30초 자가진단
          </button>
          <button
            type="button"
            onClick={onNavigateReserve}
            className="inline-flex items-center justify-center gap-1 rounded-xl bg-brand-crimson py-3 text-sm font-extrabold text-white shadow-cta active:scale-[0.98]"
          >
            무료 진단 예약
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </>
  );
}
