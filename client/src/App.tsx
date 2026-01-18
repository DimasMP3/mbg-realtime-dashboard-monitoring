import { useState, useCallback } from 'react';
import { useDashboardData } from './hooks/useDashboardData';
import { Header } from './components/Header';
import { KPICards } from './components/KPICards';
import { BeneficiariesChart } from './components/charts/BeneficiariesChart';
import { SchoolTypeChart } from './components/charts/SchoolTypeChart';
import { HealthAnalysisChart } from './components/charts/HealthAnalysisChart';
import { GenderDistributionChart } from './components/charts/GenderDistributionChart';
import { DataTable } from './components/DataTable';
import { AlertCircle, Loader2 } from 'lucide-react';

function App() {
  const [selectedYear, setSelectedYear] = useState<number>(2026);

  const {
    data,
    kpiSummary,
    lastUpdate,
    loading,
    error,
    availableYears,
  } = useDashboardData(selectedYear);

  const handleRefresh = useCallback(() => {
    window.location.reload();
  }, []);

  // Error State
  if (error && !loading) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-background">
        <div className="max-w-md w-full rounded-xl border border-destructive/20 bg-destructive/10 p-8 text-center">
          <div className="w-12 h-12 rounded-full bg-destructive/20 flex items-center justify-center mx-auto mb-4">
            <AlertCircle className="w-6 h-6 text-destructive" />
          </div>
          <h2 className="text-xl font-bold text-foreground mb-2">Gagal Memuat Data</h2>
          <p className="text-muted-foreground mb-6">{error}</p>
          <button
            onClick={handleRefresh}
            className="px-6 py-2 bg-primary hover:bg-primary/90 text-primary-foreground font-medium rounded-lg transition-colors"
          >
            Coba Lagi
          </button>
        </div>
      </div>
    );
  }

  // Initial Loading State
  if (loading && data.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-background gap-4">
        <Loader2 className="w-10 h-10 text-primary animate-spin" />
        <p className="text-muted-foreground font-medium">Memuat data dashboard...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto p-4 lg:p-8">
        <Header
          lastUpdate={lastUpdate}
          selectedYear={selectedYear}
          availableYears={availableYears.length > 0 ? availableYears : [2026, 2025]}
          onYearChange={setSelectedYear}
          onRefresh={handleRefresh}
          loading={loading}
        />

        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <KPICards summary={kpiSummary} loading={loading} />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <BeneficiariesChart data={data} loading={loading} />
            <SchoolTypeChart summary={kpiSummary} loading={loading} />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <HealthAnalysisChart data={data} loading={loading} />
            <GenderDistributionChart data={data} loading={loading} />
          </div>

          <DataTable data={data} loading={loading} />

          <footer className="pt-8 border-t border-border text-center">
            <p className="text-sm text-muted-foreground">
              Data source:{' '}
              <a
                href="https://mbg.pdm.kemendikdasmen.go.id"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline font-medium"
              >
                mbg.pdm.kemendikdasmen.go.id
              </a>
            </p>
            <p className="text-xs text-muted-foreground mt-2">
              © {new Date().getFullYear()} MBG Monitoring Dashboard
            </p>
          </footer>
        </div>
      </div>
    </div>
  );
}

export default App;
