export interface TrustMetric {
  value: string;
  label: string;
  sub: string;
}

export interface ProblemCase {
  tag: string;
  title: string;
  symptom: string;
  rootCause: string;
}

export interface MethodStep {
  step: string;
  title: string;
  subtitle: string;
  description: string;
  points: string[];
}

export interface DiagnosticOption {
  id: string;
  label: string;
  detail: string;
}

export interface DiagnosticQuestion {
  id: 'grade' | 'weakArea' | 'symptom' | 'goal';
  stepLabel: string;
  question: string;
  helper: string;
  options: DiagnosticOption[];
}

export interface DiagnosticResult {
  typeTitle: string;
  typeBadge: string;
  summary: string;
  recommendedTrack: string;
  prescriptions: string[];
  gradeLabel: string;
  weakAreaLabel: string;
  goalLabel: string;
}

export interface CurriculumTrack {
  id: string;
  tabLabel: string;
  badge: string;
  title: string;
  target: string;
  summary: string;
  schedule: string;
  textbook: string;
  highlights: string[];
  weeklyFlow: { day: string; content: string }[];
}

export interface ReviewItem {
  before: string;
  after: string;
  student: string;
  track: string;
  quote: string;
  parentNote: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const TRUST_METRICS: TrustMetric[] = [
  { value: '2,400+', label: '누적 수강생', sub: '중등·고등·수험생 누적 지도' },
  { value: '84.6%', label: '1·2등급 달성률', sub: '6개월 이상 정규 과정 수료 기준' },
  { value: '12년', label: '출제 경향 연구', sub: '평가원·교육청·내신 기출 전수 분석' },
  { value: '매주 1회', label: '일대일 구술 클리닉', sub: '담당 연구원 직접 오답 사고 점검' },
];

export const PROBLEM_CASES: ProblemCase[] = [
  {
    tag: '유형 하나 · 시간 부족형',
    title: '지문을 다 읽지 못해 마지막 비문학을 찍고 나옵니다',
    symptom: '글을 처음부터 끝까지 같은 힘으로 읽다가 후반부 지문에서 시간이 무너집니다.',
    rootCause: '핵심 화제와 출제 문장을 선별하는 구조 독해 기준이 잡혀 있지 않기 때문입니다.',
  },
  {
    tag: '유형 둘 · 감각 의존형',
    title: '모의고사마다 1등급과 3등급을 오가는 기복이 심합니다',
    symptom: '익숙한 제재가 나오면 잘 풀지만, 낯선 철학·경제·과학 지문에서 크게 흔들립니다.',
    rootCause: '배경지식과 감에 의존한 풀이 습관 때문에 지문 난이도에 따라 점수가 출렁입니다.',
  },
  {
    tag: '유형 셋 · 선지 함정형',
    title: '두 개의 선지 사이에서 고민하다 꼭 오답을 고릅니다',
    symptom: '지문 내용은 이해했다고 생각하는데, 채점해 보면 매력적 오답에 계속 걸립니다.',
    rootCause: '출제자가 선지를 변형하는 논리 패턴(범위 왜곡, 인과 뒤집기)을 훈련하지 않았기 때문입니다.',
  },
];

export const METHOD_STEPS: MethodStep[] = [
  {
    step: '1단계',
    title: '정밀 독해력 진단',
    subtitle: '감각이 아닌 데이터로 약점을 포착합니다',
    description:
      '입학 시 자체 개발한 6대 영역 국어 진단 평가로 어휘 밀도, 문장 구조 파악력, 추론 정확도, 시간 배분 패턴을 정밀하게 분석합니다.',
    points: ['6대 영역 진단 리포트 즉시 제공', '학생별 오답 원인 14가지 유형 분류', '맞춤형 반 편성 및 12주 로드맵 설계'],
  },
  {
    step: '2단계',
    title: '구조 독해 체화',
    subtitle: '출제자의 시선으로 지문을 해부합니다',
    description:
      '단순한 지문 요약이나 암기가 아닙니다. 문단 간 논리 연결과 문학 작품의 표현 원리를 스스로 표시하며 읽는 훈련을 반복합니다.',
    points: ['진 국어 연구소 자체 연구 교재 48종', '비문학 구조화 도식 · 문학 감상 기준표', '내신 서술형과 수능 객관식을 잇는 통합 수업'],
  },
  {
    step: '3단계',
    title: '일대일 오답 해부 클리닉',
    subtitle: '틀린 이유를 말로 설명할 수 있을 때까지',
    description:
      '정답만 확인하고 넘어가는 오답 노트는 성적을 바꾸지 못합니다. 매주 담당 연구원과 일대일로 앉아 잘못된 사고 경로를 교정합니다.',
    points: ['주간 테스트 결과 학부모 알림톡 리포트', '취약 영역별 추가 변형 과제 처방', '시험 직전 실전 시간 관리 시뮬레이션'],
  },
];

export const DIAGNOSTIC_QUESTIONS: DiagnosticQuestion[] = [
  {
    id: 'grade',
    stepLabel: '1단계 · 현재 학년',
    question: '학생의 현재 학년을 선택해 주세요.',
    helper: '학년에 따라 내신과 수능의 비중 및 권장 커리큘럼이 달라집니다.',
    options: [
      { id: 'middle', label: '예비 중등 ~ 중3', detail: '고등 국어 진입 전 문해력·문학 기초 완성' },
      { id: 'high1', label: '고등학교 1학년', detail: '내신 1등급 확보 및 모의고사 기본기 정립' },
      { id: 'high2', label: '고등학교 2학년', detail: '수능형 독해 구조 전환 및 내신 심화 대비' },
      { id: 'high3', label: '고3 · 수험생', detail: '수능 실전 시간 관리 및 고난도 선지 돌파' },
    ],
  },
  {
    id: 'weakArea',
    stepLabel: '2단계 · 취약 영역',
    question: '가장 점수가 잘 오르지 않거나 막막한 영역은 무엇인가요?',
    helper: '가장 먼저 보완해야 할 핵심 영역을 하나 골라 주세요.',
    options: [
      { id: 'reading', label: '비문학 (독서)', detail: '철학·경제·과학 등 정보량이 많은 지문 독해' },
      { id: 'literature', label: '현대·고전 문학', detail: '낯선 작품 해석과 보기 기준 적용의 어려움' },
      { id: 'grammar', label: '문법 · 언어와 매체', detail: '개념은 아는데 실전 적용과 변형 문제에서 실수' },
      { id: 'timing', label: '전체 시간 배분 · 실전력', detail: '알고 있는 문제도 시간에 쫓겨 실수 반복' },
    ],
  },
  {
    id: 'symptom',
    stepLabel: '3단계 · 시험장 습관',
    question: '시험을 볼 때 가장 자주 겪는 상황은 어떤 모습인가요?',
    helper: '평소 모의고사나 학교 시험지를 떠올려 선택해 주세요.',
    options: [
      { id: 'rush', label: '항상 시간이 부족해 뒤쪽을 찍는다', detail: '앞부분에서 지문을 여러 번 다시 읽는 편' },
      { id: 'two_choices', label: '2개 선지 중 고민하다 틀린다', detail: '해설을 보면 이해되지만 시험장에서는 헷갈림' },
      { id: 'no_structure', label: '글은 읽히는데 핵심이 안 잡힌다', detail: '문단을 넘어가면 앞 내용이 기억나지 않음' },
      { id: 'gap', label: '내신과 모의고사 점수 차이가 크다', detail: '암기형 시험은 괜찮으나 초견 지문에 약함' },
    ],
  },
  {
    id: 'goal',
    stepLabel: '4단계 · 목표 성적',
    question: '이번 학기 또는 올해 꼭 이루고 싶은 목표는 무엇인가요?',
    helper: '목표에 맞는 가장 현실적인 학습 로드맵을 제안해 드립니다.',
    options: [
      { id: 'top_naesin', label: '학교 내신 전교권 · 1등급', detail: '서술형 감점 방지와 외부 지문 완벽 대응' },
      { id: 'stable_one', label: '수능 국어 흔들리지 않는 1등급', detail: '어떤 난이도에서도 백분위 96 이상 유지' },
      { id: 'jump_two', label: '현재 등급에서 2등급 이상 도약', detail: '근본적인 독해 습관 교정으로 성적 반등' },
      { id: 'foundation', label: '고등 국어 흔들리지 않는 기초 완성', detail: '어휘·개념·독해 체계를 처음부터 탄탄하게' },
    ],
  },
];

export function buildDiagnosticResult(answers: Record<string, string>): DiagnosticResult {
  const gradeMap: Record<string, string> = {
    middle: '예비 중등 ~ 중3',
    high1: '고등학교 1학년',
    high2: '고등학교 2학년',
    high3: '고3 · 수험생',
  };
  const weakMap: Record<string, string> = {
    reading: '비문학 (독서)',
    literature: '현대·고전 문학',
    grammar: '문법 · 언어와 매체',
    timing: '시간 배분 · 실전력',
  };
  const goalMap: Record<string, string> = {
    top_naesin: '학교 내신 전교권 · 1등급',
    stable_one: '수능 국어 안정적 1등급',
    jump_two: '현재 대비 2등급 이상 도약',
    foundation: '고등 국어 기초 체계 완성',
  };

  const grade = answers.grade || 'high1';
  const weak = answers.weakArea || 'reading';
  const symptom = answers.symptom || 'no_structure';
  const goal = answers.goal || 'stable_one';

  let recommendedTrack = '고1·2 내신·수능 통합 과정';
  if (grade === 'middle') recommendedTrack = '중등 심화 · 고등 선행 문해력 과정';
  else if (grade === 'high3') recommendedTrack = '고3 수능 실전 완성 과정';
  else if (symptom === 'two_choices' && goal === 'jump_two') recommendedTrack = '정규 과정 + 일대일 집중 클리닉';

  if (symptom === 'rush' || weak === 'timing') {
    return {
      typeTitle: '실전 독해 속도 압축형',
      typeBadge: '진단 결과 · 시간 구조 재설계 필요',
      summary:
        '글을 꼼꼼히 읽으려는 성실함은 강점이지만, 중요 문장과 부연 설명을 구분하지 못해 반복 독해가 발생하고 있습니다. 지문 강약 조절과 선지 판단 순서만 바로잡아도 10분 이상의 여유를 확보할 수 있습니다.',
      recommendedTrack,
      prescriptions: [
        '1문단 핵심 화제 예측 및 문단별 정보 위계 표시 훈련',
        '지문 재독 횟수를 절반으로 줄이는 핵심어 구조 도식화',
        '영역별 목표 시간(문학 22분 · 독서 35분) 실전 모의 리허설',
      ],
      gradeLabel: gradeMap[grade],
      weakAreaLabel: weakMap[weak],
      goalLabel: goalMap[goal],
    };
  }

  if (symptom === 'two_choices') {
    return {
      typeTitle: '선지 판별 논리 보완형',
      typeBadge: '진단 결과 · 출제자 함정 해부 필요',
      summary:
        '기본 독해력은 갖추고 있으나, 출제자가 선지에서 살짝 비틀어 놓은 조건·인과·주체 변화를 놓쳐 점수를 잃고 있습니다. 매력적 오답의 5가지 변형 공식을 체화하면 가장 빠르게 등급이 도약하는 유형입니다.',
      recommendedTrack,
      prescriptions: [
        '지문 근거와 선지 문장을 일대일로 대조하는 정밀 검증 훈련',
        '문학 <보기> 기준 적용 및 오답 선지 5대 함정 패턴 해부',
        '주간 일대일 구술 클리닉으로 "왜 틀렸는지" 사고 경로 교정',
      ],
      gradeLabel: gradeMap[grade],
      weakAreaLabel: weakMap[weak],
      goalLabel: goalMap[goal],
    };
  }

  if (weak === 'literature') {
    return {
      typeTitle: '문학 감상 기준 정립형',
      typeBadge: '진단 결과 · 작품 해석 프레임 구축 필요',
      summary:
        '작품을 주관적 느낌으로 해석하거나 내신 암기에 의존해 낯선 작품에서 흔들리는 경향이 있습니다. 화자·상황·태도·표현법의 객관적 분석 틀을 세우면 초견 작품도 3분 안에 정확히 읽어낼 수 있습니다.',
      recommendedTrack,
      prescriptions: [
        '현대시·고전시가 필수 어휘 및 정서 패턴 체계화',
        '소설 인물 관계도·갈등 구조 1분 스케치 훈련',
        '학교별 내신 외부 지문 연계 대비 및 서술형 채점 기준 적용',
      ],
      gradeLabel: gradeMap[grade],
      weakAreaLabel: weakMap[weak],
      goalLabel: goalMap[goal],
    };
  }

  if (weak === 'grammar') {
    return {
      typeTitle: '문법 개념·실전 연결형',
      typeBadge: '진단 결과 · 개념 구조화 및 변형 적용 필요',
      summary:
        '단편적으로 외운 문법 지식이 복합 탐구형 문제에서 연결되지 않고 있습니다. 음운·단어·문장·중세국어의 원리를 한 장의 체계도로 통합하면 문법은 가장 확실한 만점 효자 영역이 됩니다.',
      recommendedTrack,
      prescriptions: [
        '고등 필수 문법 전 영역 원리 중심 개념 지도 완성',
        '내신 킬러 문항 및 평가원 탐구형 기출 300제 집중 분석',
        '오답 개념 즉시 재확인 주간 미니 테스트 및 일대일 피드백',
      ],
      gradeLabel: gradeMap[grade],
      weakAreaLabel: weakMap[weak],
      goalLabel: goalMap[goal],
    };
  }

  return {
    typeTitle: '지문 구조 설계 보완형',
    typeBadge: '진단 결과 · 논리적 독해 프레임 구축 필요',
    summary:
      '문장 단위의 해석은 가능하지만, 글 전체의 논리 흐름과 출제 포인트를 한눈에 잡는 구조화 연습이 부족한 상태입니다. 진 국어 연구소의 구조 독해 프레임을 익히면 낯선 고난도 지문에서도 흔들리지 않습니다.',
    recommendedTrack,
    prescriptions: [
      '인문·사회·과학·기술 제재별 필수 논리 전개 패턴 체화',
      '문단 간 연결고리를 시각화하는 자체 교재 구조화 노트 훈련',
      '주 1회 일대일 구술 피드백으로 독해 습관 완전 교정',
    ],
    gradeLabel: gradeMap[grade],
    weakAreaLabel: weakMap[weak],
    goalLabel: goalMap[goal],
  };
}

export const CURRICULUM_TRACKS: CurriculumTrack[] = [
  {
    id: 'middle',
    tabLabel: '중등 심화 과정',
    badge: '예비 중등 ~ 중3',
    title: '고등 1등급의 격차를 만드는 문해력·문학 기초 완성',
    target: '중학교 내신 상위권을 넘어 고등 국어에서 바로 1등급을 선점하려는 학생',
    summary:
      '고등학교에 올라가면 국어 지문 길이와 난이도가 3배 이상 높아집니다. 중등 시기에 필수 어휘, 현대·고전 문학 감상 기준, 비문학 구조 독해 습관을 완성합니다.',
    schedule: '주 1회 3시간 정규 수업 + 주간 어휘·독해 클리닉',
    textbook: '진 국어 연구소 자체 교재 「진짜 독해의 시작」 시리즈',
    highlights: [
      '고등 필수 문학 개념어 120선 및 고전 시가 기본 어휘 완성',
      '비문학 문단 구조 요약 및 핵심 논지 파악 훈련',
      '중등 주요 문법 체계 정립 및 학교별 내신 서술형 집중 대비',
    ],
    weeklyFlow: [
      { day: '수업 전 30분', content: '어휘·개념 누적 테스트 및 지난주 과제 오답 점검' },
      { day: '정규 수업', content: '문학 원리 강의 + 비문학 구조 독해 실전 적용' },
      { day: '주간 클리닉', content: '일대일 독해 습관 피드백 및 학부모 학습 리포트 발송' },
    ],
  },
  {
    id: 'high12',
    tabLabel: '고1·2 내신·수능 통합',
    badge: '고등학교 1·2학년',
    title: '학교 내신 1등급과 수능 구조 독해를 동시에 잡는 통합 설계',
    target: '내신 서술형·외부 지문 대비와 모의고사 안정적 1등급을 함께 원하는 학생',
    summary:
      '평소에는 평가원 기준의 구조 독해와 문학·문법 실력을 탄탄히 다지고, 시험 5주 전부터는 학교별 교과서·부교재·기출 성향에 맞춘 밀착 내신 대비 체제로 전환합니다.',
    schedule: '주 1회 3시간 30분 정규 수업 + 개별 일대일 클리닉',
    textbook: '자체 연구 교재 「구조의 힘」 + 학교별 자체 제작 내신 변형 문제집',
    highlights: [
      '학교별 최근 5개년 내신 기출 패턴 분석 및 적중 변형 문항 제공',
      '서술형 부분 감점을 막는 핵심 조건·키워드 답안 작성 훈련',
      '고전 문학·문법 심화 완성 및 고2 말 수능 실전 감각 조기 장착',
    ],
    weeklyFlow: [
      { day: '평상시 (수능형)', content: '비문학 구조 독해 + 낯선 문학 분석 + 문법 심화' },
      { day: '시험 5주 전', content: '학교별 전 범위 개념 정리 + 자체 변형 문제 풀이' },
      { day: '시험 직전 주', content: '직보 파이널 모의고사 + 서술형 일대일 첨삭' },
    ],
  },
  {
    id: 'high3',
    tabLabel: '고3 수능 실전 완성',
    badge: '고3 · 수험생',
    title: '어떤 불수능에도 흔들리지 않는 백분위 98 실전 알고리즘',
    target: '평가원 출제 원리를 완벽히 체화하고 80분 실전 운영력을 극대화하려는 수험생',
    summary:
      '최근 평가원·수능의 고난도 독서 지문과 복합 문학, 선택과목(언어와 매체·화법과 작문)의 출제 메커니즘을 해부하고, 실전 80분 시간 관리 전략을 몸에 익힙니다.',
    schedule: '주 1회 3시간 30분 정규 수업 + 주간 실전 모의고사 및 일대일 피드백',
    textbook: '진 국어 연구소 「평가원 해부서」 · 주간 자체 실전 모의고사',
    highlights: [
      '최근 10개년 평가원·수능 전 문항 선지 구성 원리 완전 정복',
      '매주 80분 실전 모의고사 응시 후 개인별 취약 유형 정밀 처방',
      '연계 작품(수능특강·수능완성) 핵심 변형 포인트 압축 정리',
    ],
    weeklyFlow: [
      { day: '실전 모의', content: '매주 80분 실전 환경 모의고사와 답안지 작성 시간 기록 분석' },
      { day: '핵심 해설', content: '고난도 독서·문학 킬러 문항 출제 의도 및 선지 해부' },
      { day: '개별 처방', content: '개인별 오답 패턴 기반 맞춤형 추가 지문 과제 배부' },
    ],
  },
  {
    id: 'clinic',
    tabLabel: '일대일 집중 클리닉',
    badge: '취약 영역 집중 교정',
    title: '성적 정체의 원인을 핀셋처럼 찾아 해결하는 일대일 연구 지도',
    target: '단기간에 특정 취약 영역(비문학·고전문학·문법)을 돌파해야 하는 학생',
    summary:
      '다수 수업에서 놓치기 쉬운 학생 고유의 읽기 버릇과 선지 판단 오류를 담당 연구원이 바로 옆에서 실시간으로 관찰하고 교정합니다.',
    schedule: '주 1~2회 맞춤 시간 조율 (회당 90분 집중 구술 지도)',
    textbook: '학생 진단 결과 기반 100% 맞춤형 개별 처방 교재',
    highlights: [
      '학생이 지문을 읽고 푸는 사고 과정을 소리 내어 검증하는 구술 클리닉',
      '잘못된 밑줄 긋기, 감각적 소거법 등 비효율적 습관 즉시 교정',
      '매 수업 종료 후 상세 학습 진단표 및 가정 연계 가이드 제공',
    ],
    weeklyFlow: [
      { day: '사고 진단', content: '학생의 실제 지문 필기 및 풀이 시간 흐름 정밀 관찰' },
      { day: '구술 교정', content: '틀린 선지를 고른 근거를 함께 추적하며 논리 기준 재설정' },
      { day: '적용 확인', content: '동일 유형 변형 지문 즉시 풀이로 교정 효과 검증' },
    ],
  },
];

export const REVIEWS: ReviewItem[] = [
  {
    before: '모의고사 4등급',
    after: '수능 국어 1등급',
    student: '김○현 · 고3 수료생',
    track: '고3 수능 실전 완성',
    quote:
      '예전에는 비문학 지문만 보면 머리가 하얘져서 무조건 시간이 부족했습니다. 진 국어 연구소에서 문단 구조를 도식화하고 선지 함정을 체크하는 기준을 배운 뒤, 처음으로 10분을 남기고 1등급을 받았습니다.',
    parentNote: '어머님 후기 · "매주 보내주시는 구술 클리닉 리포트 덕분에 아이의 약점이 어떻게 해결되는지 눈으로 확인할 수 있어 믿음이 갔습니다."',
  },
  {
    before: '내신 68점 (4등급)',
    after: '내신 96점 (전교 2등)',
    student: '박○서 · 고1 재원생',
    track: '고1·2 내신·수능 통합',
    quote:
      '중학교 때와 달리 고등학교 내신은 외부 지문과 서술형이 너무 어려워 첫 시험에서 크게 좌절했습니다. 학교 기출 패턴에 맞춘 자체 변형 교재와 서술형 첨삭 덕분에 기말고사에서 28점이 올랐습니다.',
    parentNote: '어머님 후기 · "단순 암기가 아니라 글을 읽는 힘 자체를 길러주셔서 다른 과목 지문 이해도까지 함께 좋아졌습니다."',
  },
  {
    before: '백분위 72%',
    after: '백분위 98%',
    student: '이○준 · 고2 재원생',
    track: '일대일 집중 클리닉 병행',
    quote:
      '항상 2개 선지 중 하나를 골라 틀리는 게 가장 큰 스트레스였습니다. 일대일 클리닉에서 제가 왜 그 오답에 끌렸는지 연구원 선생님이 정확히 짚어주신 뒤로 실수가 눈에 띄게 사라졌습니다.',
    parentNote: '어머님 후기 · "아이가 국어 시간을 기다릴 정도로 자신감이 붙었습니다. 진짜 국어를 배운다는 느낌을 받았습니다."',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: '입학 전 무료 진단 평가는 어떻게 진행되나요?',
    answer:
      '예약하신 시간에 연구소에 방문하시면 약 40분간 자체 개발한 6대 영역 국어 진단 평가를 응시합니다. 채점 직후 담당 연구원이 학생의 독해 습관과 오답 유형을 분석해 학부모님·학생과 약 30분간 일대일 결과 상담을 진행합니다. 진단 평가와 상담은 모두 무료입니다.',
  },
  {
    question: '현재 국어 성적이 하위권인데 수업을 따라갈 수 있을까요?',
    answer:
      '네, 가능합니다. 진 국어 연구소는 현재 점수보다 "어디서부터 논리가 끊기는지"를 정확히 찾는 데 집중합니다. 진단 결과에 따라 학생 수준에 맞는 반으로 배정되며, 부족한 어휘나 기초 문법은 주간 일대일 클리닉에서 개별 보완해 드립니다.',
  },
  {
    question: '학교별 내신 대비는 어떻게 운영되나요?',
    answer:
      '고등부는 시험 5주 전부터 학교별 전담 내신 체제로 전환됩니다. 각 학교 교과서와 부교재, 최근 5개년 기출 경향을 반영한 자체 변형 문제집이 제공되며, 서술형 감점을 막기 위한 일대일 답안 첨삭이 진행됩니다.',
  },
  {
    question: '결석하거나 학교 행사가 겹치면 보강이 가능한가요?',
    answer:
      '부득이하게 결석할 경우, 당일 정규 수업의 고화질 현장 녹화 강의와 필기 자료를 즉시 제공해 드립니다. 이후 주간 클리닉 시간에 담당 연구원이 결석 분량의 이해도와 과제를 일대일로 직접 점검합니다.',
  },
  {
    question: '자체 교재만 사용하나요, 시중 문제집도 병행하나요?',
    answer:
      '정규 수업은 진 국어 연구소가 12년간 축적한 출제 분석을 담아 직접 집필한 자체 연구 교재와 주간지로 진행합니다. 필요시 학생의 취약 영역에 맞춰 평가원 기출이나 추가 과제를 개별 처방해 드립니다.',
  },
];
