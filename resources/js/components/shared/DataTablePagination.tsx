import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from 'lucide-react';

interface PaginationMeta {
    current_page: number;
    last_page: number;
    per_page: number;
    from: number | null;
    to: number | null;
    total: number;
}

interface DataTablePaginationProps {
    meta: PaginationMeta;
    onPageChange: (page: number) => void;
    onPerPageChange: (perPage: number) => void;
    perPageOptions?: number[];
}

export function DataTablePagination({
    meta,
    onPageChange,
    onPerPageChange,
    perPageOptions = [10, 25, 50],
}: DataTablePaginationProps) {
    const { t } = useTranslation();

    return (
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-muted-foreground">
                {meta.from && meta.to
                    ? t('Showing {{from}} to {{to}} of {{total}} results', {
                          from: meta.from,
                          to: meta.to,
                          total: meta.total,
                      })
                    : t('No results')}
            </p>

            <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                    <span className="text-sm text-muted-foreground">{t('Per page')}</span>
                    <Select
                        value={String(meta.per_page)}
                        onValueChange={(value) => onPerPageChange(Number(value))}
                    >
                        <SelectTrigger size="sm">
                            <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                            {perPageOptions.map((option) => (
                                <SelectItem key={option} value={String(option)}>
                                    {option}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>

                <div className="flex items-center gap-1">
                    <Button
                        variant="outline"
                        size="icon-sm"
                        onClick={() => onPageChange(1)}
                        disabled={meta.current_page <= 1}
                        aria-label={t('First page')}
                    >
                        <ChevronsLeft />
                    </Button>
                    <Button
                        variant="outline"
                        size="icon-sm"
                        onClick={() => onPageChange(meta.current_page - 1)}
                        disabled={meta.current_page <= 1}
                        aria-label={t('Previous page')}
                    >
                        <ChevronLeft />
                    </Button>

                    <span className="px-2 text-sm text-muted-foreground">
                        {meta.current_page} / {meta.last_page}
                    </span>

                    <Button
                        variant="outline"
                        size="icon-sm"
                        onClick={() => onPageChange(meta.current_page + 1)}
                        disabled={meta.current_page >= meta.last_page}
                        aria-label={t('Next page')}
                    >
                        <ChevronRight />
                    </Button>
                    <Button
                        variant="outline"
                        size="icon-sm"
                        onClick={() => onPageChange(meta.last_page)}
                        disabled={meta.current_page >= meta.last_page}
                        aria-label={t('Last page')}
                    >
                        <ChevronsRight />
                    </Button>
                </div>
            </div>
        </div>
    );
}
