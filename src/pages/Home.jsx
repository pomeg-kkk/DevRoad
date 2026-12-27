import { Layers, CheckCircle, Activity, Clock } from 'lucide-react';

import {
  StatCard,
  ProgressBar,
  CourseProgress,
  MissionCard,
} from '../components/MissionUi';

import {
  initialCourses,
  initialMissions,
  getMissionStats,
} from '../lib/seedData';

export default function Home() {
  const stats = getMissionStats(initialMissions);

  const activeMissions = initialMissions.filter(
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

      <h3 className="section-heading">학습 과정별 진행 현황</h3>

      <div className="course-grid">
        {initialCourses.map((course) => (
          <CourseProgress
            key={course.id}
            course={course}
            missions={initialMissions.filter(
              (mission) => mission.courseId === course.id
            )}
          />
        ))}
      </div>

      <h3 className="section-heading">현재 진행 중인 미션</h3>

      <div className="mission-grid">
        {activeMissions.length === 0 ? (
          <p>진행 중인 미션이 없습니다.</p>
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