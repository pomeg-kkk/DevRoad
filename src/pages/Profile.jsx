import { useState } from 'react';

import { supabase } from '../lib/supabase';
import { useAuth } from '../context/AuthContext';
import { ErrorState } from '../components/AsyncStates';
import { importInitialData } from '../lib/seedSupabase';

export default function Profile() {
  const { user } = useAuth();

  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [seeding, setSeeding] = useState(false);

  async function handleLogout() {
    setSubmitting(true);
    setError('');

    try {
      const { error } = await supabase.auth.signOut({
        scope: 'local',
      });

      if (error) throw error;
    } catch (error) {
      setError(error.message);
    } finally {
      setSubmitting(false);
    }
  }

  async function handleImportData() {
    setSeeding(true);
    setError('');
    setMessage('');

    try {
      const count = await importInitialData(user.id);

      setMessage(
        `기본 데이터 가져오기 완료! 현재 저장된 미션: ${count}개`
      );
    } catch (error) {
      setError(`데이터 등록 실패: ${error.message}`);
    } finally {
      setSeeding(false);
    }
  }

  return (
    <section>
      <h2>프로필</h2>

      {error && <ErrorState message={error} />}

      <div className="page-card">
        <h3>계정 정보</h3>

        <p>이메일: {user?.email}</p>
        <p>로그인 상태: 인증 완료</p>

        <button
          className="danger-button"
          onClick={handleLogout}
          disabled={submitting || seeding}
        >
          {submitting ? '처리 중...' : '로그아웃'}
        </button>
      </div>

      <div className="page-card">
        <h3>기본 학습 데이터 가져오기</h3>

        <p>입학연수 미션 3개</p>
        <p>AI/SW 도구학습 미션 19개</p>

        <p>
          기존 미션은 덮어쓰지 않습니다.
          삭제된 기본 미션은 다시 등록될 수 있습니다.
        </p>

        <button
          className="primary-button"
          onClick={handleImportData}
          disabled={seeding || submitting}
        >
          {seeding
            ? '데이터 등록 중...'
            : '기본 미션 22개 불러오기'}
        </button>

        {message && (
          <p className="success-message" role="status">
            {message}
          </p>
        )}
      </div>
    </section>
  );
}