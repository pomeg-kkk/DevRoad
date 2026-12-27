import { Link } from 'react-router-dom';
import { getMissionStats } from '../lib/seedData';

const statusLabels = {
  completed: '완료',
  in_progress: '진행 중',
  planned: '예정',
};

export function StatCard({ label, value, color, icon: Icon }) {
  return (
    <div className="stat-card">
      <div className="stat-heading">
        <span>{label}</span>
        {Icon && <Icon size={23} color={color} />}
      </div>

      <strong style={{ color }}>{value}</strong>
    </div>
  );
}

export function StatusBadge({ status }) {
  return (
    <span className={`status-badge status-${status}`}>
      {statusLabels[status]}
    </span>
  );
}

export function ProgressBar({ value, label }) {
  return (
    <div className="progress-section">
      <div className="progress-heading">
        <span>{label}</span>
        <strong>{value}%</strong>
      </div>

      <div
        className="progress-track"
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={value}
      >
        <div
          className="progress-fill"
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}

export function CourseProgress({ course, missions }) {
  const stats = getMissionStats(missions);

  return (
    <div className="course-card">
      <h3>{course.name}</h3>

      <p>
        {stats.completed} / {stats.total}개 미션 완료
      </p>

      <ProgressBar
        value={stats.progress}
        label="학습 진행률"
      />
    </div>
  );
}

export function MissionCard({ mission }) {
  return (
    <Link
      className="mission-card"
      to={`/missions/${mission.id}`}
    >
      <div className="mission-card-heading">
        <span className="mission-code">{mission.code}</span>
        <StatusBadge status={mission.status} />
      </div>

      <h3>{mission.title}</h3>
    </Link>
  );
}