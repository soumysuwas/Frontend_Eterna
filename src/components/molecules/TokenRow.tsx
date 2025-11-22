import React, { memo } from 'react';
import Image from 'next/image';
import { Token } from '@/types/token';
import { TableCell, TableRow } from '@/components/ui/table';
import { PriceCell } from '@/components/atoms/PriceCell';
import { formatCompactNumber, formatCurrency, formatPercentage } from '@/lib/formatters';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { MoreHorizontal, Star } from 'lucide-react';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

interface TokenRowProps {
    token: Token;
}

const TokenRow = memo(({ token }: TokenRowProps) => {
    return (
        <TableRow className="hover:bg-muted/50 transition-colors cursor-pointer group">
            <TableCell className="font-medium">
                <div className="flex items-center gap-3">
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-yellow-400">
                        <Star className="h-4 w-4" />
                    </Button>
                    <Image src={token.image} alt={token.name} width={32} height={32} className="rounded-full bg-muted" />
                    <div className="flex flex-col">
                        <span className="font-bold">{token.symbol}</span>
                        <span className="text-xs text-muted-foreground">{token.name}</span>
                    </div>
                </div>
            </TableCell>
            <TableCell>
                <PriceCell value={token.price} formatter={formatCurrency} className="font-medium" />
            </TableCell>
            <TableCell>
                <span className={cn(
                    "font-medium",
                    token.priceChange24h >= 0 ? "text-green-500" : "text-red-500"
                )}>
                    {token.priceChange24h > 0 ? '+' : ''}{formatPercentage(token.priceChange24h)}
                </span>
            </TableCell>
            <TableCell className="text-right">{formatCompactNumber(token.volume24h)}</TableCell>
            <TableCell className="text-right">{formatCompactNumber(token.marketCap)}</TableCell>
            <TableCell className="text-right">
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0 opacity-0 group-hover:opacity-100 transition-opacity">
                            <span className="sr-only">Open menu</span>
                            <MoreHorizontal className="h-4 w-4" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuItem>View Details</DropdownMenuItem>
                        <DropdownMenuItem>Trade {token.symbol}</DropdownMenuItem>
                        <DropdownMenuItem>Add to Watchlist</DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </TableCell>
        </TableRow>
    );
}, (prevProps, nextProps) => {
    // Custom comparison for performance optimization
    // Only re-render if specific fields change
    return (
        prevProps.token.price === nextProps.token.price &&
        prevProps.token.priceChange24h === nextProps.token.priceChange24h &&
        prevProps.token.volume24h === nextProps.token.volume24h
    );
});

TokenRow.displayName = 'TokenRow';

export default TokenRow;
