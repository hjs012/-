/**
 * Academy Data Constants
 */

export const ACADEMY_INFO = {
  name: "Elite Scholars Academy",
  tagline: "전략이 결과를 바꿉니다. 상위 1%를 향한 완벽한 로드맵",
  phone: "02-1234-5678",
  address: "서울특별시 강남구 테헤란로 123, 엘리트 빌딩 5층",
  email: "contact@elitescholars.com",
};

export const NAVIGATION = [
  { id: "home", label: "홈" },
  { id: "about", label: "학원 소개" },
  { id: "curriculum", label: "교과 과정" },
  { id: "results", label: "입시 결과" },
  { id: "contact", label: "상담 신청" },
];

export const TEACHERS = [
  {
    name: "강지훈",
    subject: "수학 (수능/내신)",
    education: "서울대학교 수학교육과 졸",
    philosophy: "수학은 암기가 아닌 발견의 학문입니다. 본질을 꿰뚫는 직관을 키워드립니다.",
    image: "https://picsum.photos/seed/teacher1/400/500",
  },
  {
    name: "이지연",
    subject: "영어 (심화/에세이)",
    education: "UC Berkeley 영문학 졸",
    philosophy: "언어의 장벽을 넘어 논리적 사고의 틀을 완성합니다.",
    image: "https://picsum.photos/seed/teacher2/400/500",
  },
  {
    name: "박성민",
    subject: "국어 (비문학/논술)",
    education: "고려대학교 국어국문학 졸",
    philosophy: "글의 구조를 읽는 눈이 입시의 승패를 결정합니다.",
    image: "https://picsum.photos/seed/teacher3/400/500",
  },
];

export const CURRICULUM = {
  middle: [
    { title: "중등 수학 기초", content: "중등 과정 핵심 개념 및 유형별 문제 풀이", steps: ["연산 기초", "심화 유형", "내신 만점"] },
    { title: "중등 영어 원서", content: "다양한 주제의 원서 읽기를 통한 배경지식 확장", steps: ["어휘 확장", "구문 분석", "비판적 읽기"] },
  ],
  high: [
    { title: "고등 수학 (상/하)", content: "고교 수학의 근간이 되는 필수 개념 완벽 정리", steps: ["개념 확립", "수능 연계", "고난도 킬러"] },
    { title: "대학 수학 능력 시험 전략", content: "수능 1등급을 위한 영역별 실전 문제 풀이", steps: ["기본 모의", "실전 모의", "파이널 직전"] },
  ],
};

export const SUCCESS_STORIES = [
  {
    student: "김*우 (서울대 의예과 합격)",
    score: "내신 1.0 / 수능 전과목 1등급",
    review: "엘리트 스칼라스의 체계적인 오답 관리 시스템이 결정적인 도움이 되었습니다.",
    chartData: [
      { month: "1월", score: 85 },
      { month: "3월", score: 92 },
      { month: "6월", score: 95 },
      { month: "9월", score: 98 },
      { month: "수능", score: 100 },
    ],
  },
  {
    student: "이*진 (연세대 경영학과 합격)",
    score: "수학 3등급 -> 1등급 향상",
    review: "단순 주입식이 아닌 원리를 이해하는 수업 방식 덕분에 수학에 재미를 붙였습니다.",
    chartData: [
      { month: "1월", score: 60 },
      { month: "3월", score: 68 },
      { month: "6월", score: 75 },
      { month: "9월", score: 88 },
      { month: "수능", score: 96 },
    ],
  },
];

export const FAQS = [
  { question: "레벨 테스트는 어떻게 신청하나요?", answer: "홈페이지의 '상담 신청' 메뉴를 통해 예약하시거나 학원으로 직접 전화주시면 일정을 조율해 드립니다." },
  { question: "반 정원은 어떻게 되나요?", answer: "밀착 관리를 위해 모든 반은 최대 6명 이하 소수 정예로 운영됩니다." },
  { question: "학원 셔틀버스가 운행되나요?", answer: "네, 인근 지역을 중심으로 안전한 셔틀버스를 운행하고 있습니다. 상세 노선은 상담 시 안내드립니다." },
];
