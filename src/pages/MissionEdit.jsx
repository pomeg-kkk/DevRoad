import {
  Link,
  useParams,
  useNavigate,
} from 'react-router-dom';

import { useAuth } from '../context/AuthContext';

import {
  useLearningData,
  useMissionDetail,
} from '../hooks/useLearningData';

import { updateMission } from '../lib/missionApi';

import MissionForm from '../components/MissionForm';

import {
  Loading,
  ErrorState,
  EmptyState,
} from '../components/AsyncStates';

export default function MissionEdit() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();

  const detail = useMissionDetail(id);
  const list = useLearningData();

  async function handleUpdate(values) {
    await updateMission(user.id, id, values);

    navigate(`/missions/${id}`, {
      replace: true,
      state: {
        notice: '미션이 정상적으로 수정되었습니다.',
      },
    });
  }

  if (detail.loading || list.loading) {
    return <Loading message="수정할 미션 조회 중..." />;
  }

  if (detail.error) {
    return (
      <ErrorState
        message={detail.error}
        onRetry={detail.retry}
      />
    );
  }

  if (list.error) {
    return (
      <ErrorState
        message={list.error}
        onRetry={list.retry}
      />
    );
  }

  if (!detail.data) {
    return (
      <section>
        <EmptyState message="미션을 찾을 수 없습니다." />
        <Link to="/missions">목록으로 돌아가기</Link>
      </section>
    );
  }

  return (
    <section>
      <h2>미션 수정</h2>

      <MissionForm
        key={id}
        courses={list.data.courses}
        initialValues={detail.data.mission}
        onSubmit={handleUpdate}
        onCancel={() => navigate(`/missions/${id}`)}
        submitLabel="변경사항 저장"
      />
    </section>
  );
}