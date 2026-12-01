import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, Clock, Gift, MapPin, Phone, ShieldCheck, Sparkles } from 'lucide-react';
import type { DiagnosticResult } from '../data/funnelData';

interface ConsultationFormProps {
  diagnosticResult: DiagnosticResult | null;
  selectedTrackLabel: string | null;
}

const GRADE_OPTIONS = ['예비 중등 ~ 중3', '고등학교 1학년', '고등학교 2학년', '고3 · 수험생'];
const METHOD_OPTIONS = ['방문 정밀 진단 + 일대일 상담', '전화 심층 상담', '카카오톡 · 문자 안내 먼저 받기'];

export default function ConsultationForm({
  diagnosticResult,
  selectedTrackLabel,
}: ConsultationFormProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [grade, setGrade] = useState('고등학교 1학년');
  const [consultMethod, setConsultMethod] = useState(METHOD_OPTIONS[0]);
  const [memo, setMemo] = useState('');
  const [agreed, setAgreed] = useState(true);
  const [error, setError] = useState('');
  const [submittedCode, setSubmittedCode] = useState<string | null>(null);

  useEffect(() => {
    if (diagnosticResult) {
      setGrade(diagnosticResult.gradeLabel);
      setMemo(
        `[30초 자가진단 연동] 유형: ${diagnosticResult.typeTitle} / 취약 영역: ${diagnosticResult.weakAreaLabel} / 추천 과정: ${diagnosticResult.recommendedTrack}`
      );
      setSubmittedCode(null);
    }
  }, [diagnosticResult]);

  useEffect(() => {
    if (selectedTrackLabel) {
      setMemo((prev) =>
        prev.includes(selectedTrackLabel)
          ? prev
          : `[관심 과정] ${selectedTrackLabel} 시간표 및 입학 진단 문의`
      );
      setSubmittedCode(null);
    }
  }, [selectedTrackLabel]);

  const formatPhone = (raw: string) => {
    const digits = raw.replace(/\D/g, '').slice(0, 11);
    if (digits.length <= 3) return digits;
    if (digits.length <= 7) return `${digits.slice(0, 3)}-${digits.slice(3)}`;
    return `${digits.slice(0, 3)}-${digits.slice(3, 7)}-${digits.slice(7)}`;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('학생 또는 학부모님 성함을 입력해 주세요.');
      return;
    }
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10) {
      setError('연락받으실 휴대폰 번호를 정확히 입력해 주세요.');
      return;
    }
    if (!agreed) {
      setError('상담 안내를 위해 개인정보 수집 및 이용에 동의해 주세요.');
      return;
    }

    setError('');
    const code = `진-${String(Math.floor(1000 + Math.random() * 9000))}`;
    setSubmittedCode(code);
  };

  return (
    <section
      id="reserve"
      className="relative scroll-mt-20 overflow-hidden bg-brand-yellow py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* 왼쪽: 브랜드 노랑 배경 로고 + 무료 진단 혜택 안내 */}
          <div className="lg:col-span-5">
            <img
              src="/assets/logo-horizontal-yellow.svg"
              alt="진 국어 연구소 — 진짜 국어를 연구하다"
              className="h-11 w-auto sm:h-12"
            />

            <h2 className="mt-6 text-3xl font-black leading-tight text-brand-ink sm:text-4xl">
              지금 무료 입학 진단과
              <br />
              일대일 상담을 예약하세요.
            </h2>
            <p className="mt-4 text-base font-semibold leading-relaxed text-brand-ink/85">
              예약을 남겨주시면 담당 연구원이 영업시간 기준 2시간 이내에 직접 연락드려
              가장 편한 진단 평가 일정을 잡아드립니다.
            </p>

            {/* 예약 시 무료 제공 3가지 */}
            <div className="mt-7 space-y-3">
              {[
                {
                  title: '6대 영역 정밀 독해력 진단 평가 (무료)',
                  desc: '어휘·구조 파악·추론·시간 배분 약점을 한눈에 확인',
                },
                {
                  title: '담당 연구원 일대일 결과 분석 상담 (30분)',
                  desc: '단순 점수 통보가 아닌 구체적인 오답 습관 처방',
                },
                {
                  title: '학년별 국어 1등급 학습 로드맵 자료집 증정',
                  desc: '방문 상담 완료 시 자체 제작 분석 자료집 무료 제공',
                },
              ].map((benefit) => (
                <div
                  key={benefit.title}
                  className="flex items-start gap-3 rounded-2xl border border-brand-ink/15 bg-white/80 p-4 backdrop-blur-sm"
                >
                  <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-brand-crimson text-white">
                    <Gift className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-sm font-extrabold text-brand-ink">{benefit.title}</p>
                    <p className="mt-0.5 text-xs font-medium text-brand-ink-soft">{benefit.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* 연구소 운영 안내 */}
            <div className="mt-7 space-y-2 border-t border-brand-ink/15 pt-5 text-sm font-bold text-brand-ink">
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-brand-crimson" />
                상담 문의 · 02-0000-0000 (평일·토요일 상담 가능)
              </p>
              <p className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-brand-crimson" />
                운영 시간 · 평일 오후 2시 ~ 밤 10시 / 토요일 오전 10시 ~ 오후 7시
              </p>
              <p className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-brand-crimson" />
                위치 안내 · 진 국어 연구소 본원 (예약 확정 시 상세 약도 문자 발송)
              </p>
            </div>
          </div>

          {/* 오른쪽: 상담 예약 폼 카드 */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border-2 border-brand-ink bg-white p-6 shadow-editorial sm:p-9">
              {submittedCode ? (
                <div className="animate-fade-in-up py-6 text-center">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-brand-yellow-soft text-brand-crimson">
                    <CheckCircle2 className="h-9 w-9" />
                  </div>
                  <span className="mt-5 inline-block rounded-full bg-brand-ink px-4 py-1 text-xs font-extrabold text-brand-yellow">
                    예약 접수 번호 · {submittedCode}
                  </span>
                  <h3 className="mt-4 text-2xl font-black text-brand-ink sm:text-3xl">
                    {name}님의 무료 진단 상담 예약이
                    <br />
                    정상적으로 접수되었습니다.
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-brand-muted sm:text-base">
                    입력하신 연락처(<strong className="text-brand-ink">{phone}</strong>)로 담당 연구원이
                    빠르게 연락드려 <strong className="text-brand-ink">{consultMethod}</strong> 일정을
                    확정해 드리겠습니다.
                  </p>

                  <div className="mx-auto mt-6 max-w-md rounded-2xl border border-brand-line bg-brand-paper p-4 text-left text-sm">
                    <p className="font-bold text-brand-ink">접수 요약</p>
                    <ul className="mt-2 space-y-1 text-xs text-brand-ink-soft sm:text-sm">
                      <li>· 학생 학년: {grade}</li>
                      <li>· 희망 방식: {consultMethod}</li>
                      {memo && <li>· 상담 메모: {memo}</li>}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedCode(null);
                      setName('');
                      setPhone('');
                      setMemo('');
                    }}
                    className="mt-7 inline-flex items-center justify-center rounded-xl border border-brand-line bg-white px-6 py-3 text-sm font-bold text-brand-ink hover:bg-brand-paper"
                  >
                    추가 예약 작성하기
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="flex items-center justify-between border-b border-brand-line pb-4">
                    <div>
                      <p className="text-xs font-extrabold text-brand-crimson">1분 간편 신청</p>
                      <h3 className="mt-0.5 text-xl font-black text-brand-ink sm:text-2xl">
                        무료 입학 진단 · 상담 예약서
                      </h3>
                    </div>
                    <img
                      src="/assets/symbol-bold-default.svg"
                      alt=""
                      aria-hidden="true"
                      className="h-9 w-auto"
                    />
                  </div>

                  {diagnosticResult && (
                    <div className="flex items-start gap-2.5 rounded-2xl border border-brand-crimson/25 bg-brand-crimson-soft/70 p-3.5 text-xs font-bold text-brand-crimson sm:text-sm">
                      <Sparkles className="mt-0.5 h-4 w-4 shrink-0" />
                      <span>
                        30초 자가진단 결과(<strong>{diagnosticResult.typeTitle}</strong>)가 자동으로
                        반영되었습니다.
                      </span>
                    </div>
                  )}

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="student-name" className="block text-sm font-extrabold text-brand-ink">
                        학생 또는 학부모님 성함 <span className="text-brand-crimson">*</span>
                      </label>
                      <input
                        id="student-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="예: 김진국 (고1 학부모)"
                        className="mt-2 w-full rounded-xl border border-brand-line bg-brand-paper px-4 py-3.5 text-sm font-medium text-brand-ink placeholder:text-brand-muted/70 focus:border-brand-crimson focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-crimson/15"
                      />
                    </div>

                    <div>
                      <label htmlFor="student-phone" className="block text-sm font-extrabold text-brand-ink">
                        연락받으실 휴대폰 번호 <span className="text-brand-crimson">*</span>
                      </label>
                      <input
                        id="student-phone"
                        type="tel"
                        inputMode="numeric"
                        value={phone}
                        onChange={(e) => setPhone(formatPhone(e.target.value))}
                        placeholder="010-0000-0000"
                        className="mt-2 w-full rounded-xl border border-brand-line bg-brand-paper px-4 py-3.5 text-sm font-medium text-brand-ink tabular-nums placeholder:text-brand-muted/70 focus:border-brand-crimson focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-crimson/15"
                      />
                    </div>
                  </div>

                  {/* 학년 선택 버튼 */}
                  <div>
                    <span className="block text-sm font-extrabold text-brand-ink">
                      현재 학년 <span className="text-brand-crimson">*</span>
                    </span>
                    <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
                      {GRADE_OPTIONS.map((option) => (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setGrade(option)}
                          className={`rounded-xl border px-3 py-2.5 text-xs font-bold transition-all sm:text-sm ${
                            grade === option
                              ? 'border-brand-ink bg-brand-ink text-brand-yellow'
                              : 'border-brand-line bg-brand-paper text-brand-ink-soft hover:border-brand-ink/40'
                          }`}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* 상담 방식 선택 */}
                  <div>
                    <span className="block text-sm font-extrabold text-brand-ink">희망 상담 방식</span>
                    <div className="mt-2 grid gap-2 sm:grid-cols-3">
                      {METHOD_OPTIONS.map((method) => (
                        <button
                          key={method}
                          type="button"
                          onClick={() => setConsultMethod(method)}
                          className={`rounded-xl border px-3 py-2.5 text-xs font-bold transition-all ${
                            consultMethod === method
                              ? 'border-brand-crimson bg-brand-crimson-soft text-brand-crimson'
                              : 'border-brand-line bg-brand-paper text-brand-ink-soft hover:border-brand-crimson/40'
                          }`}
                        >
                          {method}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* 고민 메모 */}
                  <div>
                    <label htmlFor="consult-memo" className="block text-sm font-extrabold text-brand-ink">
                      현재 국어 고민 또는 궁금한 점 (선택)
                    </label>
                    <textarea
                      id="consult-memo"
                      rows={3}
                      value={memo}
                      onChange={(e) => setMemo(e.target.value)}
                      placeholder="예: 최근 모의고사에서 비문학 시간이 많이 부족합니다. 주말 반 시간표가 궁금해요."
                      className="mt-2 w-full resize-none rounded-xl border border-brand-line bg-brand-paper px-4 py-3 text-sm font-medium text-brand-ink placeholder:text-brand-muted/70 focus:border-brand-crimson focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-crimson/15"
                    />
                  </div>

                  {/* 동의 체크 */}
                  <label className="flex cursor-pointer items-start gap-2.5 rounded-xl bg-brand-paper p-3.5 text-xs text-brand-ink-soft">
                    <input
                      type="checkbox"
                      checked={agreed}
                      onChange={(e) => setAgreed(e.target.checked)}
                      className="mt-0.5 h-4 w-4 rounded border-brand-line accent-brand-crimson"
                    />
                    <span>
                      무료 진단 평가 및 입학 상담 안내를 위한 개인정보(성함, 연락처, 학년) 수집·이용에
                      동의합니다. (상담 목적 외 절대 사용하지 않습니다.)
                    </span>
                  </label>

                  {error && (
                    <p role="alert" className="text-sm font-bold text-brand-crimson">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="w-full rounded-2xl bg-brand-crimson py-4 text-base font-black text-white shadow-cta transition-all hover:bg-brand-crimson-hover active:scale-[0.99] sm:text-lg"
                  >
                    무료 국어 진단 · 일대일 상담 예약 완료하기
                  </button>

                  <p className="flex items-center justify-center gap-1.5 text-center text-xs font-semibold text-brand-muted">
                    <ShieldCheck className="h-4 w-4 text-brand-crimson" />
                    무분별한 홍보 연락 없이, 요청하신 진단 상담 일정 안내만 드립니다.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
