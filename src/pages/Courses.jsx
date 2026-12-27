import { useState } from 'react';

import { useAuth } from '../context/authState';
import { useLearningData } from '../hooks/useLearningData';

import {
  createCourse,
  updateCourse,
  deleteCourse,
} from '../lib/courseApi';

import CourseForm from '../components/CourseForm';
import { CourseProgress } from '../components/MissionUi';

import {
  Loading,
  ErrorState,
  EmptyState,
} from '../components/AsyncStates';

export default function Courses() {
  const { user } = useAuth();

  const { data, loading, error, retry } = useLearningData();

  const [editor, setEditor] = useState(null);
  const [pendingDelete, setPendingDelete] = useState(null);

  const [deleting, setDeleting] = useState(false);
  const [message, setMessage] = useState('');
  const [mutationError, setMutationError] = useState('');

  async function handleSave(values) {
    if (editor?.id) {
      await updateCourse(user.id, editor.id, values);
      setMessage('학습 과정이 수정되었습니다.');
    } else {
      await createCourse(user.id, values);
      setMessage('새로운 학습 과정이 등록되었습니다.');
    }

    setEditor(null);
    setMutationError('');
    retry();
  }

  async function handleDelete() {
    if (!pendingDelete) return;

    setDeleting(true);
    setMutationError('');

    try {
      await deleteCourse(user.id, pendingDelete.id);

      setMessage('학습 과정이 삭제되었습니다.');
      setPendingDelete(null);
      retry();
    } catch (error) {
      setMutationError(`삭제 실패: ${error.message}`);
    } finally {
      setDeleting(false);
    }
  }

  if (loading) {
    return <Loading message="학습 과정 조회 중..." />;
  }

  if (error) {
    return <ErrorState message={error} onRetry={retry} />;
  }

  const { courses, missions } = data;

  const pendingCount = pendingDelete
    ? missions.filter(
        (mission) => mission.course_id === pendingDelete.id
      ).length
    : 0;

  return (
    <section>
      <h2>학습 과정 관리</h2>

      {message && (
        <p className="success-message" role="status">
          {message}
        </p>
      )}

      {mutationError && (
        <ErrorState message={mutationError} />
      )}

      <button
        className="primary-button"
        disabled={Boolean(editor || pendingDelete) || deleting}
        onClick={() => {
          setEditor({});
          setMessage('');
          setMutationError('');
        }}
      >
        새 학습 과정 등록
      </button>

      {editor && (
        <div>
          <h3>
            {editor.id ? '학습 과정 수정' : '새 학습 과정'}
          </h3>

          <CourseForm
            key={editor.id || 'new'}
            initialValues={editor}
            onSubmit={handleSave}
            onCancel={() => setEditor(null)}
            submitLabel={editor.id ? '수정 저장' : '과정 등록'}
          />
        </div>
      )}

      {pendingDelete && (
        <div className="delete-confirm">
          <h3>학습 과정 삭제</h3>

          <p>
            {pendingDelete.name} 과정을 삭제하시겠습니까?
          </p>

          <p>
            소속 미션 {pendingCount}개도 함께 삭제됩니다.
          </p>

          <div className="form-actions">
            <button
              className="danger-button"
              disabled={deleting}
              onClick={handleDelete}
            >
              {deleting ? '삭제 중...' : '과정 삭제 확인'}
            </button>

            <button
              className="secondary-button"
              disabled={deleting}
              onClick={() => {
                setPendingDelete(null);
                setMutationError('');
              }}
            >
              취소
            </button>
          </div>
        </div>
      )}

      {courses.length === 0 ? (
        <EmptyState message="등록된 학습 과정이 없습니다." />
      ) : (
        <div className="course-grid management-grid">
          {courses.map((course) => (
            <div
              className="course-management-card"
              key={course.id}
            >
              <div className="course-type">
                {course.kind === 'personal'
                  ? '개인 프로젝트'
                  : '학습 과정'}
              </div>

              <CourseProgress
                course={course}
                missions={missions.filter(
                  (mission) =>
                    mission.course_id === course.id
                )}
              />

              <div className="form-actions">
                <button
                  className="secondary-button"
                  disabled={
                    Boolean(editor || pendingDelete) || deleting
                  }
                  onClick={() => {
                    setEditor(course);
                    setMessage('');
                    setMutationError('');
                  }}
                >
                  과정 수정
                </button>

                <button
                  className="danger-button"
                  disabled={
                    Boolean(editor || pendingDelete) || deleting
                  }
                  onClick={() => {
                    setPendingDelete(course);
                    setMessage('');
                    setMutationError('');
                  }}
                >
                  과정 삭제
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}