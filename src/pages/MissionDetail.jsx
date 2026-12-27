import { useState } from 'react';

import {
  Link,
  useParams,
  useNavigate,
  useLocation,
} from 'react-router-dom';

import { useAuth } from '../context/AuthContext';
import { useMissionDetail } from '../hooks/useLearningData';
import { deleteMission } from '../lib/missionApi';

import { StatusBadge } from '../components/MissionUi';

import {
  Loading,
  ErrorState,
  EmptyState,
} from '../components/AsyncStates';

function ExternalLink({ label, url }) {
  if (!url) return null;

  try {
    const parsed = new URL(url);

    if (!['http:', 'https:'].includes(parsed.protocol)) {
      return null;
    }

    return (
      <p>
        {label}:{' '}
        <a
          href={parsed.href}
          target="_blank"
          rel="noopener noreferrer"
        >
          {url}
        </a>
      </p>
    );
  } catch {
    return null;
  }
}

export default function MissionDetail() {
  const { id } = useParams();
  const { user } = useAuth();

  const navigate = useNavigate();
  const location = useLocation();

  const { data, loading, error, retry } =
    useMissionDetail(id);

  const [confirming, setConfirming] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState('');

  async function handleDelete() {
    setDeleting(true);
    setDeleteError('');

    try {
      await deleteMission(user.id, id);

      navigate('/missions', {
        replace: true,
        state: {
          notice: '미션이 정상적으로 삭제되었습니다.',
        },
      });
    } catch (error) {
      setDeleteError(`삭제 실패: ${error.message}`);
    } finally {
      setDeleting(false);
    }
  }

  if (loading) {
    return <Loading message="미션 상세 조회 중..." />;
  }

  if (error) {
    return <ErrorState message={error} onRetry={retry} />;
  }

  if (!data) {
    return (
      <section>
        <EmptyState message="미션을 찾을 수 없습니다." />
        <Link to="/missions">목록으로 돌아가기</Link>
      </section>
    );
  }

  const { mission, course } = data;

  return (
    <section>
      <h2>{mission.title}</h2>

      {location.state?.notice && (
        <p className="success-message" role="status">
          {location.state.notice}
        </p>
      )}

      <div className="page-card">
        <p>학습 과정: {course?.name}</p>
        <p>학습 단계: {mission.stage}</p>
        <p>미션 번호: {mission.code}</p>

        <p>
          진행 상태: <StatusBadge status={mission.status} />
        </p>

        <p>목표 완료일: {mission.due_date || '미정'}</p>

        <h3>미션 설명</h3>

        <p className="mission-description">
          {mission.description || '등록된 설명이 없습니다.'}
        </p>

        <ExternalLink
          label="GitHub"
          url={mission.github_url}
        />

        <ExternalLink
          label="배포 페이지"
          url={mission.deployment_url}
        />

        <div className="form-actions">
          <Link
            className="primary-button"
            to={`/missions/${id}/edit`}
          >
            수정
          </Link>

          <button
            className="danger-button"
            onClick={() => setConfirming(true)}
            disabled={deleting}
          >
            삭제
          </button>

          <Link className="secondary-button" to="/missions">
            목록
          </Link>
        </div>

        {confirming && (
          <div className="delete-confirm">
            <h3>미션 삭제</h3>
            <p>정말 이 미션을 삭제하시겠습니까?</p>
            <p>삭제된 데이터는 복구할 수 없습니다.</p>

            <div className="form-actions">
              <button
                className="danger-button"
                onClick={handleDelete}
                disabled={deleting}
              >
                {deleting ? '삭제 중...' : '삭제 확인'}
              </button>

              <button
                className="secondary-button"
                onClick={() => setConfirming(false)}
                disabled={deleting}
              >
                취소
              </button>
            </div>
          </div>
        )}

        {deleteError && (
          <ErrorState message={deleteError} />
        )}
      </div>
    </section>
  );
}