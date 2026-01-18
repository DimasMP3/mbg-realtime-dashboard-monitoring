import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
} from 'recharts';
import type { MBGDataItem } from '../../types';

interface BeneficiariesChartProps {
    data: MBGDataItem[];
    loading: boolean;
}

const formatNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(0)}K`;
    return num.toString();
};

export function BeneficiariesChart({ data, loading }: BeneficiariesChartProps) {
    const chartData = data
        .map((item) => ({
            jenjang: item.jenjang,
            penerima: item.jumlah_penerima_manfaat,
            fill: "hsl(var(--primary))", // Single color for cleanliness
        }))
        .sort((a, b) => b.penerima - a.penerima);

    if (loading) {
        return (
            <div className="rounded-xl border border-border bg-card p-6 h-[400px] flex items-center justify-center">
                <div className="text-muted-foreground animate-pulse">Loading data...</div>
            </div>
        );
    }

    return (
        <div className="rounded-xl border border-border bg-card text-card-foreground shadow-sm">
            <div className="p-6 border-b border-border">
                <h3 className="font-semibold leading-none tracking-tight">Penerima Manfaat per Jenjang</h3>
                <p className="text-sm text-muted-foreground mt-1">Distribusi total siswa penerima berdasarkan jenjang pendidikan</p>
            </div>
            <div className="p-6">
                <div className="h-[350px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={chartData} layout="vertical" margin={{ left: 0, right: 30, top: 0, bottom: 0 }}>
                            <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="hsl(var(--border))" opacity={0.4} />
                            <XAxis
                                type="number"
                                tickFormatter={formatNumber}
                                axisLine={false}
                                tickLine={false}
                                tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
                                dx={-4}
                            />
                            <YAxis
                                type="category"
                                dataKey="jenjang"
                                width={50}
                                axisLine={false}
                                tickLine={false}
                                tick={{ fill: "hsl(var(--foreground))", fontSize: 12, fontWeight: 500 }}
                            />
                            <Tooltip
                                cursor={{ fill: "hsl(var(--muted))", opacity: 0.1 }}
                                content={({ active, payload }) => {
                                    if (active && payload && payload.length) {
                                        return (
                                            <div className="rounded-lg border border-border bg-popover px-3 py-2 shadow-xl">
                                                <div className="grid grid-cols-2 gap-2">
                                                    <span className="text-sm font-medium text-popover-foreground">
                                                        {payload[0].payload.jenjang}
                                                    </span>
                                                    <span className="text-sm font-bold text-popover-foreground tabular-nums text-right">
                                                        {new Intl.NumberFormat('id-ID').format(payload[0].value as number)}
                                                    </span>
                                                </div>
                                            </div>
                                        );
                                    }
                                    return null;
                                }}
                            />
                            <Bar
                                dataKey="penerima"
                                radius={[0, 4, 4, 0]}
                                barSize={32}
                            />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
}
