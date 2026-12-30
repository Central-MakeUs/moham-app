# AGENTS.md

모햄(moham) 앱의 프론트 레포입니다. React Native + Expo SDK 58 + TypeScript(strict) + Expo Router를 쓰고, 패키지는 npm으로 관리합니다.

## 폴더 구조

```
src/
  app/          화면 주소(라우트)만 둔다. 파일 하나 = 화면 하나, _layout.tsx = 화면 묶음
  features/     기능별 코드. 기능 하나당 폴더 하나 (예: features/schedule/)
  components/   여러 기능에서 같이 쓰는 공통 부품 (버튼, 입력창 등)
  lib/          계산, 저장, 서버 연결 같은 화면과 상관없는 코드
assets/         아이콘, 스플래시 등 이미지
```

- `src/app/` 파일은 짧게 유지한다. 화면 내용은 `src/features/`에서 만들고, `src/app/`에서는 불러와 보여주기만 한다.
- 한 기능에서만 쓰는 코드는 그 기능 폴더 안에 둔다. 두 곳 이상에서 쓰게 되면 `components/` 또는 `lib/`로 옮긴다.
- `features/` 끼리는 서로 직접 불러오지 않는다. 공유가 필요하면 `components/`나 `lib/`로 뺀다.
- `src/` 아래는 `@/` 경로로 불러온다. (예: `import { Button } from '@/components/Button'`)

## 개발 규칙

- 패키지 추가는 `npx expo install <패키지>`로 한다. SDK 58에 맞는 버전이 설치된다.
- 추가한 패키지가 Expo Go에서 돌아가는지 확인한다. (Expo Go에 없는 네이티브 모듈은 개발 빌드가 필요)
- `ios/`, `android/` 폴더는 직접 만들거나 고치지 않는다. 네이티브 설정은 `app.json`과 config plugin으로 한다.
- 작업을 끝내기 전에 `npm run check`(타입 검사 + ESLint + Prettier)를 통과시킨다. 포맷은 `npm run format`으로 고친다.
- TypeScript `strict`를 끄지 않고, `any`는 꼭 필요할 때만 쓴다.
- 환경 변수는 `.env`에 두고 `.env.example`에 이름만 적는다. `.env`는 커밋하지 않는다.
- `EXPO_PUBLIC_`로 시작하는 값은 앱에 그대로 들어가 누구나 볼 수 있다. 비밀 키는 앱 코드나 `.env`에 넣지 말고 서버에 둔다.
- Expo는 SDK마다 API가 바뀐다. 기억에 의존하지 말고 https://docs.expo.dev/versions/v58.0.0/ 문서를 확인한다.

## 깃 규칙

- [docs/git-convention.md](docs/git-convention.md)를 따른다.
- 브랜치: dev에서 `feat/이슈번호-기능`, `fix/이슈번호-내용`으로 만든다.
- 커밋 메시지: `feat:`, `fix:`, `refactor:`, `docs:`, `chore:` 로 시작한다.
- PR은 dev로 올리고 [PR 템플릿](.github/pull_request_template.md)을 채운다. main, dev에 직접 push하지 않는다.
