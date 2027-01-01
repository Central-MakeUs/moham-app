# moham-app
CMC 20기 moham의 프론트 (React + TypeScript), iOS·안드로이드 레포
- [깃 컨벤션](docs/git-convention.md)

## 실행 방법

필요한 것: Node.js 22.13 이상 또는 24.3 이상 (추천: 24 LTS), 휴대폰에 Expo Go 앱

```bash
npm install          # 처음 한 번, 패키지 설치
cp .env.example .env # 처음 한 번, 환경 변수 파일 만들기
npm start            # 개발 서버 실행 후 나오는 QR 코드를 Expo Go로 찍기
```

- 컴퓨터와 휴대폰이 다른 네트워크라면 `npx expo start --tunnel`로 실행합니다.

## 자주 쓰는 명령

| 명령 | 하는 일 |
| --- | --- |
| `npm start` | 개발 서버 실행 |
| `npm run check` | 타입 검사 + ESLint + Prettier 검사를 한 번에 |
| `npm run format` | 코드 포맷 자동 정리 |
| `npx expo-doctor` | Expo 설정, 패키지 버전 점검 |

폴더 구조와 개발 규칙은 [AGENTS.md](AGENTS.md)를 봐 주세요.
