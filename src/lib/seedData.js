export const initialCourses = [
  {
    id: 'onboarding',
    name: '입학연수',
  },
  {
    id: 'basic',
    name: 'AI/SW 도구학습',
  },
];

const onboardingMissions = [
  {
    id: 'onboarding-1',
    courseId: 'onboarding',
    stage: 1,
    code: '1',
    title: 'Python Quiz Game',
    status: 'completed',
  },
  {
    id: 'onboarding-2',
    courseId: 'onboarding',
    stage: 1,
    code: '2',
    title: '개발 워크스테이션 구축',
    status: 'completed',
  },
  {
    id: 'onboarding-3',
    courseId: 'onboarding',
    stage: 1,
    code: '3',
    title: 'Mini NPU Simulator',
    status: 'completed',
  },
];

const stageCounts = [2, 2, 3, 4, 3, 3, 2];

const basicMissions = stageCounts.flatMap((count, index) => {
  const stage = index + 1;

  return Array.from({ length: count }, (_, i) => {
    const code = `${stage}-${i + 1}`;

    return {
      id: `basic-${code}`,
      courseId: 'basic',
      stage,
      code,
      title:
        code === '1-1'
          ? '반응형 포트폴리오'
          : code === '1-2'
            ? 'React SPA 개발 - DevRoad'
            : '미션 제목 미정',
      status:
        code === '1-1'
          ? 'completed'
          : code === '1-2'
            ? 'in_progress'
            : 'planned',
    };
  });
});

export const initialMissions = [
  ...onboardingMissions,
  ...basicMissions,
];

export function getMissionStats(missions) {
  const total = missions.length;

  const completed = missions.filter(
    (mission) => mission.status === 'completed'
  ).length;

  const inProgress = missions.filter(
    (mission) => mission.status === 'in_progress'
  ).length;

  const planned = missions.filter(
    (mission) => mission.status === 'planned'
  ).length;

  return {
    total,
    completed,
    inProgress,
    planned,
    progress:
      total === 0
        ? 0
        : Math.round((completed / total) * 1000) / 10,
  };
}