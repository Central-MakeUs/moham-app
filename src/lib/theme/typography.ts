import type { TextStyle } from 'react-native';

import { fontFamily } from './fonts';

/**
 * 글자 스타일. Figma "디자인시스템 > 폰트"에 등록된 스타일을 옮겼어요.
 * 자간은 모두 0이고, 줄 높이는 글자 크기 × 비율(130% 또는 140%)이에요.
 */
function textStyle(family: string, fontSize: number, lineHeightRatio: number): TextStyle {
  return {
    fontFamily: family,
    fontSize,
    lineHeight: Math.round(fontSize * lineHeightRatio),
    letterSpacing: 0,
  };
}

export const typography = {
  /** 큰 금액, 개월 수 */
  displayXLarge: textStyle(fontFamily.bold, 64, 1.3),
  /** 카드 안 큰 금액 */
  displayLarge: textStyle(fontFamily.bold, 48, 1.3),
  /** 로고 글자, 중간 금액 */
  displayMedium: textStyle(fontFamily.bold, 40, 1.3),
  /** 화면 상단 질문 */
  headingLarge: textStyle(fontFamily.semiBold, 28, 1.3),
  /** 하단 버튼 */
  buttonLarge: textStyle(fontFamily.semiBold, 20, 1.3),
  /** 선택된 선택지 */
  buttonBold: textStyle(fontFamily.bold, 16, 1.4),
  /** 본문, 선택지, 카드 제목 */
  bodyMedium: textStyle(fontFamily.semiBold, 16, 1.4),
  /** 칩, 카드 보조 제목 */
  labelMedium: textStyle(fontFamily.semiBold, 14, 1.3),
  /** 선택된 칩 (Figma 이름: Label/Bold2) */
  labelBold: textStyle(fontFamily.bold, 14, 1.3),
  /** 설명, 건너뛰기 */
  bodySmall: textStyle(fontFamily.medium, 14, 1.4),
  /** 슬라이더 최소·최대값 */
  captionMedium: textStyle(fontFamily.medium, 12, 1.4),
} as const satisfies Record<string, TextStyle>;

export type TypographyToken = keyof typeof typography;
