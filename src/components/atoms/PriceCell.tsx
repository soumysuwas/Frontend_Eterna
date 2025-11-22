import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

interface PriceCellProps {
    value: number;
    className?: string;
    formatter?: (val: number) => string;
}

export const PriceCell = ({ value, className, formatter }: PriceCellProps) => {
    const prevValueRef = useRef(value);
    const [flash, setFlash] = useState<'up' | 'down' | null>(null);

    useEffect(() => {
        if (value > prevValueRef.current) {
            setFlash('up');
        } else if (value < prevValueRef.current) {
            setFlash('down');
        }
        prevValueRef.current = value;

        const timer = setTimeout(() => setFlash(null), 1000);
        return () => clearTimeout(timer);
    }, [value]);

    const formattedValue = formatter ? formatter(value) : `$${value.toFixed(4)}`;

    return (
        <span
            className={cn(
                "transition-colors duration-300 font-mono",
                flash === 'up' && "text-green-500",
                flash === 'down' && "text-red-500",
                !flash && "text-foreground",
                className
            )}
        >
            {formattedValue}
        </span>
    );
};
