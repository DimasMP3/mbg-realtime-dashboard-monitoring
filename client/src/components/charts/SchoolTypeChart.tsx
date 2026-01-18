import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import type { KPISummary } from '../../types';

interface SchoolTypeChartProps {
    summary: KPISummary;
    loading: boolean;
}

export function SchoolTypeChart({ summary, loading }: SchoolTypeChartProps) {
    // Using CSS variable styling for colors
    const data = [
        { name: 'Negeri', value: summary.totalPublicSchools, color: "hsl(var(--primary))" },
        { name: 'Swasta', value: summary.totalPrivateSchools, color: "hsl(221.2 83.2% 53.3%)" }, // Slightly different blue
    ];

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
                <h3 className="font-semibold leading-none tracking-tight">Sekolah Negeri vs Swasta</h3>
                <p className="text-sm text-muted-foreground mt-1">Proporsi jumlah satuan pendidikan</p>
            </div>
            <div className="p-6">
                <div className="h-[350px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie
                                data={data}
                                cx="50%"
                                cy="50%"
                                innerRadius={80}
                                outerRadius={120}
                                paddingAngle={2}
                                dataKey="value"
                                stroke="hsl(var(--card))"
                                strokeWidth={4}
                            >
                                {data.map((_, index) => (
                                    <Cell key={`cell-${index}`} fill={index === 0 ? "hsl(var(--primary))" : "hsl(var(--muted))"} />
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
                            <Legend
                                verticalAlign="bottom"
                                height={36}
                                iconType="circle"
                                formatter={(value) => <span className="text-sm font-medium text-foreground ml-1">{value}</span>}
                            />
                        </PieChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
}
