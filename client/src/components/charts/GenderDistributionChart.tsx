import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    Legend,
} from 'recharts';
import type { MBGDataItem } from '../../types';

interface GenderDistributionChartProps {
    data: MBGDataItem[];
    loading: boolean;
}

const formatNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(0)}K`;
    return num.toString();
};

export function GenderDistributionChart({ data, loading }: GenderDistributionChartProps) {
    const chartData = data
        .map((item) => ({
            jenjang: item.jenjang,
            'Laki-laki': item.jumlah_laki,
            Perempuan: item.jumlah_perempuan,
            total: item.jumlah_laki + item.jumlah_perempuan,
        }))
        .sort((a, b) => b.total - a.total);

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
                <h3 className="font-semibold leading-none tracking-tight">Distribusi Gender</h3>
                <p className="text-sm text-muted-foreground mt-1">Perbandingan siswa Laki-laki dan Perempuan</p>
            </div>
            <div className="p-6">
                <div className="h-[350px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={chartData} margin={{ left: 0, right: 0, top: 0, bottom: 0 }}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" opacity={0.4} />
                            <XAxis
                                dataKey="jenjang"
                                axisLine={false}
                                tickLine={false}
                                tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
                                dy={10}
                            />
                            <YAxis
                                tickFormatter={formatNumber}
                                axisLine={false}
                                tickLine={false}
                                tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
                            />
                            <Tooltip
                                cursor={{ fill: "hsl(var(--muted))", opacity: 0.1 }}
                                content={({ active, payload, label }) => {
                                    if (active && payload && payload.length) {
                                        return (
                                            <div className="rounded-lg border border-border bg-popover px-3 py-2 shadow-xl min-w-[150px]">
                                                <div className="mb-2 border-b border-border pb-1">
                                                    <span className="text-sm font-semibold text-popover-foreground">{label}</span>
                                                </div>
                                                {payload.map((entry, index) => (
                                                    <div key={index} className="flex items-center justify-between gap-4">
                                                        <div className="flex items-center gap-2">
                                                            <div
                                                                className="w-2 h-2 rounded-full"
                                                                style={{ backgroundColor: entry.color }}
                                                            />
                                                            <span className="text-sm text-popover-foreground">
                                                                {entry.name}
                                                            </span>
                                                        </div>
                                                        <span className="text-sm font-bold text-popover-foreground tabular-nums">
                                                            {new Intl.NumberFormat('id-ID').format(entry.value as number)}
                                                        </span>
                                                    </div>
                                                ))}
                                            </div>
                                        );
                                    }
                                    return null;
                                }}
                            />
                            <Legend
                                verticalAlign="top"
                                height={36}
                                iconType="circle"
                                formatter={(value) => <span className="text-sm font-medium text-foreground ml-1">{value}</span>}
                            />
                            <Bar
                                dataKey="Laki-laki"
                                stackId="gender"
                                fill="hsl(var(--primary))"
                                radius={[0, 0, 4, 4]} // Bottom radius for first stack? No, usually top for last.
                            />
                            <Bar
                                dataKey="Perempuan"
                                stackId="gender"
                                fill="#ec4899"
                                radius={[4, 4, 0, 0]}
                            />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
}
