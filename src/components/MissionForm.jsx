import { useState } from 'react';

import { StatusBadge } from './MissionUi';
import { ErrorState } from './AsyncStates';

function Field({ name, label, error, children }) {
  return (
    <div className="form-field">
      <label htmlFor={name}>{label}</label>

      {children}

      {error && (
        <span className="field-error" id={`${name}-error`}>
          {error}
        </span>
      )}
    </div>
  );
}

function isValidUrl(value) {
  if (!value.trim()) return true;

  try {
    const url = new URL(value.trim());

    return (
      ['http:', 'https:'].includes(url.protocol) &&
      Boolean(url.hostname)
    );
  } catch {
    return false;
  }
}

export default function MissionForm({
  courses,
  initialValues = {},
  onSubmit,
  onCancel,
  submitLabel = '등록',
}) {
  const [form, setForm] = useState(() => ({
    course_id: initialValues.course_id ?? courses[0]?.id ?? '',
    stage: String(initialValues.stage ?? 1),
    code: initialValues.code ?? '',
    title: initialValues.title ?? '',
    description: initialValues.description ?? '',
    status: initialValues.status ?? 'planned',
    github_url: initialValues.github_url ?? '',
    deployment_url: initialValues.deployment_url ?? '',
    due_date: initialValues.due_date ?? '',
  }));

  const [errors, setErrors] = useState({});
  const [requestError, setRequestError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: '',
    }));

    setRequestError('');
  }

  function getInputProps(name) {
    return {
      id: name,
      name,
      value: form[name],
      onChange: handleChange,
      'aria-invalid': Boolean(errors[name]),
      'aria-describedby': errors[name]
        ? `${name}-error`
        : undefined,
    };
  }

  function validate() {
    const nextErrors = {};

    if (!courses.some((course) => course.id === form.course_id)) {
      nextErrors.course_id = '학습 과정을 선택하세요.';
    }

    const stage = Number(form.stage);

    if (
      !Number.isInteger(stage) ||
      stage < 1 ||
      stage > 2147483647
    ) {
      nextErrors.stage = '올바른 단계 번호를 입력하세요.';
    }

    if (!form.code.trim()) {
      nextErrors.code = '미션 번호를 입력하세요.';
    }

    if (!form.title.trim()) {
      nextErrors.title = '미션 제목을 입력하세요.';
    }

    if (!isValidUrl(form.github_url)) {
      nextErrors.github_url = '올바른 URL을 입력하세요.';
    }

    if (!isValidUrl(form.deployment_url)) {
      nextErrors.deployment_url = '올바른 URL을 입력하세요.';
    }

    return nextErrors;
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const nextErrors = validate();

    setErrors(nextErrors);
    setRequestError('');

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setSubmitting(true);

    try {
      await onSubmit(form);
    } catch (error) {
      setRequestError(
        error.code === '23505'
          ? '같은 학습 과정에 동일한 미션 번호가 존재합니다.'
          : `저장 실패: ${error.message || '알 수 없는 오류'}`
      );
    } finally {
      setSubmitting(false);
    }
  }

  const selectedCourse = courses.find(
    (course) => course.id === form.course_id
  );

  return (
    <div className="mission-form-layout">
      <form
        className="page-card mission-form"
        onSubmit={handleSubmit}
        noValidate
      >
        <fieldset disabled={submitting}>

          <Field
            name="course_id"
            label="학습 과정 *"
            error={errors.course_id}
          >
            <select {...getInputProps('course_id')} required>
              <option value="">학습 과정 선택</option>

              {courses.map((course) => (
                <option key={course.id} value={course.id}>
                  {course.name}
                </option>
              ))}
            </select>
          </Field>

          <Field
            name="stage"
            label="학습 단계 *"
            error={errors.stage}
          >
            <input
              type="number"
              min="1"
              {...getInputProps('stage')}
              required
            />
          </Field>

          <Field
            name="code"
            label="미션 번호 *"
            error={errors.code}
          >
            <input
              {...getInputProps('code')}
              placeholder="예: 2-1"
              required
            />
          </Field>

          <Field
            name="title"
            label="미션 제목 *"
            error={errors.title}
          >
            <input
              {...getInputProps('title')}
              placeholder="미션 제목 입력"
              required
            />
          </Field>

          <Field name="status" label="진행 상태">
            <select {...getInputProps('status')}>
              <option value="planned">예정</option>
              <option value="in_progress">진행 중</option>
              <option value="completed">완료</option>
            </select>
          </Field>

          <Field name="description" label="미션 설명">
            <textarea
              {...getInputProps('description')}
              rows="5"
              placeholder="학습 목표 및 구현 내용"
            />
          </Field>

          <Field name="due_date" label="목표 완료일">
            <input
              type="date"
              {...getInputProps('due_date')}
            />
          </Field>

          <Field
            name="github_url"
            label="GitHub URL"
            error={errors.github_url}
          >
            <input
              type="url"
              {...getInputProps('github_url')}
              placeholder="https://github.com/..."
            />
          </Field>

          <Field
            name="deployment_url"
            label="배포 URL"
            error={errors.deployment_url}
          >
            <input
              type="url"
              {...getInputProps('deployment_url')}
              placeholder="https://..."
            />
          </Field>

        </fieldset>

        {requestError && (
          <ErrorState message={requestError} />
        )}

        <div className="form-actions">
          <button
            className="primary-button"
            type="submit"
            disabled={submitting}
          >
            {submitting ? '저장 중...' : submitLabel}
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

      <aside className="page-card mission-preview">
        <h3>실시간 미리보기</h3>

        <div className="mission-card-heading">
          <span className="mission-code">
            {form.code || '번호 미정'}
          </span>

          <StatusBadge status={form.status} />
        </div>

        <h3>{form.title || '미션 제목'}</h3>

        <p>{selectedCourse?.name || '학습 과정 미선택'}</p>

        <p className="mission-description">
          {form.description || '아직 작성된 설명이 없습니다.'}
        </p>

        {form.due_date && (
          <p>목표 완료일: {form.due_date}</p>
        )}
      </aside>
    </div>
  );
}