/* ── API 응답 타입 정의 ── */

export interface WeatherData {
  city: string;
  temperature: number;
  humidity: number;
  windSpeed: number;
  condition: string;
  forecast: DailyForecast[];
}

export interface DailyForecast {
  date: string;
  high: number;
  low: number;
  condition: string;
}

export interface CurrencyRate {
  code: string;
  name: string;
  rate: number;
  change: number;
}

export interface CurrencyData {
  base: string;
  date: string;
  rates: CurrencyRate[];
}

export interface Post {
  id: number;
  userId: number;
  title: string;
  body: string;
}

/* ── 컴포넌트 Props ── */

export interface KPICardProps {
  label: string;
  value: number;
  unit: string;
  change: number;
  icon: string;
  loading?: boolean;
}

export interface ColumnDef {
  key: string;
  label: string;
  sortable?: boolean;
}

export interface DataTableProps<T> {
  columns: ColumnDef[];
  data: T[];
  loading?: boolean;
}
