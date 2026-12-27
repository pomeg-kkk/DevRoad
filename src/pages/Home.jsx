import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <section>
      <h2>학습 대시보드</h2>
      <p>나의 개발 학습 과정과 프로젝트를 관리하세요.</p>

      <div className="page-card">
        <h3>현재 진행 중인 미션</h3>
        <p>1-2 React SPA 개발 · DevRoad</p>

        <Link className="primary-button" to="/missions">
          미션 관리
        </Link>
      </div>
    </section>
  );
}