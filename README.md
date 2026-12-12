# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## 배포 주의 (base 경로)

이 사이트는 두 곳에 배포됩니다.

- **Firebase Hosting (globalsaemaul.com)**: 루트 도메인이라 Vite `base`가 `/`여야 합니다.
- **GitHub Pages**: 저장소 하위 경로라 `base`가 `/Saemaul/`여야 합니다.

`base`를 `GITHUB_ACTIONS` 환경변수로 분기하면 안 됩니다. Firebase 자동 배포도 GitHub Actions에서 실행되므로, 그 경우 Firebase 빌드까지 `/Saemaul/`로 만들어져 자산 경로가 `/Saemaul/assets/...`가 되고, globalsaemaul.com에서는 404가 되어 빈 화면이 됩니다. (2026-12-12 실제 발생)

그래서 `base`는 명시 변수 `VITE_BASE_PATH`로 분리합니다. 기본값은 `/`(Firebase용)이고, GitHub Pages 배포에서만 빌드 시 `VITE_BASE_PATH=/Saemaul/`를 설정해야 합니다.

배포 후에는 반드시 globalsaemaul.com을 열어 화면이 실제로 렌더링되는지 확인하세요. 배포 성공 메시지만으로는 빈 화면 사고를 잡을 수 없습니다.

## 배포 주의 (Firestore 규칙 권한)

자동 배포는 호스팅과 Firestore 규칙을 함께 배포합니다(`--only hosting,firestore:rules`). 이때 쓰는 `firebase-adminsdk` 서비스 계정에 Google Cloud IAM 역할 **Service Usage Consumer**와 **Firebase Rules Admin**이 없으면 배포 단계가 403으로 실패합니다. (2026-12-12 실제 발생)

권한 반영 후 재배포 확인용 메모 (2026-12-12).

권한 재부여 후 재배포 확인용 메모 (2026-12-12 22:50 KST).
<!-- redeploy check 2026-12-12: Firebase service account secret re-entered -->

<!-- 배포 재시도 확인: 2026-12-12 리뷰 후속 반영 -->

<!-- redeploy: turnstile site key re-entered 2026-12-12 -->
