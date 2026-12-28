import { useWeatherData } from './hooks/useWeatherData';
import { useCurrencyData } from './hooks/useCurrencyData';
import { usePostsData } from './hooks/usePostsData';
import { DashboardHeader } from './components/DashboardHeader';
import { KPICard } from './components/KPICard';
import { LineChart } from './components/LineChart';
import { BarChart } from './components/BarChart';
import { DataTable } from './components/DataTable';
import type { ColumnDef, Post } from './types';
import './App.css';

const postColumns: ColumnDef[] = [
  { key: 'id', label: 'ID', sortable: true },
  { key: 'title', label: '제목', sortable: true },
  { key: 'userId', label: '작성자 ID', sortable: true },
];

export default function App() {
  const { data: weather, loading: wLoading, refetch: refetchWeather } = useWeatherData();
  const { data: currency, loading: cLoading, refetch: refetchCurrency } = useCurrencyData();
  const { data: posts, loading: pLoading, refetch: refetchPosts } = usePostsData();

  const handleRefresh = () => {
    refetchWeather();
    refetchCurrency();
    refetchPosts();
  };

  return (
    <div className="dashboard">
      <DashboardHeader onRefresh={handleRefresh} />

      {/* KPI 카드 영역 */}
      <section className="kpi-grid">
        <KPICard
          label="현재 기온"
          value={weather?.temperature ?? 0}
          unit="°C"
          change={2.5}
          icon="🌡️"
          loading={wLoading}
        />
        <KPICard
          label="USD 환율"
          value={currency?.rates.find(r => r.code === 'USD')?.rate ?? 0}
          unit="원"
          change={-0.8}
          icon="💱"
          loading={cLoading}
        />
        <KPICard
          label="총 게시글"
          value={posts?.length ?? 0}
          unit="건"
          change={12}
          icon="📝"
          loading={pLoading}
        />
        <KPICard
          label="평균 습도"
          value={weather?.humidity ?? 0}
          unit="%"
          change={-3.2}
          icon="💧"
          loading={wLoading}
        />
      </section>

      {/* 차트 영역 */}
      <section className="chart-grid">
        <div className="chart-card">
          <h3 className="chart-title">7일간 기온 변화</h3>
          <div className="chart-wrapper">
            <LineChart
              labels={weather?.forecast.map(f => f.date) ?? []}
              highData={weather?.forecast.map(f => f.high) ?? []}
              lowData={weather?.forecast.map(f => f.low) ?? []}
              loading={wLoading}
            />
          </div>
        </div>
        <div className="chart-card">
          <h3 className="chart-title">주요 통화 환율</h3>
          <div className="chart-wrapper">
            <BarChart
              labels={currency?.rates.map(r => r.code) ?? []}
              data={currency?.rates.map(r => r.rate) ?? []}
              loading={cLoading}
            />
          </div>
        </div>
      </section>

      {/* 데이터 테이블 영역 */}
      <section className="table-section">
        <h3 className="section-title">게시글 목록</h3>
        <DataTable<Post>
          columns={postColumns}
          data={posts ?? []}
          loading={pLoading}
        />
      </section>
    </div>
  );
}
