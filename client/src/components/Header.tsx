import { Calendar, RefreshCw, BarChart3, ChevronDown, Clock } from 'lucide-react';
import { useState, useEffect } from 'react';
import { cn } from '../lib/utils';

interface HeaderProps {
    lastUpdate: string;
    selectedYear: number;
    availableYears: number[];
    onYearChange: (year: number) => void;
    onRefresh: () => void;
    loading: boolean;
}

export function Header({
    lastUpdate,
    selectedYear,
    availableYears,
    onYearChange,
    onRefresh,
    loading,
}: HeaderProps) {
    const formatDate = (dateStr: string) => {
        if (!dateStr) return '-';
        try {
            const date = new Date(dateStr.replace(' ', 'T'));
            return date.toLocaleDateString('id-ID', {
                day: 'numeric',
                month: 'long',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
            });
        } catch {
            return dateStr;
        }
    };

    const [time, setTime] = useState(new Date());

    useEffect(() => {
        const timer = setInterval(() => {
            setTime(new Date());
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    const formatTimeA = (date: Date) => {
        return date.toLocaleTimeString('id-ID', {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            timeZoneName: 'short',
            hour12: false,
        });
    };

    return (
        <header className="mb-8 space-y-4">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                {/* Title Section */}
                <div className="flex items-center gap-4">
                    <div className="p-3 rounded-lg bg-primary/10 border border-primary/20">
                        <BarChart3 className="w-8 h-8 text-primary" />
                    </div>
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight text-foreground">
                            Dashboard Monitoring MBG
                        </h1>
                        <p className="text-muted-foreground mt-1 flex items-center gap-2">
                            <Clock className="w-4 h-4" />
                            <span>{formatTimeA(time)}</span>
                        </p>
                    </div>
                </div>

                {/* Controls Section */}
                <div className="flex items-center gap-3">
                    <div className="hidden md:flex items-center gap-2 px-3 py-2 rounded-md bg-muted border border-border text-sm text-muted-foreground min-w-[200px]">
                        <Calendar className="w-4 h-4" />
                        <span className="truncate">Updated: {formatDate(lastUpdate)}</span>
                    </div>

                    <div className="relative">
                        <select
                            value={selectedYear}
                            onChange={(e) => onYearChange(Number(e.target.value))}
                            className="appearance-none h-10 w-[140px] rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            {availableYears.map((year) => (
                                <option key={year} value={year}>
                                    Tahun {year}
                                </option>
                            ))}
                        </select>
                        <ChevronDown className="absolute right-3 top-3 h-4 w-4 opacity-50 pointer-events-none" />
                    </div>

                    <button
                        onClick={onRefresh}
                        disabled={loading}
                        className="h-10 w-10 inline-flex items-center justify-center rounded-md border border-input bg-background hover:bg-accent hover:text-accent-foreground disabled:opacity-50 transition-colors"
                    >
                        <RefreshCw className={cn("w-4 h-4", loading && "animate-spin")} />
                    </button>
                </div>
            </div>

            {/* Mobile Update Text */}
            <div className="md:hidden flex items-center gap-2 text-xs text-muted-foreground">
                <Calendar className="w-3 h-3" />
                <span>Updated: {formatDate(lastUpdate)}</span>
            </div>
        </header>
    );
}
