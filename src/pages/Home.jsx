import {
  Layers,
  CheckCircle,
  Activity,
  Clock,
} from "lucide-react";

import {
  StatCard,
  ProgressBar,
  CourseProgress,
  MissionCard,
} from "../components/MissionUi";

import {
  Loading,
  ErrorState,
  EmptyState,
} from "../components/AsyncStates";

import { getMissionStats } from "../lib/seedData";
import { useLearningData } from "../hooks/useLearningData";

export default function Home() {
  const { data, loading, error, retry } = useLearningData();

  if (loading) {
    return <Loading />;
  }

  if (error) {
    return (
      <ErrorState
        message={error.message || error}
        onRetry={retry}
      />
    );
  }

  const courses = data?.courses || [];
  const missions = data?.missions || [];

  // 전체 미션 통계
  const stats = getMissionStats(missions);

  // 개인 프로젝트 과정 ID
  const personalCourseIds = new Set(
    courses
      .filter((course) => course.kind === "personal")
      .map((course) => course.id)
  );

  // 교육 과정 미션
  const learningMissions = missions.filter(
    (mission) => !personalCourseIds.has(mission.course_id)
  );

  // 개인 프로젝트 미션
  const personalMissions = missions.filter(
    (mission) => personalCourseIds.has(mission.course_id)
  );

  // 교육 과정 진행률
  const learningStats = getMissionStats(learningMissions);

  // 개인 프로젝트 진행률
  const personalStats = getMissionStats(personalMissions);

  // 진행 중인 미션
  const activeMissions = missions.filter(
    (mission) => mission.status === "in_progress"
  );

  // 상태별 미션 개수
  const completedCount = missions.filter(
    (mission) => mission.status === "completed"
  ).length;

  const plannedCount = missions.filter(
    (mission) => mission.status === "planned"
  ).length;

  return (
    <div className="page">
      <div className="page-header">
        <h1>학습 대시보드</h1>
        <p>
          나의 개발 학습 과정과 프로젝트를 관리하세요.
        </p>
      </div>

      {/* 전체 미션 통계 */}
      <div className="stats-grid">
        <StatCard
          label="전체 미션"
          value={missions.length}
          icon={Layers}
          color="var(--stat-total)"
        />

        <StatCard
          label="완료"
          value={completedCount}
          icon={CheckCircle}
          color="var(--stat-completed)"
        />

        <StatCard
          label="진행 중"
          value={activeMissions.length}
          icon={Activity}
          color="var(--stat-progress)"
        />

        <StatCard
          label="예정"
          value={plannedCount}
          icon={Clock}
          color="var(--stat-planned)"
        />
      </div>

      {/* 전체 학습 진행률 */}
      <section className="card">
        <h2>전체 학습 진행률</h2>

        <div className="progress-section">
          <ProgressBar
            value={stats.progress}
            label="전체 미션 완료율"
          />
        </div>

        {/* 교육 과정과 개인 프로젝트 분리 */}
        {personalCourseIds.size > 0 && (
          <>
            <div className="progress-section">
              <ProgressBar
                value={learningStats.progress}
                label={`교육 과정 완료율 (${learningMissions.length}개 미션)`}
              />
            </div>

            <div className="progress-section">
              <ProgressBar
                value={personalStats.progress}
                label={`개인 프로젝트 완료율 (${personalMissions.length}개 미션)`}
              />
            </div>
          </>
        )}
      </section>

      {/* 학습 과정별 진행 현황 */}
      <section>
        <h2>학습 과정별 진행 현황</h2>

        {courses.length === 0 ? (
          <EmptyState message="등록된 학습 과정이 없습니다." />
        ) : (
          <div className="course-grid">
            {courses.map((course) => (
              <CourseProgress
                key={course.id}
                course={course}
                missions={missions.filter(
                  (mission) =>
                    mission.course_id === course.id
                )}
              />
            ))}
          </div>
        )}
      </section>

      {/* 진행 중인 미션 */}
      <section>
        <h2>진행 중인 미션</h2>

        {activeMissions.length === 0 ? (
          <EmptyState message="진행 중인 미션이 없습니다." />
        ) : (
          <div className="mission-grid">
            {activeMissions.map((mission) => (
              <MissionCard
                key={mission.id}
                mission={mission}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}