'use client';

import React, { useMemo } from 'react';
import {
    Table,
    TableBody,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { useTokenData } from '@/hooks/useTokenData';
import TokenRow from '@/components/molecules/TokenRow';
import { Skeleton } from '@/components/ui/skeleton';
import { ArrowUpDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAppDispatch, useAppSelector, setSort } from '@/lib/store';
import { Token } from '@/types/token';
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "@/components/ui/tooltip"

const TokenTable = () => {
    const { tokens, isLoading } = useTokenData();
    const dispatch = useAppDispatch();
    const { sortColumn, sortDirection, filter } = useAppSelector((state) => state.table);

    const handleSort = (column: string) => {
        if (sortColumn === column) {
            dispatch(setSort({
                column,
                direction: sortDirection === 'asc' ? 'desc' : 'asc'
            }));
        } else {
            dispatch(setSort({ column, direction: 'desc' }));
        }
    };

    const sortedTokens = useMemo(() => {
        if (!tokens) return [];

        let filtered = tokens;
        if (filter !== 'all') {
            filtered = tokens.filter(t => t.status === filter);
        }

        if (!sortColumn || !sortDirection) return filtered;

        return [...filtered].sort((a, b) => {
            const aValue = a[sortColumn as keyof Token];
            const bValue = b[sortColumn as keyof Token];

            if (aValue < bValue) return sortDirection === 'asc' ? -1 : 1;
            if (aValue > bValue) return sortDirection === 'asc' ? 1 : -1;
            return 0;
        });
    }, [tokens, sortColumn, sortDirection, filter]);

    if (isLoading) {
        return (
            <div className="space-y-3">
                <Skeleton className="h-10 w-full" />
                {Array.from({ length: 10 }).map((_, i) => (
                    <Skeleton key={i} className="h-16 w-full" />
                ))}
            </div>
        );
    }

    return (
        <div className="rounded-md border bg-card">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead className="w-[300px]">Token</TableHead>
                        <TableHead>
                            <TooltipProvider>
                                <Tooltip>
                                    <TooltipTrigger asChild>
                                        <Button variant="ghost" onClick={() => handleSort('price')} className="hover:bg-transparent px-0 font-bold">
                                            Price
                                            <ArrowUpDown className="ml-2 h-4 w-4" />
                                        </Button>
                                    </TooltipTrigger>
                                    <TooltipContent>
                                        <p>Current market price in USD</p>
                                    </TooltipContent>
                                </Tooltip>
                            </TooltipProvider>
                        </TableHead>
                        <TableHead>
                            <Button variant="ghost" onClick={() => handleSort('priceChange24h')} className="hover:bg-transparent px-0 font-bold">
                                24h Change
                                <ArrowUpDown className="ml-2 h-4 w-4" />
                            </Button>
                        </TableHead>
                        <TableHead className="text-right">
                            <Button variant="ghost" onClick={() => handleSort('volume24h')} className="hover:bg-transparent px-0 font-bold ml-auto">
                                Volume
                                <ArrowUpDown className="ml-2 h-4 w-4" />
                            </Button>
                        </TableHead>
                        <TableHead className="text-right">
                            <Button variant="ghost" onClick={() => handleSort('marketCap')} className="hover:bg-transparent px-0 font-bold ml-auto">
                                Market Cap
                                <ArrowUpDown className="ml-2 h-4 w-4" />
                            </Button>
                        </TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {sortedTokens.map((token) => (
                        <TokenRow key={token.id} token={token} />
                    ))}
                </TableBody>
            </Table>
        </div>
    );
};

export default TokenTable;
