import {
  initialCourses,
  initialMissions,
} from '../lib/seedData';

import {
  MissionCard,
  CourseProgress,
} from '../components/MissionUi';

export default function Roadmap() {
  return (
    <section>
      <h2>학습 로드맵</h2>
      <p>학습 과정과 단계별 미션 진행 현황을 확인하세요.</p>

      {initialCourses.map((course) => {
        const missions = initialMissions.filter(
          (mission) => mission.courseId === course.id
        );

        const stages = [
          ...new Set(missions.map((mission) => mission.stage)),
        ].sort((a, b) => a - b);

        return (
          <div className="page-card" key={course.id}>
            <CourseProgress
              course={course}
              missions={missions}
            />

            {stages.map((stage) => (
              <div className="roadmap-stage" key={stage}>
                <h3>{stage}단계</h3>

                <div className="mission-grid">
                  {missions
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