import { useState } from "react";

import {
  Link,
  useParams,
  useNavigate,
  useLocation,
} from "react-router-dom";

import { useAuth } from "../context/authState";
import { useMissionDetail } from "../hooks/useLearningData";
import { deleteMission } from "../lib/missionApi";

import { StatusBadge } from "../components/MissionUi";

import {
  Loading,
  ErrorState,
  EmptyState,
} from "../components/AsyncStates";

// 안전한 외부 링크 표시
function ExternalLink({ label, url }) {
  if (!url) {
    return null;
  }

  let parsed;

  try {
    parsed = new URL(url);
  } catch {
    return null;
  }

  // HTTP 및 HTTPS 링크만 허용
  if (!["http:", "https:"].includes(parsed.protocol)) {
    return null;
  }

  return (
    <p>
      {label}:{" "}
      <a
        href={parsed.href}
        target="_blank"
        rel="noopener noreferrer"
      >
        {url}
      </a>
    </p>
  );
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
  const [mutationError, setMutationError] = useState("");

  const notice = location.state?.notice;

  // 미션 삭제
  async function handleDelete() {
    if (!user || deleting) {
      return;
    }

    setDeleting(true);
    setMutationError("");

    try {
      await deleteMission(user.id, id);

      navigate("/missions", {
        replace: true,
        state: {
          notice: "미션이 정상적으로 삭제되었습니다.",
        },
      });
    } catch (error) {
      setMutationError(
        error.message || "미션 삭제에 실패했습니다."
      );

      setDeleting(false);
    }
  }

  // 로딩 상태
  if (loading) {
    return <Loading />;
  }

  // 조회 오류
  if (error) {
    return (
      <ErrorState
        message={error.message || error}
        onRetry={retry}
      />
    );
  }

  // 존재하지 않는 미션
  if (!data?.mission) {
    return (
      <div className="page">
        <EmptyState message="존재하지 않는 미션입니다." />

        <Link
          to="/missions"
          className="secondary-button"
        >
          미션 목록
        </Link>
      </div>
    );
  }

  const { mission, course } = data;

  return (
    <div className="page">
      <h1>{mission.title}</h1>

      {/* 등록 및 수정 성공 메시지 */}
      {notice && (
        <div
          className="success-message"
          role="status"
        >
          {notice}
        </div>
      )}

      {/* 미션 상세 정보 */}
      <section className="page-card">
        <p>
          학습 과정: {course?.name || "미지정"}
        </p>

        <p>
          학습 단계: {mission.stage}
        </p>

        <p>
          미션 번호: {mission.code}
        </p>

        <p>
          진행 상태:{" "}
          <StatusBadge status={mission.status} />
        </p>

        <p>
          목표 완료일: {mission.due_date || "미정"}
        </p>

        {/* 미션 설명 */}
        <h2>미션 설명</h2>

        <p className="mission-description">
          {mission.description ||
            "등록된 설명이 없습니다."}
        </p>

        {/* 외부 링크 */}
        <ExternalLink
          label="GitHub"
          url={mission.github_url}
        />

        <ExternalLink
          label="배포 URL"
          url={mission.deployment_url}
        />

        {/* 삭제 오류 메시지 */}
        {mutationError && (
          <div className="error-message" role="alert">
            {mutationError}
          </div>
        )}

        {/* 수정, 삭제, 목록 버튼 */}
        <div className="form-actions">
          <Link
            to={`/missions/${mission.id}/edit`}
            className="primary-button"
          >
            수정
          </Link>

          <button
            type="button"
            className="danger-button"
            disabled={deleting}
            onClick={() => setConfirming(true)}
          >
            삭제
          </button>

          <Link
            to="/missions"
            className="secondary-button"
          >
            목록
          </Link>
        </div>

        {/* 삭제 확인 영역 */}
        {confirming && (
          <div className="delete-confirm">
            <h3>미션 삭제</h3>

            <p>
              {mission.title} 미션을 삭제하시겠습니까?
            </p>

            <p>
              삭제한 미션은 복구할 수 없습니다.
            </p>

            <div className="form-actions">
              <button
                type="button"
                className="danger-button"
                onClick={handleDelete}
                disabled={deleting}
              >
                {deleting ? "삭제 중..." : "삭제 확인"}
              </button>

              <button
                type="button"
                className="secondary-button"
                disabled={deleting}
                onClick={() => setConfirming(false)}
              >
                취소
              </button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}