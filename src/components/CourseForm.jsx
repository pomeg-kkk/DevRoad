import { useState } from 'react';
import { ErrorState } from './AsyncStates';

export default function CourseForm({
  initialValues = {},
  onSubmit,
  onCancel,
}) {
  const [name, setName] = useState(
    initialValues.name ?? ''
  );

  const [kind, setKind] = useState(
    initialValues.kind ?? 'course'
  );

  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();

    setError('');

    if (!name.trim()) {
      setError('과정 이름을 입력하세요.');
      return;
    }

    setSubmitting(true);

    try {
      await onSubmit({ name, kind });
    } catch (error) {
      setError(
        error.code === '23505'
          ? '이미 동일한 이름의 학습 과정이 존재합니다.'
          : `요청 실패: ${error.message}`
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      className="page-card auth-form"
      onSubmit={handleSubmit}
      noValidate
    >
      <h3>
        {initialValues.id ? '학습 과정 수정' : '새 학습 과정 등록'}
      </h3>

      <label htmlFor="course-name">과정 이름 *</label>

      <input
        id="course-name"
        value={name}
        disabled={submitting}
        placeholder="예: AI 심화 학습 또는 개인 프로젝트"
        onChange={(event) => setName(event.target.value)}
        required
      />

      <label htmlFor="course-kind">과정 유형</label>

      <select
        id="course-kind"
        value={kind}
        disabled={submitting}
        onChange={(event) => setKind(event.target.value)}
      >
        <option value="course">학습 과정</option>
        <option value="personal">개인 프로젝트</option>
      </select>

      {error && <ErrorState message={error} />}

      <div className="form-actions">
        <button
          className="primary-button"
          type="submit"
          disabled={submitting}
        >
          {submitting ? '저장 중...' : '저장'}
        </button>

        <button
          className="secondary-button"
          type="button"
          onClick={onCancel}
          disabled={submitting}
        >
          취소
        </button>
      </div>
    </form>
  );
}