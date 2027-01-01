/**
 * 색 토큰. Figma "01. design > 디자인시스템 > color"의 변수를 그대로 옮겼어요.
 * 화면에서는 palette 대신 용도별 이름(colors)을 먼저 써요.
 */
export const palette = {
  mint: {
    50: '#F1FCF8',
    100: '#E3F8F1',
    200: '#C8F1E4',
    300: '#A9EAD4',
    400: '#8DEACC',
    500: '#52D4AA',
    600: '#46B491',
    700: '#389074',
    800: '#2B6E58',
    900: '#1E4C3D',
  },
  pink: {
    50: '#FFF1FD',
    100: '#FFE9FB',
    200: '#FFDBF9',
    300: '#F2B3E7',
    400: '#F38CE2',
    500: '#E466CF',
    600: '#C257B0',
    700: '#9B458D',
    800: '#77356C',
    900: '#52254B',
  },
  gray: {
    0: '#FFFFFF',
    200: '#DADADA',
    300: '#BFBFBF',
    400: '#A8A8A8',
    600: '#474747',
    700: '#343434',
    800: '#2B2B2B',
    900: '#181818',
    1000: '#000000',
  },
} as const;

/** 용도별 색. Figma 변수 이름(예: text/primary)을 camelCase로 바꿨어요. */
export const colors = {
  bgDefault: palette.gray[900],
  bgSelected: palette.pink[50],
  textPrimary: palette.gray[0],
  textSecondary: palette.gray[400],
  textSelected: palette.pink[500],
  textAccent: palette.pink[100],
  actionPrimary: palette.mint[500],
  borderCard: palette.gray[700],
  progressFill: palette.mint[400],
  progressTrack: palette.gray[600],
} as const;

export type ColorToken = keyof typeof colors;
