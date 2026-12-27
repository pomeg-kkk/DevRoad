import {
  Layers,
  CheckCircle,
  Activity,
  Clock,
} from 'lucide-react';

import { Link } from 'react-router-dom';

import {
  StatCard,
  ProgressBar,
  CourseProgress,
  MissionCard,
} from '../components/MissionUi';

import {
  Loading,
  ErrorState,
  EmptyState,
} from '../components/AsyncStates';

import { getMissionStats } from '../lib/seedData';
import { useLearningData } from '../hooks/useLearningData';

export default function Home() {
  const { data, loading, error, retry } = useLearningData();

  if (loading) {
    return <Loading message="학습 현황 불러오는 중..." />;
  }

  if (error) {
    return <ErrorState message={error} onRetry={retry} />;
  }

  const { courses, missions } = data;

  const stats = getMissionStats(missions);

  const activeMissions = missions.filter(
    (mission) => mission.status === 'in_progress'
  );

  return (
    <section>
      <h2>학습 대시보드</h2>
      <p>나의 개발 학습 과정과 프로젝트를 관리하세요.</p>

      <div className="stats-grid">
        <StatCard
          label="전체 미션"
          value={stats.total}
          color="#64748b"
          icon={Layers}
        />

        <StatCard
          label="완료"
          value={stats.completed}
          color="#16a34a"
          icon={CheckCircle}
        />

        <StatCard
          label="진행 중"
          value={stats.inProgress}
          color="#2563eb"
          icon={Activity}
        />

        <StatCard
          label="예정"
          value={stats.planned}
          color="#d97706"
          icon={Clock}
        />
      </div>

      <div className="page-card">
        <h3>전체 학습 진행률</h3>

        <ProgressBar
          value={stats.progress}
          label="전체 미션 완료율"
        />
      </div>

      <h3 className="section-heading">
        학습 과정별 진행 현황
      </h3>

      {courses.length === 0 ? (
        <div className="page-card">
          <EmptyState message="등록된 학습 과정이 없습니다." />

          <Link className="primary-button" to="/profile">
            기본 학습 데이터 가져오기
          </Link>
        </div>
      ) : (
        <div className="course-grid">
          {courses.map((course) => (
            <CourseProgress
              key={course.id}
              course={course}
              missions={missions.filter(
                (mission) => mission.course_id === course.id
              )}
            />
          ))}
        </div>
      )}

      <h3 className="section-heading">
        현재 진행 중인 미션
      </h3>

      <div className="mission-grid">
        {activeMissions.length === 0 ? (
          <EmptyState message="진행 중인 미션이 없습니다." />
        ) : (
          activeMissions.map((mission) => (
            <MissionCard
              key={mission.id}
              mission={mission}
            />
          ))
        )}
      </div>
    </section>
  );
}