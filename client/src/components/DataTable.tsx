import { ArrowUpDown, FileText } from 'lucide-react';
import { useState, useMemo } from 'react';
import type { MBGDataItem } from '../types';
import { cn } from '../lib/utils';

interface DataTableProps {
    data: MBGDataItem[];
    loading: boolean;
}

type SortKey = keyof MBGDataItem;
type SortDirection = 'asc' | 'desc';

export function DataTable({ data, loading }: DataTableProps) {
    const [sortKey, setSortKey] = useState<SortKey>('jenjang');
    const [sortDirection, setSortDirection] = useState<SortDirection>('asc');

    const formatNumber = (num: number) => {
        return new Intl.NumberFormat('id-ID').format(num);
    };

    const handleSort = (key: SortKey) => {
        if (sortKey === key) {
            setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
        } else {
            setSortKey(key);
            setSortDirection('asc');
        }
    };

    const sortedData = useMemo(() => {
        return [...data].sort((a, b) => {
            const aVal = a[sortKey];
            const bVal = b[sortKey];

            if (typeof aVal === 'string' && typeof bVal === 'string') {
                return sortDirection === 'asc'
                    ? aVal.localeCompare(bVal)
                    : bVal.localeCompare(aVal);
            }

            if (typeof aVal === 'number' && typeof bVal === 'number') {
                return sortDirection === 'asc' ? aVal - bVal : bVal - aVal;
            }

            return 0;
        });
    }, [data, sortKey, sortDirection]);

    const columns: { key: SortKey; label: string; align?: 'left' | 'right' }[] = [
        { key: 'jenjang', label: 'Jenjang', align: 'left' },
        { key: 'jumlah_satuan_pendidikan', label: 'Sekolah', align: 'right' },
        { key: 'jumlah_penerima_manfaat', label: 'Penerima', align: 'right' },
        { key: 'jumlah_laki', label: 'L', align: 'right' },
        { key: 'jumlah_perempuan', label: 'P', align: 'right' },
        { key: 'jumlah_alergi', label: 'Alergi', align: 'right' },
        { key: 'jumlah_fobia', label: 'Fobia', align: 'right' },
        { key: 'jumlah_intoleransi', label: 'Intoleransi', align: 'right' },
        { key: 'jumlah_kondisi_khusus', label: 'Kondisi Khusus', align: 'right' },
        { key: 'jumlah_satpen_negeri', label: 'Negeri', align: 'right' },
        { key: 'jumlah_satpen_swasta', label: 'Swasta', align: 'right' },
    ];

    if (loading) {
        return (
            <div className="rounded-xl border border-border bg-card p-8 text-center">
                <div className="text-muted-foreground animate-pulse">Loading table data...</div>
            </div>
        );
    }

    return (
        <div className="rounded-xl border border-border bg-card text-card-foreground shadow-sm overflow-hidden">
            <div className="p-6 border-b border-border flex items-center gap-2">
                <div className="p-2 rounded-lg bg-primary/10">
                    <FileText className="w-4 h-4 text-primary" />
                </div>
                <div>
                    <h3 className="font-semibold leading-none tracking-tight">Detail Data</h3>
                    <p className="text-sm text-muted-foreground mt-1">Data lengkap per jenjang pendidikan</p>
                </div>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                    <thead className="bg-muted text-muted-foreground uppercase text-xs">
                        <tr>
                            {columns.map((col) => (
                                <th
                                    key={col.key}
                                    className={cn(
                                        "px-6 py-3 font-medium cursor-pointer hover:bg-muted/80 transition-colors whitespace-nowrap",
                                        col.align === 'right' ? 'text-right' : 'text-left'
                                    )}
                                    onClick={() => handleSort(col.key)}
                                >
                                    <div className={cn("flex items-center gap-1", col.align === 'right' ? 'justify-end' : '')}>
                                        <span>{col.label}</span>
                                        <ArrowUpDown className={cn("w-3 h-3", sortKey === col.key ? "text-primary opacity-100" : "opacity-30")} />
                                    </div>
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                        {sortedData.map((item) => (
                            <tr
                                key={`${item.jenjang}-${item.tahun}`}
                                className="hover:bg-muted/50 transition-colors"
                            >
                                <td className="px-6 py-4 font-medium text-foreground">{item.jenjang}</td>
                                <td className="px-6 py-4 text-right tabular-nums text-muted-foreground">
                                    {formatNumber(item.jumlah_satuan_pendidikan)}
                                </td>
                                <td className="px-6 py-4 text-right tabular-nums font-semibold text-primary">
                                    {formatNumber(item.jumlah_penerima_manfaat)}
                                </td>
                                <td className="px-6 py-4 text-right tabular-nums text-muted-foreground">
                                    {formatNumber(item.jumlah_laki)}
                                </td>
                                <td className="px-6 py-4 text-right tabular-nums text-muted-foreground">
                                    {formatNumber(item.jumlah_perempuan)}
                                </td>
                                <td className="px-6 py-4 text-right tabular-nums text-rose-500">
                                    {formatNumber(item.jumlah_alergi)}
                                </td>
                                <td className="px-6 py-4 text-right tabular-nums text-amber-500">
                                    {formatNumber(item.jumlah_fobia)}
                                </td>
                                <td className="px-6 py-4 text-right tabular-nums text-violet-500">
                                    {formatNumber(item.jumlah_intoleransi)}
                                </td>
                                <td className="px-6 py-4 text-right tabular-nums text-muted-foreground">
                                    {formatNumber(item.jumlah_kondisi_khusus)}
                                </td>
                                <td className="px-6 py-4 text-right tabular-nums text-muted-foreground">
                                    {formatNumber(item.jumlah_satpen_negeri)}
                                </td>
                                <td className="px-6 py-4 text-right tabular-nums text-muted-foreground">
                                    {formatNumber(item.jumlah_satpen_swasta)}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
