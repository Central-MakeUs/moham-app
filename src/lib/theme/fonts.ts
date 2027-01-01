/**
 * Pretendard 글꼴. 디자인에서 쓰는 Medium(500), SemiBold(600), Bold(700)만 넣었어요.
 * 굵기마다 글꼴 이름을 따로 둬요. 안드로이드에서 fontWeight로 굵기를 고르면
 * 기본 글꼴로 바뀌는 경우가 있어서, fontWeight는 쓰지 않고 fontFamily로만 골라요.
 */
export const fontFamily = {
  medium: 'Pretendard-Medium',
  semiBold: 'Pretendard-SemiBold',
  bold: 'Pretendard-Bold',
} as const;

/** 루트 레이아웃의 useFonts에 넘기는 값 */
export const fontAssets = {
  [fontFamily.medium]: require('../../../assets/fonts/Pretendard-Medium.otf'),
  [fontFamily.semiBold]: require('../../../assets/fonts/Pretendard-SemiBold.otf'),
  [fontFamily.bold]: require('../../../assets/fonts/Pretendard-Bold.otf'),
};
