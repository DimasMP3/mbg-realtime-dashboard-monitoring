import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import type { MBGDataItem } from '../../types';

interface HealthAnalysisChartProps {
    data: MBGDataItem[];
    loading: boolean;
}

export function HealthAnalysisChart({ data, loading }: HealthAnalysisChartProps) {
    const totalAlergi = data.reduce((sum, item) => sum + item.jumlah_alergi, 0);
    const totalFobia = data.reduce((sum, item) => sum + item.jumlah_fobia, 0);
    const totalIntoleransi = data.reduce((sum, item) => sum + item.jumlah_intoleransi, 0);

    const chartData = [
        { name: 'Alergi', value: totalAlergi, color: "bg-rose-500" },
        { name: 'Fobia', value: totalFobia, color: "bg-amber-500" },
        { name: 'Intoleransi', value: totalIntoleransi, color: "bg-violet-500" },
    ];

    const total = totalAlergi + totalFobia + totalIntoleransi;
    const colors = ["#ef4444", "#f59e0b", "#8b5cf6"]; // Explicit colors for health risks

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
                <h3 className="font-semibold leading-none tracking-tight">Analisis Risiko Kesehatan</h3>
                <p className="text-sm text-muted-foreground mt-1">Komposisi kondisi kesehatan khusus siswa</p>
            </div>
            <div className="p-6">
                <div className="flex flex-col md:flex-row items-center justify-center gap-8">
                    <div className="h-[300px] w-full md:w-1/2">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={chartData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={100}
                                    paddingAngle={4}
                                    dataKey="value"
                                    stroke="hsl(var(--card))"
                                    strokeWidth={4}
                                >
                                    {chartData.map((_, index) => (
                                        <Cell key={`cell-${index}`} fill={colors[index]} />
                                    ))}
                                </Pie>
                                <Tooltip
                                    content={({ active, payload }) => {
                                        if (active && payload && payload.length) {
                                            return (
                                                <div className="rounded-lg border border-border bg-popover px-3 py-2 shadow-xl">
                                                    <div className="flex items-center gap-2">
                                                        <div
                                                            className="w-2 h-2 rounded-full"
                                                            style={{ backgroundColor: payload[0].payload.fill }}
                                                        />
                                                        <span className="text-sm text-popover-foreground">
                                                            {payload[0].name}
                                                        </span>
                                                        <span className="text-sm font-bold text-popover-foreground tabular-nums ml-2">
                                                            {new Intl.NumberFormat('id-ID').format(payload[0].value as number)}
                                                        </span>
                                                    </div>
                                                </div>
                                            );
                                        }
                                        return null;
                                    }}
                                />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>

                    <div className="w-full md:w-1/2 space-y-4">
                        {chartData.map((item, index) => (
                            <div key={item.name} className="flex items-center justify-between p-3 rounded-lg border border-border bg-muted/50">
                                <div className="flex items-center gap-3">
                                    <div className={`w-3 h-3 rounded-full ${item.color.replace('bg-', 'bg-')}`} style={{ backgroundColor: colors[index] }} />
                                    <span className="text-sm font-medium">{item.name}</span>
                                </div>
                                <div className="text-right">
                                    <div className="text-lg font-bold tabular-nums">
                                        {new Intl.NumberFormat('id-ID').format(item.value)}
                                    </div>
                                    <div className="text-xs text-muted-foreground">
                                        {((item.value / total) * 100).toFixed(1)}%
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
