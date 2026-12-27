import { Link } from 'react-router-dom';

import {
  MissionCard,
  CourseProgress,
} from '../components/MissionUi';

import {
  Loading,
  ErrorState,
  EmptyState,
} from '../components/AsyncStates';

import { useLearningData } from '../hooks/useLearningData';

export default function Roadmap() {
  const { data, loading, error, retry } = useLearningData();

  if (loading) {
    return <Loading message="학습 로드맵 조회 중..." />;
  }

  if (error) {
    return <ErrorState message={error} onRetry={retry} />;
  }

  const { courses, missions } = data;

  return (
    <section>
      <h2>학습 로드맵</h2>

      <p>
        학습 과정과 단계별 미션 진행 현황을 확인하세요.
      </p>

      {courses.length === 0 && (
        <div className="page-card">
          <EmptyState message="등록된 학습 과정이 없습니다." />

          <Link className="primary-button" to="/profile">
            기본 데이터 가져오기
          </Link>
        </div>
      )}

      {courses.map((course) => {
        const courseMissions = missions.filter(
          (mission) => mission.course_id === course.id
        );

        const stages = [
          ...new Set(
            courseMissions.map((mission) => mission.stage)
          ),
        ].sort((a, b) => a - b);

        return (
          <div className="page-card" key={course.id}>
            <CourseProgress
              course={course}
              missions={courseMissions}
            />

            {courseMissions.length === 0 && (
              <EmptyState message="등록된 미션이 없습니다." />
            )}

            {stages.map((stage) => (
              <div className="roadmap-stage" key={stage}>
                <h3>{stage}단계</h3>

                <div className="mission-grid">
                  {courseMissions
                    .filter((mission) => mission.stage === stage)
                    .map((mission) => (
                      <MissionCard
                        key={mission.id}
                        mission={mission}
                      />
                    ))}
                </div>
              </div>
            ))}
          </div>
        );
      })}
    </section>
  );
}