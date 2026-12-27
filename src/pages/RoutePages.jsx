import { Link, useParams } from 'react-router-dom';

function Page({ title, children }) {
  return (
    <section>
      <h2>{title}</h2>
      <div className="page-card">{children}</div>
    </section>
  );
}

export function Roadmap() {
  return (
    <Page title="학습 로드맵">
      <p>단계별 미션 진행 현황</p>
    </Page>
  );
}

export function Courses() {
  return (
    <Page title="학습 과정 관리">
      <p>입학연수 과정</p>
      <p>AI/SW 도구학습 과정</p>
    </Page>
  );
}

export function Missions() {
  return (
    <Page title="미션 관리">
      <Link className="primary-button" to="/missions/new">
        미션 등록
      </Link>

      <ul>
        <li>
          <Link to="/missions/demo">
            상세 페이지 이동 테스트
          </Link>
        </li>
      </ul>
    </Page>
  );
}

export function MissionDetail() {
  const { id } = useParams();

  return (
    <Page title="미션 상세">
      <p>미션 ID: {id}</p>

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