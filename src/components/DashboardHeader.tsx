import { useState } from 'react';

interface DashboardHeaderProps {
  onRefresh: () => void;
}

export function DashboardHeader({ onRefresh }: DashboardHeaderProps) {
  const [spinning, setSpinning] = useState(false);

  const handleRefresh = () => {
    setSpinning(true);
    onRefresh();
    setTimeout(() => setSpinning(false), 1000);
  };

  const now = new Date();
  const timeString = now.toLocaleString('ko-KR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <header className="dashboard-header">
      <div className="header-left">
        <h1 className="header-title">API 대시보드</h1>
        <p className="header-subtitle">실시간 데이터 모니터링</p>
      </div>
      <div className="header-right">
        <span className="last-updated">마지막 업데이트: {timeString}</span>
        <button
          className={`refresh-btn ${spinning ? 'spinning' : ''}`}
          onClick={handleRefresh}
          title="데이터 새로고침"
        >
          &#x21bb;
        </button>
      </div>

      <style>{`
        .dashboard-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 24px;
          flex-wrap: wrap;
          gap: 12px;
        }
        .header-title {
          font-size: 28px;
          font-weight: 800;
          color: #1a1a2e;
        }
        .header-subtitle {
          font-size: 14px;
          color: #6b7280;
          margin-top: 2px;
        }
        .header-right {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .last-updated {
          font-size: 13px;
          color: #9ca3af;
        }
        .refresh-btn {
          width: 36px;
          height: 36px;
          border: 2px solid #e5e7eb;
          border-radius: 8px;
          background: #ffffff;
          font-size: 18px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s;
          color: #374151;
        }
        .refresh-btn:hover {
          border-color: #0046C8;
          color: #0046C8;
        }
        .refresh-btn.spinning {
          animation: spin 0.8s linear infinite;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @media (max-width: 768px) {
          .header-title { font-size: 22px; }
          .last-updated { display: none; }
        }
      `}</style>
    </header>
  );
}
