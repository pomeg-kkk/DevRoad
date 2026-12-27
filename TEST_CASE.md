# 기능 및 품질 테스트 결과

검증일: 2026-12-27. 이 문서는 직접 수집한 스크린샷의 관찰 결과를 정리한 것으로, 자동화 테스트 실행 결과는 아닙니다. 개발 중 촬영 시점에 따라 일부 항목의 순서는 다를 수 있습니다.

| ID | 검증 항목 | 기대 결과 / 실제 관찰 | 판정 | 증빙 |
|---|---|---|---|---|
| T01 | SPA 라우트 및 404 | 각 메뉴에 맞는 화면 / 404 안내 | 확인 | [08](evidence/08_dashboard_layout.webp), [09](evidence/09_not_found_page.webp), [11](evidence/11_learning_roadmap.webp) |
| T02 | 초기 데이터 가져오기 | 2과정·22미션 생성 | 확인 | [28](evidence/28_initial_data_import.webp), [29](evidence/29_database_course_count.webp) |
| T03 | 초기 데이터 재등록 | 미션 수 22 유지 | 확인 | [31](evidence/31_duplicate_prevention.webp) |
| T04 | 대시보드 통계 | 전체 22, 완료 4, 진행 1, 예정 17, 완료율 18.2% | 확인 | [30](evidence/30_database_status_count.webp), [32](evidence/32_remote_dashboard.webp) |
| T05 | 검색 | Python 검색 시 관련 미션 1개 | 확인 | [15](evidence/15_mission_search.webp) |
| T06 | 상태 필터 | 완료 4, 진행 1, 예정 17 | 확인 | [완료](evidence/14_1_filter_completed.webp), [진행](evidence/14_2_filter_in_progress.webp), [예정](evidence/14_3_filter_planned.webp) |
| T07 | 빈 검색 결과 | 검색 결과 0개 / 빈 상태 안내 | 확인 | [16](evidence/16_empty_state.webp) |
| T08 | 미션 상세 | 선택한 미션 상세 표시 | 확인 | [17](evidence/17_mission_detail.webp) |
| T09 | 비동기 원격 조회 | Supabase 요청 200 응답 | 확인 | [37](evidence/37_supabase_network_200.webp) |
| T10 | 새 미션 등록 | test 미션 등록 성공, 상세 이동 | 확인 | [38](evidence/38_mission_create_form.webp), [41](evidence/41_mission_create_success.webp) |
| T11 | 생성 후 화면 반영 | 전체 23, 완료 5, 완료율 21.7%, AI/SW 2/20 = 10% | 확인 | [42](evidence/42_dashboard_after_create.webp), [목록](evidence/42_2_mission_list_updated.webp), [과정](evidence/42_3_course_progress_updated.webp) |
| T12 | 필수 입력 검증 | 미션 번호/제목 공란 오류 | 확인 | [39](evidence/39_form_validation_error.webp) |
| T13 | 중복 미션 번호 방지 | 동일 과정 번호 중복 오류 표시 | 확인 | [47](evidence/47_duplicate_mission_error.webp) |
| T14 | 수정 폼 미리보기 | 입력 변화가 미리보기에 반영 | 확인 | [40](evidence/40_mission_live_preview.webp) |
| T15 | 미션 수정 | 번호 2-4·예정 상태 상세 및 성공 안내 | 확인 | [43](evidence/43_mission_update_success.webp) |
| T16 | 미션 삭제 | 성공 안내, 최종 전체 22/완료 4 복귀 | 확인 | [44](evidence/44_mission_delete_success.webp), [46](evidence/46_dashboard_after_delete.webp) |
| T17 | 과정 등록 | test 개인 프로젝트, 0/0·0% | 확인 | [48](evidence/48_course_create_form.webp), [49](evidence/49_course_create_success.webp) |
| T18 | 과정 수정 | test 2로 이름 반영 | 확인 | [50](evidence/50_course_update_success.webp) |
| T19 | 빈 과정 삭제 | 포함 미션 수 0개 경고, 과정 삭제 안내 | 확인 | [확인](evidence/51_1_course_delete_confirm.webp), [결과](evidence/51_2_course_delete_success.webp) |
| T20 | 새 개인 프로젝트에 미션 생성 | 선택 가능, 0/1·0% | 확인 | [폼](evidence/53_custom_course_mission_form.webp), [결과](evidence/53_2_personal_project_mission_count.webp) |
| T21 | 개인 프로젝트 완료 | 1/1·100% | 확인 | [53-3](evidence/53_3_personal_project_completed.webp) |
| T22 | 완료율 분리 | 전체 21.7%, 교육 18.2%, 개인 100% | 확인 | [55](evidence/55_separated_dashboard_progress.webp) |
| T23 | 과정+상태 복합 필터 | AI/SW+완료 결과 1개 | 확인 | [54](evidence/54_combined_course_status_filter.webp) |
| T24 | 소속 미션 있는 과정 삭제 | 1개 미션 포함 경고, 전체 22 복귀 | 화면 확인(간접) | [56](evidence/56_cascade_delete_confirm.webp), [57](evidence/57_light_mode.webp) |
| T25 | 테마 전환 | 라이트·다크 화면 적용 | 확인 | [57](evidence/57_light_mode.webp), [58](evidence/58_dark_mode.webp) |
| T26 | 모바일 레이아웃 | 모바일 카드, 메뉴 펼치기, 입력 폼 | 확인 | [62](evidence/62_mobile_dashboard.webp), [63](evidence/63_mobile_hamburger_menu.webp), [64](evidence/64_mobile_mission_form.webp) |
| T27 | 로딩 표시 | 데이터 로딩 중 표시 | 확인 | [66](evidence/66_loading_state.webp) |
| T28 | 오프라인 오류 | Failed to fetch 및 다시 시도 버튼 | 확인 | [67](evidence/67_network_error.webp) |
| T29 | 네트워크 복구 | No throttling 복귀 후 200 및 과정 목록 | 확인 | [67-2](evidence/67_2_network_recovery.webp) |
| T30 | 회원가입/로그인/프로필 | 인증된 계정 프로필, 사용자 존재 확인 | 확인 | [23](evidence/23_signup_page.webp), [25](evidence/25_first_authenticated_profile.webp), [인증 사용자](evidence/23_2_supabase_auth_user.webp) |
| T31 | 잘못된 로그인 | Invalid login credentials 안내 | 확인 | [24](evidence/24_login_failed.webp) |
| T32 | 미인증 접근/로그아웃 | 로그인 화면으로 안내 | 화면 확인 | [68](evidence/68_protected_route.webp) |
| T33 | RLS 활성/정책 | 두 테이블 RLS true, authenticated own rows 정책 | 설정 확인 | [20-2](evidence/20_2_rls_enabled.webp), [69](evidence/69_rls_policy_verification.webp) |
| T34 | 환경 변수 Git 제외 | .env.local ignored / git ls-files 결과 없음 | 확인 | [21](evidence/21_env_git_ignore.webp), [71](evidence/71_lint_warning_before_fix.webp) |
| T35 | 빌드 | dist 생성, 성공 메시지 | 확인(번들 경고 있음) | [70](evidence/70_production_build_success.webp), [72](evidence/72_lint_zero_warnings.webp) |
| T36 | 정적 검사 | 0 warnings, 0 errors | 확인 | [72](evidence/72_lint_zero_warnings.webp) |
| T37 | Vercel 프로덕션 | 배포 성공, 로그인 화면 접속 | 확인 | [75](evidence/75_vercel_deployment_success.webp), [76](evidence/76_production_login.webp) |
| T38 | 프로덕션 데이터 | 인증 후 미션 목록 22개 | 확인 | [78](evidence/78_production_mission_list.webp) |

## 추가 확인할 테스트

아래는 아직 스크린샷으로 독립 검증되지 않은 항목입니다.

- [ ] **계정 격리:** 일반 계정 A, B에서 각자의 테스트 과정 및 미션만 보이는지 확인. B로 A의 테스트 미션 조회/수정/삭제가 불가능한지 확인. 운영 데이터는 변경하지 않음.
- [ ] **직접 경로 및 새로고침:** 로그인 후 배포 주소의 `/missions`와 임의의 유효한 상세 경로를 주소창에서 직접 열고 새로고침해 404가 나오지 않는지 확인.
- [ ] **테마 지속:** 다크 모드를 선택하고 새로고침 후 유지되는지 확인.
- [ ] **태블릿:** 768px 전후 화면에서 가로 넘침과 메뉴 및 폼 작동 확인.
- [ ] **가입 인증 링크:** 테스트 계정 가입 과정의 인증 링크가 의도한 배포 주소로 이동하는지 확인.
- [ ] **저장 중 상태:** 느린 연결에서 저장 버튼 비활성화·중복 제출 방지 확인.
- [ ] **CASCADE 독립 확인:** 테스트 과정 삭제 후 해당 미션 ID가 데이터베이스에 남지 않는지 자신의 일반 계정으로 확인.
- [ ] **React 버전/소스:** 설치 버전과 재사용 컴포넌트 props, 메모이제이션 사용 위치를 최신 소스에서 확인.
- [ ] **배포 연동:** Vercel 연결 저장소와 로컬 git remote, production branch 일치 확인.

공개 증빙에는 테스트 계정 이메일·토큰·비밀번호를 포함하지 않습니다.
