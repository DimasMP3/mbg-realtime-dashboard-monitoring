import { useState, useEffect, useMemo } from 'react';
import { fetchDashboardData } from '../api/client';
import type { MBGDataItem, DashboardResponse, KPISummary } from '../types';

export function useDashboardData(selectedYear: number) {
    const [data, setData] = useState<MBGDataItem[]>([]);
    const [lastUpdate, setLastUpdate] = useState<string>('');
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        async function loadData() {
            setLoading(true);
            setError(null);

            const response: DashboardResponse = await fetchDashboardData();

            if (response.success) {
                setData(response.data);
                setLastUpdate(response.lastUpdate);
            } else {
                setError(response.error || 'Failed to load data');
            }

            setLoading(false);
        }

        loadData();
    }, []);

    // Filter data by selected year
    const filteredData = useMemo(() => {
        return data.filter((item) => item.tahun === selectedYear);
    }, [data, selectedYear]);

    // Calculate KPI summary
    const kpiSummary: KPISummary = useMemo(() => {
        return filteredData.reduce(
            (acc, item) => ({
                totalBeneficiaries: acc.totalBeneficiaries + item.jumlah_penerima_manfaat,
                totalSchools: acc.totalSchools + item.jumlah_satuan_pendidikan,
                totalHealthRisks:
                    acc.totalHealthRisks +
                    item.jumlah_alergi +
                    item.jumlah_fobia +
                    item.jumlah_intoleransi,
                totalSpecialNeeds: acc.totalSpecialNeeds + item.jumlah_kondisi_khusus,
                totalMale: acc.totalMale + item.jumlah_laki,
                totalFemale: acc.totalFemale + item.jumlah_perempuan,
                totalPublicSchools: acc.totalPublicSchools + item.jumlah_satpen_negeri,
                totalPrivateSchools: acc.totalPrivateSchools + item.jumlah_satpen_swasta,
            }),
            {
                totalBeneficiaries: 0,
                totalSchools: 0,
                totalHealthRisks: 0,
                totalSpecialNeeds: 0,
                totalMale: 0,
                totalFemale: 0,
                totalPublicSchools: 0,
                totalPrivateSchools: 0,
            }
        );
    }, [filteredData]);

    // Get available years
    const availableYears = useMemo(() => {
        const years = [...new Set(data.map((item) => item.tahun))];
        return years.sort((a, b) => b - a);
    }, [data]);

    return {
        data: filteredData,
        allData: data,
        kpiSummary,
        lastUpdate,
        loading,
        error,
        availableYears,
    };
}
