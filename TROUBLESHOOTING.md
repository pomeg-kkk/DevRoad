# 개발 과정 오류 해결 기록

## 1. Node/npm 인식 및 PowerShell 실행 정책

- 증상: `node -v` 명령어 인식 실패, 이후 `npm.ps1` 실행 정책 오류.
- 원인: Node.js 실행 파일을 찾지 못하는 초기 환경 및 PowerShell 스크립트 실행 제한.
- 조치: Node 설치 상태/PATH 확인 후 터미널을 다시 열고 npm.ps1 대신 `npm.cmd` 사용.
- 확인: Vite 개발 서버 구동 성공.
- 증빙: [Node 인식 오류](evidence/01_node_error.webp), [npm 정책 오류](evidence/02_npm_policy_error.webp), [Vite 서버](evidence/04_vite_server.webp).

## 2. 환경 변수 누락

- 증상: 브라우저 콘솔의 `supabaseUrl is required`.
- 원인: Supabase 클라이언트 초기화에 필요한 URL 환경 변수가 전달되지 않음.
- 조치: 루트의 `.env.local`에 Vite 환경 변수 이름을 확인하고 실제 프로젝트 값 설정, 개발 서버 재시작.
- 확인: 로그인 화면 및 이후 원격 미션 조회 정상.
- 보안: .env.local을 Git에서 제외, .env.example은 예시만 유지.
- 증빙: [환경 변수 오류](evidence/troubleshooting_03_supabase_env_error.png), [개발 서버 재실행](evidence/troubleshooting_03a_vite_server.webp), [Git 제외](evidence/21_env_git_ignore.webp).

## 3. 잘못된 로그인

- 증상: Invalid login credentials.
- 조치: 올바른 이메일 및 비밀번호 입력, 로그인 오류를 UI에 표시.
- 확인: 인증 완료 프로필이 표시됨.
- 증빙: [실패](evidence/24_login_failed.webp), [인증 완료](evidence/26_profile_authenticated.webp).

## 4. 네트워크 요청 검색 오류

- 증상: 개발자 도구 Network에서 미션 요청이 검색되지 않음.
- 원인: 필터 검색어 오타.
- 조치: Fetch/XHR 선택 후 실제 테이블 이름 `missions` 검색.
- 확인: Supabase 미션 조회 HTTP 200.
- 증빙: [오타](evidence/34_2_network_filter_typo.webp), [200 응답](evidence/37_supabase_network_200.webp).

## 5. 빈 입력 및 중복 번호

- 증상: 필수 필드가 비어 있거나 동일 과정에서 미션 번호가 중복.
- 조치: 제어 컴포넌트 기반 유효성 검사, DB 중복 제약 오류를 사용자에게 안내.
- 확인: 등록이 중단되고 각 오류 메시지 표시.
- 증빙: [필수 입력](evidence/39_form_validation_error.webp), [중복](evidence/47_duplicate_mission_error.webp).

## 6. 네트워크 연결 끊김

- 재현: Chrome DevTools Network의 Offline 선택 상태에서 데이터 조회.
- 증상: TypeError: Failed to fetch.
- 조치: 오류 화면 및 다시 시도 버튼 제공. No throttling 복귀 후 다시 요청.
- 확인: 과목 조회 화면 정상 및 HTTP 200.
- 증빙: [오프라인](evidence/67_network_error.webp), [복구](evidence/67_2_network_recovery.webp).

## 7. JSX try/catch 관련 정적 검사 경고

- 증상: MissionDetail.jsx에서 Avoid constructing JSX within try/catch.
- 원인: JSX 생성 위치의 try/catch로 React 렌더링 오류 자체를 잡을 수 없음.
- 조치: 링크 검증 등 예외 처리와 JSX 반환을 분리.
- 증빙: [기존 경고](evidence/71_lint_warning_before_fix.webp), [최종 검사](evidence/72_lint_zero_warnings.webp).

## 8. Fast Refresh export 경고

- 증상: AuthContext.jsx에서 컴포넌트와 useAuth 훅을 함께 export하여 only-export-components 경고.
- 조치: 인증 상태/훅을 authState.js로 분리하고 useAuth를 가져오는 파일들의 import 경로를 변경.
- 확인: 최종 Oxlint 0 warnings, 0 errors. 최종 프로덕션 빌드 성공 로그.
- 증빙: [경고](evidence/71_2_auth_context_warning.webp), [import 변경](evidence/71_3_import_path_refactoring.webp), [최종 확인](evidence/72_lint_zero_warnings.webp).

## 9. 프로덕션 번들 크기 경고

- 증상: 빌드 시 500kB 초과 청크 경고(JS 514.47kB).
- 판단: 빌드 성공과 별개인 성능 관련 경고. 실제 사용에 미치는 영향은 정량 측정하지 않음.
- 향후 개선: 라우트 단위 lazy loading/dynamic import 적용 전후 빌드 용량과 실제 로딩 성능 비교.
- 증빙: [프로덕션 빌드](evidence/70_production_build_success.webp).

## 10. Vercel 프로젝트 이름 규칙

- 증상: DevRoad의 대문자가 포함된 이름 때문에 프로젝트 이름 유효성 오류.
- 조치: 소문자와 허용 문자로 변경하여 프로젝트 생성 및 배포 진행.
- 확인: Deployed to Production 화면, 실제 배포 사이트에서 로그인 및 미션 22개 조회.
- 유의: Vercel이 별도 GitHub 저장소를 생성한 경우 실제 연결 저장소와 개발 저장소가 같은지 반드시 확인.
- 증빙: [이름 오류](evidence/74_1_vercel_clone_name_error.webp), [배포 완료](evidence/75_vercel_deployment_success.webp), [미션 목록](evidence/78_production_mission_list.webp).
