import type { KPICardProps } from '../types';

export function KPICard({ label, value, unit, change, icon, loading }: KPICardProps) {
  if (loading) {
    return (
      <div className="kpi-card">
        <div className="skeleton" style={{ width: 40, height: 40, borderRadius: '50%' }} />
        <div className="skeleton" style={{ width: '60%', height: 16, marginTop: 12 }} />
        <div className="skeleton" style={{ width: '80%', height: 28, marginTop: 8 }} />
      </div>
    );
  }

  const isPositive = change >= 0;
  const formattedValue = new Intl.NumberFormat('ko-KR', {
    maximumFractionDigits: 1,
  }).format(value);

  return (
    <div className="kpi-card">
      <div className="kpi-icon">{icon}</div>
      <p className="kpi-label">{label}</p>
      <p className="kpi-value">
        {formattedValue}
        <span className="kpi-unit">{unit}</span>
      </p>
      <p className={`kpi-change ${isPositive ? 'positive' : 'negative'}`}>
        {isPositive ? '▲' : '▼'} {Math.abs(change)}%
      </p>

      <style>{`
        .kpi-card {
          background: #ffffff;
          border-radius: 12px;
          padding: 20px;
          box-shadow: 0 1px 3px rgba(0,0,0,0.08);
          transition: transform 0.2s, box-shadow 0.2s;
        }
        .kpi-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(0,0,0,0.12);
        }
        .kpi-icon {
          font-size: 28px;
          margin-bottom: 8px;
        }
        .kpi-label {
          font-size: 13px;
          color: #6b7280;
          margin-bottom: 4px;
        }
        .kpi-value {
          font-size: 28px;
          font-weight: 800;
          color: #1a1a2e;
        }
        .kpi-unit {
          font-size: 14px;
          font-weight: 400;
          color: #6b7280;
          margin-left: 4px;
        }
        .kpi-change {
          font-size: 13px;
          font-weight: 600;
          margin-top: 4px;
        }
        .kpi-change.positive { color: #16a34a; }
        .kpi-change.negative { color: #dc2626; }
      `}</style>
    </div>
  );
}
