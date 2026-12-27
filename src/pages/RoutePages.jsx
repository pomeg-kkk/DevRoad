import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';

import {
  initialCourses,
  initialMissions,
} from '../lib/seedData';

import {
  MissionCard,
  CourseProgress,
  StatusBadge,
} from '../components/MissionUi';

export { default as Roadmap } from './Roadmap';

function Page({ title, children }) {
  return (
    <section>
      <h2>{title}</h2>
      <div className="page-card">{children}</div>
    </section>
  );
}

export function Courses() {
  return (
    <section>
      <h2>학습 과정 관리</h2>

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
    </section>
  );
}

export function Missions() {
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('all');

  const keyword = search.trim().toLowerCase();

  const filteredMissions = initialMissions.filter((mission) => {
    const matchesSearch =
      mission.title.toLowerCase().includes(keyword) ||
      mission.code.includes(keyword);

    const matchesStatus =
      status === 'all' || mission.status === status;

    return matchesSearch && matchesStatus;
  });

  return (
    <section>
      <h2>미션 관리</h2>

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

      <div className="mission-grid">
        {filteredMissions.length === 0 ? (
          <p>표시할 미션이 없습니다.</p>
        ) : (
          filteredMissions.map((mission) => (
            <MissionCard key={mission.id} mission={mission} />
          ))
        )}
      </div>
    </section>
  );
}

export function MissionDetail() {
  const { id } = useParams();

  const mission = initialMissions.find(
    (item) => item.id === id
  );

  if (!mission) {
    return (
      <Page title="미션을 찾을 수 없습니다">
        <Link to="/missions">미션 목록으로 돌아가기</Link>
      </Page>
    );
  }

  const course = initialCourses.find(
    (item) => item.id === mission.courseId
  );

  return (
    <Page title={mission.title}>
      <p>학습 과정: {course?.name}</p>
      <p>미션 번호: {mission.code}</p>
      <p>진행 상태: <StatusBadge status={mission.status} /></p>

      <Link
        className="primary-button"
        to={`/missions/${id}/edit`}
      >
        수정
      </Link>
    </Page>
  );
}

export function MissionCreate() {
  return (
    <Page title="미션 등록">
      <p>새로운 미션을 등록하는 페이지입니다.</p>
    </Page>
  );
}

export function MissionEdit() {
  const { id } = useParams();

  return (
    <Page title="미션 수정">
      <p>수정할 미션 ID: {id}</p>
    </Page>
  );
}

export function Login() {
  return (
    <Page title="로그인">
      <p>로그인 기능을 구현할 페이지입니다.</p>
    </Page>
  );
}

export function Profile() {
  return (
    <Page title="프로필">
      <p>사용자 정보 관리 페이지입니다.</p>
    </Page>
  );
}

export function NotFound() {
  return (
    <Page title="404 - 페이지를 찾을 수 없습니다">
      <Link className="primary-button" to="/">
        대시보드로 돌아가기
      </Link>
    </Page>
  );
}