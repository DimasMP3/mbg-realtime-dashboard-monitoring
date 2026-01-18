import { Users, School, Activity, Heart } from 'lucide-react';
import type { KPISummary } from '../types';
import { cn } from '../lib/utils';

interface KPICardsProps {
    summary: KPISummary;
    loading: boolean;
}

interface KPICardProps {
    title: string;
    value: number;
    icon: React.ReactNode;
    loading: boolean;
    description: string;
    className?: string;
    accentColor?: string;
}

function KPICard({ title, value, icon, loading, description, className, accentColor }: KPICardProps) {
    return (
        <div className={cn("rounded-xl border border-border bg-card text-card-foreground shadow-sm", className)}>
            <div className="p-6">
                <div className="flex items-center justify-between space-y-0 pb-2">
                    <p className="text-sm font-medium leading-none text-muted-foreground">
                        {title}
                    </p>
                    <div className={cn("p-2 rounded-full bg-muted", accentColor)}>
                        {icon}
                    </div>
                </div>
                <div className="mt-2">
                    {loading ? (
                        <div className="h-9 w-32 bg-muted animate-pulse rounded" />
                    ) : (
                        <div className="text-3xl font-bold tabular-nums">
                            {new Intl.NumberFormat('id-ID').format(value)}
                        </div>
                    )}
                    <p className="text-xs text-muted-foreground mt-1">
                        {description}
                    </p>
                </div>
            </div>
        </div>
    );
}

export function KPICards({ summary, loading }: KPICardsProps) {
    return (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
            <KPICard
                title="Penerima Manfaat"
                value={summary.totalBeneficiaries}
                icon={<Users className="w-4 h-4 text-blue-500" />}
                accentColor="bg-blue-500/10"
                loading={loading}
                description="Total siswa penerima program"
            />
            <KPICard
                title="Satuan Pendidikan"
                value={summary.totalSchools}
                icon={<School className="w-4 h-4 text-emerald-500" />}
                accentColor="bg-emerald-500/10"
                loading={loading}
                description="Sekolah terdaftar"
            />
            <KPICard
                title="Risiko Kesehatan"
                value={summary.totalHealthRisks}
                icon={<Activity className="w-4 h-4 text-rose-500" />}
                accentColor="bg-rose-500/10"
                loading={loading}
                description="Alergi, Fobia, Intoleransi"
                className={summary.totalHealthRisks > 0 ? "border-rose-500/20" : ""}
            />
            <KPICard
                title="Kondisi Khusus"
                value={summary.totalSpecialNeeds}
                icon={<Heart className="w-4 h-4 text-violet-500" />}
                accentColor="bg-violet-500/10"
                loading={loading}
                description="Siswa berkebutuhan khusus"
            />
        </div>
    );
}
