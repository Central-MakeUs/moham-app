/**
 * 여백·높이·모서리. Figma "디자인시스템 > 여백", "모서리"에서 옮겼어요.
 */
export const spacing = {
  /** 숫자와 단위 사이 (A04, A06, A07 금액과 개월 수) */
  xxs: 4,
  /** 진행 바 칸 사이 (onboarding_header) */
  xs: 6,
  /** 아이콘과 글자 사이 (로그인 버튼) */
  sm: 8,
  /** 항목 사이 간격 (기준) */
  item: 10,
  /** 화면 좌우 마진 (기준) */
  screen: 20,
  /** 헤더와 제목 사이 */
  headerToTitle: 20,
  /** 제목과 내용 사이 */
  titleToContent: 24,
} as const;

/** 자주 쓰는 높이 */
export const size = {
  button: 64,
  choice: 60,
  chip: 44,
} as const;

/**
 * 모서리 둥글기.
 * Figma에서 아직 "제안, 확정 전" 값이에요. 확정되면 여기만 바꾸면 돼요.
 */
export const radius = {
  /** 버튼, 선택지 */
  control: 20,
  /** 카드 */
  card: 28,
  /** 시트 위쪽 모서리 (위쪽만 둥글게) */
  sheet: 36,
  /** 칩, 태그 (완전히 둥글게) */
  full: 9999,
} as const;
