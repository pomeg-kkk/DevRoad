import { Link, useNavigate } from 'react-router-dom';

import { useAuth } from '../context/AuthContext';
import { useLearningData } from '../hooks/useLearningData';
import { createMission } from '../lib/missionApi';

import MissionForm from '../components/MissionForm';

import {
  Loading,
  ErrorState,
  EmptyState,
} from '../components/AsyncStates';

export default function MissionCreate() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const { data, loading, error, retry } = useLearningData();

  async function handleCreate(values) {
    const mission = await createMission(user.id, values);

    navigate(`/missions/${mission.id}`, {
      replace: true,
      state: {
        notice: '미션이 정상적으로 등록되었습니다.',
      },
    });
  }

  if (loading) {
    return <Loading />;
  }

  if (error) {
    return <ErrorState message={error} onRetry={retry} />;
  }

  if (data.courses.length === 0) {
    return (
      <section>
        <h2>미션 등록</h2>

        <EmptyState message="학습 과정을 먼저 등록해주세요." />

        <Link className="primary-button" to="/profile">
          기본 데이터 가져오기
        </Link>
      </section>
    );
  }

  return (
    <section>
      <h2>새 미션 등록</h2>

      <MissionForm
        courses={data.courses}
        onSubmit={handleCreate}
        onCancel={() => navigate('/missions')}
        submitLabel="미션 등록"
      />
    </section>
  );
}