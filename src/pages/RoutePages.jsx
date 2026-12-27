import { useState, useMemo } from 'react';
import { Link, useLocation } from 'react-router-dom';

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

export { default as Roadmap } from './Roadmap';
export { default as MissionCreate } from './MissionCreate';
export { default as MissionEdit } from './MissionEdit';
export { default as MissionDetail } from './MissionDetail';

export function Courses() {
  const { data, loading, error, retry } = useLearningData();

  if (loading) {
    return <Loading message="학습 과정 조회 중..." />;
  }

  if (error) {
    return <ErrorState message={error} onRetry={retry} />;
  }

  const { courses, missions } = data;

  return (
    <section>
      <h2>학습 과정 관리</h2>

      {courses.length === 0 ? (
        <EmptyState message="등록된 학습 과정이 없습니다." />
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
    </section>
  );
}

export function Missions() {
  const { data, loading, error, retry } = useLearningData();

  const location = useLocation();

  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('all');

  const filteredMissions = useMemo(() => {
    const missions = data?.missions ?? [];
    const keyword = search.trim().toLowerCase();

    return missions.filter((mission) => {
      const matchesSearch =
        mission.title.toLowerCase().includes(keyword) ||
        mission.code.toLowerCase().includes(keyword);

      const matchesStatus =
        status === 'all' || mission.status === status;

      return matchesSearch && matchesStatus;
    });
  }, [data, search, status]);

  if (loading) {
    return <Loading message="미션 목록 조회 중..." />;
  }

  if (error) {
    return <ErrorState message={error} onRetry={retry} />;
  }

  return (
    <section>
      <h2>미션 관리</h2>

      {location.state?.notice && (
        <p className="success-message" role="status">
          {location.state.notice}
        </p>
      )}

      <Link className="primary-button" to="/missions/new">
        새 미션 등록
      </Link>

      <div className="filter-controls">
        <input
          aria-label="미션 검색"
          placeholder="미션 이름 또는 번호 검색"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />

        <select
          aria-label="진행 상태 필터"
          value={status}
          onChange={(event) => setStatus(event.target.value)}
        >
          <option value="all">전체 상태</option>
          <option value="completed">완료</option>
          <option value="in_progress">진행 중</option>
          <option value="planned">예정</option>
        </select>
      </div>

      <p>검색 결과: {filteredMissions.length}개</p>

      {filteredMissions.length === 0 ? (
        <EmptyState message="표시할 미션이 없습니다." />
      ) : (
        <div className="mission-grid">
          {filteredMissions.map((mission) => (
            <MissionCard
              key={mission.id}
              mission={mission}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export function NotFound() {
  return (
    <section>
      <h2>404 - 페이지를 찾을 수 없습니다</h2>

      <div className="page-card">
        <Link className="primary-button" to="/">
          대시보드로 돌아가기
        </Link>
      </div>
    </section>
  );
}