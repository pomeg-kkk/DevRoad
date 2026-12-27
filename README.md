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

## 13. Props와 State의 차이 및 활용 위치 (평가 항목 #11)

React에서 **Props는 부모 컴포넌트가 자식에게 전달하는 읽기 전용 입력값**이며, **State는 컴포넌트 내부에서 관리하는 변경 가능한 상태값**이다. Props는 부모에서 새 값을 전달하면 바뀔 수 있지만, 자식이 직접 수정해서는 안 된다. State는 setter를 이용하여 갱신을 요청하고, React는 다음 렌더링에서 변경된 값을 화면에 반영한다.

| 구분 | Props | State |
|---|---|---|
| 관리 주체 | 부모 컴포넌트 | 상태를 소유하는 컴포넌트 |
| 전달 방식 | 부모에서 자식으로 전달 | `useState` 등으로 관리 |
| 변경 방법 | 부모에서 새 값을 전달 | setter로 상태 갱신을 요청 |
| DevRoad 예시 | 미션 수정 시 넘겨주는 초기값 | 미션 폼에 사용자가 입력·수정하는 값 |

### 실제 코드 위치와 역할

- **`src/components/MissionForm.jsx`의 `initialValues = {}`**: 부모 컴포넌트에서 전달받는 Props이다. 신규 미션과 기존 미션 수정 화면이 동일한 폼 컴포넌트를 재사용할 수 있도록 초기값을 전달하는 역할이다.
- **`src/components/MissionForm.jsx`의 `const [name, setName] = useState(...)`**: 평가에서 확인된 로컬 State 선언이다. 폼 내부에서 입력 상태를 기억하고 setter를 통해 변경을 반영한다.
- **미션 번호·제목 등 제어 입력 필드**: 입력값을 React 상태와 연결한 뒤 사용자가 값을 수정하면 해당 State를 갱신한다. 따라서 폼 입력과 실시간 미리보기가 함께 변경된다.
- **`MissionCard`, `StatCard`, `ProgressBar` 등 재사용 UI**: 상위 컴포넌트에서 계산한 미션 정보, 통계, 진행률을 Props로 전달하도록 구성했다. 같은 UI를 서로 다른 데이터로 반복 사용할 수 있다.

예를 들어 수정 화면에서 기존 미션의 값을 부모가 Props로 전달하면 폼은 그 값을 초기 입력에 사용한다. 이후 사용자의 편집은 폼의 로컬 State가 관리하며, 저장을 통해 서버 데이터를 갱신한다. 부모에게 전달받은 Props 자체를 직접 수정하는 것이 아니다.

이렇게 역할을 구분한 이유는 하나의 폼을 등록·수정 화면에서 재사용하면서 입력 상태와 초기 데이터의 책임을 명확히 분리하기 위해서이다.

관련 화면: [미션 등록 폼](evidence/38_mission_create_form.webp), [실시간 미리보기](evidence/40_mission_live_preview.webp), [미션 수정 결과](evidence/43_mission_update_success.webp).

## 14. State 변경이 렌더링에 반영되는 과정 (평가 항목 #14)

React는 State의 변경에 따른 다음 UI를 계산하고 필요한 변경을 실제 화면에 반영한다. DevRoad에서는 **조회·입력·저장**이라는 세 지점에서 State 변경과 렌더링의 연결을 확인할 수 있다.

| 구분 | 코드 위치 | 상태 변화 | 렌더링 변화 |
|---|---|---|---|
| 1. 조회 | `src/hooks/useLearningData.js`, `src/pages/Home.jsx`, 미션 목록 화면 | 조회 시작 시 로딩 상태, Supabase 응답 후 과정·미션 데이터 상태 갱신 | 로딩 화면에서 조회 결과로 전환. 데이터 배열로 목록 및 완료 통계 렌더링 |
| 2. 입력 | `src/components/MissionForm.jsx` | 입력 이벤트에서 폼의 로컬 State 갱신 | 변경한 미션 번호·제목 등 입력과 실시간 미리보기에 즉시 반영 |
| 3. 저장 | `src/pages/Courses.jsx`, 미션 등록·수정 화면 | 저장 성공 후 데이터 갱신 및 메시지 State 변경 | 성공 메시지 표시, 변경된 목록·상세·진행률 렌더링 |

### 지점 1: 데이터 조회 → 목록 및 대시보드 렌더링

페이지에서 공통 데이터 조회 로직을 사용하여 Supabase의 과정 및 미션을 요청한다. 조회 중에는 로딩 상태를 표시하고, 응답이 도착하여 데이터 상태가 갱신되면 페이지는 새 데이터 배열을 기준으로 미션 목록과 통계를 렌더링한다. 조회 실패 시에는 에러 상태를 표시하며 성공했으나 데이터나 검색 결과가 없으면 빈 상태를 표시한다.

실제 초기 조회 결과는 전체 22개, 완료 4개, 진행 중 1개, 예정 17개이며, 전체 완료율은 4 ÷ 22 × 100 = 약 18.2%이다.

증빙: [원격 대시보드](evidence/32_remote_dashboard.webp), [Supabase 요청 200](evidence/37_supabase_network_200.webp), [로딩](evidence/66_loading_state.webp), [조회 오류](evidence/67_network_error.webp).

### 지점 2: 입력 State 변경 → 실시간 미리보기 렌더링

미션 등록·수정 폼은 제어 컴포넌트 방식으로 입력을 관리한다. 사용자가 선택하거나 입력한 값이 State에 반영되면 React가 다시 렌더링하여 입력 필드뿐만 아니라 오른쪽 미션 미리보기 화면도 갱신한다.

예를 들어 수정 중 미션 번호를 2-4로 입력하면 저장을 누르기 전에도 미리보기의 미션 번호가 2-4로 표시된다. 서버에 저장된 미션과 편집 중인 폼 상태는 구분된다.

증빙: [미리보기 상태 변화](evidence/40_mission_live_preview.webp), [필수값 검증](evidence/39_form_validation_error.webp).

### 지점 3: 저장 결과 → 성공 안내와 데이터 렌더링

`src/pages/Courses.jsx`의 `setMessage('학습 과정이 수정되었습니다.');`는 학습 과정 저장에 성공했을 때 메시지 State를 변경하는 코드이다. 메시지가 화면에 반영되어 사용자에게 수정 성공을 알려준다. 변경된 과정·미션 데이터가 다시 반영되면 목록과 완료율도 최신 상태를 표시한다.

미션 CRUD 실습에서는 완료된 테스트 미션을 등록하자 전체 미션이 22개에서 23개, 완료 미션이 4개에서 5개로 변경되었다. AI/SW 도구학습의 완료율은 1/19(5.3%)에서 2/20(10%)가 되었고, 테스트 미션 삭제 후 다시 원래 22개 및 완료 4개로 복귀했다.

증빙: [과정 이름 수정](evidence/50_course_update_success.webp), [미션 등록 성공](evidence/41_mission_create_success.webp), [등록 후 대시보드](evidence/42_dashboard_after_create.webp), [등록 후 과정 진행률](evidence/42_3_course_progress_updated.webp), [삭제 후 대시보드](evidence/46_dashboard_after_delete.webp).

이 세 사례는 조회 결과, 사용자 입력, 저장 결과라는 서로 다른 State 변경이 화면 렌더링에 연결되는 것을 보여준다.

## 15. Supabase 선택 이유 및 연동 과정에서 겪은 어려움 (평가 항목 #16)

### Supabase를 선택한 이유

DevRoad의 핵심 기능은 학습 과정과 미션을 사용자별로 등록하고 조회·수정·삭제하며, 데이터가 새로고침이나 재접속 이후에도 유지되도록 하는 것이다. 브라우저의 localStorage는 테마와 같은 단순한 설정을 저장하기에는 적합하지만, 여러 기기에서 로그인한 사용자별 학습 데이터를 원격으로 공유하거나 관계형 데이터 제약과 접근 제어를 적용하는 데에는 한계가 있다.

Supabase를 선택한 구체적인 이유는 다음과 같다.

| 기술적 필요 | Supabase 선택 이유 | DevRoad 적용 |
|---|---|---|
| 원격 데이터 저장 | PostgreSQL 기반 관계형 데이터베이스를 사용할 수 있다. | courses, missions 테이블 구성 |
| 관계 및 무결성 | 기본 키, 외래 키, 유일성 제약 등을 적용할 수 있다. | 과정과 미션의 1:N 관계 및 중복 미션 번호 방지 |
| 빠른 API 연동 | JavaScript SDK로 DB 조회·등록·수정·삭제를 요청할 수 있다. | 클라이언트에서 원격 CRUD 요청 |
| 사용자 인증 | 이메일 기반 회원가입·로그인 및 세션 관리 기능을 이용할 수 있다. | 로그인, 프로필, 보호 라우트 |
| 사용자별 접근 제어 | Row Level Security(RLS) 정책으로 DB의 행 단위 접근을 제어할 수 있다. | 로그인 사용자 본인의 과정·미션만 관리하는 정책 |

별도의 백엔드 서버와 인증 시스템을 처음부터 구축하는 방법도 있지만, 이번 미션에서는 React SPA 구현 및 원격 데이터 연동이라는 학습 목표에 집중하기 위해 Supabase를 선택하였다.

### 연동 중 겪은 어려움과 해결 방법

| 문제 | 원인 및 해결 방법 | 확인 결과 |
|---|---|---|
| `supabaseUrl is required` | Vite 환경 변수가 빠져 Supabase 클라이언트 초기화에 실패했다. `.env.local`의 `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY`를 확인하고 개발 서버를 재시작했다. | 로그인 화면과 원격 조회 복구 |
| `Invalid login credentials` | 잘못된 로그인 정보에 대한 인증 실패였다. 입력을 확인하고 인증 실패 메시지를 UI에 표시했다. | 인증 완료 프로필 표시 |
| 사용자별 데이터 접근 제어 | 클라이언트 화면의 로그인 보호만으로는 DB 접근을 안전하게 통제할 수 없다. courses와 missions에 RLS를 활성화하고 authenticated 사용자를 대상으로 본인의 user_id를 확인하는 정책을 구성했다. | 두 테이블의 RLS 활성화 및 사용자별 접근 조건 확인 |
| 동일 과정에서 미션 번호 중복 | 데이터 중복을 방지하는 제약과 오류 처리가 필요했다. 유효성 검증 및 DB 중복 오류 안내로 이를 처리했다. | 중복 등록 실패 메시지 확인 |
| 네트워크 연결 실패 | DevTools Offline으로 원격 데이터 요청 실패를 재현했다. 로딩·오류·재시도 흐름을 제공하고 연결을 복구했다. | 재요청 HTTP 200 및 정상 화면 확인 |
| 배포 환경 인증 설정 | 로컬 개발 주소와 배포 주소가 달라 인증 리다이렉트 설정 확인이 필요했다. Supabase Site URL에 Vercel 배포 주소를 설정하였다. | 배포 주소에서 인증 후 미션 22개 조회 확인 |

관련 증빙: [환경 변수 오류](evidence/troubleshooting_03_supabase_env_error.png), [로그인 실패](evidence/24_login_failed.webp), [RLS 활성화](evidence/20_2_rls_enabled.webp), [RLS 정책](evidence/69_rls_policy_verification.webp), [중복 오류](evidence/47_duplicate_mission_error.webp), [네트워크 오류](evidence/67_network_error.webp), [네트워크 복구](evidence/67_2_network_recovery.webp), [배포 Site URL](evidence/76_2_supabase_site_url.webp), [배포 미션 조회](evidence/78_production_mission_list.webp).

공개용 Supabase 키와 비밀 키의 역할을 구분하고, 서비스 역할 키나 비밀 키를 클라이언트 또는 공개 GitHub 저장소에 넣지 않는 것도 중요하다. 또한 관리자 권한의 DB 조회나 RLS 정책 설정 확인만으로 서로 다른 사용자 간 격리가 완전히 검증됐다고 볼 수는 없으므로 별도의 교차 계정 테스트가 필요하다.

## 16. Vercel 배포 환경 CRUD 검증 (평가 항목 #5)

배포 URL: https://dev-road-iuhr.vercel.app

[배포 성공](evidence/75_vercel_deployment_success.webp) 및 [배포 환경 미션 22개 조회](evidence/78_production_mission_list.webp)는 확인하였다. 기존 CRUD 캡처는 개발 환경에서 확인한 증빙이며, 배포 환경의 생성·수정·삭제까지 검증했다고 볼 수는 없다.

재평가 전 아래 테스트를 Vercel 배포 주소에서 로그인 후 직접 실행하고 결과를 캡처한다. 기존 실제 학습 미션은 변경하지 않고 별도의 테스트 미션을 사용한다.

| CRUD | 검증 절차 | 기대 결과 | 증빙 예정 파일 |
|---|---|---|---|
| Create | 미사용 번호의 테스트 미션 등록 | 등록 성공 안내 및 신규 미션 상세 표시 | `79_production_mission_create.png` |
| Read | 목록에서 테스트 미션 검색·상세 조회, 가능하다면 새로고침 | 방금 저장한 테스트 미션 표시 | `80_production_mission_read.png` |
| Update | 테스트 미션 제목과 상태 수정 후 저장 | 수정 성공 안내 및 바뀐 값 표시 | `81_production_mission_update.png` |
| Delete | 테스트 미션 삭제 | 삭제 성공 안내 및 목록에서 미션 제거 | `82_production_mission_delete.png` |
| 삭제 후 확인 | 목록 재조회 또는 새로고침 | 테스트 미션이 남아 있지 않음, 원래 전체 수 복귀 | `83_production_mission_after_delete.png` |

**현재 판정: 배포 조회 확인, 배포 환경의 생성·수정·삭제 증빙 추가 필요.** 실제 테스트를 완료한 뒤 결과 및 이미지 링크를 이 절에 추가한다.

## 17. useEffect 실행 시점 및 의존성 배열 (평가 항목 #12)

### useEffect란?

useEffect는 React 컴포넌트의 렌더링 이후 외부 시스템과
동기화하는 작업을 수행하는 Hook이다.

DevRoad에서는 Supabase 데이터 조회와 같은 비동기 작업을
처리하기 위해 useEffect를 사용하였다.

### 실행 시점

1. 컴포넌트가 처음 마운트된 후 실행된다.
2. 의존성 배열에 포함된 값이 변경되면 다시 실행된다.
3. cleanup 함수가 있다면 의존성 변경에 따른 재실행 전 또는
   컴포넌트가 언마운트될 때 실행된다.

### 의존성 배열의 활용

src/hooks/useLearningData.js에서는 다음과 같은
의존성 배열을 사용한다.

`[loader, userId, key, attempt]`

| 의존성 | 역할 | 재실행 이유 |
|---|---|---|
| loader | 데이터 조회 함수 | 조회 함수의 참조가 변경되면 새 조회 로직을 적용하기 위해 |
| userId | 로그인한 사용자 식별자 | 로그인 사용자가 변경되면 해당 사용자의 데이터를 조회하기 위해 |
| key | 데이터 조회를 구분하는 식별값 | 조회 대상이나 조건의 변경을 반영하기 위해 |
| attempt | 조회 재시도를 관리하는 값 | 오류 발생 후 다시 시도할 때 데이터를 재조회하기 위해 |

### 실제 프로젝트 적용 사례

1. 페이지에 처음 접근하면 useEffect가 실행되어
   Supabase 데이터를 조회한다.
2. 로그인 사용자가 변경되면 userId의 변경에 따라
   해당 사용자의 데이터를 다시 조회한다.
3. 네트워크 오류 발생 후 다시 시도하면 attempt가
   변경되어 데이터 조회가 다시 실행된다.

이처럼 의존성 배열을 사용하면 모든 렌더링마다 무조건
데이터를 요청하지 않고, 필요한 값이 변경되었을 때
외부 데이터와 화면 상태를 동기화할 수 있다.

### 검증 증빙

- ![데이터 로딩](evidence/66_loading_state.webp)
- ![네트워크 오류](evidence/67_network_error.webp)
- ![네트워크 복구](evidence/67_2_network_recovery.webp)
- ![Supabase 요청 성공](evidence/37_supabase_network_200.webp)