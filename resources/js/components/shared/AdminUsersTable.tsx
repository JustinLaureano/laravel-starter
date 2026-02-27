import { useTranslation } from 'react-i18next';
import { Link, router } from '@inertiajs/react';
import { type ColumnDef, type SortingState } from '@tanstack/react-table';
import axios from 'axios';
import { X } from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { DataTable } from '@/components/shared/DataTable';
import { DataTablePagination } from '@/components/shared/DataTablePagination';
import { Input } from '@/components/ui/input';

export interface AdminUser {
    id: number;
    name: string;
    email: string;
    created_at: string;
    roles: string[];
}

export interface PaginatedUsers {
    data: AdminUser[];
    current_page: number;
    last_page: number;
    per_page: number;
    from: number | null;
    to: number | null;
    total: number;
}

export interface AdminUsersFilters {
    search: string;
    sort: string;
    direction: string;
    per_page: number;
}

interface AdminUsersTableProps {
    users: PaginatedUsers;
    filters: AdminUsersFilters;
    baseUrl: string;
}

function useDebounce(callback: (value: string) => void, delayMs: number) {
    const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    return useCallback(
        (value: string) => {
            if (timeoutRef.current) {
                clearTimeout(timeoutRef.current);
            }

            timeoutRef.current = setTimeout(() => {
                callback(value);
            }, delayMs);
        },
        [callback, delayMs],
    );
}

function buildQueryParams(filters: AdminUsersFilters, overrides: Partial<AdminUsersFilters> = {}): Record<string, string | number> {
    const merged = { ...filters, ...overrides };
    const params: Record<string, string | number> = {};

    if (merged.search) {
        params.search = merged.search;
    }
    if (merged.sort && merged.sort !== 'created_at') {
        params.sort = merged.sort;
    }
    if (merged.direction && merged.direction !== 'desc') {
        params.direction = merged.direction;
    }
    if (merged.per_page && merged.per_page !== 10) {
        params.per_page = merged.per_page;
    }

    return params;
}

export function AdminUsersTable({ users: initialUsers, filters: initialFilters, baseUrl }: AdminUsersTableProps) {
    const { t } = useTranslation();

    const [search, setSearch] = useState(initialFilters.search);
    const [localUsers, setLocalUsers] = useState(initialUsers);
    const [localFilters, setLocalFilters] = useState(initialFilters);

    useEffect(() => {
        setLocalUsers(initialUsers);
        setLocalFilters(initialFilters);
        setSearch(initialFilters.search);
    }, [initialUsers, initialFilters]);

    const navigateWithFilters = useCallback(
        (overrides: Partial<AdminUsersFilters>) => {
            router.get(baseUrl, buildQueryParams({ ...localFilters, search }, overrides), {
                preserveState: true,
                preserveScroll: true,
            });
        },
        [baseUrl, localFilters, search],
    );

    const debouncedSearch = useDebounce(
        (value: string) => {
            axios
                .get(baseUrl, {
                    params: buildQueryParams(localFilters, { search: value }),
                })
                .then((response) => {
                    setLocalUsers({
                        data: response.data.data,
                        current_page: response.data.meta.current_page,
                        last_page: response.data.meta.last_page,
                        per_page: response.data.meta.per_page,
                        from: response.data.meta.from,
                        to: response.data.meta.to,
                        total: response.data.meta.total,
                    });
                    setLocalFilters(response.data.filters);
                });
        },
        300,
    );

    function handleSearchChange(value: string) {
        setSearch(value);
        debouncedSearch(value);
    }

    function handleSortingChange(sorting: SortingState) {
        if (sorting.length > 0) {
            navigateWithFilters({
                sort: sorting[0].id,
                direction: sorting[0].desc ? 'desc' : 'asc',
            });
        } else {
            navigateWithFilters({ sort: 'created_at', direction: 'desc' });
        }
    }

    function handlePageChange(page: number) {
        router.get(
            baseUrl,
            { ...buildQueryParams({ ...localFilters, search }), page },
            { preserveState: true, preserveScroll: true },
        );
    }

    function handlePerPageChange(perPage: number) {
        navigateWithFilters({ per_page: perPage });
    }

    const sorting: SortingState = useMemo(
        () => [{ id: localFilters.sort, desc: localFilters.direction === 'desc' }],
        [localFilters.sort, localFilters.direction],
    );

    const columns: ColumnDef<AdminUser>[] = useMemo(
        () => [
            {
                accessorKey: 'name',
                header: () => t('Name'),
                cell: ({ row }) => (
                    <Link
                        href={`/admin/users/${row.original.id}`}
                        className="font-medium text-primary hover:underline"
                    >
                        {row.original.name}
                    </Link>
                ),
                enableSorting: true,
            },
            {
                accessorKey: 'email',
                header: () => t('Email'),
                cell: ({ row }) => (
                    <span className="text-muted-foreground">{row.original.email}</span>
                ),
                enableSorting: true,
            },
            {
                accessorKey: 'created_at',
                header: () => t('Created'),
                cell: ({ row }) => (
                    <span className="text-muted-foreground">
                        {new Date(row.original.created_at).toLocaleDateString()}
                    </span>
                ),
                enableSorting: true,
            },
        ],
        [t],
    );

    return (
        <DataTable
            columns={columns}
            data={localUsers.data}
            sorting={sorting}
            onSortingChange={handleSortingChange}
            title={t('Users')}
            headerActions={
                <div className="relative sm:w-64">
                    <Input
                        placeholder={t('Search users...')}
                        value={search}
                        onChange={(e) => handleSearchChange(e.target.value)}
                        className={search ? 'pr-8' : ''}
                    />
                    {search && (
                        <button
                            type="button"
                            onClick={() => handleSearchChange('')}
                            className="absolute inset-y-0 right-2 flex items-center text-muted-foreground hover:text-foreground"
                        >
                            <X className="size-4" />
                        </button>
                    )}
                </div>
            }
            footer={
                <DataTablePagination
                    meta={{
                        current_page: localUsers.current_page,
                        last_page: localUsers.last_page,
                        per_page: localUsers.per_page,
                        from: localUsers.from,
                        to: localUsers.to,
                        total: localUsers.total,
                    }}
                    onPageChange={handlePageChange}
                    onPerPageChange={handlePerPageChange}
                />
            }
        />
    );
}
