# DevRoad | 개발 학습 로드맵 관리

개인 개발 학습 과정과 프로젝트를 등록하고, 각 미션의 진행 상태와 완료율을 관리하는 React SPA입니다. Supabase에서 로그인한 사용자별 학습 데이터를 관리하고 Vercel에 배포했습니다.

- **GitHub (개발 저장소)**: https://github.com/pomeg-kkk/DevRoad
- **배포 URL**: https://dev-road-iuhr.vercel.app
- **개발·검증 기록**: 2026년 12월 27일
- **증빙**: [스크린샷 목록](evidence/INDEX.md) · [테스트 결과](TEST_CASE.md) · [요구사항 점검](REQUIREMENTS.md) · [트러블슈팅](TROUBLESHOOTING.md)

> 이 README와 증빙은 실제 개발 과정에서 확인한 화면 및 터미널 결과를 바탕으로 작성했습니다. 제출 전 현재 저장소의 파일 경로, 패키지 버전, 배포 연동 브랜치를 확인하세요. 로그인 계정과 비밀번호는 공개하지 않습니다.

## 1. 프로젝트 목표

학습 과정을 한눈에 확인하고 미션을 직접 추가·수정·삭제할 수 있는 웹 애플리케이션을 제작합니다. 단순한 정적 웹페이지를 넘어 라우팅, 컴포넌트 재사용, 상태 관리, 비동기 데이터 처리, 인증, 원격 데이터베이스 CRUD, 반응형 UI, 배포를 경험하는 것이 목표입니다.

## 2. 주요 기능

| 기능 | 설명 |
|---|---|
| 대시보드 | 전체·완료·진행 중·예정 미션 수, 전체 완료율, 교육 과정과 개인 프로젝트 완료율, 과정별 진행률 |
| 학습 로드맵 | 과정별·단계별 미션 확인 |
| 학습 과정 관리 | 교육 과정 및 개인 프로젝트 등록·수정·삭제, 삭제 시 소속 미션 안내 |
| 미션 관리 | 제목·번호 검색, 과정·상태 필터, 상세 조회, 등록·수정·삭제, 폼 유효성 검사 및 실시간 미리보기 |
| 프로필·인증 | 이메일 회원가입·로그인·로그아웃, 인증 상태 확인, 보호 라우트 |
| 초기 데이터 | 기본 과정 2개·미션 22개 가져오기, 반복 가져오기 시 중복 방지 |
| 테마 및 반응형 UI | 라이트/다크 모드 전환, 모바일 햄버거 메뉴, 좁은 화면에서 폼·카드 배치 |
| 비동기 UI | 로딩, 오류, 빈 검색 결과, 다시 시도, 등록·수정·삭제 안내 |
| 데이터 접근 | Supabase 원격 데이터 저장, 로그인한 사용자 기준 조회 및 RLS 정책 |

## 3. 기술 스택

| 구분 | 기술 |
|---|---|
| Frontend | React, JSX, CSS |
| Routing | React Router (react-router-dom) |
| Build & dev server | Vite (빌드 로그 버전 8.4.6) |
| Backend & Auth | Supabase (PostgreSQL, Auth, Row Level Security) |
| SDK | @supabase/supabase-js |
| Icons | lucide-react |
| State | React Hooks, Context API, localStorage (테마) |
| Code quality | Oxlint |
| Version control | Git, GitHub |
| Deployment | Vercel |

React의 정확한 설치 버전 및 기타 패키지 버전은 실제 프로젝트에서 `npm.cmd ls --depth=0`으로 확인할 수 있습니다.

## 4. 메뉴 및 라우팅

| URL | 화면 | 접근 |
|---|---|---|
| `/` | 학습 대시보드 | 로그인 |
| `/roadmap` | 학습 로드맵 | 로그인 |
| `/courses` | 학습 과정 관리 | 로그인 |
| `/missions` | 미션 목록 / 검색·필터 | 로그인 |
| `/missions/new` | 새 미션 등록 | 로그인 |
| `/missions/:id` | 미션 상세 | 로그인 |
| `/missions/:id/edit` | 미션 수정 | 로그인 |
| `/profile` | 프로필 | 로그인 |
| `/login` | 로그인·회원가입 | 공개 |
| 그 외 | 404 Not Found | 라우팅 설정에 따름 |

경로는 구현 과정에서 사용한 구조를 정리한 것으로, 최신 `src/App.jsx`의 라우트 선언과 대조하면 됩니다.

## 5. 실행 방법 (Windows PowerShell)

### 5-1. 프로젝트 준비

Node.js 및 Git이 설치되어 있어야 합니다. Node 버전은 프로젝트의 Vite 요구사항과 호환되는 버전을 사용합니다.

```powershell
git clone https://github.com/pomeg-kkk/DevRoad.git
cd DevRoad
npm.cmd ci
```

기존에 클론한 폴더가 있다면 다시 클론하지 않고 해당 폴더에서 실행합니다. PowerShell에서 `npm.ps1` 실행 정책 오류가 날 경우 `npm.cmd`를 사용합니다.

### 5-2. Supabase 환경 변수

프로젝트 루트에서 `.env.local`을 만들고 자신의 Supabase 프로젝트 설정 값을 넣습니다.

```dotenv
VITE_SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=YOUR_PUBLIC_PUBLISHABLE_KEY
```

- 브라우저용 publishable key만 사용합니다. secret key, service_role key 및 사용자 비밀번호를 변수 파일이나 클라이언트 코드에 넣지 않습니다.
- `.env.local`은 저장소에 올리지 않습니다. `.env.example`은 실제 키 없이 이름과 예시 값만 기록합니다.
- Supabase에 `courses`, `missions` 테이블과 인증, RLS 정책이 구성되어 있어야 합니다.
- 환경 변수를 수정하면 Vite 개발 서버를 재시작합니다.

```powershell
npm.cmd run dev
```

터미널의 Local 주소(예: `http://localhost:5173`)에 접속합니다. 로그인 후 프로필의 기본 학습 데이터 가져오기 기능으로 초기 데이터를 등록할 수 있습니다. 실행 가능한 데이터베이스 마이그레이션은 이 증빙 묶음에 포함하지 않았으므로, 새 Supabase 프로젝트를 사용하는 경우 기존 프로젝트의 스키마·정책 정의를 별도로 적용해야 합니다.

### 5-3. 정적 검사 및 프로덕션 빌드

```powershell
npm.cmd run lint
npm.cmd run build
npm.cmd run preview
```

`dist/`는 프로덕션 빌드 출력입니다. 미리보기 서버에서 동작을 확인한 뒤 배포합니다.

## 6. 구조 및 역할

개발 과정의 파일 분리 기준입니다. 세부 파일명과 함수명은 실제 최신 저장소를 기준으로 합니다.

```text
src/
├─ components/       # Layout, ProtectedRoute, MissionForm, CourseForm, MissionUi, AsyncStates
├─ context/          # AuthContext, authState, 테마 관련 전역 상태
├─ hooks/            # useLearningData: 공통 학습 데이터 조회
├─ lib/              # Supabase 연결, courseApi, missionApi, 초기 데이터
├─ pages/            # Home, Roadmap, Courses, 목록·상세·등록·수정, Login, Profile
├─ App.jsx           # SPA 라우팅
└─ main.jsx          # 앱 진입점
evidence/            # 실습·테스트 증빙
```

주요 재사용 단위: Layout, ProtectedRoute, StatCard, StatusBadge, ProgressBar, CourseProgress, MissionCard, Loading, ErrorState, EmptyState, MissionForm, CourseForm, ThemeToggle. 실제 export 및 파일명은 최신 소스에서 확인합니다.

### 데이터 흐름

1. 로그인/세션 상태를 Auth Context로 공유합니다.
2. 보호 라우트에서 미인증 사용자를 로그인 화면으로 안내합니다.
3. 공통 데이터 조회 훅에서 과정과 미션을 가져옵니다.
4. 조회 배열을 기준으로 검색 결과, 통계, 진행률을 계산합니다.
5. 폼 입력은 React 상태로 관리하며 검증과 미리보기를 제공합니다.
6. 저장·삭제 후 데이터를 다시 반영하여 목록, 상세, 대시보드, 과정별 진행률을 갱신합니다.

완료율 계산: `전체 미션 수 === 0 ? 0 : 완료 수 / 전체 수 × 100`. 과정별, 교육 과정 전체, 개인 프로젝트를 구분해 집계합니다.

Context API로 인증과 테마를 공유하고, 검색·필터 파생 데이터 및 컨텍스트 값에 메모이제이션을 활용하는 구조로 개발했습니다. 별도 성능 수치 비교는 하지 않았습니다.

## 7. 데이터베이스 설계 및 보안

| 테이블 | 주요 컬럼 및 역할 |
|---|---|
| courses | id, user_id, name, kind, created_at — 학습 과정 또는 개인 프로젝트 |
| missions | id, user_id, course_id, stage, code, title, description, status, github_url, deployment_url, due_date, created_at — 과정 소속 미션 |

- `courses.kind`: course / personal
- `missions.status`: planned / in_progress / completed
- 사용자별 과정 이름 중복과 같은 과정 내 미션 번호 중복을 방지하는 구조
- 과정 삭제 시 소속 미션이 함께 삭제되는 관계로 설계
- RLS: courses, missions 모두 활성화됨을 확인했습니다.
- 정책: authenticated 사용자만 자신의 user_id에 해당하는 행을 관리하도록 구성했습니다.

정책 확인 SQL (조회 전용):

```sql
select tablename, rowsecurity
from pg_tables
where schemaname = 'public'
  and tablename in ('courses', 'missions');

select tablename, policyname, roles, cmd, qual, with_check
from pg_policies
where schemaname = 'public'
  and tablename in ('courses', 'missions');
```

RLS 활성화 및 사용자 조건은 [정책 화면](evidence/69_rls_policy_verification.webp)으로 확인했습니다. 두 개의 서로 다른 일반 계정으로 교차 조회·수정·삭제 차단을 검증하는 테스트는 추가 확인이 필요합니다. 관리자 SQL Editor의 결과만으로 사용자 간 격리를 증명할 수는 없습니다.

## 8. 초기 학습 데이터 및 검증 결과

| 학습 과정 | 전체 | 완료 | 진행률 |
|---|---:|---:|---:|
| 입학연수 | 3 | 3 | 100% |
| AI/SW 도구학습 | 19 | 1 | 5.3% |
| **전체** | **22** | **4** | **18.2%** |

진행 중은 1개, 예정은 17개입니다.

입학연수: Python Quiz Game, 개발 워크스테이션 구축, Mini NPU Simulator.
AI/SW 도구학습: 반응형 포트폴리오(완료), React SPA 개발 - DevRoad(진행 중), 나머지 예정 미션 17개.

테스트용 미션을 추가했을 때 23개(완료 5), 삭제 후 22개(완료 4)로 변경됨을 확인했습니다. 개인 프로젝트를 별도로 생성해 0%에서 100%로 바꾸고 교육 과정의 완료율이 유지되는 것도 확인했습니다.

## 9. 구현 화면

### 대시보드

![대시보드](evidence/32_remote_dashboard.webp)

### 학습 과정 및 미션 진행률

![과정별 진행률](evidence/33_2_remote_courses.webp)

### 미션 입력 및 상세 화면

![수정 폼과 실시간 미리보기](evidence/40_mission_live_preview.webp)

### 교육 과정 및 개인 프로젝트 분리

![진행률 분리](evidence/55_separated_dashboard_progress.webp)

### 모바일과 테마

| 모바일 대시보드 | 모바일 메뉴 |
|---|---|
| ![모바일 대시보드](evidence/62_mobile_dashboard.webp) | ![모바일 메뉴](evidence/63_mobile_hamburger_menu.webp) |

![다크 모드](evidence/58_dark_mode.webp)

### 네트워크 오류 및 복구

![오프라인 오류 화면](evidence/67_network_error.webp)

![연결 회복](evidence/67_2_network_recovery.webp)

## 10. 배포

Vercel에서 GitHub 기반 프로젝트를 생성하고 Vite 프로덕션 빌드를 배포했습니다.

- Build Command: `npm run build`
- Output Directory: `dist`
- Environment Variables: 위에서 정의한 Vite 환경 변수
- SPA의 직접 접근 및 새로고침을 위해 프로젝트 루트의 `vercel.json`에 다음 형태의 rewrite 설정을 사용합니다.

```json
{
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}
```

Supabase Authentication → URL Configuration의 Site URL에는 배포 주소를 설정했습니다. 가입 확인·비밀번호 재설정 등을 사용하는 경우 실제 앱의 콜백 경로와 허용 Redirect URLs도 확인해야 합니다.

Vercel의 Clone from GitHub 경로에서 별도 저장소가 생성되었을 수 있으므로, 다음 배포부터는 Project Settings의 연결된 Git 저장소 및 Production Branch와 로컬 `git remote -v`를 대조합니다.

![배포 완료](evidence/75_vercel_deployment_success.webp)

실제 배포 주소에서 로그인 후 미션 22개가 조회되었습니다.

![배포된 미션 관리](evidence/78_production_mission_list.webp)

## 11. 품질 검사

| 검사 | 결과 |
|---|---|
| Vite 초기 프로덕션 빌드 | 성공, 1.64초 |
| JS 번들 | 514.47 kB, gzip 149.29 kB (해당 빌드 기록) |
| CSS 번들 | 10.75 kB, gzip 2.78 kB |
| 최종 빌드 화면 | 성공, 1.68초 |
| 최종 Oxlint | 0 warnings / 0 errors, 29개 파일 |
| Vercel 배포 | 성공 (화면 기록 9초) |
| 배포 미션 조회 | 22개 |

500 kB 초과 JS 청크 경고는 빌드 실패가 아니며 향후 동적 import 등 코드 분할로 개선할 수 있습니다. 최종 lint 무경고 결과와 별개로 번들 크기 경고가 해결되었다고 단정하지 않습니다.

![최종 lint](evidence/72_lint_zero_warnings.webp)

## 12. 제출 자료 및 추가 확인

- [요구사항 충족 여부](REQUIREMENTS.md)
- [기능별 테스트 결과](TEST_CASE.md)
- [오류 해결 기록](TROUBLESHOOTING.md)
- [전체 증빙 83개](evidence/INDEX.md)

추가로 독립된 두 계정의 데이터 격리, 배포 상세 경로 직접 입력 후 새로고침, 테마 새로고침 유지, 태블릿 화면, 가입 이메일 리다이렉트 및 실제 소스 기준 컴포넌트·React 버전을 확인하면 검증 범위가 더 명확해집니다.

증빙 이미지는 실제 화면을 기반으로 개인정보를 가리고 메타데이터를 제거한 사본입니다. 이 문서 묶음에는 애플리케이션의 전체 소스 코드나 실제 인증 정보가 포함되어 있지 않습니다.
